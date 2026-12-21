#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
moon check
moon build --target js cmd/web
cp _build/js/debug/build/cmd/web/web.js web/rounds_core.js
echo "built web/rounds_core.js"
