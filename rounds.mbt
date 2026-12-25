// 巡记（MoonBit Rounds）domain operations and view projection.
//
// Everything below is built on the public API of the published
// kkkkikun/moonbit-crdt package (0.1.0): the host passes local record text or
// snapshot text in and gets text back, so the browser only owns IndexedDB,
// files and offline asset caching.  No CRDT merge logic is reimplemented here.

const STATUS_PENDING : String = "pending"

const STATUS_OK : String = "ok"

const STATUS_ISSUE : String = "issue"

///|
fn err(code : String, message : String) -> String {
  "ERR\t" + code + "\t" + message
}

///|
fn has_control(text : String) -> Bool {
  for ch in text.iter() {
    if ch == '\t' || ch == '\n' || ch == '\r' {
      return true
    }
  }
  false
}

///|
fn clean_text(raw : String) -> String? {
  let text = raw.trim().to_owned()
  if text == "" || has_control(text) {
    None
  } else {
    Some(text)
  }
}

///|
fn valid_label(raw : String) -> Bool {
  let text = raw.trim().to_owned()
  text != "" && !has_control(text)
}

///|
fn is_status(status : String) -> Bool {
  status == STATUS_PENDING || status == STATUS_OK || status == STATUS_ISSUE
}

///|
fn status_rank(status : String) -> Int {
  if status == STATUS_ISSUE {
    0
  } else if status == STATUS_PENDING {
    1
  } else {
    2
  }
}

///|
fn round_lexical_cmp(a : String, b : String) -> Int32 {
  let ua = a.code_units()
  let ub = b.code_units()
  let limit = if ua.length() < ub.length() {
    ua.length()
  } else {
    ub.length()
  }
  let mut i = 0
  while i < limit {
    if ua[i] < ub[i] {
      return -1
    }
    if ua[i] > ub[i] {
      return 1
    }
    i = i + 1
  }
  if ua.length() < ub.length() {
    -1
  } else if ua.length() > ub.length() {
    1
  } else {
    0
  }
}

///|
/// 异常优先，同组按稳定 ID 排序（插入排序，保持确定性）。
fn sort_cards(cards : Array[@moonbit-crdt.CardView]) -> Array[@moonbit-crdt.CardView] {
  let out : Array[@moonbit-crdt.CardView] = []
  for card in cards.iter() {
    let mut pos = out.length()
    while pos > 0 {
      let prev = out[pos - 1]
      let prev_rank = status_rank(prev.column())
      let rank = status_rank(card.column())
      let after = if rank < prev_rank {
        true
      } else if rank > prev_rank {
        false
      } else {
        round_lexical_cmp(card.id(), prev.id()) < 0
      }
      if !after {
        break
      }
      pos = pos - 1
    }
    out.insert(pos, card)
  }
  out
}

///|
fn sorted_tags(tags : Array[String]) -> Array[String] {
  let out : Array[String] = []
  for tag in tags.iter() {
    let mut pos = out.length()
    while pos > 0 && round_lexical_cmp(tag, out[pos - 1]) < 0 {
      pos = pos - 1
    }
    out.insert(pos, tag)
  }
  out
}

///|
fn tags_key(tags : Array[String]) -> String {
  let sorted = sorted_tags(tags)
  let buf = StringBuilder()
  let mut first = true
  for tag in sorted.iter() {
    if first {
      first = false
    } else {
      buf.write_char('\n')
    }
    buf.write_string(tag)
  }
  buf.to_string()
}

// R06-C: integer safety at the application boundary.
//
// The published kkkkikun/moonbit-crdt@0.2.0 decoder parses every integer
// digit by digit without a range check and lets the logical clock wrap at
// Int64 max.  The domain therefore checks every integer field of the two
// persisted formats it exchanges — clock (snapshot clock hint and local write
// progress), deletion and compaction sequence numbers, title/column field
// stamps and tag counters — before calling the library, and refuses a write
// that would need a number beyond Int64 max.  Only format validation happens
// here; all merge and CRDT semantics stay in the published package.

