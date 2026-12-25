// R06-C: integer safety at the 巡记 application boundary.
//
// The published kkkkikun/moonbit-crdt@0.2.0 decoder accumulates digits without
// a range check and wraps the logical clock at Int64 max.  The domain checks
// every integer field of handover snapshots and local records (clock,
// sequence numbers, field stamps, tag counters and the writer progress) before
// it calls the library, and refuses writes that would need a number beyond
// Int64 max.  These tests cover the normal sample, both sides of the Int64
// boundary, malformed numbers on every path, damaged local records, the fixed
// 0.1.0 fixtures, multi-device edits and delete-wins.

const R06C_SAMPLE : String = "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 3\ncard alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\ncard alpha@2\ntitle 2 0 alpha 机柜\ncolumn 2 0 alpha pending\ncard alpha@3\ntitle 3 0 alpha 备用电源\ncolumn 3 0 alpha pending\nend\n"

///|
fn r06c_lines(text : String) -> Array[String] {
  let out : Array[String] = []
  for line in text.split("\n").iter() {
    out.push(line.to_owned())
  }
  out
}

///|
fn r06c_rewrite_line(text : String, old : String, new : String) -> String {
  let buf = StringBuilder()
  let mut first = true
  for line in r06c_lines(text).iter() {
    if first {
      first = false
    } else {
      buf.write_char('\n')
    }
    if line == old {
      buf.write_string(new)
    } else {
      buf.write_string(line)
    }
  }
  buf.to_string()
}

///|
fn r06c_clock_snapshot(clock : String) -> String {
  r06c_rewrite_line(R06C_SAMPLE, "clock 3", "clock " + clock)
}

///|
fn r06c_card_with_tagcount(n : String) -> String {
  "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 3\ncard alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\ntagcount tester " +
  n + "\nend\n"
}

///|
fn r06c_v2_snapshot(compact_seq : String, del_seq : String) -> String {
  "moonbit-crdt-board-snapshot\nversion 2\ndoc round-v2\nclock 5\ncompact alpha " +
  compact_seq + "\ndel alpha@2 alpha " + del_seq +
  "\ncard alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\ncard alpha@2\ntitle 2 0 alpha 机柜\ncolumn 2 0 alpha pending\nend\n"
}

///|
fn r06c_record_clock(record : String) -> String {
  let line = r06c_lines(record)[3]
  let fields : Array[String] = []
  for part in line.split(" ").iter() {
    fields.push(part.to_owned())
  }
  fields[1]
}

///|
fn r06c_error_code(text : String) -> String {
  if !text.has_prefix("ERR\t") {
    return ""
  }
  let fields : Array[String] = []
  for part in text.split("\t").iter() {
    fields.push(part.to_owned())
  }
  fields[1]
}

///|
test "R06-C: normal sample imports at clock 3 and writes at clock 4" {
  let preview = @moonbit-rounds.preview_new(R06C_SAMPLE, "tester")
  assert_true(preview.has_prefix("PREVIEW\t3\t0\t3\t0\t0\t3"))
  let record = @moonbit-rounds.import_new(R06C_SAMPLE, "tester")
  assert_eq(r06c_error_code(record), "")
  assert_eq(r06c_record_clock(record), "3")
  let updated = @moonbit-rounds.set_status(record, "alpha@1", "issue")
  assert_eq(r06c_error_code(updated), "")
  assert_eq(r06c_record_clock(updated), "4")
  let header = header_of(@moonbit-rounds.view(updated, "all"))
  assert_eq(header[3], "1")
  assert_eq(header[4], "1")
  assert_eq(find_item_row(items_of(@moonbit-rounds.view(updated, "all")), "alpha@1")[2], "issue")
  let exported = @moonbit-rounds.export_snapshot(updated)
  assert_true(
    exported.has_prefix(
      "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 4\n",
    ),
  )
}

