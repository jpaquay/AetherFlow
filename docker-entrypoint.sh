#!/bin/sh
set -eu

BACKEND_PID=""

shutdown() {
    echo "Shutting down..."
    [ -n "$BACKEND_PID" ] && kill "$BACKEND_PID" 2>/dev/null || true
    nginx -s quit 2>/dev/null || true
    exit 0
}
trap shutdown TERM INT

# Start Node.js backend if server storage is enabled.
# Dependencies are baked into the image at build time - nothing is installed
# here, so the container needs no registry access at runtime.
if [ "${ENABLE_SERVER_STORAGE:-false}" = "true" ]; then
    echo "Starting FossFLOW backend server..."
    mkdir -p "${STORAGE_PATH:-/data/diagrams}"
    chown -R fossflow:fossflow "${STORAGE_PATH:-/data/diagrams}" 2>/dev/null || true

    cd /app/packages/fossflow-backend
    su-exec fossflow node server.js &
    BACKEND_PID=$!
    echo "Backend server started (pid ${BACKEND_PID})"

    # If the backend dies, take the container down rather than silently
    # serving a UI whose save button no longer works.
    (
        wait "$BACKEND_PID" 2>/dev/null || true
        echo "Backend exited unexpectedly; stopping container."
        kill 1 2>/dev/null || true
    ) &
else
    echo "Server storage disabled, backend not started"
fi

echo "Starting nginx..."
nginx -g "daemon off;" &
NGINX_PID=$!
wait "$NGINX_PID"
