FROM node:26.13.1-alpine AS dependencies

WORKDIR /workspace
RUN npm install --global pnpm@12.23.0
COPY . .
RUN pnpm install --frozen-lockfile

FROM dependencies AS builder
RUN pnpm --filter @jongminchung/web run build

FROM node:26.13.1-alpine AS runner

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
WORKDIR /app/apps/web

COPY --from=builder --chown=node:node /workspace/apps/web/.output ./.output

USER node
EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
