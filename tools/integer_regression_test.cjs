// R06-C: integer boundary regression against the built deployment artifact
// web/rounds_core.js (the exact file a Pages deploy publishes).  The published
// kkkkikun/moonbit-crdt@0.2.0 dependency wraps digits and the logical clock;
// the 巡记 domain boundary must reject malformed numbers and refuse writes at
// Int64 max without wrapping.  Run with:
//
//   node tools/integer_regression_test.cjs
//
// Exits 1 on the first failed check.

"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
require(path.join(ROOT, "web", "rounds_core.js"));
const R = globalThis.MoonRounds;
if (!R) {
  console.error("[fail] web/rounds_core.js did not publish globalThis.MoonRounds");
  process.exit(1);
}

const SAMPLE = fs.readFileSync(path.join(ROOT, "samples", "round-initial.rounds"), "utf8");
const OLD_LOCAL = fs.readFileSync(path.join(ROOT, "samples", "upgrade", "0.1.0", "local_record.txt"), "utf8");
const OLD_SNAPSHOT = fs.readFileSync(path.join(ROOT, "samples", "upgrade", "0.1.0", "snapshot.txt"), "utf8");

let checks = 0;
function assert(condition, message) {
  if (!condition) {
    throw new Error("assertion failed: " + message);
  }
  checks += 1;
}
function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    throw new Error("assertion failed: " + label + " expected " + JSON.stringify(expected) +
      " got " + JSON.stringify(actual));
  }
  checks += 1;
}
function errorCode(text) {
  return typeof text === "string" && text.startsWith("ERR\t") ? text.split("\t")[1] : "";
}
function clockOf(record) {
  return record.split("\n")[3].split(" ")[1];
}
function rewriteLine(text, oldLine, newLine) {
  return text.split("\n").map((line) => (line === oldLine ? newLine : line)).join("\n");
}
function clockSnapshot(clock) {
  return rewriteLine(SAMPLE, "clock 3", "clock " + clock);
}
function withTagcount(n) {
  return "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 3\n" +
    "card alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\n" +
    "tagcount tester " + n + "\nend\n";
}
function v2Snapshot(compactSeq, delSeq) {
  return "moonbit-crdt-board-snapshot\nversion 2\ndoc round-v2\nclock 5\n" +
    "compact alpha " + compactSeq + "\ndel alpha@2 alpha " + delSeq + "\n" +
    "card alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\n" +
    "card alpha@2\ntitle 2 0 alpha 机柜\ncolumn 2 0 alpha pending\nend\n";
}
function viewHeader(text) {
  return text.split("\n")[0].split("\t");
}
function rowOf(viewText, id) {
  for (const line of viewText.split("\n").slice(1)) {
    const f = line.split("\t");
    if (f[1] === id) return f;
  }
  return null;
}

