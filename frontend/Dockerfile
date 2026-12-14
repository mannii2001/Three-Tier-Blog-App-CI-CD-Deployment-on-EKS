FROM node:22-alpine AS builder

WORKDIR /app


COPY package*.json ./

# Installing dependencies
RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Production image
# ==========================================
FROM nginxinc/nginx-unprivileged:alpine AS production

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copying production build from builder stage
COPY --from=builder --chown=nginx:nginx /app/dist /usr/share/nginx/html

# Run as non-root user
USER nginx

# Expose application port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
