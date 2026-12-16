# Builds the Next.js static export and serves it with Caddy (config mounted from deploy/Caddyfile).
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG NEXT_PUBLIC_WAITLIST_ENDPOINT=""
ENV NEXT_PUBLIC_WAITLIST_ENDPOINT=$NEXT_PUBLIC_WAITLIST_ENDPOINT
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/out /srv/web