const INT64_MAX_TEXT : Int64 = 9223372036854775807L

const SNAPSHOT_HEADER : String = "moonbit-crdt-board-snapshot"

const LOCAL_HEADER : String = "moonbit-crdt-board-local"

///|
/// Tri-state result of scanning one persisted format for its integer fields.
priv enum IntegerScan {
  IntegersOk
  IntegersInvalid
  ShapeNotRecognized
}

///|
/// Parses a non-negative decimal integer that fits an Int64 without going
/// through a JS Number: digit by digit, refusing any sign, non-digit or the
/// digit that would carry past 9223372036854775807.
fn parse_nonneg_int64(s : String) -> Int64? {
  let units = s.code_units()
  if units.length() == 0 {
    return None
  }
  let mut value = 0L
  let mut i = 0
  while i < units.length() {
    let d = units[i]
    if d < 48 || d > 57 {
      return None
    }
    let digit = d.to_int64() - 48L
    if value > (INT64_MAX_TEXT - digit) / 10L {
      return None
    }
    value = value * 10L + digit
    i = i + 1
  }
  Some(value)
}

///|
fn is_nonneg_int64(s : String) -> Bool {
  match parse_nonneg_int64(s) {
    Some(_) => true
    None => false
  }
}

///|
fn format_lines(text : String) -> Array[String] {
  let out : Array[String] = []
  for line in text.split("\n").iter() {
    out.push(line.to_owned())
  }
  out
}

///|
fn format_fields(line : String) -> Array[String] {
  let out : Array[String] = []
  for part in line.split(" ").iter() {
    out.push(part.to_owned())
  }
  out
}

///|
fn join_format_lines(lines : Array[String], start : Int, sep : String) -> String {
  let buf = StringBuilder()
  let mut first = true
  let mut i = start
  while i < lines.length() {
    if first {
      first = false
    } else {
      buf.write_string(sep)
    }
    buf.write_string(lines[i])
    i = i + 1
  }
  buf.to_string()
}

