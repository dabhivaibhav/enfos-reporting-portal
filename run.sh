#!/usr/bin/env bash
# Starts the full stack without Docker. Requires JDK 17+ and Node 20+.
# Maven is not required: the project ships the Maven wrapper.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

command -v java >/dev/null 2>&1 || { echo "ERROR: Java not found. Install JDK 17 or newer."; exit 1; }
command -v node >/dev/null 2>&1 || { echo "ERROR: Node not found. Install Node 20 or newer."; exit 1; }

BACKEND_PID=""
cleanup() {
  if [ -n "$BACKEND_PID" ]; then
    echo ""
    echo "Stopping backend..."
    kill "$BACKEND_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

echo "Starting backend on http://localhost:8080 ..."
cd "$ROOT/backend"
./mvnw -q spring-boot:run &
BACKEND_PID=$!

echo "Waiting for the API to come up..."
for _ in $(seq 1 60); do
  if curl -sf -o /dev/null http://localhost:8080/api/reports 2>/dev/null; then
    echo "API is up."
    break
  fi
  sleep 1
done

echo "Installing frontend dependencies..."
cd "$ROOT/frontend"
npm install --silent

echo ""
echo "Starting frontend on http://localhost:3000 ..."
echo "Press Ctrl+C to stop both services."
echo ""
npm run dev
