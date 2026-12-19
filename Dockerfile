# syntax=docker/dockerfile:1.7
# Pinned to a specific minor so rebuilds are reproducible. For a fully
# immutable base, replace the tag with a digest (node:22.20-bookworm@sha256:...).
FROM node:22.20-bookworm AS build

# Set the working directory in the container
WORKDIR /app

# Copy ONLY manifests first: this layer (and the install below) is reused on
# every rebuild where dependencies have not changed, which is the common case.
COPY package*.json ./
COPY packages/fossflow-lib/package*.json ./packages/fossflow-lib/
COPY packages/fossflow-app/package*.json ./packages/fossflow-app/
COPY packages/fossflow-backend/package*.json ./packages/fossflow-backend/

# Install dependencies for the entire workspace.
# The cache mount keeps npm's download cache across builds, so a dependency
# bump re-resolves without re-downloading the whole tree.
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

# Resolve the backend's production dependencies at BUILD time so the running
# container never needs the npm registry (and the image stays reproducible).
RUN --mount=type=cache,target=/root/.npm \
    mkdir -p /backend-deps \
    && cp packages/fossflow-backend/package.json /backend-deps/ \
    && cd /backend-deps \
    && npm install --omit=dev --no-audit --no-fund

# Copy the source last so editing source does not invalidate the install layer
COPY . .

# Build the library first, then the app
RUN npm run build:lib && npm run build:app

# Use Node with nginx for production
# Pinned minor; swap for a digest if you need a fully immutable base.
FROM node:22.20-alpine

# nginx serves the SPA; su-exec drops the backend to an unprivileged user
RUN apk add --no-cache nginx su-exec

# Copy backend code and its pre-resolved production dependencies
COPY --from=build /app/packages/fossflow-backend /app/packages/fossflow-backend
COPY --from=build /backend-deps/node_modules /app/packages/fossflow-backend/node_modules

# Copy the built React app to Nginx's web server directory
COPY --from=build /app/packages/fossflow-app/build /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/http.d/default.conf

# Copy and set up entrypoint script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Unprivileged account for the Node backend. nginx keeps its own privilege
# separation (root master, unprivileged workers) so it can still bind :80.
RUN addgroup -S fossflow && adduser -S -G fossflow fossflow \
    && mkdir -p /data/diagrams \
    && chown -R fossflow:fossflow /data/diagrams /app/packages/fossflow-backend

# Only the SPA port is published; the API is reached through the nginx proxy.
EXPOSE 80

# Environment variables with defaults
ENV ENABLE_SERVER_STORAGE=true
ENV STORAGE_PATH=/data/diagrams
ENV BACKEND_PORT=3001
ENV BIND_HOST=127.0.0.1
ENV NODE_ENV=production

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://127.0.0.1/api/storage/status >/dev/null 2>&1 || exit 1

# Start services
ENTRYPOINT ["/docker-entrypoint.sh"]