///|
/// Scans an exchangeable snapshot following the published 0.2.0 decoder's
/// layout, but accepts only non-negative Int64 numbers (clock, deletion and
/// compaction sequence numbers, title/column stamps and tag counters).  Shape
/// problems are left to the library decoder, which rejects them as malformed;
/// this scanner only reports numbers the library would wrap.
fn scan_snapshot_integers(text : String) -> IntegerScan {
  let lines = format_lines(text)
  if lines.length() < 2 || lines[0] != SNAPSHOT_HEADER {
    return ShapeNotRecognized
  }
  let version_fields = format_fields(lines[1])
  if version_fields.length() != 2 || version_fields[0] != "version" {
    return ShapeNotRecognized
  }
  let v2 = if version_fields[1] == "2" {
    true
  } else if version_fields[1] == "1" {
    false
  } else {
    return ShapeNotRecognized
  }
  if lines.length() < 4 {
    return ShapeNotRecognized
  }
  let doc_fields = format_fields(lines[2])
  if doc_fields.length() != 2 || doc_fields[0] != "doc" {
    return ShapeNotRecognized
  }
  let clock_fields = format_fields(lines[3])
  if clock_fields.length() != 2 || clock_fields[0] != "clock" {
    return ShapeNotRecognized
  }
  if !is_nonneg_int64(clock_fields[1]) {
    return IntegersInvalid
  }
  let mut i = 4
  let mut saw_end = false
  while i < lines.length() {
    let line = lines[i]
    if line.length() == 0 {
      i = i + 1
      continue
    }
    if line == "end" {
      saw_end = true
      i = i + 1
      break
    }
    let fields = format_fields(line)
    if fields.length() == 0 {
      return ShapeNotRecognized
    }
    if fields[0] == "del" {
      if fields.length() != 2 && fields.length() != 4 {
        return ShapeNotRecognized
      }
      if fields.length() == 4 {
        if !v2 {
          return ShapeNotRecognized
        }
        if !is_nonneg_int64(fields[3]) {
          return IntegersInvalid
        }
      }
      i = i + 1
    } else if fields[0] == "compact" {
      if !v2 || fields.length() != 3 {
        return ShapeNotRecognized
      }
      if !is_nonneg_int64(fields[2]) {
        return IntegersInvalid
      }
      i = i + 1
    } else if fields[0] == "card" {
      if fields.length() != 2 {
        return ShapeNotRecognized
      }
      i = i + 1
      if i >= lines.length() {
        return ShapeNotRecognized
      }
      let title_fields = format_fields(lines[i])
      if title_fields.length() != 5 || title_fields[0] != "title" {
        return ShapeNotRecognized
      }
      if !is_nonneg_int64(title_fields[1]) || !is_nonneg_int64(title_fields[2]) {
        return IntegersInvalid
      }
      i = i + 1
      if i >= lines.length() {
        return ShapeNotRecognized
      }
      let column_fields = format_fields(lines[i])
      if column_fields.length() != 5 || column_fields[0] != "column" {
        return ShapeNotRecognized
      }
      if !is_nonneg_int64(column_fields[1]) || !is_nonneg_int64(column_fields[2]) {
        return IntegersInvalid
      }
      i = i + 1
      while i < lines.length() {
        let tag_fields = format_fields(lines[i])
        if tag_fields.length() == 0 ||
          (tag_fields[0] != "taglive" && tag_fields[0] != "tagdead" &&
          tag_fields[0] != "tagcount") {
          break
        }
        if tag_fields[0] == "taglive" || tag_fields[0] == "tagdead" {
          if tag_fields.length() < 3 {
            return ShapeNotRecognized
          }
        } else {
          if tag_fields.length() != 3 {
            return ShapeNotRecognized
          }
          if !is_nonneg_int64(tag_fields[2]) {
            return IntegersInvalid
          }
        }
        i = i + 1
      }
    } else {
      return ShapeNotRecognized
    }
  }
  if !saw_end {
    return ShapeNotRecognized
  }
  while i < lines.length() {
    if lines[i].length() != 0 {
      return ShapeNotRecognized
    }
    i = i + 1
  }
  IntegersOk
}

///|
/// Same check for a local recovery record: the writer clock (write progress),
/// the v2 envelope's compaction sequence numbers and the embedded snapshot.
fn scan_local_record_integers(text : String) -> IntegerScan {
  let lines = format_lines(text)
  if lines.length() < 6 || lines[0] != LOCAL_HEADER {
    return ShapeNotRecognized
  }
  let version_fields = format_fields(lines[1])
  if version_fields.length() != 2 || version_fields[0] != "version" {
    return ShapeNotRecognized
  }
  let v2 = if version_fields[1] == "2" {
    true
  } else if version_fields[1] == "1" {
    false
  } else {
    return ShapeNotRecognized
  }
  let writer_fields = format_fields(lines[2])
  if writer_fields.length() != 2 || writer_fields[0] != "writer" {
    return ShapeNotRecognized
  }
  let clock_fields = format_fields(lines[3])
  if clock_fields.length() != 2 || clock_fields[0] != "clock" {
    return ShapeNotRecognized
  }
  if !is_nonneg_int64(clock_fields[1]) {
    return IntegersInvalid
  }
  let mut snapshot_at = 4
  if v2 {
    while snapshot_at < lines.length() {
      let fields = format_fields(lines[snapshot_at])
      if fields.length() == 3 && fields[0] == "compact" {
        if !is_nonneg_int64(fields[2]) {
          return IntegersInvalid
        }
        snapshot_at = snapshot_at + 1
      } else {
        break
      }
    }
  }
  if snapshot_at >= lines.length() || lines[snapshot_at] != "snapshot" {
    return ShapeNotRecognized
  }
  let embedded = join_format_lines(lines, snapshot_at + 1, "\n")
  scan_snapshot_integers(embedded)
}

///|
fn snapshot_number_check(snapshot : String) -> String? {
  match scan_snapshot_integers(snapshot) {
    IntegersInvalid =>
      Some(err("invalid_number", "file contains a negative or out-of-range number"))
    _ => None
  }
}

