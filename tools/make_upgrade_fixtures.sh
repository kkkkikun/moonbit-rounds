#!/usr/bin/env bash
# Generate the fixed 0.1.0 upgrade fixtures from the real published registry
# package.  This is a FORMAL published-version fixture generation step; it is
# kept separate from candidate validation in tools/candidate_upgrade_check.sh.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export PATH="$HOME/.moon/bin:$PATH"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/rounds-upgrade-fixture.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT

cat > "$TMP/moon.mod" <<'EOF'
name = "kkkkikun/rounds-upgrade-fixture"
version = "0.0.1"
EOF
moon -C "$TMP" add kkkkikun/moonbit-crdt@0.1.0

cat > "$TMP/moon.pkg" <<'EOF'
import {
  "kkkkikun/moonbit-crdt",
}

pkgtype(kind: "executable")
EOF

cat > "$TMP/main.mbt" <<'EOF'
///|
fn main {
  let session = @moonbit-crdt.Session::start(
    @moonbit-crdt.Board::new("round-upgrade"),
    @moonbit-crdt.ReplicaIdentity::new("alpha", 0L),
  )
  let _ = session.create_card("东门", "pending")
  let _ = session.create_card("机柜", "pending")
  let _ = session.create_card("备用电源", "pending")
  let _ = session.rename_card("alpha@2", "机柜 03")
  println("---RECORD---")
  println(session.save_local())
  println("---SNAPSHOT---")
  println(session.export_snapshot())
}
EOF

OUT="$TMP/out.txt"
moon -C "$TMP" run . > "$OUT"
OUT_DIR="$ROOT/samples/upgrade/0.1.0"
mkdir -p "$OUT_DIR"
python3 - "$OUT" "$OUT_DIR" <<'PY'
from pathlib import Path
import sys

raw = Path(sys.argv[1]).read_text()
marker = "---RECORD---\n"
snapshot_marker = "---SNAPSHOT---\n"
record_part, snapshot_part = raw.split(marker, 1)[1].split(snapshot_marker, 1)
# println adds one newline after each string; records/snapshots already end in "\n".
if record_part.endswith("\n\n"):
    record_part = record_part[:-1]
if snapshot_part.endswith("\n\n"):
    snapshot_part = snapshot_part[:-1]
out_dir = Path(sys.argv[2])
(out_dir / "local_record.txt").write_text(record_part)
(out_dir / "snapshot.txt").write_text(snapshot_part)
PY
echo "generated samples/upgrade/0.1.0 from published kkkkikun/moonbit-crdt@0.1.0"
sha256sum "$OUT_DIR/local_record.txt" "$OUT_DIR/snapshot.txt"
