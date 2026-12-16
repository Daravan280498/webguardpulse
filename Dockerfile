FROM mcr.microsoft.com/playwright:v1.58.2-noble

WORKDIR /app

# Install server dependencies
COPY server/package*.json ./server/
RUN cd server && npm ci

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