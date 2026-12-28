# Multi-stage development Dockerfile with hot-reload support

FROM node:26-alpine AS base

WORKDIR /app

RUN apk add --no-cache \
    git \
    curl \
    python3 \
    make \
    g++ \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ttf-freefont

ENV CHROME_BIN=/usr/bin/chromium
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

COPY src/package*.json ./
RUN npm ci

COPY src/ .

EXPOSE 4200 9876

HEALTHCHECK --interval=30s --timeout=10s --start-period=20s --retries=3 \
    CMD curl -f http://localhost:4200/ || exit 1

FROM base AS development

ENV CI=true

CMD ["npm", "start"]

FROM base AS testing

CMD ["sh", "-c", "export CHROME_BIN=$(command -v chromium-browser || command -v chromium); npm run test:ci"]

FROM base AS build-preview

RUN npm run build -- --configuration production

EXPOSE 4000

CMD ["npm", "run", "serve:ssr:angular-frontend"]
