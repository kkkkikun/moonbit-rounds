#!/usr/bin/env bash
# Write the deployment artifact manifest: one SHA-256 line per file that a
# Pages deploy of web/ publishes, in sorted order with LF line endings, so
# that the same commit gives the same bytes.  Check it with
# tools/verify_deploy.sh.
#
# Usage: bash tools/deploy_manifest.sh [output]   (default: deploy/artifacts.sha256)
#
# docs/evidence/artifacts.sha256 is a different file and is not touched: that
# one is the H09 historical evidence (commit 4bdf050, public dependency
# 0.1.0) and stays exactly as recorded.  See docs/evidence/README.md.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:-deploy/artifacts.sha256}"
[ -d web ] || { echo "no web/ directory here" >&2; exit 2; }
mkdir -p "$(dirname "$OUT")"
find web -type f -print | LC_ALL=C sort | xargs -d '\n' sha256sum > "$OUT"
echo "wrote $OUT ($(wc -l < "$OUT") files)"
