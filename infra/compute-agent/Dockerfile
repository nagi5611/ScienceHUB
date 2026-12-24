# Ubuntu 24.04: iPhone HEIC (HEVC) 用 libheif-plugin-libde265（Debian bookworm にはプラグイン RPM が無い）
FROM ubuntu:24.04

ENV DEBIAN_FRONTEND=noninteractive
ENV NODE_ENV=production
ENV AGENT_VERSION=0.1.0

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates curl gnupg \
  && mkdir -p /etc/apt/keyrings \
  && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key \
    | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
  && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main" \
    > /etc/apt/sources.list.d/nodesource.list \
  && apt-get update \
  && apt-get install -y --no-install-recommends \
    nodejs \
    libvips42t64 \
    libvips-tools \
    libheif1 \
    libde265-0 \
    libheif-plugin-libde265 \
    libheif-examples \
  && rm -rf /var/lib/apt/lists/*

# libde265 等は libheif/plugins 配下（親ディレクトリだけでは HEVC HEIC が Unsupported codec になる）
ENV LIBHEIF_PLUGIN_PATH=/usr/lib/x86_64-linux-gnu/libheif/plugins

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

COPY src ./src

CMD ["node", "src/agent.js"]