FROM node:22-slim

WORKDIR /app

RUN apt-get update && apt-get install -y python3 make g++ && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

RUN mkdir -p /app/data /app/uploads

EXPOSE 4320
ENV NODE_ENV=production
ENV PORT=4320

CMD ["node", "dist/server.js"]
