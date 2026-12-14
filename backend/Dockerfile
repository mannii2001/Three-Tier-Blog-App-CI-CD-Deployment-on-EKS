FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

# Install production dependencies only
RUN npm ci 


# Stage 2: Production image
# ==========================================
FROM node:22-alpine AS production

WORKDIR /app

# Set production environment
ENV NODE_ENV=production

COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules

COPY --chown=node:node package*.json ./

COPY --chown=node:node src ./src

# Run as non-root user
USER node

EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:5000/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["npm", "start"]
