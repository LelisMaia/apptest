import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('demo123', 10);

  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@sketchgram.app',
      passwordHash,
      username: 'demo_artist',
      profile: {
        create: {
          displayName: 'Demo Artist',
          bio: 'Bem-vindo ao SketchGram',
          avatarUrl: 'https://placehold.co/128x128',
          coverUrl: 'https://placehold.co/800x300',
        },
      },
    },
  });

  const post = await prisma.post.create({
    data: {
      caption: 'Primeiro post do SketchGram!',
      userId: demoUser.id,
      media: {
        create: [{ url: 'https://placehold.co/600x600', type: 'image' }],
      },
    },
  });

  const challenge = await prisma.challenge.create({
    data: {
      title: 'Tema da semana: Criaturas Mágicas',
      description: 'Crie uma criatura mágica com sua própria história.',
      hashtag: '#criaturamagica',
      submissions: {
        create: [{ postId: post.id }],
      },
    },
  });

  await prisma.gameSession.create({
    data: {
      type: 'draw-60s',
      prompt: 'Desenhe um dragão amigável',
      resultUrl: 'https://placehold.co/600x600',
      userId: demoUser.id,
    },
  });

  await prisma.notification.create({
    data: {
      type: 'challenge',
      message: `Novo desafio: ${challenge.title}`,
      userId: demoUser.id,
    },
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
