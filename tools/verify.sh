#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$HOME/.moon/bin:$PATH"

moon version --all
moon check
moon test
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
bash tools/build_web.sh
bash tools/make_samples.sh
bash tools/verify_deploy.sh
node tools/integer_regression_test.cjs
if [ "${SKIP_BROWSER:-0}" != "1" ]; then
  node tools/browser_test.cjs "$@"
fi
