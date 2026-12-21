#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.moon/bin:$PATH"

moon version --all
moon check
moon test
bash tools/build_web.sh
bash tools/make_samples.sh
if [ "${SKIP_BROWSER:-0}" != "1" ]; then
  node tools/browser_test.cjs "$@"
fi