try {
  // 1. Normal sample: clock 3, one write takes it to 4.
  let record = R.import_new(SAMPLE, "tester");
  assertEqual(errorCode(record), "", "normal import");
  assertEqual(clockOf(record), "3", "normal import keeps clock 3");
  let updated = R.set_status(record, "alpha@1", "issue");
  assertEqual(errorCode(updated), "", "normal set_status");
  assertEqual(clockOf(updated), "4", "normal write takes clock to 4");
  assertEqual(rowOf(R.view(updated, "all"), "alpha@1")[2], "issue", "normal write applied");
  console.log("[ok] normal sample: clock 3 -> 4, status changed");

  // 2. Above 2^53 the clock is exact; nothing rounds through JS Number.
  record = R.import_new(clockSnapshot("9007199254740993"), "tester");
  assertEqual(clockOf(record), "9007199254740993", "2^53 + 1 stays exact");
  updated = R.set_status(record, "alpha@1", "issue");
  assertEqual(clockOf(updated), "9007199254740994", "write after 2^53 + 1 exact");
  console.log("[ok] 2^53 + 1 stays exact through import and write");

  // 3. Int64 max - 1: one write reaches max, the next one is refused.
  record = R.import_new(clockSnapshot("9223372036854775806"), "tester");
  assertEqual(errorCode(record), "", "max-1 import");
  assertEqual(clockOf(record), "9223372036854775806", "max-1 kept");
  const tagged = R.add_tag(record, "alpha@1", "温度偏高");
  assertEqual(errorCode(tagged), "", "max-1 add_tag succeeds");
  assertEqual(clockOf(tagged), "9223372036854775807", "write reaches Int64 max");
  assertEqual(errorCode(R.set_status(tagged, "alpha@2", "issue")), "clock_exhausted", "set_status at max refused");
  assertEqual(errorCode(R.rename_item(tagged, "alpha@2", "机柜 03")), "clock_exhausted", "rename at max refused");
  assertEqual(errorCode(R.add_tag(tagged, "alpha@2", "漏电")), "clock_exhausted", "add_tag at max refused");
  assertEqual(errorCode(R.remove_tag(tagged, "alpha@1", "温度偏高")), "clock_exhausted", "remove_tag at max refused");
  assertEqual(R.set_status(tagged, "alpha@1", "pending"), tagged, "no-op stays allowed at max");
  assert(R.export_snapshot(tagged).includes("clock 9223372036854775807\n"), "export works at max");
  console.log("[ok] Int64 max - 1: one write reaches max, later writes refused without wrapping");

  // 4. Int64 max: a legal record reads/exports, every write is refused.
  record = R.import_new(clockSnapshot("9223372036854775807"), "tester");
  assertEqual(errorCode(record), "", "max import");
  assertEqual(clockOf(record), "9223372036854775807", "max kept");
  assertEqual(viewHeader(R.view(record, "all"))[2], "3", "max record readable");
  assertEqual(errorCode(R.set_status(record, "alpha@1", "issue")), "clock_exhausted", "set_status at max");
  assertEqual(errorCode(R.rename_item(record, "alpha@1", "新名称")), "clock_exhausted", "rename at max");
  assertEqual(errorCode(R.add_tag(record, "alpha@1", "温度偏高")), "clock_exhausted", "add_tag at max");
  assertEqual(clockOf(record), "9223372036854775807", "max record untouched");
  assert(R.export_snapshot(record).includes("clock 9223372036854775807\n"), "max record exportable");
  console.log("[ok] Int64 max: readable and exportable, writes refused");

  // 5. Max + 1, 2^64 + 1, negative, overlong and non-numeric clocks are refused
  //    on every import/preview path; the existing record stays untouched.
  const local = R.new_round("alpha", "round-demo", "东门\n机柜\n备用电源");
  for (const bad of [
    "9223372036854775808",
    "18446744073709551617",
    "-1",
    "-9223372036854775808",
    "999999999999999999999999999999999999999999",
    "12a",
    "",
  ]) {
    const snap = clockSnapshot(bad);
    assertEqual(errorCode(R.preview_new(snap, "tester")), "invalid_number", "preview_new clock " + bad);
    assertEqual(errorCode(R.import_new(snap, "tester")), "invalid_number", "import_new clock " + bad);
    assertEqual(errorCode(R.preview_import(local, snap)), "invalid_number", "preview_import clock " + bad);
    assertEqual(errorCode(R.apply_import(local, snap)), "invalid_number", "apply_import clock " + bad);
  }
  assertEqual(clockOf(local), "3", "existing record unchanged after refused imports");
  const beta = R.import_new(clockSnapshot("3"), "beta");
  const betaSnap = R.export_snapshot(R.set_status(beta, "alpha@2", "issue"));
  assert(R.preview_import(local, betaSnap).startsWith("PREVIEW\t0\t1\t3\t1\t1\t2"), "valid merge preview");
  const merged = R.apply_import(local, betaSnap);
  assertEqual(errorCode(merged), "", "valid merge still works");
  assertEqual(R.view(merged, "all").split("\n")[0].split("\t")[3], "1", "valid merge applied");
  console.log("[ok] max + 1, 2^64 + 1, negative, overlong clocks refused; existing record merges normally");

  // 6. Field stamps, tag counts, del and compact sequence numbers are checked.
  const badSnapshots = [
    ["title stamp max+1", rewriteLine(SAMPLE, "title 1 0 alpha 东门", "title 9223372036854775808 0 alpha 东门")],
    ["title stamp 2^64+1", rewriteLine(SAMPLE, "title 1 0 alpha 东门", "title 18446744073709551617 0 alpha 东门")],
    ["title stamp negative", rewriteLine(SAMPLE, "title 1 0 alpha 东门", "title -1 0 alpha 东门")],
    ["title counter negative", rewriteLine(SAMPLE, "title 1 0 alpha 东门", "title 1 -1 alpha 东门")],
    ["column stamp max+1", rewriteLine(SAMPLE, "column 1 0 alpha pending", "column 9223372036854775808 0 alpha pending")],
    ["column stamp negative", rewriteLine(SAMPLE, "column 1 0 alpha pending", "column -1 0 alpha pending")],
    ["tagcount negative", withTagcount("-1")],
    ["tagcount max+1", withTagcount("9223372036854775808")],
    ["tagcount 2^64+1", withTagcount("18446744073709551617")],
    ["tagcount overlong", withTagcount("999999999999999999999999999999999999999999")],
    ["compact seq negative", v2Snapshot("-1", "5")],
    ["compact seq max+1", v2Snapshot("9223372036854775808", "5")],
    ["del seq negative", v2Snapshot("5", "-1")],
    ["del seq max+1", v2Snapshot("5", "9223372036854775808")],
    ["del seq 2^64+1", v2Snapshot("5", "18446744073709551617")],
  ];
  for (const [label, snap] of badSnapshots) {
    assertEqual(errorCode(R.preview_new(snap, "tester")), "invalid_number", label + " preview_new");
    assertEqual(errorCode(R.import_new(snap, "tester")), "invalid_number", label + " import_new");
    assertEqual(errorCode(R.preview_import(local, snap)), "invalid_number", label + " preview_import");
    assertEqual(errorCode(R.apply_import(local, snap)), "invalid_number", label + " apply_import");
  }
  let v2 = R.import_new(v2Snapshot("2", "5"), "tester");
  assertEqual(errorCode(v2), "", "valid v2 snapshot imports");
  assert(v2.startsWith("moonbit-crdt-board-local\nversion 2\nwriter tester\nclock 5\ncompact alpha 2\nsnapshot\n"), "v2 local record");
  assertEqual(viewHeader(R.view(v2, "all"))[2], "1", "v2 snapshot tombstone hides the deleted card");
  assertEqual(errorCode(R.view(rewriteLine(v2, "compact alpha 2", "compact alpha -1"), "all")), "invalid_record", "v2 local compact negative");
  assertEqual(errorCode(R.view(rewriteLine(v2, "compact alpha 2", "compact alpha 9223372036854775808"), "all")), "invalid_record", "v2 local compact max+1");
  console.log("[ok] field stamps, tag counts, del and compact sequence numbers checked");

  // 7. Tag counter at its maximum refuses add_tag, other writes still work.
  let atMax = R.import_new(withTagcount("9223372036854775807"), "tester");
  assertEqual(errorCode(atMax), "", "tagcount max imports");
  assertEqual(errorCode(R.add_tag(atMax, "alpha@1", "温度偏高")), "counter_exhausted", "add_tag at counter max");
  assertEqual(clockOf(atMax), "3", "refused add_tag changes nothing");
  let moved = R.set_status(atMax, "alpha@1", "issue");
  assertEqual(errorCode(moved), "", "set_status still works at counter max");
  assertEqual(clockOf(moved), "4", "set_status at counter max advances clock");
  let near = R.import_new(withTagcount("9223372036854775806"), "tester");
  let taggedOnce = R.add_tag(near, "alpha@1", "温度偏高");
  assertEqual(errorCode(taggedOnce), "", "add_tag at counter max-1");
  assert(R.view(taggedOnce, "all").includes("温度偏高"), "first tag stored");
  assertEqual(errorCode(R.add_tag(taggedOnce, "alpha@1", "漏电")), "counter_exhausted", "second add_tag refused");
  assert(!R.view(taggedOnce, "all").includes("漏电"), "second tag not stored");
  console.log("[ok] tag counter at max refuses add_tag; clock still works");

  // 8. Damaged local records are rejected everywhere and never rewritten.
  const damaged = rewriteLine(local, "clock 3", "clock 9223372036854775808");
  assertEqual(errorCode(R.view(damaged, "all")), "invalid_record", "damaged view");
  assertEqual(errorCode(R.set_status(damaged, "alpha@1", "issue")), "invalid_record", "damaged set_status");
  assertEqual(errorCode(R.rename_item(damaged, "alpha@1", "改名")), "invalid_record", "damaged rename_item");
  assertEqual(errorCode(R.add_tag(damaged, "alpha@1", "标签")), "invalid_record", "damaged add_tag");
  assertEqual(errorCode(R.remove_tag(damaged, "alpha@1", "标签")), "invalid_record", "damaged remove_tag");
  assertEqual(errorCode(R.export_snapshot(damaged)), "invalid_record", "damaged export_snapshot");
  assertEqual(errorCode(R.preview_import(damaged, betaSnap)), "invalid_record", "damaged preview_import");
  assertEqual(errorCode(R.apply_import(damaged, betaSnap)), "invalid_record", "damaged apply_import");
  const negativeLocal = rewriteLine(local, "clock 3", "clock -1");
  assertEqual(errorCode(R.view(negativeLocal, "all")), "invalid_record", "negative local clock rejected");
  const corrupt = rewriteLine(local, "moonbit-crdt-board-local", "not a record");
  assertEqual(errorCode(R.view(corrupt, "all")), "invalid_record", "corrupt local record rejected");
  console.log("[ok] damaged local records rejected by every path");

  // 9. Fixed 0.1.0 samples, multi-device edits and delete-wins semantics.
  const oldView = R.view(OLD_LOCAL, "all");
  assertEqual(viewHeader(oldView)[1], "round-upgrade", "0.1.0 local record readable");
  assertEqual(rowOf(oldView, "alpha@2")[3], "机柜 03", "0.1.0 title kept");
  const oldImport = R.import_new(OLD_SNAPSHOT, "tester");
  assertEqual(errorCode(oldImport), "", "0.1.0 snapshot imports");
  assertEqual(rowOf(R.view(oldImport, "all"), "alpha@2")[3], "机柜 03", "0.1.0 snapshot title kept");
  const a = R.new_round("alpha", "round-demo", "东门\n机柜\n备用电源");
  const b = R.import_new(R.export_snapshot(a), "beta");
  const aRenamed = R.rename_item(a, "alpha@2", "机柜 03");
  const bEdited = R.add_tag(R.set_status(b, "alpha@2", "issue"), "alpha@2", "温度偏高");
  const mergedA = R.apply_import(aRenamed, R.export_snapshot(bEdited));
  const rack = rowOf(R.view(mergedA, "all"), "alpha@2");
  assertEqual(rack[3], "机柜 03", "A rename kept");
  assertEqual(rack[2], "issue", "B status kept");
  assert(rack.includes("温度偏高"), "B tag kept");
  const deletedSnapshot = rewriteLine(R.export_snapshot(mergedA), "end", "del alpha@1\nend");
  assert(R.preview_import(mergedA, deletedSnapshot).startsWith("PREVIEW\t0\t0\t2\t1\t1\t1"), "delete preview");
  const afterDelete = R.apply_import(mergedA, deletedSnapshot);
  assertEqual(errorCode(afterDelete), "", "delete merge");
  assertEqual(viewHeader(R.view(afterDelete, "all"))[2], "2", "deleted card hidden");
  const mergedBack = R.apply_import(afterDelete, R.export_snapshot(bEdited));
  const backView = R.view(mergedBack, "all");
  assertEqual(viewHeader(backView)[2], "2", "older snapshot cannot revive the deleted card");
  assertEqual(rowOf(backView, "alpha@2")[3], "机柜 03", "other edits survive the delete");
  console.log("[ok] 0.1.0 fixtures, multi-device edits and delete-wins");

  console.log("[ok] integer regression passed (" + checks + " checks)");
} catch (error) {
  console.error("[fail] integer regression:", error && error.message ? error.message : error);
  process.exit(1);
}
