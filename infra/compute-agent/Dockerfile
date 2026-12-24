FROM node:20-bookworm-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends libvips42 libheif1 ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --omit=dev

COPY src ./src

ENV NODE_ENV=production
ENV AGENT_VERSION=0.1.0

CMD ["node", "src/agent.js"]