///|
test "R06-C: numbers above 2^53 stay exact and max-1 allows one write" {
  // 2^53 + 1 has no exact JS Number; it must survive unchanged through the
  // whole boundary (no silent rounding through Number).
  let exact = @moonbit-rounds.import_new(
    r06c_clock_snapshot("9007199254740993"),
    "tester",
  )
  assert_eq(r06c_error_code(exact), "")
  assert_eq(r06c_record_clock(exact), "9007199254740993")
  let exact_next = @moonbit-rounds.set_status(exact, "alpha@1", "issue")
  assert_eq(r06c_error_code(exact_next), "")
  assert_eq(r06c_record_clock(exact_next), "9007199254740994")
  // Int64 max - 1: one write reaches the maximum, every later write is
  // refused without wrapping.
  let snap = r06c_clock_snapshot("9223372036854775806")
  assert_true(@moonbit-rounds.preview_new(snap, "tester").has_prefix("PREVIEW\t3\t0\t"))
  let record = @moonbit-rounds.import_new(snap, "tester")
  assert_eq(r06c_record_clock(record), "9223372036854775806")
  let tagged = @moonbit-rounds.add_tag(record, "alpha@1", "温度偏高")
  assert_eq(r06c_error_code(tagged), "")
  assert_eq(r06c_record_clock(tagged), "9223372036854775807")
  assert_eq(
    r06c_error_code(@moonbit-rounds.set_status(tagged, "alpha@2", "issue")),
    "clock_exhausted",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.rename_item(tagged, "alpha@2", "机柜 03")),
    "clock_exhausted",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.add_tag(tagged, "alpha@2", "漏电")),
    "clock_exhausted",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.remove_tag(tagged, "alpha@1", "温度偏高")),
    "clock_exhausted",
  )
  // A no-op is not a write.
  assert_eq(@moonbit-rounds.set_status(tagged, "alpha@1", "pending"), tagged)
  // Reading and exporting still work at the maximum clock.
  assert_eq(header_of(@moonbit-rounds.view(tagged, "all"))[7], "tester")
  let exported = @moonbit-rounds.export_snapshot(tagged)
  assert_true(
    exported.has_prefix(
      "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 9223372036854775807\n",
    ),
  )
  assert_true(@moonbit-rounds.preview_new(exported, "other").has_prefix("PREVIEW\t3\t0\t"))
}

///|
test "R06-C: a legal record at Int64 max reads and exports, writes refused" {
  let snap = r06c_clock_snapshot("9223372036854775807")
  assert_true(@moonbit-rounds.preview_new(snap, "tester").has_prefix("PREVIEW\t3\t0\t3\t0\t0\t3"))
  let record = @moonbit-rounds.import_new(snap, "tester")
  assert_eq(r06c_error_code(record), "")
  assert_eq(r06c_record_clock(record), "9223372036854775807")
  let view = @moonbit-rounds.view(record, "all")
  assert_eq(header_of(view)[2], "3")
  assert_eq(header_of(view)[3], "0")
  assert_eq(
    r06c_error_code(@moonbit-rounds.set_status(record, "alpha@1", "issue")),
    "clock_exhausted",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.rename_item(record, "alpha@1", "新名称")),
    "clock_exhausted",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.add_tag(record, "alpha@1", "温度偏高")),
    "clock_exhausted",
  )
  let exported = @moonbit-rounds.export_snapshot(record)
  assert_true(
    exported.has_prefix(
      "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 9223372036854775807\n",
    ),
  )
  // Nothing was overwritten by the refused writes.
  assert_eq(r06c_record_clock(record), "9223372036854775807")
  assert_eq(header_of(@moonbit-rounds.view(record, "all"))[3], "0")
}

///|
test "R06-C: out-of-range and negative clocks are rejected at every import path" {
  let existing = @moonbit-rounds.new_round("alpha", "round-demo", "东门\n机柜\n备用电源")
  assert_eq(r06c_record_clock(existing), "3")
  for bad in [
    "9223372036854775808",
    "18446744073709551617",
    "-1",
    "-9223372036854775808",
    "999999999999999999999999999999999999999999",
    "12a",
    "",
  ].iter() {
    let snap = r06c_clock_snapshot(bad)
    assert_eq(r06c_error_code(@moonbit-rounds.preview_new(snap, "tester")), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.import_new(snap, "tester")), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.preview_import(existing, snap)), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.apply_import(existing, snap)), "invalid_number")
  }
  // The existing record is unchanged and a valid handover still merges.
  assert_eq(r06c_record_clock(existing), "3")
  let beta = @moonbit-rounds.import_new(r06c_clock_snapshot("3"), "beta")
  let beta_issue = @moonbit-rounds.set_status(beta, "alpha@2", "issue")
  let beta_snap = @moonbit-rounds.export_snapshot(beta_issue)
  assert_true(
    @moonbit-rounds.preview_import(existing, beta_snap).has_prefix("PREVIEW\t0\t1\t3\t1\t1\t2"),
  )
  let merged = @moonbit-rounds.apply_import(existing, beta_snap)
  assert_eq(r06c_error_code(merged), "")
  assert_eq(find_item_row(items_of(@moonbit-rounds.view(merged, "all")), "alpha@2")[2], "issue")
  // A damaged local record is rejected by every domain entry point.
  let damaged = r06c_rewrite_line(existing, "clock 3", "clock 9223372036854775808")
  assert_eq(r06c_error_code(@moonbit-rounds.view(damaged, "all")), "invalid_record")
  assert_eq(
    r06c_error_code(@moonbit-rounds.set_status(damaged, "alpha@1", "issue")),
    "invalid_record",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.rename_item(damaged, "alpha@1", "改名")),
    "invalid_record",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.add_tag(damaged, "alpha@1", "标签")),
    "invalid_record",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.remove_tag(damaged, "alpha@1", "标签")),
    "invalid_record",
  )
  assert_eq(r06c_error_code(@moonbit-rounds.export_snapshot(damaged)), "invalid_record")
  assert_eq(
    r06c_error_code(@moonbit-rounds.preview_import(damaged, beta_snap)),
    "invalid_record",
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.apply_import(damaged, beta_snap)),
    "invalid_record",
  )
  let negative = r06c_rewrite_line(existing, "clock 3", "clock -1")
  assert_eq(r06c_error_code(@moonbit-rounds.view(negative, "all")), "invalid_record")
  let corrupt = r06c_rewrite_line(existing, "moonbit-crdt-board-local", "not a record")
  assert_eq(r06c_error_code(@moonbit-rounds.view(corrupt, "all")), "invalid_record")
}

