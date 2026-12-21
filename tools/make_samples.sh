#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p samples
moon run --target native cmd/sample -- initial > samples/round-initial.rounds
moon run --target native cmd/sample -- invalid-status > samples/invalid-status.rounds
moon run --target native cmd/sample -- empty-title > samples/empty-title.rounds
echo "generated samples/*.rounds"
