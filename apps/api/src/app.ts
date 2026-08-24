import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import rateLimit from '@fastify/rate-limit';
import websocket from '@fastify/websocket';
import multipart from '@fastify/multipart';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import bcrypt from 'bcryptjs';

export function buildApp(prisma = new PrismaClient()): FastifyInstance {
  const app = Fastify({
    logger: {
      level: 'info',
    },
  });

  app.register(cors, { origin: true });
  app.register(rateLimit, { max: 100, timeWindow: '1 minute' });
  app.register(multipart);
  app.register(websocket);
  app.register(jwt, {
    secret: process.env.JWT_SECRET ?? 'dev-secret',
  });

  const refreshSecret = process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret';

  const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    username: z.string().min(3),
  });

  const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
  });

  app.get('/health', async () => ({ status: 'ok' }));

  app.post('/auth/register', async (request, reply) => {
    const payload = registerSchema.parse(request.body);
    const passwordHash = await bcrypt.hash(payload.password, 10);

    const user = await prisma.user.create({
      data: {
        email: payload.email,
        username: payload.username,
        passwordHash,
        profile: {
          create: {
            displayName: payload.username,
          },
        },
      },
    });

    const token = app.jwt.sign({ sub: user.id, email: user.email });
    const refreshToken = await prisma.refreshToken.create({
      data: {
        token: app.jwt.sign({ sub: user.id }, { secret: refreshSecret }),
        userId: user.id,
      },
    });

    return reply.send({ token, refreshToken: refreshToken.token });
  });

  app.post('/auth/login', async (request, reply) => {
    const payload = loginSchema.parse(request.body);
    const user = await prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) {
      return reply.status(401).send({ message: 'Credenciais inválidas' });
    }
    const matches = await bcrypt.compare(payload.password, user.passwordHash);
    if (!matches) {
      return reply.status(401).send({ message: 'Credenciais inválidas' });
    }

    const token = app.jwt.sign({ sub: user.id, email: user.email });
    const refreshToken = await prisma.refreshToken.create({
      data: {
        token: app.jwt.sign({ sub: user.id }, { secret: refreshSecret }),
        userId: user.id,
      },
    });

    return reply.send({ token, refreshToken: refreshToken.token });
  });

  app.post('/auth/refresh', async (request, reply) => {
    const body = z.object({ refreshToken: z.string() }).parse(request.body);
    const stored = await prisma.refreshToken.findUnique({ where: { token: body.refreshToken } });
    if (!stored || stored.revokedAt) {
      return reply.status(401).send({ message: 'Refresh token inválido' });
    }
    app.jwt.verify(body.refreshToken, { secret: refreshSecret });

    await prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revokedAt: new Date() },
    });

    const token = app.jwt.sign({ sub: stored.userId });
    const newRefresh = await prisma.refreshToken.create({
      data: {
        token: app.jwt.sign({ sub: stored.userId }, { secret: refreshSecret }),
        userId: stored.userId,
      },
    });

    return reply.send({ token, refreshToken: newRefresh.token });
  });

  app.decorate('authenticate', async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
    } catch (error) {
      reply.send(error);
    }
  });

  app.get('/me', { preHandler: (app as any).authenticate }, async (request: any) => {
    const userId = request.user.sub as string;
    return prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        username: true,
        createdAt: true,
        profile: true,
      },
    });
  });

  app.get('/feed', { preHandler: (app as any).authenticate }, async () => {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        media: true,
        user: {
          select: {
            id: true,
            username: true,
            profile: true,
          },
        },
        likes: true,
        comments: true,
      },
      take: 20,
    });
    return posts;
  });

  app.post('/posts', { preHandler: (app as any).authenticate }, async (request: any) => {
    const schema = z.object({
      caption: z.string().optional(),
      mediaUrl: z.string().url(),
      mediaType: z.enum(['image', 'video']),
      originalId: z.string().optional(),
    });
    const payload = schema.parse(request.body);
    return prisma.post.create({
      data: {
        caption: payload.caption,
        userId: request.user.sub,
        originalId: payload.originalId,
        media: { create: [{ url: payload.mediaUrl, type: payload.mediaType }] },
      },
      include: { media: true },
    });
  });

  app.get('/stories', { preHandler: (app as any).authenticate }, async () => {
    const now = new Date();
    const stories = await prisma.story.findMany({
      where: { expiresAt: { gt: now } },
      include: {
        media: true,
        user: {
          select: {
            id: true,
            username: true,
            profile: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
    return stories;
  });

  app.post('/stories', { preHandler: (app as any).authenticate }, async (request: any) => {
    const schema = z.object({ mediaUrl: z.string().url() });
    const payload = schema.parse(request.body);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
    return prisma.story.create({
      data: {
        userId: request.user.sub,
        expiresAt,
        media: { create: [{ url: payload.mediaUrl }] },
      },
      include: { media: true },
    });
  });

  app.get('/challenges', { preHandler: (app as any).authenticate }, async () => {
    return prisma.challenge.findMany({
      include: { submissions: true },
      orderBy: { createdAt: 'desc' },
    });
  });

  app.post('/games', { preHandler: (app as any).authenticate }, async (request: any) => {
    const schema = z.object({ type: z.string(), prompt: z.string() });
    const payload = schema.parse(request.body);
    return prisma.gameSession.create({
      data: {
        type: payload.type,
        prompt: payload.prompt,
        userId: request.user.sub,
      },
    });
  });

  app.register(async (instance) => {
    instance.get('/ws', { websocket: true }, (connection) => {
      connection.socket.send(JSON.stringify({ type: 'connected' }));
    });
  });

  return app;
}