///|
test "R06-C: field stamps, tag counts, del and compact sequence numbers are checked" {
  let existing = @moonbit-rounds.new_round("alpha", "round-demo", "东门\n机柜\n备用电源")
  let bad_stamps = [
    r06c_rewrite_line(R06C_SAMPLE, "title 1 0 alpha 东门", "title 9223372036854775808 0 alpha 东门"),
    r06c_rewrite_line(R06C_SAMPLE, "title 1 0 alpha 东门", "title 18446744073709551617 0 alpha 东门"),
    r06c_rewrite_line(R06C_SAMPLE, "title 1 0 alpha 东门", "title -1 0 alpha 东门"),
    r06c_rewrite_line(R06C_SAMPLE, "title 1 0 alpha 东门", "title 1 -1 alpha 东门"),
    r06c_rewrite_line(R06C_SAMPLE, "column 1 0 alpha pending", "column 9223372036854775808 0 alpha pending"),
    r06c_rewrite_line(R06C_SAMPLE, "column 1 0 alpha pending", "column -1 0 alpha pending"),
    r06c_card_with_tagcount("-1"),
    r06c_card_with_tagcount("9223372036854775808"),
    r06c_card_with_tagcount("18446744073709551617"),
    r06c_card_with_tagcount("999999999999999999999999999999999999999999"),
    r06c_v2_snapshot("-1", "5"),
    r06c_v2_snapshot("9223372036854775808", "5"),
    r06c_v2_snapshot("5", "-1"),
    r06c_v2_snapshot("5", "9223372036854775808"),
    r06c_v2_snapshot("5", "18446744073709551617"),
  ]
  for snap in bad_stamps.iter() {
    assert_eq(r06c_error_code(@moonbit-rounds.preview_new(snap, "tester")), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.import_new(snap, "tester")), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.preview_import(existing, snap)), "invalid_number")
    assert_eq(r06c_error_code(@moonbit-rounds.apply_import(existing, snap)), "invalid_number")
  }
  // A valid v2 snapshot (compaction barrier and tombstone writer) is accepted
  // and stays a valid v2 local record.
  let v2 = @moonbit-rounds.import_new(r06c_v2_snapshot("2", "5"), "tester")
  assert_eq(r06c_error_code(v2), "")
  assert_true(
    v2.has_prefix(
      "moonbit-crdt-board-local\nversion 2\nwriter tester\nclock 5\ncompact alpha 2\nsnapshot\n",
    ),
  )
  let v2_view = @moonbit-rounds.view(v2, "all")
  assert_eq(header_of(v2_view)[1], "round-v2")
  assert_eq(header_of(v2_view)[2], "1")
  // Invalid integers in a v2 local record's compact line are rejected.
  let bad_local = r06c_rewrite_line(v2, "compact alpha 2", "compact alpha 9223372036854775808")
  assert_eq(r06c_error_code(@moonbit-rounds.view(bad_local, "all")), "invalid_record")
  let negative_local = r06c_rewrite_line(v2, "compact alpha 2", "compact alpha -1")
  assert_eq(r06c_error_code(@moonbit-rounds.view(negative_local, "all")), "invalid_record")
}

