// Domain tests for 巡记: public-package usage, validation, view projection,
// preview/import idempotence and stale-file behaviour.

///|
fn round_split_lines(text : String) -> Array[String] {
  let lines : Array[String] = []
  for raw in text.split("\n").iter() {
    if raw != "" {
      lines.push(raw.to_owned())
    }
  }
  lines
}

///|
fn round_fields(line : String) -> Array[String] {
  let out : Array[String] = []
  for part in line.split("\t").iter() {
    out.push(part.to_owned())
  }
  out
}

///|
fn header_of(view_text : String) -> Array[String] raise Error {
  assert_true(!view_text.has_prefix("ERR\t"))
  round_fields(round_split_lines(view_text)[0])
}

///|
fn items_of(view_text : String) -> Array[Array[String]] {
  let rows : Array[Array[String]] = []
  let lines = round_split_lines(view_text)
  let mut i = 1
  while i < lines.length() {
    rows.push(round_fields(lines[i]))
    i = i + 1
  }
  rows
}

///|
fn find_item_row(rows : Array[Array[String]], id : String) -> Array[String] {
  for row in rows.iter() {
    if row.length() > 3 && row[1] == id {
      return row
    }
  }
  panic()
}

///|
fn row_has_tag(row : Array[String], tag : String) -> Bool {
  let mut i = 3
  while i < row.length() {
    if row[i] == tag {
      return true
    }
    i = i + 1
  }
  false
}

///|
fn round_id_by_title(record : String, title : String) -> String {
  for row in items_of(@moonbit-rounds.view(record, "all")).iter() {
    if row[3] == title {
      return row[1]
    }
  }
  panic()
}

