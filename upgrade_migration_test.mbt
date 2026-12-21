// H07: fixed cross-version migration fixture and test.
//
// The fixture bytes in samples/upgrade/0.1.0/ were generated from the real
// published registry package kkkkikun/moonbit-crdt@0.1.0 by
// tools/make_upgrade_fixtures.sh.  This test runs against whatever public
// kkkkikun/moonbit-crdt version moon.mod currently resolves to:
//   - against 0.1.0 it is a baseline regression;
//   - against the 0.2.0 candidate workspace it is CANDIDATE validation only;
//   - only after 0.2.0 is officially published and moon.mod is updated does
//     the same test become formal published-version upgrade verification.

const UPGRADE_0_1_0_SNAPSHOT : String = "moonbit-crdt-board-snapshot\nversion 1\ndoc round-upgrade\nclock 4\ncard alpha@1\ntitle 1 0 alpha 东门\ncolumn 1 0 alpha pending\ncard alpha@2\ntitle 4 0 alpha 机柜%2003\ncolumn 2 0 alpha pending\ncard alpha@3\ntitle 3 0 alpha 备用电源\ncolumn 3 0 alpha pending\nend\n"

const UPGRADE_0_1_0_LOCAL : String = "moonbit-crdt-board-local\nversion 1\nwriter alpha\nclock 4\nsnapshot\n" + UPGRADE_0_1_0_SNAPSHOT

///|
fn expect_h07_merged_fields(session : @moonbit-crdt.Session) -> Unit raise Error {
  assert_eq(session.view().length(), 6)
  expect_fields(session, "alpha@1", "东门", "pending", "")
  expect_fields(session, "alpha@2", "机柜 03", "issue", "温度偏高")
  expect_fields(session, "alpha@3", "备用电源", "ok", "")
  expect_fields(session, "alpha@7", "新增项", "pending", "")
  expect_fields(session, "alpha@8", "二次重启项", "pending", "")
  expect_fields(session, "beta@5", "乙补充项", "pending", "")
}

///|
test "H07 migration: fixed 0.1.0 artifacts continue, restart and merge" {
  let original = @moonbit-crdt.Session::restore(
    restore_record(UPGRADE_0_1_0_LOCAL),
  )
  assert_eq(original.writer(), "alpha")
  assert_eq(original.clock(), 4L)
  assert_eq(original.board().doc_id(), "round-upgrade")
  assert_eq(original.view().length(), 3)
  expect_fields(original, "alpha@2", "机柜 03", "pending", "")
  // Continue editing the restored 0.1.0 record; operation clock stays continuous.
  assert_true(original.move_card("alpha@2", "issue"))
  assert_eq(original.clock(), 5L)
  assert_true(original.add_tag("alpha@2", "温度偏高"))
  assert_eq(original.clock(), 6L)
  let saved_once = original.save_local()
  let resumed = @moonbit-crdt.Session::restore(restore_record(saved_once))
  assert_eq(resumed.writer(), "alpha")
  assert_eq(resumed.clock(), 6L)
  expect_fields(resumed, "alpha@2", "机柜 03", "issue", "温度偏高")
  let added = resumed.create_card("新增项", "pending")
  assert_eq(added, "alpha@7")
  assert_eq(resumed.clock(), 7L)
  let saved_twice = resumed.save_local()
  let restarted = @moonbit-crdt.Session::restore(restore_record(saved_twice))
  assert_eq(restarted.writer(), "alpha")
  assert_eq(restarted.clock(), 7L)
  let added_later = restarted.create_card("二次重启项", "pending")
  assert_eq(added_later, "alpha@8")
  assert_eq(restarted.clock(), 8L)
  // A second device imports the fixed old 0.1.0 snapshot with a fresh identity.
  let peer = @moonbit-crdt.Session::start(
    decode_board(UPGRADE_0_1_0_SNAPSHOT),
    @moonbit-crdt.ReplicaIdentity::new("beta", 0L),
  )
  assert_eq(peer.writer(), "beta")
  assert_eq(peer.clock(), 4L)
  assert_eq(peer.board().doc_id(), "round-upgrade")
  assert_eq(peer.view().length(), 3)
  expect_fields(peer, "alpha@2", "机柜 03", "pending", "")
  let peer_added = peer.create_card("乙补充项", "pending")
  assert_eq(peer_added, "beta@5")
  assert_eq(peer.clock(), 5L)
  assert_true(peer.move_card("alpha@3", "ok"))
  assert_eq(peer.clock(), 6L)
  // Exchange snapshots in both directions until both replicas converge.
  assert_true(restarted.receive_snapshot(peer.export_snapshot()).is_ok())
  assert_true(peer.receive_snapshot(restarted.export_snapshot()).is_ok())
  assert_true(restarted.receive_snapshot(peer.export_snapshot()).is_ok())
  assert_true(peer.receive_snapshot(restarted.export_snapshot()).is_ok())
  assert_eq(restarted.export_snapshot(), peer.export_snapshot())
  expect_h07_merged_fields(restarted)
  expect_h07_merged_fields(peer)
  // Restart after the merge: saved record keeps identity, fields and clock.
  let merged_saved = restarted.save_local()
  let after_merge_restart = @moonbit-crdt.Session::restore(
    restore_record(merged_saved),
  )
  assert_eq(after_merge_restart.writer(), "alpha")
  assert_eq(after_merge_restart.clock(), 8L)
  expect_h07_merged_fields(after_merge_restart)
  let after_merge_card = after_merge_restart.create_card("合并后重启项", "pending")
  assert_eq(after_merge_card, "alpha@9")
  assert_eq(after_merge_restart.clock(), 9L)
  expect_fields(after_merge_restart, "alpha@9", "合并后重启项", "pending", "")
}
