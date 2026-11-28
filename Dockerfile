# La nota es un sitio estatico: se compila con Node y la sirve Caddy
FROM node:22-slim AS build
WORKDIR /app
RUN npm install -g pnpm@11.25.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
RUN pnpm install --frozen-lockfile
COPY . .
# llega desde el .env del server, via docker-compose.yml
ARG PUBLIC_GA_ID=
ENV PUBLIC_GA_ID=$PUBLIC_GA_ID
RUN pnpm run build

FROM caddy:2-alpine
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/build /srv
