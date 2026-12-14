# Debian slim rather than Alpine: Prisma engines need glibc + openssl
FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends openssl \
 && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm install --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000

COPY prisma ./prisma
RUN npx prisma generate

COPY tsconfig*.json ./
COPY src ./src
RUN npm run build

EXPOSE 3000

# TODO: switch to `prisma migrate deploy` once the schema stabilises
# SEED_DEMO_DATA=true fills an empty database with demo products (dev only).
CMD ["sh", "-c", "npx prisma db push --skip-generate && if [ \"$SEED_DEMO_DATA\" = true ]; then node prisma/seed.js --if-empty; fi && node dist/index.js"]