///|
test "R01 domain: two-device story through public package records" {
  let record_a = @moonbit-rounds.new_round("alpha", "round-story", "东门\n机柜\n备用电源")
  let header_a = header_of(@moonbit-rounds.view(record_a, "all"))
  assert_eq(header_a[1], "round-story")
  assert_eq(header_a[2], "3")
  assert_eq(header_a[3], "0")
  assert_eq(header_a[4], "0")
  assert_eq(header_a[5], "3")
  assert_eq(header_a[7], "alpha")
  let rack = round_id_by_title(record_a, "机柜")
  assert_eq(rack, "alpha@2")
  // Save / restore the local record: same writer and clock continue.
  let record_a_restored = record_a
  let record_a_renamed = @moonbit-rounds.rename_item(record_a_restored, rack, "机柜 03")
  assert_true(record_a_renamed != record_a)
  assert_eq(
    find_item_row(items_of(@moonbit-rounds.view(record_a_renamed, "all")), rack)[3],
    "机柜 03",
  )
  // Second device imports the snapshot with a new identity, not the record.
  let initial_snapshot = @moonbit-rounds.export_snapshot(record_a)
  assert_true(!initial_snapshot.has_prefix("ERR\t"))
  let record_b = @moonbit-rounds.import_new(initial_snapshot, "beta")
  let header_b = header_of(@moonbit-rounds.view(record_b, "all"))
  assert_eq(header_b[7], "beta")
  assert_eq(header_b[2], "3")
  // B marks the rack abnormal and adds a tag.
  let record_b_issue = @moonbit-rounds.set_status(record_b, rack, "issue")
  let record_b_tagged = @moonbit-rounds.add_tag(record_b_issue, rack, "温度偏高")
  assert_true(record_b_tagged != record_b_issue)
  assert_true(row_has_tag(find_item_row(items_of(@moonbit-rounds.view(record_b_tagged, "all")), rack), "温度偏高"))
  // Bidirectional file exchange.
  let b_snapshot = @moonbit-rounds.export_snapshot(record_b_tagged)
  let preview_a = @moonbit-rounds.preview_import(record_a_renamed, b_snapshot)
  assert_true(preview_a.has_prefix("PREVIEW\t0\t1\t3\t1\t1\t2"))
  let merged_a = @moonbit-rounds.apply_import(record_a_renamed, b_snapshot)
  let a_rows = items_of(@moonbit-rounds.view(merged_a, "all"))
  assert_eq(a_rows.length(), 3)
  // 异常优先：机柜 03 排在待检项前面。
  assert_eq(a_rows[0][1], rack)
  assert_eq(a_rows[0][2], "issue")
  assert_eq(a_rows[0][3], "机柜 03")
  assert_true(row_has_tag(a_rows[0], "温度偏高"))
  assert_eq(a_rows[1][2], "pending")
  assert_eq(a_rows[2][2], "pending")
  let a_header = header_of(@moonbit-rounds.view(merged_a, "all"))
  assert_eq(a_header[2], "3")
  assert_eq(a_header[3], "1")
  assert_eq(a_header[4], "1")
  assert_eq(a_header[5], "2")
  // A's snapshot reaches B (the pre-merge file with the rename).
  let a_snapshot = @moonbit-rounds.export_snapshot(record_a_renamed)
  let merged_b = @moonbit-rounds.apply_import(record_b_tagged, a_snapshot)
  let b_row = find_item_row(items_of(@moonbit-rounds.view(merged_b, "all")), rack)
  assert_eq(b_row[2], "issue")
  assert_eq(b_row[3], "机柜 03")
  assert_true(row_has_tag(b_row, "温度偏高"))
  // Successor reviews to normal and exchanges again.
  let reviewed_b = @moonbit-rounds.set_status(merged_b, rack, "ok")
  let reviewed_snapshot = @moonbit-rounds.export_snapshot(reviewed_b)
  let reviewed_a = @moonbit-rounds.apply_import(merged_a, reviewed_snapshot)
  let final_a = header_of(@moonbit-rounds.view(reviewed_a, "all"))
  assert_eq(final_a[3], "1")
  assert_eq(final_a[4], "0")
  assert_eq(final_a[5], "2")
  let final_b = header_of(@moonbit-rounds.view(reviewed_b, "all"))
  assert_eq(final_b[3], "1")
  assert_eq(final_b[4], "0")
  assert_eq(final_b[5], "2")
  // Duplicate import changes nothing.
  let dup_preview = @moonbit-rounds.preview_import(reviewed_a, reviewed_snapshot)
  assert_true(dup_preview.has_prefix("PREVIEW\t0\t0\t"))
  let dup_a = @moonbit-rounds.apply_import(reviewed_a, reviewed_snapshot)
  assert_eq(dup_a, reviewed_a)
  // A late old file (before review) cannot undo the review.
  let stale_preview = @moonbit-rounds.preview_import(reviewed_a, b_snapshot)
  assert_true(stale_preview.has_prefix("PREVIEW\t0\t0\t"))
  let stale_merged = @moonbit-rounds.apply_import(reviewed_a, b_snapshot)
  assert_eq(find_item_row(items_of(@moonbit-rounds.view(stale_merged, "all")), rack)[2], "ok")
  assert_eq(header_of(@moonbit-rounds.view(stale_merged, "all"))[4], "0")
  assert_eq(header_of(@moonbit-rounds.view(stale_merged, "all"))[2], "3")
}