///|
fn clock_exhausted_error() -> String {
  err(
    "clock_exhausted",
    "logical clock is at the largest Int64; this device can read and export but cannot write again",
  )
}

///|
fn counter_exhausted_error() -> String {
  err(
    "counter_exhausted",
    "tag counter is at the largest Int64; a tag cannot be added without wrapping",
  )
}

///|
fn session_clock_exhausted(session : @moonbit-crdt.Session) -> Bool {
  session.clock() >= INT64_MAX_TEXT
}

///|
/// Reads this card's tag counter for `writer` from an already validated local
/// record, so `add_tag` can refuse before the library wraps the counter.
fn tag_counter_for(
  record : String,
  card_id : String,
  writer : String,
) -> Int64? {
  let lines = format_lines(record)
  let mut snapshot_at = 4
  while snapshot_at < lines.length() && lines[snapshot_at] != "snapshot" {
    snapshot_at = snapshot_at + 1
  }
  if snapshot_at >= lines.length() {
    return None
  }
  let escaped_id = @moonbit-crdt.escape_field(card_id)
  let escaped_writer = @moonbit-crdt.escape_field(writer)
  let mut inside = false
  let mut i = snapshot_at + 1
  while i < lines.length() {
    let fields = format_fields(lines[i])
    if fields.length() == 2 && fields[0] == "card" {
      inside = fields[1] == escaped_id
    } else if fields.length() == 3 && fields[0] == "tagcount" && inside &&
      fields[1] == escaped_writer {
      return parse_nonneg_int64(fields[2])
    } else if fields.length() == 1 && fields[0] == "end" {
      inside = false
    }
    i = i + 1
  }
  None
}

///|
fn load_session(record : String) -> @moonbit-crdt.Session? {
  match scan_local_record_integers(record) {
    IntegersOk =>
      match @moonbit-crdt.decode_local(record) {
        @moonbit-crdt.LocalResult::Restored(saved) =>
          Some(@moonbit-crdt.Session::restore(saved))
        @moonbit-crdt.LocalResult::LocalFailed(_) => None
      }
    _ => None
  }
}

///|
fn snapshot_error_code(error : @moonbit-crdt.SnapshotError) -> String {
  match error {
    @moonbit-crdt.SnapshotError::WrongDocument(_) => "wrong_document"
    _ => "invalid_file"
  }
}

///|
fn validate_visible(session : @moonbit-crdt.Session) -> String? {
  for card in session.view().cards().iter() {
    if !is_status(card.column()) {
      return Some(err("invalid_status", "only pending, ok and issue are allowed"))
    }
    match clean_text(card.title()) {
      None => return Some(err("invalid_title", "item title cannot be empty"))
      Some(cleaned) =>
        if cleaned != card.title() {
          return Some(err("invalid_title", "item title has leading/trailing space or control characters"))
        }
    }
    for tag in card.tags().iter() {
      match clean_text(tag) {
        None => return Some(err("invalid_tag", "tag cannot be empty"))
        Some(cleaned) =>
          if cleaned != tag {
            return Some(err("invalid_tag", "tag has leading/trailing space or control characters"))
          }
      }
    }
  }
  None
}

///|
fn view_counts(
  cards : Array[@moonbit-crdt.CardView]
) -> (Int, Int, Int, Int) {
  let mut total = 0
  let mut checked = 0
  let mut issues = 0
  let mut pending = 0
  for card in cards.iter() {
    total = total + 1
    let status = card.column()
    if status == STATUS_OK || status == STATUS_ISSUE {
      checked = checked + 1
    }
    if status == STATUS_ISSUE {
      issues = issues + 1
    } else if status == STATUS_PENDING {
      pending = pending + 1
    }
  }
  (total, checked, issues, pending)
}

