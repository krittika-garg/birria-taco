#!/bin/bash
# Boot the real app under gunicorn, smoke-test it with smoke_test.py, and
# stop it. Prints the server log if anything fails. Needs MongoDB (seed
# it first with `make seed` for realistic data). Used by `make smoke` and
# CI's smoke job.
#
# Env: SMOKE_PORT (default 8001), APP_VERSION (checked via /health if
# set), SMOKE_LOG (where to keep the server log; default a temp file).
set -euo pipefail

PORT=${SMOKE_PORT:-8001}
LOG=${SMOKE_LOG:-$(mktemp)}
BASE_URL="http://127.0.0.1:$PORT"

gunicorn --bind "127.0.0.1:$PORT" --workers 2 --timeout 30 \
    --access-logfile - --error-logfile - \
    'server.endpoints:create_app()' >"$LOG" 2>&1 &
server_pid=$!

stop_server() {
    kill "$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
}
trap stop_server EXIT

expect=()
if [ -n "${APP_VERSION:-}" ]; then
    expect=(--expect-version "$APP_VERSION")
fi

if ! python scripts/smoke_test.py "$BASE_URL" --timeout 60 "${expect[@]}"; then
    if ! kill -0 "$server_pid" 2>/dev/null; then
        echo "gunicorn exited early."
    fi
    echo "---- server log ($LOG) ----"
    cat "$LOG"
    exit 1
fi
