FROM node:20-bookworm-slim AS builder
WORKDIR /app

# فقط package.json/lock برای نصب سریع و cache بهتر
COPY package*.json ./
RUN npm ci --legacy-peer-deps

# بقیه‌ی کد
COPY . .

# بیلد TS به dist
RUN npm run build

# -------- Runner (Production) --------
FROM node:20-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package*.json ./
RUN npm ci --omit=dev --legacy-peer-deps && npm cache clean --force

COPY --from=builder /app/dist ./dist

EXPOSE 4000
CMD ["node", "dist/main.js"]