///|
/// Creates a new inspection sheet with the given writer identity and titles
/// (one title per line in `items_text`), all in the pending state.
pub fn new_round(writer : String, doc_id : String, items_text : String) -> String {
  if !valid_label(writer) {
    return err("invalid_writer", "writer identity is empty or contains control characters")
  }
  if !valid_label(doc_id) {
    return err("invalid_doc", "inspection id is empty or contains control characters")
  }
  let titles : Array[String] = []
  for line in items_text.split("\n").iter() {
    if line.trim() == "" {
      continue
    }
    match clean_text(line.to_owned()) {
      Some(title) => titles.push(title)
      None => return err("invalid_title", "item title cannot be empty")
    }
  }
  if titles.length() == 0 {
    return err("invalid_title", "an inspection needs at least one item")
  }
  let session = @moonbit-crdt.Session::start(
    @moonbit-crdt.Board::new(doc_id.trim().to_owned()),
    @moonbit-crdt.ReplicaIdentity::new(writer.trim().to_owned(), 0L),
  )
  for title in titles.iter() {
    let _ = session.create_card(title, STATUS_PENDING)
  }
  session.save_local()
}

///|
/// Moves one visible item to a known status: pending / ok / issue.
pub fn set_status(record : String, card_id : String, status : String) -> String {
  if !is_status(status) {
    return err("invalid_status", "only pending, ok and issue are allowed")
  }
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match session.view().find(card_id) {
    None => return err("not_found", "item not found")
    Some(card) => if card.column() == status {
      return record
    }
  }
  if session_clock_exhausted(session) {
    return clock_exhausted_error()
  }
  if session.move_card(card_id, status) {
    session.save_local()
  } else {
    err("not_found", "item not found")
  }
}

///|
/// Renames an item (title cannot be empty or contain tabs/newlines).
pub fn rename_item(record : String, card_id : String, title : String) -> String {
  let cleaned = match clean_text(title) {
    Some(v) => v
    None => return err("invalid_title", "item title cannot be empty")
  }
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match session.view().find(card_id) {
    None => return err("not_found", "item not found")
    Some(card) => if card.title() == cleaned {
      return record
    }
  }
  if session_clock_exhausted(session) {
    return clock_exhausted_error()
  }
  if session.rename_card(card_id, cleaned) {
    session.save_local()
  } else {
    err("not_found", "item not found")
  }
}

///|
/// Adds an anomaly description tag to one visible item.
pub fn add_tag(record : String, card_id : String, tag : String) -> String {
  let cleaned = match clean_text(tag) {
    Some(v) => v
    None => return err("invalid_tag", "tag cannot be empty")
  }
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match session.view().find(card_id) {
    None => return err("not_found", "item not found")
    Some(card) => if card.has_tag(cleaned) {
      return record
    }
  }
  match tag_counter_for(record, card_id, session.writer()) {
    Some(counter) => if counter >= INT64_MAX_TEXT {
      return counter_exhausted_error()
    }
    None => ()
  }
  if session_clock_exhausted(session) {
    return clock_exhausted_error()
  }
  if session.add_tag(card_id, cleaned) {
    session.save_local()
  } else {
    err("not_found", "item not found")
  }
}

///|
/// Removes one tag from a visible item.
pub fn remove_tag(record : String, card_id : String, tag : String) -> String {
  let cleaned = match clean_text(tag) {
    Some(v) => v
    None => return err("invalid_tag", "tag cannot be empty")
  }
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match session.view().find(card_id) {
    None => return err("not_found", "item not found")
    Some(card) => if !card.has_tag(cleaned) {
      return record
    }
  }
  if session_clock_exhausted(session) {
    return clock_exhausted_error()
  }
  if session.remove_tag(card_id, cleaned) {
    session.save_local()
  } else {
    err("not_found", "item not found")
  }
}

///|
/// The exchangeable snapshot file text for this local record.
pub fn export_snapshot(record : String) -> String {
  match load_session(record) {
    Some(session) => session.export_snapshot()
    None => err("invalid_record", "local record is not valid")
  }
}

