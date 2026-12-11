#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8899}"
cd "$(dirname "$0")/../docs/demo"

echo "Demo disponible en: http://localhost:${PORT}/web-video-player/"
echo "Pulsa Ctrl+C para detener."
exec python3 -m http.server "$PORT"
