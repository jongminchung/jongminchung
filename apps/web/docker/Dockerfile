FROM node:26.13.1-alpine AS dependencies

WORKDIR /workspace
COPY . .
RUN npm exec --yes --package=vite-plus@1.7.0 -- vp install --frozen-lockfile

FROM dependencies AS builder
ENV PATH="/workspace/node_modules/.bin:${PATH}"
RUN vp run @jongminchung/web#build

FROM node:26.13.1-alpine AS runner

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
WORKDIR /app/apps/web

COPY --from=builder --chown=node:node /workspace/apps/web/.output ./.output

USER node
EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