///|
/// View projection: header counts plus filtered, ordered item rows.
///
/// ```
/// ROUND\t<doc>\t<total>\t<checked>\t<issues>\t<pending>\t<filter>\t<writer>
/// ITEM\t<id>\t<status>\t<title>[\t<tag>...]
/// ```
pub fn view(record : String, filter : String) -> String {
  if filter != "all" && filter != "pending" && filter != "issue" &&
    filter != "ok" {
    return err("invalid_filter", "filter must be all, pending, issue or ok")
  }
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  let all_cards = session.view().cards()
  for card in all_cards.iter() {
    if !is_status(card.column()) {
      return err("invalid_status", "only pending, ok and issue are allowed")
    }
  }
  let (total, checked, issues, pending) = view_counts(all_cards)
  let ordered = sort_cards(all_cards)
  let buf = StringBuilder()
  buf.write_string("ROUND\t")
  buf.write_string(session.board().doc_id())
  buf.write_char('\t')
  buf.write_string("\{total}")
  buf.write_char('\t')
  buf.write_string("\{checked}")
  buf.write_char('\t')
  buf.write_string("\{issues}")
  buf.write_char('\t')
  buf.write_string("\{pending}")
  buf.write_char('\t')
  buf.write_string(filter)
  buf.write_char('\t')
  buf.write_string(session.writer())
  for card in ordered.iter() {
    if filter != "all" && card.column() != filter {
      continue
    }
    buf.write_char('\n')
    buf.write_string("ITEM\t")
    buf.write_string(card.id())
    buf.write_char('\t')
    buf.write_string(card.column())
    buf.write_char('\t')
    buf.write_string(card.title())
    for tag in sorted_tags(card.tags()).iter() {
      buf.write_char('\t')
      buf.write_string(tag)
    }
  }
  buf.to_string()
}

///|
fn card_summary_line(prefix : String, card : @moonbit-crdt.CardView) -> String {
  let buf = StringBuilder()
  buf.write_string(prefix)
  buf.write_char('\t')
  buf.write_string(card.id())
  buf.write_char('\t')
  buf.write_string(card.column())
  buf.write_char('\t')
  buf.write_string(card.title())
  for tag in sorted_tags(card.tags()).iter() {
    buf.write_char('\t')
    buf.write_string(tag)
  }
  buf.to_string()
}

///|
fn cards_equal(a : @moonbit-crdt.CardView, b : @moonbit-crdt.CardView) -> Bool {
  a.title() == b.title() && a.column() == b.column() &&
  tags_key(a.tags()) == tags_key(b.tags())
}

///|
/// Previews merging an incoming handover snapshot in a temporary session.
/// Never modifies the local record.  New and changed items are listed using
/// the merged view; same-document files only.
pub fn preview_import(record : String, incoming : String) -> String {
  let local_session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  let temp = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match snapshot_number_check(incoming) {
    Some(message) => return message
    None => ()
  }
  match temp.receive_snapshot(incoming) {
    @moonbit-crdt.ReceiveResult::Rejected(e) =>
      return err(snapshot_error_code(e), "file cannot be merged: " + e.message())
    @moonbit-crdt.ReceiveResult::Merged => ()
  }
  match validate_visible(temp) {
    Some(message) => return message
    None => ()
  }
  let local_cards = local_session.view().cards()
  let merged_cards = sort_cards(temp.view().cards())
  let (total, checked, issues, pending) = view_counts(merged_cards)
  let mut new_count = 0
  let mut changed_count = 0
  let details : Array[String] = []
  for card in merged_cards.iter() {
    let mut found : @moonbit-crdt.CardView? = None
    for existing in local_cards.iter() {
      if existing.id() == card.id() {
        found = Some(existing)
        break
      }
    }
    match found {
      None => {
        new_count = new_count + 1
        details.push(card_summary_line("NEW", card))
      }
      Some(previous) => if !cards_equal(previous, card) {
        changed_count = changed_count + 1
        details.push(card_summary_line("CHANGED", card))
      }
    }
  }
  let buf = StringBuilder()
  buf.write_string("PREVIEW\t")
  buf.write_string("\{new_count}")
  buf.write_char('\t')
  buf.write_string("\{changed_count}")
  buf.write_char('\t')
  buf.write_string("\{total}")
  buf.write_char('\t')
  buf.write_string("\{checked}")
  buf.write_char('\t')
  buf.write_string("\{issues}")
  buf.write_char('\t')
  buf.write_string("\{pending}")
  for line in details.iter() {
    buf.write_char('\n')
    buf.write_string(line)
  }
  buf.to_string()
}

