FROM node:20-bookworm-slim

# iPhone HEIC は HEVC 圧縮のため libde265 プラグインが必須（無いと sharp/libvips が 11.6003 で失敗）
RUN apt-get update \
  && apt-get install -y --no-install-recommends \
    ca-certificates \
    libvips42 \
    libheif1 \
    libde265-0 \
    libheif-plugin-libde265 \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

COPY src ./src

ENV NODE_ENV=production
ENV AGENT_VERSION=0.1.0

CMD ["node", "src/agent.js"]