// Browser bridge: exposes the 巡记 domain functions to web/host.js as
// globalThis.MoonRounds.  All logic lives in the root package and the
// published kkkkikun/moonbit-crdt package.

///|
extern "js" fn register_rounds(
  new_round : (String, String, String) -> String,
  set_status : (String, String, String) -> String,
  rename_item : (String, String, String) -> String,
  add_tag : (String, String, String) -> String,
  remove_tag : (String, String, String) -> String,
  export_snapshot : (String) -> String,
  view : (String, String) -> String,
  preview_import : (String, String) -> String,
  apply_import : (String, String) -> String,
  preview_new : (String, String) -> String,
  import_new : (String, String) -> String,
) -> Unit =
  #| function(newRound, setStatus, renameItem, addTag, removeTag, exportSnapshot, view, previewImport, applyImport, previewNew, importNew) {
  #|   globalThis.MoonRounds = {
  #|     new_round: newRound,
  #|     set_status: setStatus,
  #|     rename_item: renameItem,
  #|     add_tag: addTag,
  #|     remove_tag: removeTag,
  #|     export_snapshot: exportSnapshot,
  #|     view: view,
  #|     preview_import: previewImport,
  #|     apply_import: applyImport,
  #|     preview_new: previewNew,
  #|     import_new: importNew,
  #|   };
  #| }

///|
fn main {
  register_rounds(
    @rounds.new_round,
    @rounds.set_status,
    @rounds.rename_item,
    @rounds.add_tag,
    @rounds.remove_tag,
    @rounds.export_snapshot,
    @rounds.view,
    @rounds.preview_import,
    @rounds.apply_import,
    @rounds.preview_new,
    @rounds.import_new,
  )
}
