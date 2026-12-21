FROM mcr.microsoft.com/playwright:v1.58.2-noble

WORKDIR /app

# Install server dependencies
COPY server/package*.json ./server/
RUN cd server && npm ci
# Install system Chromium for both Playwright and chrome-launcher (Lighthouse)
RUN apt-get update && apt-get install -y --no-install-recommends \
    chromium \
    ca-certificates \
    fonts-liberation \
    libasound2t64 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libx11-xcb1 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    xdg-utils \
  && rm -rf /var/lib/apt/lists/*

ENV CHROME_PATH=/usr/bin/chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium
# Install client dependencies & build React bundle
COPY client/package*.json ./client/
RUN cd client && npm ci
COPY client ./client
RUN cd client && npm run build

# Copy backend source, generate Prisma client, and compile TypeScript
COPY server ./server
RUN cd server && npx prisma generate && npm run build

ENV NODE_ENV=production
ENV PORT=10000
EXPOSE 10000

# Sync database schema on startup and boot Express server
CMD ["sh", "-c", "cd /app/server && npx prisma db push --accept-data-loss && npm start"]