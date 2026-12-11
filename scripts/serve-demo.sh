#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8899}"
cd "$(dirname "$0")/../docs/demo"

echo "Demo available at: http://localhost:${PORT}/web-video-player/"
echo "Press Ctrl+C to stop."
exec python3 -m http.server "$PORT"
