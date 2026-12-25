#!/usr/bin/env bash
# Pre-deployment check of the deployment candidate: what a Pages deploy of
# web/ publishes.
#
#   bash tools/verify_deploy.sh                    full check (needs the MoonBit toolchain)
#   SKIP_REBUILD=1 bash tools/verify_deploy.sh     manifest part only (no toolchain)
#
# Manifest part:
#   1. every file listed in deploy/artifacts.sha256 matches the working tree;
#   2. the manifest lists exactly the files under web/ — nothing unlisted
#      would be published, nothing listed is missing;
#   3. in a Git checkout, web/ and the manifest have no uncommitted or
#      untracked change, so the committed manifest describes the deployment.
# With the toolchain:
#   4. the dependency is the published kkkkikun/moonbit-crdt@0.2.0;
#   5. the fixed 0.1.0 upgrade samples still verify;
#   6. web/rounds_core.js rebuilt from the current source is byte-identical
#      (1 and 2 are repeated after the rebuild);
#   7. moon test reports the asserted count (includes the 0.1.0 upgrade tests
#      and the R06-C integer-safety tests).
set -euo pipefail
cd "$(dirname "$0")/.."
MANIFEST=deploy/artifacts.sha256

fail() { echo "[fail] $*" >&2; exit 1; }

[ -f "$MANIFEST" ] || { echo "[fail] $MANIFEST is missing (bash tools/deploy_manifest.sh writes it)" >&2; exit 2; }

listed_paths() { sed 's/^[0-9a-f]\{64\} [ *]//' "$MANIFEST"; }
actual_paths() { find web -type f -print | LC_ALL=C sort; }

check_manifest() {
  sha256sum --quiet -c "$MANIFEST" || fail "a file differs from $MANIFEST"
  echo "[ok] every listed file matches $MANIFEST ($(wc -l < "$MANIFEST") files)"
  if ! diff <(actual_paths) <(listed_paths | LC_ALL=C sort) > /tmp/rounds-verify-deploy.diff 2>&1; then
    sed 's/^/    /' /tmp/rounds-verify-deploy.diff >&2
    fail "the files under web/ and the lines of $MANIFEST differ (<: on disk, >: listed)"
  fi
  rm -f /tmp/rounds-verify-deploy.diff
  echo "[ok] $MANIFEST lists exactly the files under web/"
}

check_manifest

if git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
  stray="$(git status --porcelain --untracked-files=all -- web "$MANIFEST")"
  [ -z "$stray" ] || fail "uncommitted or untracked change under web/ or in $MANIFEST:
$stray"
  echo "[ok] web/ and $MANIFEST have no uncommitted or untracked change"
fi

if [ "${SKIP_REBUILD:-0}" = "1" ]; then
  echo "[ok] manifest check only (SKIP_REBUILD=1)"
  exit 0
fi

export PATH="$HOME/.moon/bin:$PATH"
dep="$(moon tree 2> /dev/null | grep -o 'kkkkikun/moonbit-crdt -> [^ ]*' | head -n 1 || true)"
[ "$dep" = "kkkkikun/moonbit-crdt -> kkkkikun/moonbit-crdt@0.2.0" ] \
  || fail "the dependency is not the published kkkkikun/moonbit-crdt@0.2.0 (moon tree says '${dep:-nothing}')"
echo "[ok] dependency is the published moonbit-crdt@0.2.0"

(cd samples/upgrade/0.1.0 && sha256sum --quiet -c SHA256SUMS) \
  || fail "the fixed 0.1.0 upgrade samples do not verify"
echo "[ok] the fixed 0.1.0 upgrade samples verify"

bash tools/build_web.sh > /dev/null || fail "tools/build_web.sh failed"
check_manifest
echo "[ok] web/rounds_core.js rebuilt from the current source is byte-identical to the listed one"

log="$(mktemp)"
trap 'rm -f "$log"' EXIT
moon test > "$log" 2>&1 || { cat "$log"; fail "moon test failed"; }
grep -q "Total tests: 14, passed: 14, failed: 0." "$log" || { tail -n 5 "$log"; fail "moon test did not report 14/14"; }
echo "[ok] moon test 14/14 (includes the 0.1.0 upgrade and R06-C integer-safety tests)"
echo "[ok] deployment candidate verified against $MANIFEST"
