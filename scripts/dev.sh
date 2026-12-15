#!/usr/bin/env bash
# Dev always uses .next-dev — production builds stay in .next (no chunk collisions).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export NEXT_DIST_DIR="${NEXT_DIST_DIR:-.next-dev}"

PORT="${PORT:-3000}"
CLEAN="${CLEAN:-0}"
TURBO="${TURBO:-0}"

stop_port() {
  local pids
  pids="$(lsof -ti tcp:"$PORT" -sTCP:LISTEN 2>/dev/null || true)"
  if [ -n "$pids" ]; then
    echo "→ Stopping existing server on port $PORT (PIDs: $pids)"
    # shellcheck disable=SC2086
    kill $pids 2>/dev/null || true
    sleep 0.6
    pids="$(lsof -ti tcp:"$PORT" -sTCP:LISTEN 2>/dev/null || true)"
    if [ -n "$pids" ]; then
      # shellcheck disable=SC2086
      kill -9 $pids 2>/dev/null || true
    fi
  fi
}

stop_stray_next() {
  pkill -f "$ROOT/node_modules/next/dist/bin/next dev" 2>/dev/null || true
  pkill -f "$ROOT/node_modules/.bin/next dev" 2>/dev/null || true
  sleep 0.3
}

purge_dev_dist() {
  if [ "$CLEAN" = "1" ]; then
    echo "→ Clearing .next-dev, .next, and webpack cache"
    rm -rf .next-dev .next node_modules/.cache
    return
  fi

  rm -rf node_modules/.cache "${NEXT_DIST_DIR}/cache"

  if [ -f "${NEXT_DIST_DIR}/.production-build" ]; then
    echo "→ Clearing ${NEXT_DIST_DIR} (production artifacts in dev folder)"
    rm -rf "${NEXT_DIST_DIR}"
    return
  fi

  if compgen -G "${NEXT_DIST_DIR}/static/chunks/main-app-*.js" > /dev/null &&
     [ ! -f "${NEXT_DIST_DIR}/static/chunks/main-app.js" ]; then
    echo "→ Clearing mixed ${NEXT_DIST_DIR}"
    rm -rf "${NEXT_DIST_DIR}"
  fi
}

stop_port
stop_stray_next
purge_dev_dist

ARGS=(-p "$PORT")
if [ "$TURBO" = "1" ]; then
  ARGS=(--turbo "${ARGS[@]}")
fi

echo "→ Dev output: ${NEXT_DIST_DIR} (production preview uses .next via npm run preview)"
echo "→ Starting http://localhost:$PORT"
echo "   One tab; Cmd+Shift+R after restart if chunks 404"
exec npx next dev "${ARGS[@]}" "$@"