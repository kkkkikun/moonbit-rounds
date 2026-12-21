#!/usr/bin/env bash
# H07 candidate cross-version migration check.
#
# This script ONLY validates a local 0.2.0 candidate workspace.  It is NOT a
# formal published-version upgrade check and never claims that 0.2.0 has been
# published.  Formal verification remains pending until 0.2.0 is published to
# Mooncakes and moon.mod is updated to that published version.
#
# Usage:
#   bash tools/candidate_upgrade_check.sh <moonbit-crdt-0.2.0-candidate.tar.gz|extracted-dir>
#
# Optional environment:
#   RUN_BROWSER=1   also run the browser suite in the candidate workspace
#                   (requires Node + Chromium/Chrome and playwright-core)
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export PATH="$HOME/.moon/bin:$PATH"

if [ "$#" -lt 1 ]; then
  echo "usage: bash tools/candidate_upgrade_check.sh <candidate-archive.tar.gz|candidate-dir>" >&2
  exit 2
fi
INPUT="$1"
if [ ! -e "$INPUT" ]; then
  echo "candidate path not found: $INPUT" >&2
  exit 2
fi

echo "================================================================================"
echo "CANDIDATE VALIDATION ONLY — kkkkikun/moonbit-crdt@0.2.0 candidate workspace"
echo "This is NOT a formal published 0.2.0 upgrade and does not publish anything."
echo "================================================================================"

echo "=== verify fixed 0.1.0 published-version fixture checksums ==="
(cd "$ROOT/samples/upgrade/0.1.0" && sha256sum -c SHA256SUMS)

TMP="$(mktemp -d "${TMPDIR:-/tmp}/rounds-candidate-upgrade.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
WS="$TMP/ws"
mkdir -p "$TMP/extract" "$WS"

if [ -f "$INPUT" ]; then
  tar -xzf "$INPUT" -C "$TMP/extract"
else
  cp -R "$INPUT/." "$TMP/extract/"
fi
MODFILE="$(find "$TMP/extract" -maxdepth 3 -name moon.mod -print | head -n 1)"
if [ -z "$MODFILE" ]; then
  echo "no moon.mod found in candidate input" >&2
  exit 1
fi
CANDIDATE_DIR="$(dirname "$MODFILE")"
grep -q '^name = "kkkkikun/moonbit-crdt"$' "$CANDIDATE_DIR/moon.mod"
grep -q '^version = "0.2.0"$' "$CANDIDATE_DIR/moon.mod"
cp -R "$CANDIDATE_DIR" "$WS/moonbit-crdt-candidate"

mkdir -p "$WS/rounds"
(
  cd "$ROOT"
  tar --exclude=.git --exclude=_build --exclude=.mooncakes --exclude=node_modules -cf - .
) | tar -xf - -C "$WS/rounds"
cat > "$WS/moon.work" <<'EOF'
members = [
  "./moonbit-crdt-candidate",
  "./rounds",
]
EOF

cd "$WS/rounds"
echo "=== moon workspace tree / dependency resolution ==="
TREE_OUT="$TMP/moon_tree.log"
moon tree 2>&1 | tee "$TREE_OUT"
grep -q 'kkkkikun/moonbit-crdt@0.2.0 (local' "$TREE_OUT"
if grep -q 'kkkkikun/moonbit-crdt@0.1.0' "$TREE_OUT"; then
  echo "workspace unexpectedly resolved registry 0.1.0" >&2
  exit 1
fi

echo "=== toolchain ==="
moon version --all

echo "=== moon check (candidate 0.2.0 workspace) ==="
moon check

echo "=== moon test (candidate 0.2.0 workspace; includes H07 migration test) ==="
TEST_LOG="$TMP/moon_test.log"
moon test 2>&1 | tee "$TEST_LOG"
grep -E "Total tests: [0-9]+, passed: [0-9]+, failed: 0" "$TEST_LOG"
if grep -q 'failed: [1-9]' "$TEST_LOG"; then
  echo "candidate test failures detected" >&2
  exit 1
fi

echo "=== build web bundle with candidate 0.2.0 ==="
moon check
moon build --target js cmd/web
if [ -f "_build/js/debug/build/cmd/web/web.js" ]; then
  cp _build/js/debug/build/cmd/web/web.js web/rounds_core.js
elif [ -f "$WS/_build/js/debug/build/kkkkikun/moonbit-rounds/cmd/web/web.js" ]; then
  cp "$WS/_build/js/debug/build/kkkkikun/moonbit-rounds/cmd/web/web.js" web/rounds_core.js
else
  echo "candidate workspace web artifact not found" >&2
  exit 1
fi
sha256sum web/rounds_core.js

if [ "${RUN_BROWSER:-0}" = "1" ]; then
  echo "=== browser suite in candidate workspace ==="
  node tools/browser_test.cjs
fi

echo "=== H07 0.2.0 CANDIDATE MIGRATION VALIDATION OK (NOT A PUBLISHED UPGRADE) ==="
