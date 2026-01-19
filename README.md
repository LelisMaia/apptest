# SketchGram

SketchGram é um app mobile-first inspirado no Instagram, focado em artistas e desenho digital. O MVP inclui feed, stories, desafios e uma base para um canvas de desenho com React Native Skia.

## Stack
- **App**: React Native + Expo (TypeScript)
- **Backend**: Fastify + Prisma (TypeScript)
- **Banco**: PostgreSQL (Docker)
- **Storage**: MinIO (S3 compatível em dev)
- **Auth**: JWT + refresh token com rotação simples
- **Realtime**: WebSocket (MVP)

**Por que Fastify + Prisma?**
Escolhi Fastify por performance e simplicidade no MVP, além de permitir evolução para rotas modulares e plugins. Prisma acelera a modelagem do banco e fornece tipagem robusta para o backend. Essa combinação mantém a arquitetura leve e escalável.

## Estrutura do monorepo
```
/apps
  /api     # Fastify + Prisma
  /mobile  # Expo RN
/packages
  /shared  # tipos e validações
/infra     # docker compose
```

## Requisitos
- Node.js 20+
- pnpm 9+
- Docker + Docker Compose

## Setup rápido
```bash
docker compose -f infra/docker-compose.yml up -d
cp .env.example .env
pnpm install
pnpm --filter @sketchgram/api db:generate
pnpm --filter @sketchgram/api db:migrate
pnpm --filter @sketchgram/api db:seed
pnpm dev
```

## Scripts principais
- `pnpm dev`: inicia API e app
- `pnpm lint`: lint em todos os pacotes
- `pnpm test`: testes em todos os pacotes
- `pnpm build`: build em todos os pacotes

## Backend (apps/api)
- Health check: `GET /health`
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`
- Feed: `GET /feed`, `POST /posts`
- Stories: `GET /stories`, `POST /stories`
- Desafios: `GET /challenges`
- Jogos: `POST /games`
- WebSocket: `GET /ws`

### Observabilidade
- Logs estruturados via Pino
- Health check via `/health`

### Processamento de imagem
MVP preparado para integrar biblioteca server-side (ex: sharp) para compressão e thumbnails. Será adicionado em próximos passos.

## App (apps/mobile)
### Navegação
Bottom tabs: Home | Explore | Create | Inbox | Profile

### Canvas de desenho
Implementado com **React Native Skia**, incluindo:
- Brush básico
- Paleta de cores
- Tamanhos de pincel
- Undo simples

**Limitações MVP**: Sem layers, sem export com transparência e sem estabilizador avançado. A arquitetura do componente permite evolução.

## Seed do banco
O seed cria:
- usuário demo
- posts demo
- desafio demo
- sessão de jogo demo

## CI
Workflow GitHub Actions:
- lint
- test
- build

## Checklist do MVP
- [x] Monorepo com apps e packages
- [x] Backend Fastify + Prisma com auth, feed, stories, desafios e jogos (MVP)
- [x] App Expo com tabs e telas principais
- [x] Componente de desenho com Skia
- [x] Seed do banco
- [x] CI com lint/test/build
- [x] .env.example
- [ ] Upload real de mídia (integração MinIO e thumbnails)
- [ ] Canvas com layers, estabilizador e export avançado
- [ ] Stories com stickers e reações completas
- [ ] DM com threads completas
- [ ] Notificações em tempo real
- [ ] Reels

## Próximos passos
- Integrar upload de mídia com MinIO + presigned URLs
- Adicionar processamento de imagem (sharp)
- Expandir o canvas com layers e export PNG
- Completar fluxos de follow, likes e comentários no app
- Evoluir testes (e2e) e cobertura