///|
/// Merges an incoming same-document handover snapshot into the local record.
/// The host re-reads the current local record at confirmation time and checks
/// that it still equals the preview baseline before calling this.
pub fn apply_import(record : String, incoming : String) -> String {
  let session = match load_session(record) {
    Some(s) => s
    None => return err("invalid_record", "local record is not valid")
  }
  match snapshot_number_check(incoming) {
    Some(message) => return message
    None => ()
  }
  match session.receive_snapshot(incoming) {
    @moonbit-crdt.ReceiveResult::Rejected(e) =>
      return err(snapshot_error_code(e), "file cannot be merged: " + e.message())
    @moonbit-crdt.ReceiveResult::Merged => ()
  }
  match validate_visible(session) {
    Some(message) => return message
    None => ()
  }
  session.save_local()
}

///|
/// Previews opening a handover snapshot on a device with no local record:
/// every item is new and will be received under the fresh local identity.
pub fn preview_new(snapshot : String, writer : String) -> String {
  if !valid_label(writer) {
    return err("invalid_writer", "writer identity is empty or contains control characters")
  }
  match snapshot_number_check(snapshot) {
    Some(message) => return message
    None => ()
  }
  let board = match @moonbit-crdt.decode_snapshot(snapshot) {
    @moonbit-crdt.SnapshotResult::Decoded(board) => board
    @moonbit-crdt.SnapshotResult::Failed(e) =>
      return err(snapshot_error_code(e), "file cannot be opened: " + e.message())
  }
  if !valid_label(board.doc_id()) {
    return err("invalid_doc", "inspection id is empty or contains control characters")
  }
  let session = @moonbit-crdt.Session::start(
    board,
    @moonbit-crdt.ReplicaIdentity::new(writer.trim().to_owned(), 0L),
  )
  match validate_visible(session) {
    Some(message) => return message
    None => ()
  }
  let cards = sort_cards(session.view().cards())
  let (total, checked, issues, pending) = view_counts(cards)
  let buf = StringBuilder()
  buf.write_string("PREVIEW\t")
  buf.write_string("\{total}")
  buf.write_char('\t')
  buf.write_string("0")
  buf.write_char('\t')
  buf.write_string("\{total}")
  buf.write_char('\t')
  buf.write_string("\{checked}")
  buf.write_char('\t')
  buf.write_string("\{issues}")
  buf.write_char('\t')
  buf.write_string("\{pending}")
  for card in cards.iter() {
    buf.write_char('\n')
    buf.write_string(card_summary_line("NEW", card))
  }
  buf.to_string()
}

///|
/// Starts a brand-new local record on this device from a handover snapshot,
/// using a fresh writer identity (never copying the other device's identity).
pub fn import_new(snapshot : String, writer : String) -> String {
  if !valid_label(writer) {
    return err("invalid_writer", "writer identity is empty or contains control characters")
  }
  match snapshot_number_check(snapshot) {
    Some(message) => return message
    None => ()
  }
  let board = match @moonbit-crdt.decode_snapshot(snapshot) {
    @moonbit-crdt.SnapshotResult::Decoded(board) => board
    @moonbit-crdt.SnapshotResult::Failed(e) =>
      return err(snapshot_error_code(e), "file cannot be opened: " + e.message())
  }
  if !valid_label(board.doc_id()) {
    return err("invalid_doc", "inspection id is empty or contains control characters")
  }
  let session = @moonbit-crdt.Session::start(
    board,
    @moonbit-crdt.ReplicaIdentity::new(writer.trim().to_owned(), 0L),
  )
  match validate_visible(session) {
    Some(message) => return message
    None => ()
  }
  session.save_local()
}
