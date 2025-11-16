FROM node:20-alpine AS builder

WORKDIR /app

# Install dependencies with a clean, reproducible install
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Remove dev dependencies & clean npm cache to shrink node_modules
RUN npm prune --production && npm cache clean --force

FROM node:20-alpine AS runner
WORKDIR /app

RUN apk add --no-cache dumb-init curl
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy only what is needed for running the standalone server
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone/ ./
COPY --from=builder /app/.next/static ./.next/static

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

RUN chown -R nodejs:nodejs /app
USER nodejs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000 || exit 1

ENTRYPOINT ["dumb-init", "--"]
# Standalone output provides server.js at project root post-copy
CMD ["node", "server.js"]

