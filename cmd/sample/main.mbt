// Synthetic sample generator using only the public kkkkikun/moonbit-crdt API.
// Run one variant per invocation and redirect stdout to samples/<name>.rounds.

///|
fn main {
  let args = @env.args()
  let kind = if args.length() > 1 {
    args[1]
  } else {
    "initial"
  }
  if kind == "initial" {
    let session = @moonbit-crdt.Session::start(
      @moonbit-crdt.Board::new("round-demo"),
      @moonbit-crdt.ReplicaIdentity::new("alpha", 0L),
    )
    let _ = session.create_card("东门", "pending")
    let _ = session.create_card("机柜", "pending")
    let _ = session.create_card("备用电源", "pending")
    println(session.export_snapshot().trim_end().to_owned())
  } else if kind == "invalid-status" {
    let board = @moonbit-crdt.Board::new("round-demo").with_card(
      "X@1",
      @moonbit-crdt.Card::new("坏项", "broken", 1L, "X"),
    )
    println(board.encode_snapshot().trim_end().to_owned())
  } else if kind == "empty-title" {
    let board = @moonbit-crdt.Board::new("round-demo").with_card(
      "Y@1",
      @moonbit-crdt.Card::new("", "pending", 1L, "Y"),
    )
    println(board.encode_snapshot().trim_end().to_owned())
  } else {
    println("unknown sample kind: " + kind)
  }
}
