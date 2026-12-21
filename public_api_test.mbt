// R01: exercise the published kkkkikun/moonbit-crdt package through its
// public API only, following the README two-device story before any UI exists.

///|
fn card_has_tag(card : @moonbit-crdt.CardView, tag : String) -> Bool {
  for item in card.tags().iter() {
    if item == tag {
      return true
    }
  }
  false
}

///|
fn restore_record(text : String) -> @moonbit-crdt.LocalRecord {
  match @moonbit-crdt.decode_local(text) {
    @moonbit-crdt.LocalResult::Restored(record) => record
    @moonbit-crdt.LocalResult::LocalFailed(_) => panic()
  }
}

///|
fn decode_board(text : String) -> @moonbit-crdt.Board {
  match @moonbit-crdt.decode_snapshot(text) {
    @moonbit-crdt.SnapshotResult::Decoded(board) => board
    @moonbit-crdt.SnapshotResult::Failed(_) => panic()
  }
}

///|
fn expect_fields(
  session : @moonbit-crdt.Session,
  id : String,
  title : String,
  column : String,
  tag : String,
) -> Unit raise Error {
  match session.view().find(id) {
    Some(card) => {
      assert_eq(card.title(), title)
      assert_eq(card.column(), column)
      if tag != "" && !card_has_tag(card, tag) {
        assert_true(false)
      }
    }
    None => assert_true(false)
  }
}

///|
test "R01: published package two-device offline handover story" {
  let doc = "round-story"
  // 早班 A creates the three-item sheet with its own identity.
  let a = @moonbit-crdt.Session::start(
    @moonbit-crdt.Board::new(doc),
    @moonbit-crdt.ReplicaIdentity::new("alpha", 0L),
  )
  let door = a.create_card("东门", "pending")
  let rack = a.create_card("机柜", "pending")
  let power = a.create_card("备用电源", "pending")
  assert_eq(door, "alpha@1")
  assert_eq(rack, "alpha@2")
  assert_eq(power, "alpha@3")
  let initial_snapshot = a.export_snapshot()
  // Save the local record and restore the same identity/clock.
  let saved_a = a.save_local()
  let restored_a = @moonbit-crdt.Session::restore(restore_record(saved_a))
  assert_eq(restored_a.writer(), "alpha")
  assert_eq(restored_a.clock(), 3L)
  // 乙 imports the snapshot with a brand-new identity (never copies A's local
  // record): writer differs and the next id uses beta's own writer and a
  // clock strictly after the snapshot clock hint.
  let b = @moonbit-crdt.Session::start(
    decode_board(initial_snapshot),
    @moonbit-crdt.ReplicaIdentity::new("beta", 0L),
  )
  assert_true(b.writer() != restored_a.writer())
  assert_eq(b.clock(), 3L)
  let extra_b = b.create_card("临时项", "pending")
  assert_eq(extra_b, "beta@4")
  // Offline edits: A extends the rack name after restoring; B marks the rack
  // abnormal and adds a tag after its own save/restore.
  assert_true(restored_a.rename_card(rack, "机柜 03"))
  assert_true(b.delete_card(extra_b))
  assert_true(b.move_card(rack, "issue"))
  assert_true(b.add_tag(rack, "温度偏高"))
  let saved_b = b.save_local()
  let restored_b = @moonbit-crdt.Session::restore(restore_record(saved_b))
  assert_eq(restored_b.writer(), "beta")
  assert_true(restored_b.clock() > 3L)
  // Bidirectional snapshot exchange.
  let after_a = restored_a.export_snapshot()
  let after_b = restored_b.export_snapshot()
  assert_true(restored_a.receive_snapshot(after_b).is_ok())
  assert_true(restored_b.receive_snapshot(after_a).is_ok())
  expect_fields(restored_a, rack, "机柜 03", "issue", "温度偏高")
  expect_fields(restored_b, rack, "机柜 03", "issue", "温度偏高")
  expect_fields(restored_a, door, "东门", "pending", "")
  expect_fields(restored_b, door, "东门", "pending", "")
  expect_fields(restored_a, power, "备用电源", "pending", "")
  expect_fields(restored_b, power, "备用电源", "pending", "")
  // Successor reviews the rack to normal, exchanges again; both converge.
  assert_true(restored_b.move_card(rack, "ok"))
  assert_true(restored_a.receive_snapshot(restored_b.export_snapshot()).is_ok())
  assert_true(restored_b.receive_snapshot(restored_a.export_snapshot()).is_ok())
  expect_fields(restored_a, rack, "机柜 03", "ok", "温度偏高")
  expect_fields(restored_b, rack, "机柜 03", "ok", "温度偏高")
  let issues_a = restored_a.view().cards().length()
  assert_eq(issues_a, 3)
}

///|
test "R01: restored local identity keeps writing without reusing ids" {
  let session = @moonbit-crdt.Session::start(
    @moonbit-crdt.Board::new("round-id"),
    @moonbit-crdt.ReplicaIdentity::new("dev", 0L),
  )
  let first = session.create_card("东门", "pending")
  assert_eq(first, "dev@1")
  let restored = @moonbit-crdt.Session::restore(
    restore_record(session.save_local()),
  )
  let second = restored.create_card("机柜", "pending")
  assert_eq(second, "dev@2")
  assert_true(second != first)
  assert_eq(restored.view().length(), 2)
}