///|
test "R06-C: tag counter at max refuses add_tag, other writes still work" {
  let at_max = @moonbit-rounds.import_new(
    r06c_card_with_tagcount("9223372036854775807"),
    "tester",
  )
  assert_eq(r06c_error_code(at_max), "")
  assert_eq(
    r06c_error_code(@moonbit-rounds.add_tag(at_max, "alpha@1", "温度偏高")),
    "counter_exhausted",
  )
  assert_eq(r06c_record_clock(at_max), "3")
  assert_eq(header_of(@moonbit-rounds.view(at_max, "all"))[7], "tester")
  // Moving a card does not need a tag counter.
  let moved = @moonbit-rounds.set_status(at_max, "alpha@1", "issue")
  assert_eq(r06c_error_code(moved), "")
  assert_eq(r06c_record_clock(moved), "4")
  // max - 1: one tag is allowed, the next one is refused.
  let near = @moonbit-rounds.import_new(
    r06c_card_with_tagcount("9223372036854775806"),
    "tester",
  )
  let tagged = @moonbit-rounds.add_tag(near, "alpha@1", "温度偏高")
  assert_eq(r06c_error_code(tagged), "")
  assert_eq(r06c_record_clock(tagged), "4")
  assert_true(
    row_has_tag(
      find_item_row(items_of(@moonbit-rounds.view(tagged, "all")), "alpha@1"),
      "温度偏高",
    ),
  )
  assert_eq(
    r06c_error_code(@moonbit-rounds.add_tag(tagged, "alpha@1", "漏电")),
    "counter_exhausted",
  )
  assert_true(
    @moonbit-rounds.export_snapshot(tagged).has_prefix(
      "moonbit-crdt-board-snapshot\nversion 1\ndoc round-demo\nclock 4\n",
    ),
  )
}

///|
test "R06-C: 0.1.0 fixtures, multi-device edits and delete-wins stay compatible" {
  // The fixed 0.1.0 local record and snapshot still read and import.
  let old_local = @moonbit-rounds.view(UPGRADE_0_1_0_LOCAL, "all")
  assert_eq(header_of(old_local)[1], "round-upgrade")
  assert_eq(header_of(old_local)[2], "3")
  assert_eq(find_item_row(items_of(old_local), "alpha@2")[3], "机柜 03")
  let old_import = @moonbit-rounds.import_new(UPGRADE_0_1_0_SNAPSHOT, "tester")
  assert_eq(r06c_error_code(old_import), "")
  assert_eq(
    find_item_row(items_of(@moonbit-rounds.view(old_import, "all")), "alpha@2")[3],
    "机柜 03",
  )
  // Two devices edit different fields; both survive the merge.
  let a = @moonbit-rounds.new_round("alpha", "round-demo", "东门\n机柜\n备用电源")
  let b = @moonbit-rounds.import_new(@moonbit-rounds.export_snapshot(a), "beta")
  let a_renamed = @moonbit-rounds.rename_item(a, "alpha@2", "机柜 03")
  let b_issue = @moonbit-rounds.set_status(b, "alpha@2", "issue")
  let b_tagged = @moonbit-rounds.add_tag(b_issue, "alpha@2", "温度偏高")
  let merged_a = @moonbit-rounds.apply_import(
    a_renamed,
    @moonbit-rounds.export_snapshot(b_tagged),
  )
  let rack_a = find_item_row(items_of(@moonbit-rounds.view(merged_a, "all")), "alpha@2")
  assert_eq(rack_a[3], "机柜 03")
  assert_eq(rack_a[2], "issue")
  assert_true(row_has_tag(rack_a, "温度偏高"))
  // A deletion tombstone hides the card and an older snapshot cannot revive it.
  let deleted_snapshot = r06c_rewrite_line(
    @moonbit-rounds.export_snapshot(merged_a),
    "end",
    "del alpha@1\nend",
  )
  assert_true(
    @moonbit-rounds.preview_import(merged_a, deleted_snapshot).has_prefix(
      "PREVIEW\t0\t0\t2\t1\t1\t1",
    ),
  )
  let after_delete = @moonbit-rounds.apply_import(merged_a, deleted_snapshot)
  assert_eq(r06c_error_code(after_delete), "")
  let view_after_delete = @moonbit-rounds.view(after_delete, "all")
  assert_eq(header_of(view_after_delete)[2], "2")
  assert_eq(header_of(view_after_delete)[1], "round-demo")
  let merged_back = @moonbit-rounds.apply_import(
    after_delete,
    @moonbit-rounds.export_snapshot(b_tagged),
  )
  let view_back = @moonbit-rounds.view(merged_back, "all")
  assert_eq(header_of(view_back)[2], "2")
  let rack_back = find_item_row(items_of(view_back), "alpha@2")
  assert_eq(rack_back[3], "机柜 03")
  assert_eq(rack_back[2], "issue")
  assert_true(row_has_tag(rack_back, "温度偏高"))
}
