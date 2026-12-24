# 빌드 컨텍스트는 레포 루트 (docker-compose.yml 참고)
FROM node:22-slim
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/
RUN pnpm install --frozen-lockfile --filter api
COPY apps/api apps/api
WORKDIR /app/apps/api
RUN pnpm build
ENV NODE_ENV=production
USER node
# 가져오기(pnpm db:import)를 같은 이미지에서 돌리므로 소스와 개발 의존성을 남긴다
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && exec node dist/main.js"]