///|
test "R02 domain: validation, filters, counts and stable ordering" {
  let record = @moonbit-rounds.new_round("dev", "round-view", "东门\n机柜\n备用电源")
  let door = round_id_by_title(record, "东门")
  let rack = round_id_by_title(record, "机柜")
  let power = round_id_by_title(record, "备用电源")
  // Known statuses only; title cannot be empty.
  assert_true(@moonbit-rounds.set_status(record, rack, "broken").has_prefix("ERR\tinvalid_status"))
  assert_true(@moonbit-rounds.rename_item(record, rack, "   ").has_prefix("ERR\tinvalid_title"))
  assert_true(@moonbit-rounds.add_tag(record, rack, "").has_prefix("ERR\tinvalid_tag"))
  assert_true(@moonbit-rounds.rename_item(record, "missing", "X").has_prefix("ERR\tnot_found"))
  // Apply statuses: one issue, one ok, one pending.
  let record = @moonbit-rounds.add_tag(@moonbit-rounds.set_status(record, rack, "issue"), rack, "温度偏高")
  let record = @moonbit-rounds.set_status(record, power, "ok")
  let all = header_of(@moonbit-rounds.view(record, "all"))
  assert_eq(all[2], "3")
  assert_eq(all[3], "2")
  assert_eq(all[4], "1")
  assert_eq(all[5], "1")
  let issue_rows = items_of(@moonbit-rounds.view(record, "issue"))
  assert_eq(issue_rows.length(), 1)
  assert_eq(issue_rows[0][1], rack)
  let pending_rows = items_of(@moonbit-rounds.view(record, "pending"))
  assert_eq(pending_rows.length(), 1)
  assert_eq(pending_rows[0][1], door)
  // Full ordering: issue, then pending, then ok; same group by stable id.
  let all_rows = items_of(@moonbit-rounds.view(record, "all"))
  assert_eq(all_rows[0][1], rack)
  assert_eq(all_rows[1][1], door)
  assert_eq(all_rows[2][1], power)
  // Counts are computed from the current whole view, filter only limits rows.
  let pending_header = header_of(@moonbit-rounds.view(record, "pending"))
  assert_eq(pending_header[2], "3")
  assert_eq(pending_header[3], "2")
  assert_eq(pending_header[4], "1")
  assert_eq(pending_header[5], "1")
  // Invalid record text is rejected.
  assert_true(@moonbit-rounds.view("not a record", "all").has_prefix("ERR\tinvalid_record"))
}

///|
test "R03 domain: import rejects corrupt, wrong-document, unknown-status and empty-title files" {
  let record_a = @moonbit-rounds.new_round("alpha", "round-a", "东门\n机柜\n备用电源")
  let rack = round_id_by_title(record_a, "机柜")
  let record_a = @moonbit-rounds.set_status(record_a, rack, "issue")
  // Corrupt text.
  assert_true(@moonbit-rounds.preview_import(record_a, "not a snapshot").has_prefix("ERR\tinvalid_file"))
  assert_true(@moonbit-rounds.apply_import(record_a, "not a snapshot").has_prefix("ERR\tinvalid_file"))
  // Wrong document.
  let record_c = @moonbit-rounds.new_round("gamma", "round-c", "别处")
  let c_snapshot = @moonbit-rounds.export_snapshot(record_c)
  let wrong = @moonbit-rounds.preview_import(record_a, c_snapshot)
  assert_true(wrong.has_prefix("ERR\twrong_document"))
  assert_true(@moonbit-rounds.apply_import(record_a, c_snapshot).has_prefix("ERR\twrong_document"))
  assert_eq(@moonbit-rounds.view(record_a, "all"), @moonbit-rounds.view(record_a, "all"))
  // Unknown status in a structurally valid same-document snapshot.
  let bad_status_board = @moonbit-crdt.Board::new("round-a").with_card(
    "X@1",
    @moonbit-crdt.Card::new("坏项", "broken", 1L, "X"),
  )
  let bad_status_snapshot = bad_status_board.encode_snapshot()
  let bad_status = @moonbit-rounds.preview_import(record_a, bad_status_snapshot)
  assert_true(bad_status.has_prefix("ERR\tinvalid_status"))
  assert_true(@moonbit-rounds.apply_import(record_a, bad_status_snapshot).has_prefix("ERR\tinvalid_status"))
  // Empty title in a structurally valid same-document snapshot.
  let bad_title_board = @moonbit-crdt.Board::new("round-a").with_card(
    "Y@1",
    @moonbit-crdt.Card::new("", "pending", 1L, "Y"),
  )
  let bad_title_snapshot = bad_title_board.encode_snapshot()
  assert_true(@moonbit-rounds.preview_import(record_a, bad_title_snapshot).has_prefix("ERR\tinvalid_title"))
  assert_true(@moonbit-rounds.apply_import(record_a, bad_title_snapshot).has_prefix("ERR\tinvalid_title"))
  // Validation failures leave the local record text untouched.
  let before = header_of(@moonbit-rounds.view(record_a, "all"))
  let _ = @moonbit-rounds.apply_import(record_a, bad_status_snapshot)
  let _ = @moonbit-rounds.apply_import(record_a, bad_title_snapshot)
  let _ = @moonbit-rounds.apply_import(record_a, c_snapshot)
  assert_eq(header_of(@moonbit-rounds.view(record_a, "all")), before)
  // Fresh-import preview uses the caller's new identity and rejects corrupt files.
  let fresh_preview = @moonbit-rounds.preview_new(@moonbit-rounds.export_snapshot(record_c), "beta")
  assert_true(fresh_preview.has_prefix("PREVIEW\t1\t0\t1\t0\t0\t1"))
  assert_true(fresh_preview.contains("NEW\t"))
  assert_true(@moonbit-rounds.preview_new("not a snapshot", "beta").has_prefix("ERR\tinvalid_file"))
  assert_true(@moonbit-rounds.import_new("not a snapshot", "beta").has_prefix("ERR\tinvalid_file"))
  let fresh_record = @moonbit-rounds.import_new(@moonbit-rounds.export_snapshot(record_c), "beta")
  assert_eq(header_of(@moonbit-rounds.view(fresh_record, "all"))[7], "beta")
  assert_true(header_of(@moonbit-rounds.view(fresh_record, "all"))[7] != "gamma")
}

///|
test "R03 domain: same-field concurrent rename converges; different fields both survive" {
  let record_a = @moonbit-rounds.new_round("alpha", "round-conflict", "东门\n机柜\n备用电源")
  let rack = round_id_by_title(record_a, "机柜")
  let initial = @moonbit-rounds.export_snapshot(record_a)
  let record_b = @moonbit-rounds.import_new(initial, "beta")
  // Different fields on one card: A renames, B marks abnormal and tags.
  let a_edited = @moonbit-rounds.rename_item(record_a, rack, "机柜 03")
  let b_edited = @moonbit-rounds.add_tag(@moonbit-rounds.set_status(record_b, rack, "issue"), rack, "温度偏高")
  let a_merged = @moonbit-rounds.apply_import(a_edited, @moonbit-rounds.export_snapshot(b_edited))
  let b_merged = @moonbit-rounds.apply_import(b_edited, @moonbit-rounds.export_snapshot(a_edited))
  let a_row = find_item_row(items_of(@moonbit-rounds.view(a_merged, "all")), rack)
  let b_row = find_item_row(items_of(@moonbit-rounds.view(b_merged, "all")), rack)
  assert_eq(a_row[3], "机柜 03")
  assert_eq(b_row[3], "机柜 03")
  assert_eq(a_row[2], "issue")
  assert_eq(b_row[2], "issue")
  assert_true(row_has_tag(a_row, "温度偏高"))
  assert_true(row_has_tag(b_row, "温度偏高"))
  // Same field concurrently: both sides converge to the library's ruling,
  // although one side's rename is not kept.
  let a_same = @moonbit-rounds.rename_item(record_a, rack, "机柜 03")
  let b_same = @moonbit-rounds.rename_item(record_b, rack, "机柜 04")
  let a_same_merged = @moonbit-rounds.apply_import(@moonbit-rounds.rename_item(record_a, rack, "机柜 03"), @moonbit-rounds.export_snapshot(b_same))
  let b_same_merged = @moonbit-rounds.apply_import(b_same, @moonbit-rounds.export_snapshot(a_same))
  let title_a = find_item_row(items_of(@moonbit-rounds.view(a_same_merged, "all")), rack)[3]
  let title_b = find_item_row(items_of(@moonbit-rounds.view(b_same_merged, "all")), rack)[3]
  assert_eq(title_a, title_b)
  assert_true(title_a == "机柜 03" || title_a == "机柜 04")
  // The earlier different-field merge is unchanged by re-importing.
  let dup = @moonbit-rounds.apply_import(a_merged, @moonbit-rounds.export_snapshot(b_edited))
  assert_eq(@moonbit-rounds.view(dup, "all"), @moonbit-rounds.view(a_merged, "all"))
}
