function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
var _M0FPB21int64__to__string__js = (num, radix) => BigInt.asIntN(64, num).toString(radix);
function _M0TPB4IterGUsRPB5ArrayGsEEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPB5ArrayGsEE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPB5ArrayGsEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGslE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt4CardE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsUllssEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPB5ArrayGsEEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(param0, param1, param2) {
  this.elems = param0;
  this.counters = param1;
  this.tombstones = param2;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUslEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(param0) {
  this.entries = param0;
}
function _M0TPB9ArrayViewGUsUllssEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGlE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28kkkkikun14moonbit_2dcrdt5Board(param0, param1, param2, param3, param4) {
  this.doc_id = param0;
  this.clock_hint = param1;
  this.cards = param2;
  this.deleted = param3;
  this.compact = param4;
}
function _M0TP28kkkkikun14moonbit_2dcrdt9Tombstone(param0, param1) {
  this.writer = param0;
  this.seq = param1;
}
function _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult7Decoded(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult7Decoded.prototype.$tag = 0;
function _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed.prototype.$tag = 1;
function _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError11NotSnapshot() {}
_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError11NotSnapshot.prototype.$tag = 0;
var _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError11NotSnapshot__ = new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError11NotSnapshot();
function _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14UnknownVersion(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14UnknownVersion.prototype.$tag = 1;
function _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated() {}
_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated.prototype.$tag = 2;
var _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__ = new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated();
function _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError13WrongDocument(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError13WrongDocument.prototype.$tag = 3;
function _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14NotLocalRecord() {}
_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14NotLocalRecord.prototype.$tag = 4;
var _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14NotLocalRecord__ = new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14NotLocalRecord();
function _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt4CardEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt9TombstoneEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUsRPB5ArrayGsEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUslEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28kkkkikun14moonbit_2dcrdt4Card(param0, param1, param2) {
  this.title = param0;
  this.column = param1;
  this.tags = param2;
}
function _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult8Restored(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult8Restored.prototype.$tag = 0;
function _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed.prototype.$tag = 1;
function _M0TP28kkkkikun14moonbit_2dcrdt11LocalRecord(param0, param1, param2) {
  this.writer = param0;
  this.clock = param1;
  this.board = param2;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt8CardViewE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP28kkkkikun14moonbit_2dcrdt8CardView(param0, param1, param2, param3) {
  this.id = param0;
  this.title = param1;
  this.column = param2;
  this.tags = param3;
}
function _M0TP28kkkkikun14moonbit_2dcrdt9BoardView(param0) {
  this.cards = param0;
}
function _M0TP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity(param0, param1) {
  this.writer = param0;
  this.clock = param1;
}
function _M0TP28kkkkikun14moonbit_2dcrdt6Change(param0, param1, param2) {
  this.seq = param0;
  this.card_id = param1;
  this.card = param2;
}
function _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt6ChangeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged() {}
_M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged.prototype.$tag = 0;
var _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged__ = new _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged();
function _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult8Rejected(param0) {
  this._0 = param0;
}
_M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult8Rejected.prototype.$tag = 1;
function _M0TP28kkkkikun14moonbit_2dcrdt7Session(param0, param1, param2, param3, param4, param5, param6) {
  this.board = param0;
  this.writer = param1;
  this.clock = param2;
  this.history = param3;
  this.seen = param4;
  this.reset_dropped = param5;
  this.history_floor = param6;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORP28kkkkikun14moonbit_2dcrdt8CardViewE(param0) {
  this.val = param0;
}
var _M0FP48kkkkikun16moonbit_2drounds3cmd3web16register__rounds = function(newRound, setStatus, renameItem, addTag, removeTag, exportSnapshot, view, previewImport, applyImport, previewNew, importNew) {
   globalThis.MoonRounds = {
     new_round: newRound,
     set_status: setStatus,
     rename_item: renameItem,
     add_tag: addTag,
     remove_tag: removeTag,
     export_snapshot: exportSnapshot,
     view: view,
     preview_import: previewImport,
     apply_import: applyImport,
     preview_new: previewNew,
     import_new: importNew,
   };
 };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS277GUsRPB5ArrayGsEEE = 0;
var _M0MPB4Iter4nextN6constrS278GUsRPB5ArrayGsEEE = 0;
var _M0MPB4Iter4nextN6constrS301GcE = 0;
var _M0MPB4Iter4nextN6constrS302GcE = 0;
var _M0MPB4Iter4IterN6constrS372GUsRPB5ArrayGsEEE = 0;
var _M0MPB4Iter4IterN6constrS390GcE = 0;
var _M0MPC16string6String4trimN6recordS816 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MPC16string10StringView4trimN6recordS809 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS591 = 0;
var _M0FP28kkkkikun16moonbit_2drounds10new__roundN6recordS3186 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28kkkkikun16moonbit_2drounds10new__roundN6recordS3187 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP28kkkkikun16moonbit_2drounds13format__linesN6recordS3072 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28kkkkikun16moonbit_2drounds14format__fieldsN6recordS3082 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0FP28kkkkikun14moonbit_2dcrdt19snapshot__lines__ofN6recordS2033 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FP28kkkkikun14moonbit_2dcrdt13split__fieldsN6recordS2043 = new _M0TPC16string10StringView(" ", 0, 1);
var _M0MP28kkkkikun14moonbit_2dcrdt5Board13card__createdN6recordS2685 = new _M0TPC16string10StringView("@", 0, 1);
function _M0MPC15array5Array6bufferGUssEE(self) {
  return self.buf;
}
function _M0MPC15array5Array6bufferGcE(self) {
  return self.buf;
}
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB4rotl(x, r) {
  return x << r | (x >>> (32 - r | 0) | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  return Math.imul(_M0FPB4rotl((acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0, 17), 668265263) | 0;
}
function _M0MPB18UninitializedArray6lengthGUssEE(self) {
  return self.length;
}
function _M0MPB18UninitializedArray6lengthGcE(self) {
  return self.length;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGlE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGlE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGUssEE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGUssEE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGcE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGcE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPC13int3Int16unsafe__to__char(self) {
  return self;
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0MPB13StringBuilder10to__string(self) {
  return self.val;
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return self >= 55296 && self <= 56319;
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return self >= 56320 && self <= 57343;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16uint166UInt1616unsafe__to__char(self) {
  return self;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (_M0MPC16uint166UInt1622is__leading__surrogate(c1)) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return _M0MPC16uint166UInt1616unsafe__to__char(c1);
  }
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos - 1 | 0 : pos;
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos + 1 | 0 : pos;
    }
  }
}
function _M0MPC15array9ArrayView6lengthGkE(self) {
  return self.end - self.start | 0;
}
function _M0MPC16uint166UInt168to__uint(self) {
  return self;
}
function _M0IP016_24default__implPB2Eq10not__equalGsE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB7Compare2gtGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) > 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0MPC16string10StringView4data(self) {
  return self.str;
}
function _M0MPC16string10StringView13start__offset(self) {
  return self.start;
}
function _M0IP016_24default__implPB4Show6outputGlE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC15int645Int64PB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS278GUsRPB5ArrayGsEEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS277GUsRPB5ArrayGsEEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS302GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS301GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15int645Int6418to__string_2einner(self, radix) {
  return _M0FPB21int64__to__string__js(self, radix);
}
function _M0FPB22index__out__of__boundsGkE(len, index) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "index out of bounds: the len is from 0 to ");
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
  _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, " but the index is ");
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
  return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
}
function _M0MPB4Iter4IterGUsRPB5ArrayGsEEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS372GUsRPB5ArrayGsEEE;
  }
  return new _M0TPB4IterGUsRPB5ArrayGsEEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS390GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC15array10FixedArray5makeiGkE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return _M0MPC16uint166UInt1616unsafe__to__char(c1);
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (_M0MPC16uint166UInt1623is__trailing__surrogate(c)) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB29two__anchor__should__fallback(failures, scanned) {
  if (failures > 64) {
    return true;
  } else {
    if (8 === 0) {
      $panic();
    }
    return failures > (4 + (scanned / 8 | 0) | 0);
  }
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = _M0MPC16string10StringView13start__offset(target);
  const pattern_start = _M0MPC16string10StringView13start__offset(pattern);
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(_M0MPC16string10StringView4data(target), pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(_M0MPC16string10StringView4data(target), found + 1 | 0, _M0MPC16string10StringView4data(pattern), pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (_M0FPB29two__anchor__should__fallback(failures$2, scanned)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = _M0MPC16string10StringView13start__offset(target);
    const pattern_start = _M0MPC16string10StringView13start__offset(pattern);
    const found = _M0FPB13js__index__of(_M0MPC16string10StringView4data(target), target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(_M0MPC16string10StringView4data(pattern), pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = _M0MPC16string10StringView13start__offset(target);
  const found = _M0FPB30find__code__unit__from__string(_M0MPC16string10StringView4data(target), target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS591;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC15array5Array6lengthGcE(self) {
  return self.len;
}
function _M0MPC15array5Array6lengthGsE(self) {
  return self.len;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUssEE(self) {
  return _M0MPC15array5Array6bufferGUssEE(self).length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return _M0MPC15array5Array6bufferGcE(self).length;
}
function _M0MPC15array5Array14resize__bufferGUssEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUssEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUssEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUssEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array4pushGUssEE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGUssEE(self).length) {
    _M0MPC15array5Array7reallocGUssEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGcE(self).length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC14char4Char8to__uint(self) {
  return self;
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
          break _L;
        }
      }
      const code = _M0MPC14char4Char8to__uint(_decoded_char);
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos)))) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    if (pos > start && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos - 1 | 0)))) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS809;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS816;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return _M0MPC16uint166UInt1616unsafe__to__char(c1);
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPB5ArrayGsEEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPC16string6String5split(self, sep) {
  return _M0MPC16string10StringView5split(new _M0TPC16string10StringView(self, 0, self.length), sep);
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0MPC16string6String11code__units(self) {
  const _bind = _M0MPC15array10FixedArray5makeiGkE(self.length, (i) => self.charCodeAt(i));
  return new _M0TPB9ArrayViewGkE(_bind, 0, _bind.length);
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0IPC15int645Int64PB4Show10to__string(self) {
  return _M0MPC15int645Int6418to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGUssEE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUsRPB5ArrayGsEEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGUssEE(self) {
  return _M0MPC15array9ArrayView4iterGUssEE(new _M0TPB9ArrayViewGUssEE(self.buf, 0, self.len));
}
function _M0MPC15array9ArrayView2atGkE(self, index) {
  return index >= 0 && index < (self.end - self.start | 0) ? self.buf[self.start + index | 0] : _M0FPB22index__out__of__boundsGkE(self.end - self.start | 0, index);
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRPB5EntryGsRPB5ArrayGsEEE(self) {
  if (self === undefined) {
    return $panic();
  } else {
    const _Some = self;
    return _Some;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  if (16 === 0) {
    $panic();
  }
  const _tmp = Math.imul(capacity / 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  const _tmp$2 = Math.imul(capacity % 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  return _tmp + (_tmp$2 / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPB5ArrayGsEE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPB5ArrayGsEE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPC13int3Int3max(self, other) {
  return self > other ? self : other;
}
function _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGsRPB5ArrayGsEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPB5ArrayGsEE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPB5ArrayGsEE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPB5ArrayGsEE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPB5ArrayGsEE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPB5ArrayGsEE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPB5ArrayGsEE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB5ArrayGsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB5ArrayGsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGslE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB5ArrayGsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGslE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB5ArrayGsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGslE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB5ArrayGsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt4CardE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB5ArrayGsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt4CardE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB5ArrayGsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB5ArrayGsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsUllssEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB5ArrayGsEE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsUllssEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB5ArrayGsEE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB5ArrayGsEE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsUllssEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB5ArrayGsEE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPB5ArrayGsEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGsEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGslE(self, key, value) {
  _M0MPB3Map15set__with__hashGslE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsUllssEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsUllssEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPB5ArrayGsEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPB5ArrayGsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGsEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGslE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPB5ArrayGsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGslE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt4CardE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPB5ArrayGsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPB5ArrayGsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsUllssEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPB5ArrayGsEE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsUllssEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPB5ArrayGsEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGslE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsUllssEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map13remove__entryGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, entry) {
  const _bind = entry.prev;
  if (_bind === -1) {
    self.head = entry.next;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGsRPB5ArrayGsEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry.next;
  }
  const _bind$2 = entry.next;
  if (_bind$2 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$2;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPB3Map11shift__backGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, idx) {
  let _tmp = idx;
  while (true) {
    const cur = _tmp;
    const next = (cur + 1 | 0) & self.capacity_mask;
    _L: {
      const _bind = self.entries[next];
      if (_bind === undefined) {
        break _L;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPB3Map10set__entryGsRPB5ArrayGsEE(self, _x, cur);
          _tmp = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPB3Map18remove__with__hashGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, _entry);
        _M0MPB3Map11shift__backGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map18remove__with__hashGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        _M0MPB3Map13remove__entryGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, _entry);
        _M0MPB3Map11shift__backGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map6removeGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key) {
  _M0MPB3Map18remove__with__hashGsRP28kkkkikun14moonbit_2dcrdt4CardE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map6removeGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key) {
  _M0MPB3Map18remove__with__hashGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map4iterGsRPB5ArrayGsEE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPB5ArrayGsEEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPB5ArrayGsEEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4copyGsRPB5ArrayGsEE(self) {
  const _bind = self.capacity;
  const _bind$2 = $make_array_len_and_init(self.capacity, undefined);
  const _bind$3 = self.size;
  const _bind$4 = self.capacity_mask;
  const _bind$5 = self.grow_at;
  const _bind$6 = undefined;
  const _bind$7 = self.tail;
  const other = new _M0TPB3MapGsRPB5ArrayGsEE(_bind$2, _bind$3, _bind, _bind$4, _bind$5, _bind$6, _bind$7);
  if (self.size === 0) {
    return other;
  }
  const _tmp = self.entries;
  const _tmp$2 = self.tail;
  const _bind$8 = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
  if (_bind$8 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$8;
    const _last = _Some;
    let _tmp$3 = _last;
    let _tmp$4 = self.tail;
    let _tmp$5 = undefined;
    while (true) {
      const entry = _tmp$3;
      const idx = _tmp$4;
      const next = _tmp$5;
      const _prev = entry.prev;
      const _psl = entry.psl;
      const _hash = entry.hash;
      const _key = entry.key;
      const _value = entry.value;
      const new_entry = new _M0TPB5EntryGsRPB5ArrayGsEE(_prev, next, _psl, _hash, _key, _value);
      const _tmp$6 = other.entries;
      if (idx >>> 0 < _tmp$6.length) {
        _tmp$6[idx] = new_entry;
      } else {
        $oob();
      }
      if (_prev !== -1) {
        const _tmp$7 = self.entries;
        _tmp$3 = _M0MPC16option6Option6unwrapGRPB5EntryGsRPB5ArrayGsEEE(_prev >>> 0 < _tmp$7.length ? _tmp$7[_prev] : $oob());
        _tmp$4 = _prev;
        _tmp$5 = new_entry;
        continue;
      } else {
        other.head = new_entry;
        break;
      }
    }
    return other;
  }
}
function _M0MPB4Iter4iterGRPC16string10StringViewE(self) {
  return self;
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, _M0MPC16uint166UInt168to__uint(cu));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC15array5Array2atGcE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGcE(self)[index] : $panic();
}
function _M0MPC15array5Array2atGsE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGUssEE(self)[index] : $panic();
}
function _M0FPB7minimum(x, y) {
  return x > y ? y : x;
}
function _M0MPC15array12MutArrayView4swapGUssEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGUssEE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGUssEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView14rev__in__placeGUssEE(arr) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      if (2 === 0) {
        $panic();
      }
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGUssEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUssEE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S1604GUssEE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGUssEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S1605GUssEE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S1604GUssEE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1604GUssEE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S1604GUssEE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGUssEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  if (4 === 0) {
    $panic();
  }
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    if (4 === 0) {
      $panic();
    }
    const a = Math.imul(len / 4 | 0, 1) | 0;
    if (4 === 0) {
      $panic();
    }
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S1605GUssEE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1605GUssEE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S1605GUssEE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S1605GUssEE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGUssEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGUssEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGUssEE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGUssEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGUssEE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGUssEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGUssEE(_M0MPC15array12MutArrayView5sliceGUssEE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGUssEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGUssEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGUssEE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGUssEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGUssEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUssEE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGUssEE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGUssEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGUssEE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGUssEE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGUssEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGUssEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _tmp$6 = _M0FPB7minimum(_pivot, len - _pivot | 0);
    if (8 === 0) {
      $panic();
    }
    const balanced$2 = _tmp$6 >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p = _Some;
      if (cmp(_p, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$7 = _pivot;
        while (true) {
          const i$2 = _tmp$7;
          if (i$2 < len && cmp(_p, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$7 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGUssEE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGUssEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGUssEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGUssEE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGUssEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGUssEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGUssEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array8sort__byGUssEE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGUssEE(new _M0TPB12MutArrayViewGUssEE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(_M0MPC15array5Array6bufferGUssEE(dst), dst_offset, _M0MPC15array5Array6bufferGUssEE(src), src_offset, len);
}
function _M0MPC15array5Array6insertGsE(self, index, value) {
  if (index >= 0 && index <= self.len) {
    if (self.len === _M0MPC15array5Array6bufferGUssEE(self).length) {
      _M0MPC15array5Array7reallocGUssEE(self, self.len + 1 | 0);
    }
    _M0MPB18UninitializedArray12unsafe__blitGUssEE(_M0MPC15array5Array6bufferGUssEE(self), index + 1 | 0, _M0MPC15array5Array6bufferGUssEE(self), index, self.len - index | 0);
    const length = self.len;
    self.buf[index] = value;
    self.len = length + 1 | 0;
    return;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "index out of bounds: the len is from 0 to ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, " but the index is ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    $panic(_M0MPB13StringBuilder10to__string(_string_builder));
    return;
  }
}
function _M0MPC15array5Array4copyGsE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGsE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGsE(len);
  _M0MPC15array5Array12unsafe__blitGsE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0FP28kkkkikun14moonbit_2dcrdt12lexical__cmp(a, b) {
  const ua = _M0MPC16string6String11code__units(a);
  const ub = _M0MPC16string6String11code__units(b);
  const na = _M0MPC15array9ArrayView6lengthGkE(ua);
  const nb = _M0MPC15array9ArrayView6lengthGkE(ub);
  const n = na < nb ? na : nb;
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < n) {
      if (_M0MPC15array9ArrayView2atGkE(ua, i.val) < _M0MPC15array9ArrayView2atGkE(ub, i.val)) {
        return -1;
      }
      if (_M0MPC15array9ArrayView2atGkE(ua, i.val) > _M0MPC15array9ArrayView2atGkE(ub, i.val)) {
        return 1;
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return na < nb ? -1 : na > nb ? 1 : 0;
}
function _M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(items) {
  const out = _M0MPC15array5Array4copyGsE(items);
  _M0MPC15array5Array8sort__byGUssEE(out, (x, y) => _M0FP28kkkkikun14moonbit_2dcrdt12lexical__cmp(x, y));
  return out;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5ORSet3add(self, replica, elem) {
  let seq;
  const _bind = _M0MPB3Map3getGslE(self.counters, replica);
  if (_bind === undefined) {
    seq = 0n;
  } else {
    const _Some = _bind;
    const _v = _Some;
    seq = _v;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, seq);
  const dot = `${replica}#${_M0MPB13StringBuilder10to__string(_string_builder)}`;
  const elems = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.elems);
  let dots;
  _L: {
    _L$2: {
      const _bind$2 = _M0MPB3Map3getGsRPB5ArrayGsEE(elems, elem);
      if (_bind$2 === undefined) {
        _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, new _M0TPB5ArrayGsE([dot], 1));
      } else {
        const _Some = _bind$2;
        const _dots = _Some;
        dots = _dots;
        break _L$2;
      }
      break _L;
    }
    const next = _M0MPC15array5Array4copyGsE(dots);
    _M0MPC15array5Array4pushGUssEE(next, dot);
    _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, next);
  }
  const counters = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.counters);
  _M0MPB3Map3setGslE(counters, replica, BigInt.asUintN(64, seq + 1n));
  return new _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(elems, counters, self.tombstones);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5ORSet5merge(a, b) {
  const elems = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.elems);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.elems);
  while (true) {
    let elem;
    let dots;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        const _dots = _x._1;
        elem = _elem;
        dots = _dots;
        break _L;
      }
    }
    let mine;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(elems, elem);
        if (_bind === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, _M0MPC15array5Array4copyGsE(dots));
        } else {
          const _Some = _bind;
          const _mine = _Some;
          mine = _mine;
          break _L$3;
        }
        break _L$2;
      }
      const combined = _M0MPC15array5Array4copyGsE(mine);
      const _it$2 = _M0MPC15array5Array4iterGUssEE(dots);
      while (true) {
        let dot;
        _L$4: {
          const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _dot = _Some;
            dot = _dot;
            break _L$4;
          }
        }
        if (!_M0MPC15array5Array8containsGsE(combined, dot)) {
          _M0MPC15array5Array4pushGUssEE(combined, dot);
        }
        continue;
      }
      _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, combined);
    }
    continue;
  }
  const tombstones = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.tombstones);
  const _it$2 = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.tombstones);
  while (true) {
    let elem;
    let dots;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        const _dots = _x._1;
        elem = _elem;
        dots = _dots;
        break _L;
      }
    }
    let mine;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(tombstones, elem);
        if (_bind === undefined) {
          _M0MPB3Map3setGsRPB5ArrayGsEE(tombstones, elem, _M0MPC15array5Array4copyGsE(dots));
        } else {
          const _Some = _bind;
          const _mine = _Some;
          mine = _mine;
          break _L$3;
        }
        break _L$2;
      }
      const combined = _M0MPC15array5Array4copyGsE(mine);
      const _it$3 = _M0MPC15array5Array4iterGUssEE(dots);
      while (true) {
        let dot;
        _L$4: {
          const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
          if (_bind === undefined) {
            break;
          } else {
            const _Some = _bind;
            const _dot = _Some;
            dot = _dot;
            break _L$4;
          }
        }
        if (!_M0MPC15array5Array8containsGsE(combined, dot)) {
          _M0MPC15array5Array4pushGUssEE(combined, dot);
        }
        continue;
      }
      _M0MPB3Map3setGsRPB5ArrayGsEE(tombstones, elem, combined);
    }
    continue;
  }
  const keys = new _M0TPB5ArrayGsE([], 0);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(elems);
  while (true) {
    let elem;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        elem = _elem;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(keys, elem);
    continue;
  }
  const _it$4 = _M0MPC15array5Array4iterGUssEE(keys);
  while (true) {
    let elem;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$4);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _elem = _Some;
        elem = _elem;
        break _L;
      }
    }
    let dead;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(tombstones, elem);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _dead = _Some;
          dead = _dead;
          break _L$3;
        }
        break _L$2;
      }
      let dots;
      const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(elems, elem);
      if (_bind === undefined) {
        dots = new _M0TPB5ArrayGsE([], 0);
      } else {
        const _Some = _bind;
        const _d = _Some;
        dots = _d;
      }
      const kept = new _M0TPB5ArrayGsE([], 0);
      const _it$5 = _M0MPC15array5Array4iterGUssEE(dots);
      while (true) {
        let dot;
        _L$4: {
          const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$5);
          if (_bind$2 === undefined) {
            break;
          } else {
            const _Some = _bind$2;
            const _dot = _Some;
            dot = _dot;
            break _L$4;
          }
        }
        if (!_M0MPC15array5Array8containsGsE(dead, dot)) {
          _M0MPC15array5Array4pushGUssEE(kept, dot);
        }
        continue;
      }
      _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, kept);
    }
    continue;
  }
  const counters = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.counters);
  const _it$5 = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.counters);
  while (true) {
    let replica;
    let c;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$5);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _replica = _x._0;
        const _c = _x._1;
        replica = _replica;
        c = _c;
        break _L;
      }
    }
    let mine;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(counters, replica);
        if (_bind === undefined) {
          _M0MPB3Map3setGslE(counters, replica, c);
        } else {
          const _Some = _bind;
          const _mine = _Some;
          mine = _mine;
          break _L$3;
        }
        break _L$2;
      }
      if (BigInt.asIntN(64, c) > BigInt.asIntN(64, mine)) {
        _M0MPB3Map3setGslE(counters, replica, c);
      }
    }
    continue;
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(elems, counters, tombstones);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5ORSet3new() {
  const _bind = [];
  const _tmp = _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const _tmp$2 = _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  return new _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(_tmp, _tmp$2, _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(_bind$3, 0, 0), undefined));
}
function _M0MP28kkkkikun14moonbit_2dcrdt5ORSet6remove(self, elem) {
  const elems = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.elems);
  const tombstones = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.tombstones);
  let dots;
  _L: {
    _L$2: {
      const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(elems, elem);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _dots = _Some;
        dots = _dots;
        break _L$2;
      }
      break _L;
    }
    if (_M0MPC15array5Array6lengthGsE(dots) > 0) {
      let dead;
      let prev;
      _L$3: {
        _L$4: {
          const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(tombstones, elem);
          if (_bind === undefined) {
            dead = _M0MPC15array5Array4copyGsE(dots);
          } else {
            const _Some = _bind;
            const _prev = _Some;
            prev = _prev;
            break _L$4;
          }
          break _L$3;
        }
        const next = _M0MPC15array5Array4copyGsE(prev);
        const _it = _M0MPC15array5Array4iterGUssEE(dots);
        while (true) {
          let dot;
          _L$5: {
            const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
            if (_bind === undefined) {
              break;
            } else {
              const _Some = _bind;
              const _dot = _Some;
              dot = _dot;
              break _L$5;
            }
          }
          if (!_M0MPC15array5Array8containsGsE(next, dot)) {
            _M0MPC15array5Array4pushGUssEE(next, dot);
          }
          continue;
        }
        dead = next;
      }
      _M0MPB3Map3setGsRPB5ArrayGsEE(tombstones, elem, dead);
    }
    _M0MPB3Map3setGsRPB5ArrayGsEE(elems, elem, new _M0TPB5ArrayGsE([], 0));
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(elems, self.counters, tombstones);
}
function _M0FP28kkkkikun14moonbit_2dcrdt10join__with(items, sep) {
  const total = new _M0TPB8MutLocalGiE(0);
  const k = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (k.val < _M0MPC15array5Array6lengthGsE(items)) {
      total.val = total.val + _M0MPC15array5Array2atGsE(items, k.val).length | 0;
      k.val = k.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MPC15array5Array6lengthGsE(items) > 1) {
    total.val = total.val + (Math.imul(sep.length, _M0MPC15array5Array6lengthGsE(items) - 1 | 0) | 0) | 0;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total.val + 1 | 0);
  const first = new _M0TPB8MutLocalGbE(true);
  const _it = _M0MPC15array5Array4iterGUssEE(items);
  while (true) {
    let item;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _item = _Some;
        item = _item;
        break _L;
      }
    }
    if (first.val) {
      first.val = false;
    } else {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, sep);
    }
    _M0IPB13StringBuilderPB6Logger13write__string(buf, item);
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister11ts__greater(a, b) {
  if (BigInt.asUintN(64, a._0) !== BigInt.asUintN(64, b._0)) {
    return BigInt.asIntN(64, a._0) > BigInt.asIntN(64, b._0);
  }
  if (BigInt.asUintN(64, a._1) !== BigInt.asUintN(64, b._1)) {
    return BigInt.asIntN(64, a._1) > BigInt.asIntN(64, b._1);
  }
  return _M0FP28kkkkikun14moonbit_2dcrdt12lexical__cmp(a._2, b._2) > 0;
}
function _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister5merge(a, b) {
  const entries = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.entries);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.entries);
  while (true) {
    let k;
    let ts;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _k = _x._0;
        const _ts = _x._1;
        k = _k;
        ts = _ts;
        break _L;
      }
    }
    let old;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsUllssEE(entries, k);
        if (_bind === undefined) {
          _M0MPB3Map3setGsUllssEE(entries, k, ts);
        } else {
          const _Some = _bind;
          const _old = _Some;
          old = _old;
          break _L$3;
        }
        break _L$2;
      }
      if (_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister11ts__greater(ts, old)) {
        _M0MPB3Map3setGsUllssEE(entries, k, ts);
      }
    }
    continue;
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(entries);
}
function _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3new() {
  const _bind = [];
  return new _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(_M0MPB3Map3MapGsUllssEE(new _M0TPB9ArrayViewGUsUllssEEE(_bind, 0, 0), undefined));
}
function _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3set(self, node, key, value, wall, counter) {
  const entries = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.entries);
  const ts = { _0: wall, _1: counter, _2: node, _3: value };
  let old;
  _L: {
    _L$2: {
      const _bind = _M0MPB3Map3getGsUllssEE(entries, key);
      if (_bind === undefined) {
        _M0MPB3Map3setGsUllssEE(entries, key, ts);
      } else {
        const _Some = _bind;
        const _old = _Some;
        old = _old;
        break _L$2;
      }
      break _L;
    }
    if (_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister11ts__greater(ts, old)) {
      _M0MPB3Map3setGsUllssEE(entries, key, ts);
    }
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(entries);
}
function _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(s) {
  const units = _M0MPC16string6String11code__units(s);
  if (_M0MPC15array9ArrayView6lengthGkE(units) === 0) {
    return undefined;
  }
  const i = new _M0TPB8MutLocalGiE(0);
  const negative = new _M0TPB8MutLocalGbE(false);
  if (_M0MPC15array9ArrayView2atGkE(units, 0) === 45) {
    negative.val = true;
    i.val = 1;
  }
  if (i.val >= _M0MPC15array9ArrayView6lengthGkE(units)) {
    return undefined;
  }
  const value = new _M0TPB8MutLocalGlE(0n);
  while (true) {
    if (i.val < _M0MPC15array9ArrayView6lengthGkE(units)) {
      const d = _M0MPC15array9ArrayView2atGkE(units, i.val);
      if (d < 48 || d > 57) {
        return undefined;
      }
      value.val = BigInt.asUintN(64, BigInt.asUintN(64, value.val * 10n) + BigInt.asUintN(64, BigInt.asUintN(64, BigInt(d)) - 48n));
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return negative.val ? BigInt.asUintN(64, -value.val) : value.val;
}
function _M0FP28kkkkikun14moonbit_2dcrdt19snapshot__lines__of(text) {
  const lines = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(text, _M0FP28kkkkikun14moonbit_2dcrdt19snapshot__lines__ofN6recordS2033));
  while (true) {
    let line;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _line = _Some;
        line = _line;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(lines, _M0MPC16string10StringView9to__owned(line));
    continue;
  }
  return lines;
}
function _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(line) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(line, _M0FP28kkkkikun14moonbit_2dcrdt13split__fieldsN6recordS2043));
  while (true) {
    let part;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _part = _Some;
        part = _part;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(out, _M0MPC16string10StringView9to__owned(part));
    continue;
  }
  return out;
}
function _M0FP28kkkkikun14moonbit_2dcrdt10hex__digit(ch) {
  const v = ch;
  return v >= 48 && v <= 57 ? v - 48 | 0 : v >= 65 && v <= 70 ? v - 55 | 0 : v >= 97 && v <= 102 ? v - 87 | 0 : undefined;
}
function _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(s) {
  const chars = new _M0TPB5ArrayGcE([], 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    let ch;
    _L: {
      const _bind = _M0MPB4Iter4nextGcE(_it);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        ch = _ch;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGcE(chars, ch);
    continue;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_M0MPC15array5Array6lengthGcE(chars) + 1 | 0);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGcE(chars)) {
      const ch = _M0MPC15array5Array2atGcE(chars, i.val);
      if (ch === 37) {
        if ((i.val + 2 | 0) >= _M0MPC15array5Array6lengthGcE(chars)) {
          return undefined;
        }
        let hi;
        const _bind = _M0FP28kkkkikun14moonbit_2dcrdt10hex__digit(_M0MPC15array5Array2atGcE(chars, i.val + 1 | 0));
        if (_bind === undefined) {
          return undefined;
        } else {
          const _Some = _bind;
          const _v = _Some;
          hi = _v;
        }
        let lo;
        const _bind$2 = _M0FP28kkkkikun14moonbit_2dcrdt10hex__digit(_M0MPC15array5Array2atGcE(chars, i.val + 2 | 0));
        if (_bind$2 === undefined) {
          return undefined;
        } else {
          const _Some = _bind$2;
          const _v = _Some;
          lo = _v;
        }
        const code = (Math.imul(hi, 16) | 0) + lo | 0;
        if (code === 37) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 37);
        } else {
          if (code === 32) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
          } else {
            if (code === 9) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
            } else {
              if (code === 10) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
              } else {
                if (code === 13) {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                } else {
                  if (code === 59) {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 59);
                  } else {
                    if (code === 61) {
                      _M0IPB13StringBuilderPB6Logger11write__char(buf, 61);
                    } else {
                      if (code === 124) {
                        _M0IPB13StringBuilderPB6Logger11write__char(buf, 124);
                      } else {
                        if (code === 44) {
                          _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
                        } else {
                          return undefined;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        i.val = i.val + 3 | 0;
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
        i.val = i.val + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board11from__parts(doc_id, clock_hint, cards, deleted, compact) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(doc_id, clock_hint, cards, deleted, compact);
}
function _M0MP28kkkkikun14moonbit_2dcrdt9Tombstone3new(writer, seq) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt9Tombstone(writer, seq);
}
function _M0FP28kkkkikun14moonbit_2dcrdt16decode__snapshot(text) {
  const lines = _M0FP28kkkkikun14moonbit_2dcrdt19snapshot__lines__of(text);
  if (_M0MPC15array5Array6lengthGsE(lines) < 2) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, 0), "moonbit-crdt-board-snapshot")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError11NotSnapshot__);
  }
  const version_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 1));
  if (_M0MPC15array5Array6lengthGsE(version_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 0), "version")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 1), "1") && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 1), "2")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14UnknownVersion(_M0MPC15array5Array2atGsE(version_fields, 1)));
  }
  const v2 = _M0MPC15array5Array2atGsE(version_fields, 1) === "2";
  if (_M0MPC15array5Array6lengthGsE(lines) < 4) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  const doc_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 2));
  if (_M0MPC15array5Array6lengthGsE(doc_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(doc_fields, 0), "doc")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  let doc_id;
  const _bind = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(doc_fields, 1));
  if (_bind === undefined) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  } else {
    const _Some = _bind;
    const _v = _Some;
    doc_id = _v;
  }
  const clock_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 3));
  if (_M0MPC15array5Array6lengthGsE(clock_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(clock_fields, 0), "clock")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  let clock_hint;
  const _bind$2 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(clock_fields, 1));
  if (_bind$2 === undefined) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  } else {
    const _Some = _bind$2;
    const _v = _Some;
    clock_hint = _v;
  }
  const _bind$3 = [];
  const cards = _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt4CardE(new _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt4CardEE(_bind$3, 0, 0), undefined);
  const _bind$4 = [];
  const deleted = _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(new _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt9TombstoneEE(_bind$4, 0, 0), undefined);
  const _bind$5 = [];
  const compact = _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(_bind$5, 0, 0), undefined);
  const i = new _M0TPB8MutLocalGiE(4);
  const saw_end = new _M0TPB8MutLocalGbE(false);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      const line = _M0MPC15array5Array2atGsE(lines, i.val);
      if (line.length === 0) {
        i.val = i.val + 1 | 0;
        continue;
      }
      if (line === "end") {
        saw_end.val = true;
        i.val = i.val + 1 | 0;
        break;
      }
      const fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(line);
      if (_M0MPC15array5Array6lengthGsE(fields) === 0) {
        return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
      }
      if (_M0MPC15array5Array2atGsE(fields, 0) === "del") {
        if (_M0MPC15array5Array6lengthGsE(fields) !== 2 && _M0MPC15array5Array6lengthGsE(fields) !== 4) {
          return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
        }
        if (_M0MPC15array5Array6lengthGsE(fields) === 4 && !v2) {
          return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
        }
        let id;
        const _bind$6 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(fields, 1));
        if (_bind$6 === undefined) {
          return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
        } else {
          const _Some = _bind$6;
          const _v = _Some;
          id = _v;
        }
        if (_M0MPC15array5Array6lengthGsE(fields) === 4) {
          let writer;
          const _bind$7 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(fields, 2));
          if (_bind$7 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$7;
            const _v = _Some;
            writer = _v;
          }
          let seq;
          const _bind$8 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(fields, 3));
          if (_bind$8 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$8;
            const _v = _Some;
            seq = _v;
          }
          _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id, _M0MP28kkkkikun14moonbit_2dcrdt9Tombstone3new(writer, seq));
        } else {
          _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id, _M0MP28kkkkikun14moonbit_2dcrdt9Tombstone3new("", 0n));
        }
        i.val = i.val + 1 | 0;
      } else {
        if (_M0MPC15array5Array2atGsE(fields, 0) === "compact") {
          if (!v2 || _M0MPC15array5Array6lengthGsE(fields) !== 3) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          }
          let writer;
          const _bind$6 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(fields, 1));
          if (_bind$6 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$6;
            const _v = _Some;
            writer = _v;
          }
          let seq;
          const _bind$7 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(fields, 2));
          if (_bind$7 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$7;
            const _v = _Some;
            seq = _v;
          }
          let current;
          _L: {
            _L$2: {
              const _bind$8 = _M0MPB3Map3getGslE(compact, writer);
              if (_bind$8 === undefined) {
                _M0MPB3Map3setGslE(compact, writer, seq);
              } else {
                const _Some = _bind$8;
                const _current = _Some;
                current = _current;
                break _L$2;
              }
              break _L;
            }
            if (BigInt.asIntN(64, seq) > BigInt.asIntN(64, current)) {
              _M0MPB3Map3setGslE(compact, writer, seq);
            }
          }
          i.val = i.val + 1 | 0;
        } else {
          if (_M0MPC15array5Array2atGsE(fields, 0) === "card") {
            if (_M0MPC15array5Array6lengthGsE(fields) !== 2) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            }
            let id;
            const _bind$6 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(fields, 1));
            if (_bind$6 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$6;
              const _v = _Some;
              id = _v;
            }
            i.val = i.val + 1 | 0;
            if (i.val >= _M0MPC15array5Array6lengthGsE(lines)) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            }
            const title_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, i.val));
            if (_M0MPC15array5Array6lengthGsE(title_fields) !== 5 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(title_fields, 0), "title")) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            }
            let tw;
            const _bind$7 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(title_fields, 1));
            if (_bind$7 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$7;
              const _v = _Some;
              tw = _v;
            }
            let tc;
            const _bind$8 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(title_fields, 2));
            if (_bind$8 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$8;
              const _v = _Some;
              tc = _v;
            }
            let tn;
            const _bind$9 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(title_fields, 3));
            if (_bind$9 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$9;
              const _v = _Some;
              tn = _v;
            }
            let tv;
            const _bind$10 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(title_fields, 4));
            if (_bind$10 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$10;
              const _v = _Some;
              tv = _v;
            }
            i.val = i.val + 1 | 0;
            if (i.val >= _M0MPC15array5Array6lengthGsE(lines)) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            }
            const column_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, i.val));
            if (_M0MPC15array5Array6lengthGsE(column_fields) !== 5 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(column_fields, 0), "column")) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            }
            let cw;
            const _bind$11 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(column_fields, 1));
            if (_bind$11 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$11;
              const _v = _Some;
              cw = _v;
            }
            let cc;
            const _bind$12 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(column_fields, 2));
            if (_bind$12 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$12;
              const _v = _Some;
              cc = _v;
            }
            let cn;
            const _bind$13 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(column_fields, 3));
            if (_bind$13 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$13;
              const _v = _Some;
              cn = _v;
            }
            let cv;
            const _bind$14 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(column_fields, 4));
            if (_bind$14 === undefined) {
              return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
            } else {
              const _Some = _bind$14;
              const _v = _Some;
              cv = _v;
            }
            i.val = i.val + 1 | 0;
            const live = new _M0TPB5ArrayGUsRPB5ArrayGsEEE([], 0);
            const dead = new _M0TPB5ArrayGUsRPB5ArrayGsEEE([], 0);
            const counters = new _M0TPB5ArrayGUslEE([], 0);
            while (true) {
              if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
                const tag_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, i.val));
                if (_M0MPC15array5Array6lengthGsE(tag_fields) === 0 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "taglive") && (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "tagdead") && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "tagcount"))) {
                  break;
                }
                if (_M0MPC15array5Array2atGsE(tag_fields, 0) === "taglive" || _M0MPC15array5Array2atGsE(tag_fields, 0) === "tagdead") {
                  if (_M0MPC15array5Array6lengthGsE(tag_fields) < 3) {
                    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                  }
                  let elem;
                  const _bind$15 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(tag_fields, 1));
                  if (_bind$15 === undefined) {
                    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                  } else {
                    const _Some = _bind$15;
                    const _v = _Some;
                    elem = _v;
                  }
                  const dots = new _M0TPB5ArrayGsE([], 0);
                  const j = new _M0TPB8MutLocalGiE(2);
                  while (true) {
                    if (j.val < _M0MPC15array5Array6lengthGsE(tag_fields)) {
                      let v;
                      _L: {
                        const _bind$16 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(tag_fields, j.val));
                        if (_bind$16 === undefined) {
                          return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                        } else {
                          const _Some = _bind$16;
                          const _v = _Some;
                          v = _v;
                          break _L;
                        }
                      }
                      _M0MPC15array5Array4pushGUssEE(dots, v);
                      j.val = j.val + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  if (_M0MPC15array5Array2atGsE(tag_fields, 0) === "taglive") {
                    _M0MPC15array5Array4pushGUssEE(live, { _0: elem, _1: dots });
                  } else {
                    _M0MPC15array5Array4pushGUssEE(dead, { _0: elem, _1: dots });
                  }
                } else {
                  if (_M0MPC15array5Array6lengthGsE(tag_fields) !== 3) {
                    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                  }
                  let replica;
                  const _bind$15 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(tag_fields, 1));
                  if (_bind$15 === undefined) {
                    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                  } else {
                    const _Some = _bind$15;
                    const _v = _Some;
                    replica = _v;
                  }
                  let n;
                  const _bind$16 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(tag_fields, 2));
                  if (_bind$16 === undefined) {
                    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
                  } else {
                    const _Some = _bind$16;
                    const _v = _Some;
                    n = _v;
                  }
                  _M0MPC15array5Array4pushGUssEE(counters, { _0: replica, _1: n });
                }
                i.val = i.val + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$15 = [{ _0: "title", _1: { _0: tw, _1: tc, _2: tn, _3: tv } }];
            const _tmp = new _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(_M0MPB3Map3MapGsUllssEE(new _M0TPB9ArrayViewGUsUllssEEE(_bind$15, 0, 1), undefined));
            const _bind$16 = [{ _0: "column", _1: { _0: cw, _1: cc, _2: cn, _3: cv } }];
            const card = new _M0TP28kkkkikun14moonbit_2dcrdt4Card(_tmp, new _M0TP28kkkkikun14moonbit_2dcrdt11LWWRegister(_M0MPB3Map3MapGsUllssEE(new _M0TPB9ArrayViewGUsUllssEEE(_bind$16, 0, 1), undefined)), new _M0TP28kkkkikun14moonbit_2dcrdt5ORSet(_M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(live.buf, 0, live.len), undefined), _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(counters.buf, 0, counters.len), undefined), _M0MPB3Map3MapGsRPB5ArrayGsEE(new _M0TPB9ArrayViewGUsRPB5ArrayGsEEE(dead.buf, 0, dead.len), undefined)));
            _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id, card);
          } else {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (!saw_end.val) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      if (_M0MPC15array5Array2atGsE(lines, i.val).length !== 0) {
        return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult7Decoded(_M0MP28kkkkikun14moonbit_2dcrdt5Board11from__parts(doc_id, clock_hint, cards, deleted, compact));
}
function _M0FP28kkkkikun14moonbit_2dcrdt10join__from(lines, start, sep) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const first = new _M0TPB8MutLocalGbE(true);
  const i = new _M0TPB8MutLocalGiE(start);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      if (first.val) {
        first.val = false;
      } else {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, sep);
      }
      _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPC15array5Array2atGsE(lines, i.val));
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board22with__compact__barrier(self, barrier) {
  const merged = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.compact);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(barrier);
  while (true) {
    let writer;
    let seq;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _writer = _x._0;
        const _seq = _x._1;
        writer = _writer;
        seq = _seq;
        break _L;
      }
    }
    let current;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(merged, writer);
        if (_bind === undefined) {
          _M0MPB3Map3setGslE(merged, writer, seq);
        } else {
          const _Some = _bind;
          const _current = _Some;
          current = _current;
          break _L$3;
        }
        break _L$2;
      }
      if (BigInt.asIntN(64, seq) > BigInt.asIntN(64, current)) {
        _M0MPB3Map3setGslE(merged, writer, seq);
      }
    }
    continue;
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(self.doc_id, self.clock_hint, self.cards, self.deleted, merged);
}
function _M0FP28kkkkikun14moonbit_2dcrdt13decode__local(text) {
  const lines = _M0FP28kkkkikun14moonbit_2dcrdt19snapshot__lines__of(text);
  if (_M0MPC15array5Array6lengthGsE(lines) < 6) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, 0), "moonbit-crdt-board-local")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14NotLocalRecord__);
  }
  const version_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 1));
  if (_M0MPC15array5Array6lengthGsE(version_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 0), "version")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  const v2 = _M0MPC15array5Array2atGsE(version_fields, 1) === "2";
  if (!v2 && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 1), "1")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError14UnknownVersion(_M0MPC15array5Array2atGsE(version_fields, 1)));
  }
  const writer_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 2));
  if (_M0MPC15array5Array6lengthGsE(writer_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(writer_fields, 0), "writer")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  let writer;
  const _bind = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(writer_fields, 1));
  if (_bind === undefined) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  } else {
    const _Some = _bind;
    const _v = _Some;
    writer = _v;
  }
  const clock_fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, 3));
  if (_M0MPC15array5Array6lengthGsE(clock_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(clock_fields, 0), "clock")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  let clock;
  const _bind$2 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(clock_fields, 1));
  if (_bind$2 === undefined) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  } else {
    const _Some = _bind$2;
    const _v = _Some;
    clock = _v;
  }
  const snapshot_at = new _M0TPB8MutLocalGiE(4);
  const _bind$3 = [];
  const barrier = _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(_bind$3, 0, 0), undefined);
  if (v2) {
    while (true) {
      if (snapshot_at.val < _M0MPC15array5Array6lengthGsE(lines)) {
        const fields = _M0FP28kkkkikun14moonbit_2dcrdt13split__fields(_M0MPC15array5Array2atGsE(lines, snapshot_at.val));
        if (_M0MPC15array5Array6lengthGsE(fields) === 3 && _M0MPC15array5Array2atGsE(fields, 0) === "compact") {
          let w;
          const _bind$4 = _M0FP28kkkkikun14moonbit_2dcrdt15unescape__field(_M0MPC15array5Array2atGsE(fields, 1));
          if (_bind$4 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$4;
            const _v = _Some;
            w = _v;
          }
          let seq;
          const _bind$5 = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(fields, 2));
          if (_bind$5 === undefined) {
            return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
          } else {
            const _Some = _bind$5;
            const _v = _Some;
            seq = _v;
          }
          _M0MPB3Map3setGslE(barrier, w, seq);
          snapshot_at.val = snapshot_at.val + 1 | 0;
        } else {
          break;
        }
        continue;
      } else {
        break;
      }
    }
  }
  if (snapshot_at.val >= _M0MPC15array5Array6lengthGsE(lines) || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, snapshot_at.val), "snapshot")) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(_M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError9Truncated__);
  }
  const embedded = _M0FP28kkkkikun14moonbit_2dcrdt10join__from(lines, snapshot_at.val + 1 | 0, "\n");
  let e;
  _L: {
    let board;
    _L$2: {
      const _bind$4 = _M0FP28kkkkikun14moonbit_2dcrdt16decode__snapshot(embedded);
      if (_bind$4.$tag === 0) {
        const _Decoded = _bind$4;
        const _board = _Decoded._0;
        board = _board;
        break _L$2;
      } else {
        const _Failed = _bind$4;
        const _e = _Failed._0;
        e = _e;
        break _L;
      }
    }
    const board$2 = v2 ? _M0MP28kkkkikun14moonbit_2dcrdt5Board22with__compact__barrier(board, barrier) : board;
    return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult8Restored(new _M0TP28kkkkikun14moonbit_2dcrdt11LocalRecord(writer, clock, board$2));
  }
  return new _M0DTP28kkkkikun14moonbit_2dcrdt11LocalResult11LocalFailed(e);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session5clock(self) {
  return self.clock;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self, id) {
  const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self.deleted, id);
  return !(_bind === undefined);
}
function _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3get(self, key) {
  let value;
  _L: {
    const _bind = _M0MPB3Map3getGsUllssEE(self.entries, key);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _value = _x._3;
      value = _value;
      break _L;
    }
  }
  return value;
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card6column(self) {
  const _bind = _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3get(self.column, "column");
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _v = _Some;
    return _v;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card5title(self) {
  const _bind = _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3get(self.title, "title");
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _v = _Some;
    return _v;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt5ORSet8elements(self) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.elems);
  while (true) {
    let elem;
    let dots;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        const _dots = _x._1;
        elem = _elem;
        dots = _dots;
        break _L;
      }
    }
    if (_M0MPC15array5Array6lengthGsE(dots) > 0) {
      _M0MPC15array5Array4pushGUssEE(out, elem);
    }
    continue;
  }
  return _M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(out);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board4view(self) {
  const order = new _M0TPB5ArrayGUssEE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.cards);
  while (true) {
    let id;
    let card;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        const _card = _x._1;
        id = _id;
        card = _card;
        break _L;
      }
    }
    if (!_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self, id)) {
      _M0MPC15array5Array4pushGUssEE(order, { _0: _M0MP28kkkkikun14moonbit_2dcrdt4Card6column(card), _1: id });
    }
    continue;
  }
  _M0MPC15array5Array8sort__byGUssEE(order, (a, b) => {
    const by_column = _M0FP28kkkkikun14moonbit_2dcrdt12lexical__cmp(a._0, b._0);
    return by_column !== 0 ? by_column : _M0FP28kkkkikun14moonbit_2dcrdt12lexical__cmp(a._1, b._1);
  });
  const cards = new _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt8CardViewE([], 0);
  const _it$2 = _M0MPC15array5Array4iterGUssEE(order);
  while (true) {
    let column;
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _column = _x._0;
        const _id = _x._1;
        column = _column;
        id = _id;
        break _L;
      }
    }
    let card;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self.cards, id);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _card = _Some;
          card = _card;
          break _L$3;
        }
        break _L$2;
      }
      _M0MPC15array5Array4pushGUssEE(cards, new _M0TP28kkkkikun14moonbit_2dcrdt8CardView(id, _M0MP28kkkkikun14moonbit_2dcrdt4Card5title(card), column, _M0MP28kkkkikun14moonbit_2dcrdt5ORSet8elements(card.tags)));
    }
    continue;
  }
  return new _M0TP28kkkkikun14moonbit_2dcrdt9BoardView(cards);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session4view(self) {
  return _M0MP28kkkkikun14moonbit_2dcrdt5Board4view(self.board);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board16compact__barrier(self) {
  return self.compact;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board3new(doc_id) {
  const _bind = [];
  const _tmp = _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt4CardE(new _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt4CardEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const _tmp$2 = _M0MPB3Map3MapGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(new _M0TPB9ArrayViewGUsRP28kkkkikun14moonbit_2dcrdt9TombstoneEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(doc_id, 0n, _tmp, _tmp$2, _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(_bind$3, 0, 0), undefined));
}
function _M0MP28kkkkikun14moonbit_2dcrdt9BoardView4find(self, id) {
  const _it = _M0MPC15array5Array4iterGUssEE(self.cards);
  while (true) {
    let card;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _card = _Some;
        card = _card;
        break _L;
      }
    }
    if (card.id === id) {
      return card;
    }
    continue;
  }
  return undefined;
}
function _M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(self) {
  return self.column;
}
function _M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(self) {
  return _M0MPC15array5Array4copyGsE(self.tags);
}
function _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(self) {
  return self.title;
}
function _M0MP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity3new(writer, clock) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity(writer, clock);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self, id) {
  return _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self.cards, id);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self, id, card) {
  const cards = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.cards);
  _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id, card);
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(self.doc_id, self.clock_hint, cards, self.deleted, self.compact);
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card16with__tag__added(self, node, tag) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(self.title, self.column, _M0MP28kkkkikun14moonbit_2dcrdt5ORSet3add(self.tags, node, tag));
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session22synced__through__value(self, writer) {
  const _bind = _M0MPB3Map3getGslE(self.seen, writer);
  if (_bind === undefined) {
    return 0n;
  } else {
    const _Some = _bind;
    const _v = _Some;
    return _v;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session13advance__seen(self, writer, seq) {
  const current = _M0MP28kkkkikun14moonbit_2dcrdt7Session22synced__through__value(self, writer);
  if (BigInt.asIntN(64, seq) > BigInt.asIntN(64, current)) {
    _M0MPB3Map3setGslE(self.seen, writer, seq);
    return;
  } else {
    return;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session15remember__local(self, id, seq, card) {
  _M0MPC15array5Array4pushGUssEE(self.history, new _M0TP28kkkkikun14moonbit_2dcrdt6Change(seq, id, card));
  _M0MP28kkkkikun14moonbit_2dcrdt7Session13advance__seen(self, self.writer, seq);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, seq) {
  let card;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self.board, id);
    if (_bind === undefined) {
      return;
    } else {
      const _Some = _bind;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  _M0MP28kkkkikun14moonbit_2dcrdt7Session15remember__local(self, id, seq, card);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board17with__clock__hint(self, hint) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(self.doc_id, hint, self.cards, self.deleted, self.compact);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self) {
  const hint = self.board.clock_hint;
  const base = BigInt.asIntN(64, self.clock) > BigInt.asIntN(64, hint) ? self.clock : hint;
  const next = BigInt.asUintN(64, base + 1n);
  self.clock = next;
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board17with__clock__hint(self.board, next);
  return next;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session8add__tag(self, id, tag) {
  if (_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self.board, id)) {
    return false;
  }
  let card;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self.board, id);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  const time = _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self.board, id, _M0MP28kkkkikun14moonbit_2dcrdt4Card16with__tag__added(card, self.writer, tag));
  _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, time);
  return true;
}
function _M0FP28kkkkikun14moonbit_2dcrdt12escape__char(ch) {
  return ch === 37 ? "%25" : ch === 32 ? "%20" : ch === 9 ? "%09" : ch === 10 ? "%0A" : ch === 13 ? "%0D" : ch === 59 ? "%3B" : ch === 61 ? "%3D" : ch === 124 ? "%7C" : ch === 44 ? "%2C" : _M0IPC14char4CharPB4Show10to__string(ch);
}
function _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(s.length + 8 | 0);
  const _it = _M0MPC16string6String4iter(s);
  while (true) {
    let ch;
    _L: {
      const _bind = _M0MPB4Iter4nextGcE(_it);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        ch = _ch;
        break _L;
      }
    }
    _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0FP28kkkkikun14moonbit_2dcrdt12escape__char(ch));
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun14moonbit_2dcrdt10emit__card(lines, id, card) {
  _M0MPC15array5Array4pushGUssEE(lines, `card ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(id)}`);
  let ts;
  _L: {
    _L$2: {
      const _bind = _M0MPB3Map3getGsUllssEE(card.title.entries, "title");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _ts = _Some;
        ts = _ts;
        break _L$2;
      }
      break _L;
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder, ts._0);
    const _tmp = _M0MPB13StringBuilder10to__string(_string_builder);
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder$2, ts._1);
    _M0MPC15array5Array4pushGUssEE(lines, `title ${_tmp} ${_M0MPB13StringBuilder10to__string(_string_builder$2)} ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(ts._2)} ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(ts._3)}`);
  }
  let ts$2;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsUllssEE(card.column.entries, "column");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _ts = _Some;
        ts$2 = _ts;
        break _L$3;
      }
      break _L$2;
    }
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder, ts$2._0);
    const _tmp = _M0MPB13StringBuilder10to__string(_string_builder);
    const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder$2, ts$2._1);
    _M0MPC15array5Array4pushGUssEE(lines, `column ${_tmp} ${_M0MPB13StringBuilder10to__string(_string_builder$2)} ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(ts$2._2)} ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(ts$2._3)}`);
  }
  const elems = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(card.tags.elems);
  while (true) {
    let elem;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        elem = _elem;
        break _L$3;
      }
    }
    _M0MPC15array5Array4pushGUssEE(elems, elem);
    continue;
  }
  const _it$2 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(elems));
  while (true) {
    let elem;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _elem = _Some;
        elem = _elem;
        break _L$3;
      }
    }
    let dots;
    const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(card.tags.elems, elem);
    if (_bind === undefined) {
      dots = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = _bind;
      const _d = _Some;
      dots = _d;
    }
    if (_M0MPC15array5Array6lengthGsE(dots) > 0) {
      const parts = new _M0TPB5ArrayGsE(["taglive", _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(elem)], 2);
      const _it$3 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(dots));
      while (true) {
        let dot;
        _L$4: {
          const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
          if (_bind$2 === undefined) {
            break;
          } else {
            const _Some = _bind$2;
            const _dot = _Some;
            dot = _dot;
            break _L$4;
          }
        }
        _M0MPC15array5Array4pushGUssEE(parts, _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(dot));
        continue;
      }
      _M0MPC15array5Array4pushGUssEE(lines, _M0FP28kkkkikun14moonbit_2dcrdt10join__with(parts, " "));
    }
    continue;
  }
  const dead_elems = new _M0TPB5ArrayGsE([], 0);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(card.tags.tombstones);
  while (true) {
    let elem;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _elem = _x._0;
        elem = _elem;
        break _L$3;
      }
    }
    _M0MPC15array5Array4pushGUssEE(dead_elems, elem);
    continue;
  }
  const _it$4 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(dead_elems));
  while (true) {
    let elem;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$4);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _elem = _Some;
        elem = _elem;
        break _L$3;
      }
    }
    let dots;
    const _bind = _M0MPB3Map3getGsRPB5ArrayGsEE(card.tags.tombstones, elem);
    if (_bind === undefined) {
      dots = new _M0TPB5ArrayGsE([], 0);
    } else {
      const _Some = _bind;
      const _d = _Some;
      dots = _d;
    }
    if (_M0MPC15array5Array6lengthGsE(dots) > 0) {
      const parts = new _M0TPB5ArrayGsE(["tagdead", _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(elem)], 2);
      const _it$5 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(dots));
      while (true) {
        let dot;
        _L$4: {
          const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$5);
          if (_bind$2 === undefined) {
            break;
          } else {
            const _Some = _bind$2;
            const _dot = _Some;
            dot = _dot;
            break _L$4;
          }
        }
        _M0MPC15array5Array4pushGUssEE(parts, _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(dot));
        continue;
      }
      _M0MPC15array5Array4pushGUssEE(lines, _M0FP28kkkkikun14moonbit_2dcrdt10join__with(parts, " "));
    }
    continue;
  }
  const replicas = new _M0TPB5ArrayGsE([], 0);
  const _it$5 = _M0MPB3Map4iterGsRPB5ArrayGsEE(card.tags.counters);
  while (true) {
    let replica;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$5);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _replica = _x._0;
        replica = _replica;
        break _L$3;
      }
    }
    _M0MPC15array5Array4pushGUssEE(replicas, replica);
    continue;
  }
  const _it$6 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(replicas));
  while (true) {
    let replica;
    _L$3: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$6);
      if (_bind === undefined) {
        return;
      } else {
        const _Some = _bind;
        const _replica = _Some;
        replica = _replica;
        break _L$3;
      }
    }
    let n;
    const _bind = _M0MPB3Map3getGslE(card.tags.counters, replica);
    if (_bind === undefined) {
      n = 0n;
    } else {
      const _Some = _bind;
      const _v = _Some;
      n = _v;
    }
    const _tmp = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(replica);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder, n);
    _M0MPC15array5Array4pushGUssEE(lines, `tagcount ${_tmp} ${_M0MPB13StringBuilder10to__string(_string_builder)}`);
    continue;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board16encode__snapshot(self) {
  const lines = new _M0TPB5ArrayGsE([], 0);
  _M0MPC15array5Array4pushGUssEE(lines, "moonbit-crdt-board-snapshot");
  _M0MPC15array5Array4pushGUssEE(lines, "version 1");
  _M0MPC15array5Array4pushGUssEE(lines, `doc ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(self.doc_id)}`);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, self.clock_hint);
  _M0MPC15array5Array4pushGUssEE(lines, `clock ${_M0MPB13StringBuilder10to__string(_string_builder)}`);
  const deleted_ids = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.deleted);
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(deleted_ids, id);
    continue;
  }
  const _it$2 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(deleted_ids));
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _id = _Some;
        id = _id;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(lines, `del ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(id)}`);
    continue;
  }
  const card_ids = new _M0TPB5ArrayGsE([], 0);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.cards);
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(card_ids, id);
    continue;
  }
  const _it$4 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(card_ids));
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$4);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _id = _Some;
        id = _id;
        break _L;
      }
    }
    let card;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self.cards, id);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _card = _Some;
          card = _card;
          break _L$3;
        }
        break _L$2;
      }
      _M0FP28kkkkikun14moonbit_2dcrdt10emit__card(lines, id, card);
    }
    continue;
  }
  _M0MPC15array5Array4pushGUssEE(lines, "end");
  return `${_M0FP28kkkkikun14moonbit_2dcrdt10join__with(lines, "\n")}\n`;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board20encode__snapshot__v2(self) {
  const lines = new _M0TPB5ArrayGsE([], 0);
  _M0MPC15array5Array4pushGUssEE(lines, "moonbit-crdt-board-snapshot");
  _M0MPC15array5Array4pushGUssEE(lines, "version 2");
  _M0MPC15array5Array4pushGUssEE(lines, `doc ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(self.doc_id)}`);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, self.clock_hint);
  _M0MPC15array5Array4pushGUssEE(lines, `clock ${_M0MPB13StringBuilder10to__string(_string_builder)}`);
  const barrier_writers = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.compact);
  while (true) {
    let writer;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _writer = _x._0;
        writer = _writer;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(barrier_writers, writer);
    continue;
  }
  const _it$2 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(barrier_writers));
  while (true) {
    let writer;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _writer = _Some;
        writer = _writer;
        break _L;
      }
    }
    let seq;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(self.compact, writer);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _seq = _Some;
          seq = _seq;
          break _L$3;
        }
        break _L$2;
      }
      const _tmp = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(writer);
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGlE(_string_builder$2, seq);
      _M0MPC15array5Array4pushGUssEE(lines, `compact ${_tmp} ${_M0MPB13StringBuilder10to__string(_string_builder$2)}`);
    }
    continue;
  }
  const deleted_ids = new _M0TPB5ArrayGsE([], 0);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.deleted);
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(deleted_ids, id);
    continue;
  }
  const _it$4 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(deleted_ids));
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$4);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _id = _Some;
        id = _id;
        break _L;
      }
    }
    let tomb;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(self.deleted, id);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _tomb = _Some;
          tomb = _tomb;
          break _L$3;
        }
        break _L$2;
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGsE(tomb.writer, "") && BigInt.asIntN(64, tomb.seq) > BigInt.asIntN(64, 0n)) {
        const _tmp = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(id);
        const _tmp$2 = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(tomb.writer);
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGlE(_string_builder$2, tomb.seq);
        _M0MPC15array5Array4pushGUssEE(lines, `del ${_tmp} ${_tmp$2} ${_M0MPB13StringBuilder10to__string(_string_builder$2)}`);
      } else {
        _M0MPC15array5Array4pushGUssEE(lines, `del ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(id)}`);
      }
    }
    continue;
  }
  const card_ids = new _M0TPB5ArrayGsE([], 0);
  const _it$5 = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.cards);
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$5);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(card_ids, id);
    continue;
  }
  const _it$6 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(card_ids));
  while (true) {
    let id;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$6);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _id = _Some;
        id = _id;
        break _L;
      }
    }
    let card;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self.cards, id);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _card = _Some;
          card = _card;
          break _L$3;
        }
        break _L$2;
      }
      _M0FP28kkkkikun14moonbit_2dcrdt10emit__card(lines, id, card);
    }
    continue;
  }
  _M0MPC15array5Array4pushGUssEE(lines, "end");
  return `${_M0FP28kkkkikun14moonbit_2dcrdt10join__with(lines, "\n")}\n`;
}
function _M0FP28kkkkikun14moonbit_2dcrdt21decode__snapshot__for(text, expected_doc) {
  let e;
  _L: {
    let board;
    _L$2: {
      const _bind = _M0FP28kkkkikun14moonbit_2dcrdt16decode__snapshot(text);
      if (_bind.$tag === 0) {
        const _Decoded = _bind;
        const _board = _Decoded._0;
        board = _board;
        break _L$2;
      } else {
        const _Failed = _bind;
        const _e = _Failed._0;
        e = _e;
        break _L;
      }
    }
    return board.doc_id === expected_doc ? new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult7Decoded(board) : new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError13WrongDocument(board.doc_id));
  }
  return new _M0DTP28kkkkikun14moonbit_2dcrdt14SnapshotResult6Failed(e);
}
function _M0FP28kkkkikun14moonbit_2dcrdt20covered__by__barrier(barrier, node, wall) {
  let seq;
  _L: {
    const _bind = _M0MPB3Map3getGslE(barrier, node);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _seq = _Some;
      seq = _seq;
      break _L;
    }
  }
  return BigInt.asIntN(64, wall) <= BigInt.asIntN(64, seq);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board13card__created(id) {
  const parts = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(id, _M0MP28kkkkikun14moonbit_2dcrdt5Board13card__createdN6recordS2685));
  while (true) {
    let part;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _part = _Some;
        part = _part;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(parts, _M0MPC16string10StringView9to__owned(part));
    continue;
  }
  if (_M0MPC15array5Array6lengthGsE(parts) !== 2) {
    return undefined;
  }
  let time;
  _L: {
    const _bind = _M0FP28kkkkikun14moonbit_2dcrdt10parse__i64(_M0MPC15array5Array2atGsE(parts, 1));
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _time = _Some;
      time = _time;
      break _L;
    }
  }
  return { _0: _M0MPC15array5Array2atGsE(parts, 0), _1: time };
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card5merge(a, b) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister5merge(a.title, b.title), _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister5merge(a.column, b.column), _M0MP28kkkkikun14moonbit_2dcrdt5ORSet5merge(a.tags, b.tags));
}
function _M0MP28kkkkikun14moonbit_2dcrdt9Tombstone5merge(a, b) {
  if (a.writer === "") {
    return b;
  }
  if (b.writer === "") {
    return a;
  }
  if (BigInt.asIntN(64, b.seq) > BigInt.asIntN(64, a.seq)) {
    return b;
  }
  if (BigInt.asIntN(64, a.seq) > BigInt.asIntN(64, b.seq)) {
    return a;
  }
  if (_M0IP016_24default__implPB7Compare2gtGsE(b.writer, a.writer)) {
    return b;
  }
  return a;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board5merge(a, b) {
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(a.doc_id, b.doc_id)) {
    return a;
  }
  const cards = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.cards);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.cards);
  while (true) {
    let id;
    let other;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        const _other = _x._1;
        id = _id;
        other = _other;
        break _L;
      }
    }
    let mine;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id);
        if (_bind === undefined) {
          let stale;
          let writer;
          let time;
          _L$4: {
            _L$5: {
              const _bind$2 = _M0MP28kkkkikun14moonbit_2dcrdt5Board13card__created(id);
              if (_bind$2 === undefined) {
                stale = false;
              } else {
                const _Some = _bind$2;
                const _x = _Some;
                const _writer = _x._0;
                const _time = _x._1;
                writer = _writer;
                time = _time;
                break _L$5;
              }
              break _L$4;
            }
            stale = _M0FP28kkkkikun14moonbit_2dcrdt20covered__by__barrier(a.compact, writer, time) && !_M0MPB3Map8containsGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(a.deleted, id);
          }
          if (!stale) {
            _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id, other);
          }
        } else {
          const _Some = _bind;
          const _mine = _Some;
          mine = _mine;
          break _L$3;
        }
        break _L$2;
      }
      _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id, _M0MP28kkkkikun14moonbit_2dcrdt4Card5merge(mine, other));
    }
    continue;
  }
  const deleted = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.deleted);
  const _it$2 = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.deleted);
  while (true) {
    let id;
    let other;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        const _other = _x._1;
        id = _id;
        other = _other;
        break _L;
      }
    }
    let mine;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id);
        if (_bind === undefined) {
          _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id, other);
        } else {
          const _Some = _bind;
          const _mine = _Some;
          mine = _mine;
          break _L$3;
        }
        break _L$2;
      }
      _M0MPB3Map3setGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id, _M0MP28kkkkikun14moonbit_2dcrdt9Tombstone5merge(mine, other));
    }
    continue;
  }
  const compact = _M0MPB3Map4copyGsRPB5ArrayGsEE(a.compact);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(b.compact);
  while (true) {
    let writer;
    let seq;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _writer = _x._0;
        const _seq = _x._1;
        writer = _writer;
        seq = _seq;
        break _L;
      }
    }
    let current;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(compact, writer);
        if (_bind === undefined) {
          _M0MPB3Map3setGslE(compact, writer, seq);
        } else {
          const _Some = _bind;
          const _current = _Some;
          current = _current;
          break _L$3;
        }
        break _L$2;
      }
      if (BigInt.asIntN(64, seq) > BigInt.asIntN(64, current)) {
        _M0MPB3Map3setGslE(compact, writer, seq);
      }
    }
    continue;
  }
  const hint = BigInt.asIntN(64, b.clock_hint) > BigInt.asIntN(64, a.clock_hint) ? b.clock_hint : a.clock_hint;
  return new _M0TP28kkkkikun14moonbit_2dcrdt5Board(a.doc_id, hint, cards, deleted, compact);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session17is__past__barrier(self, barrier) {
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(barrier);
  while (true) {
    let writer;
    let seq;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _writer = _x._0;
        const _seq = _x._1;
        writer = _writer;
        seq = _seq;
        break _L;
      }
    }
    if (BigInt.asIntN(64, _M0MP28kkkkikun14moonbit_2dcrdt7Session22synced__through__value(self, writer)) < BigInt.asIntN(64, seq)) {
      return false;
    }
    continue;
  }
  return true;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board9has__card(self, id) {
  const _bind = _M0MPB3Map3getGsRP28kkkkikun14moonbit_2dcrdt4CardE(self.cards, id);
  return !(_bind === undefined);
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board19reclaim__tombstones(self, barrier) {
  const deleted = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.deleted);
  const cards = _M0MPB3Map4copyGsRPB5ArrayGsEE(self.cards);
  const reclaimed = new _M0TPB8MutLocalGiE(0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.deleted);
  while (true) {
    let id;
    let tomb;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        const _tomb = _x._1;
        id = _id;
        tomb = _tomb;
        break _L;
      }
    }
    let covered;
    let s;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(barrier, tomb.writer);
        if (_bind === undefined) {
          covered = false;
        } else {
          const _Some = _bind;
          const _s = _Some;
          s = _s;
          break _L$3;
        }
        break _L$2;
      }
      covered = BigInt.asIntN(64, s) >= BigInt.asIntN(64, tomb.seq);
    }
    if (covered && BigInt.asIntN(64, tomb.seq) > BigInt.asIntN(64, 0n)) {
      _M0MPB3Map6removeGsRP28kkkkikun14moonbit_2dcrdt9TombstoneE(deleted, id);
      _M0MPB3Map6removeGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id);
      reclaimed.val = reclaimed.val + 1 | 0;
    }
    continue;
  }
  return { _0: new _M0TP28kkkkikun14moonbit_2dcrdt5Board(self.doc_id, self.clock_hint, cards, deleted, self.compact), _1: reclaimed.val };
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board22filtered__for__barrier(self, barrier, snapshot) {
  let board;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board19reclaim__tombstones(self, barrier);
    const _board = _bind._0;
    board = _board;
    break _L;
  }
  const cards = _M0MPB3Map4copyGsRPB5ArrayGsEE(board.cards);
  const dropped = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(board.cards);
  while (true) {
    let id;
    _L$2: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L$2;
      }
    }
    let covered;
    let writer;
    let time;
    _L$3: {
      _L$4: {
        const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board13card__created(id);
        if (_bind === undefined) {
          covered = false;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _writer = _x._0;
          const _time = _x._1;
          writer = _writer;
          time = _time;
          break _L$4;
        }
        break _L$3;
      }
      covered = _M0FP28kkkkikun14moonbit_2dcrdt20covered__by__barrier(barrier, writer, time);
    }
    const visible_there = _M0MP28kkkkikun14moonbit_2dcrdt5Board9has__card(snapshot, id) && !_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(snapshot, id);
    if (covered && !visible_there) {
      _M0MPB3Map6removeGsRP28kkkkikun14moonbit_2dcrdt4CardE(cards, id);
      _M0MPC15array5Array4pushGUssEE(dropped, id);
    }
    continue;
  }
  return { _0: new _M0TP28kkkkikun14moonbit_2dcrdt5Board(board.doc_id, board.clock_hint, cards, board.deleted, board.compact), _1: dropped };
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session21raise__history__floor(self, floor) {
  const latest = _M0MP28kkkkikun14moonbit_2dcrdt7Session22synced__through__value(self, self.writer);
  const bound = BigInt.asIntN(64, floor) > BigInt.asIntN(64, latest) ? latest : floor;
  if (BigInt.asIntN(64, bound) > BigInt.asIntN(64, self.history_floor)) {
    self.history_floor = bound;
    return;
  } else {
    return;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session19reset__for__barrier(self, barrier, snapshot) {
  let filtered;
  let dropped_ids;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board22filtered__for__barrier(self.board, barrier, snapshot);
    const _filtered = _bind._0;
    const _dropped_ids = _bind._1;
    filtered = _filtered;
    dropped_ids = _dropped_ids;
    break _L;
  }
  let own_floor;
  const _bind = _M0MPB3Map3getGslE(barrier, self.writer);
  if (_bind === undefined) {
    own_floor = 0n;
  } else {
    const _Some = _bind;
    const _v = _Some;
    own_floor = _v;
  }
  const dropped_edits = new _M0TPB8MutLocalGiE(0);
  const _it = _M0MPC15array5Array4iterGUssEE(self.history);
  while (true) {
    let change;
    _L$2: {
      const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind$2 === undefined) {
        break;
      } else {
        const _Some = _bind$2;
        const _change = _Some;
        change = _change;
        break _L$2;
      }
    }
    if (BigInt.asIntN(64, change.seq) > BigInt.asIntN(64, own_floor) && _M0MPC15array5Array8containsGsE(dropped_ids, change.card_id)) {
      const _bind$2 = change.card;
      if (_bind$2 === undefined) {
      } else {
        dropped_edits.val = dropped_edits.val + 1 | 0;
      }
    }
    continue;
  }
  self.reset_dropped = self.reset_dropped + dropped_edits.val | 0;
  const kept = new _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt6ChangeE([], 0);
  const _it$2 = _M0MPC15array5Array4iterGUssEE(self.history);
  while (true) {
    let change;
    _L$2: {
      const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind$2 === undefined) {
        break;
      } else {
        const _Some = _bind$2;
        const _change = _Some;
        change = _change;
        break _L$2;
      }
    }
    if (BigInt.asIntN(64, change.seq) > BigInt.asIntN(64, own_floor)) {
      _M0MPC15array5Array4pushGUssEE(kept, change);
    }
    continue;
  }
  self.history = kept;
  _M0MP28kkkkikun14moonbit_2dcrdt7Session21raise__history__floor(self, own_floor);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board5merge(filtered, snapshot);
  const _it$3 = _M0MPB3Map4iterGsRPB5ArrayGsEE(barrier);
  while (true) {
    let writer;
    let seq;
    _L$2: {
      const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
      if (_bind$2 === undefined) {
        return;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        const _writer = _x._0;
        const _seq = _x._1;
        writer = _writer;
        seq = _seq;
        break _L$2;
      }
    }
    _M0MP28kkkkikun14moonbit_2dcrdt7Session13advance__seen(self, writer, seq);
    continue;
  }
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session5board(self) {
  return self.board;
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card3new(title, column, wall, node) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3set(_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3new(), node, "title", title, wall, 0n), _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3set(_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3new(), node, "column", column, wall, 0n), _M0MP28kkkkikun14moonbit_2dcrdt5ORSet3new());
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session12create__card(self, title, column) {
  const time = _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self);
  const _tmp = self.writer;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, time);
  const id = `${_tmp}@${_M0MPB13StringBuilder10to__string(_string_builder)}`;
  const card = _M0MP28kkkkikun14moonbit_2dcrdt4Card3new(title, column, time, self.writer);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self.board, id, card);
  _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, time);
  return id;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session16export__snapshot(self) {
  return _M0MP28kkkkikun14moonbit_2dcrdt5Board16encode__snapshot(self.board);
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card12with__column(self, column, wall, node) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(self.title, _M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3set(self.column, node, "column", column, wall, 0n), self.tags);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session10move__card(self, id, column) {
  if (_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self.board, id)) {
    return false;
  }
  let card;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self.board, id);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  const time = _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self.board, id, _M0MP28kkkkikun14moonbit_2dcrdt4Card12with__column(card, column, time, self.writer));
  _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, time);
  return true;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session12merge__board(self, remote) {
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(remote.doc_id, self.board.doc_id)) {
    return new _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult8Rejected(new _M0DTP28kkkkikun14moonbit_2dcrdt13SnapshotError13WrongDocument(remote.doc_id));
  }
  const barrier = _M0MP28kkkkikun14moonbit_2dcrdt5Board16compact__barrier(remote);
  if (!_M0MP28kkkkikun14moonbit_2dcrdt7Session17is__past__barrier(self, barrier)) {
    _M0MP28kkkkikun14moonbit_2dcrdt7Session19reset__for__barrier(self, barrier, remote);
    return _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged__;
  }
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board5merge(self.board, remote);
  const hint = self.board.clock_hint;
  if (BigInt.asIntN(64, hint) > BigInt.asIntN(64, self.clock)) {
    self.clock = hint;
  }
  return _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult6Merged__;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session17receive__snapshot(self, text) {
  let e;
  _L: {
    let remote;
    _L$2: {
      const _bind = _M0FP28kkkkikun14moonbit_2dcrdt21decode__snapshot__for(text, self.board.doc_id);
      if (_bind.$tag === 0) {
        const _Decoded = _bind;
        const _remote = _Decoded._0;
        remote = _remote;
        break _L$2;
      } else {
        const _Failed = _bind;
        const _e = _Failed._0;
        e = _e;
        break _L;
      }
    }
    return _M0MP28kkkkikun14moonbit_2dcrdt7Session12merge__board(self, remote);
  }
  return new _M0DTP28kkkkikun14moonbit_2dcrdt13ReceiveResult8Rejected(e);
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card18with__tag__removed(self, tag) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(self.title, self.column, _M0MP28kkkkikun14moonbit_2dcrdt5ORSet6remove(self.tags, tag));
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session11remove__tag(self, id, tag) {
  if (_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self.board, id)) {
    return false;
  }
  let card;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self.board, id);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  const time = _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self.board, id, _M0MP28kkkkikun14moonbit_2dcrdt4Card18with__tag__removed(card, tag));
  _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, time);
  return true;
}
function _M0MP28kkkkikun14moonbit_2dcrdt4Card11with__title(self, title, wall, node) {
  return new _M0TP28kkkkikun14moonbit_2dcrdt4Card(_M0MP28kkkkikun14moonbit_2dcrdt11LWWRegister3set(self.title, node, "title", title, wall, 0n), self.column, self.tags);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session12rename__card(self, id, title) {
  if (_M0MP28kkkkikun14moonbit_2dcrdt5Board11is__deleted(self.board, id)) {
    return false;
  }
  let card;
  _L: {
    const _bind = _M0MP28kkkkikun14moonbit_2dcrdt5Board4card(self.board, id);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  const time = _M0MP28kkkkikun14moonbit_2dcrdt7Session13reserve__time(self);
  self.board = _M0MP28kkkkikun14moonbit_2dcrdt5Board10with__card(self.board, id, _M0MP28kkkkikun14moonbit_2dcrdt4Card11with__title(card, title, time, self.writer));
  _M0MP28kkkkikun14moonbit_2dcrdt7Session12record__card(self, id, time);
  return true;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session5start(board, identity) {
  const hint = board.clock_hint;
  const clock = BigInt.asIntN(64, identity.clock) > BigInt.asIntN(64, hint) ? identity.clock : hint;
  const _tmp = identity.writer;
  const _tmp$2 = new _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt6ChangeE([], 0);
  const _bind = [];
  return new _M0TP28kkkkikun14moonbit_2dcrdt7Session(board, _tmp, clock, _tmp$2, _M0MPB3Map3MapGslE(new _M0TPB9ArrayViewGUslEE(_bind, 0, 0), undefined), 0, 0n);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session7restore(record) {
  const session = _M0MP28kkkkikun14moonbit_2dcrdt7Session5start(record.board, _M0MP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity3new(record.writer, record.clock));
  _M0MPB3Map3setGslE(session.seen, record.writer, record.clock);
  return session;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board22has__compaction__state(self) {
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.compact);
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
    if (_bind === undefined) {
      break;
    } else {
      return true;
    }
  }
  const _it$2 = _M0MPB3Map4iterGsRPB5ArrayGsEE(self.deleted);
  while (true) {
    let tomb;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _tomb = _x._1;
        tomb = _tomb;
        break _L;
      }
    }
    if (_M0IP016_24default__implPB2Eq10not__equalGsE(tomb.writer, "")) {
      return true;
    }
    continue;
  }
  return false;
}
function _M0FP28kkkkikun14moonbit_2dcrdt13encode__local(board, writer, clock) {
  if (!_M0MP28kkkkikun14moonbit_2dcrdt5Board22has__compaction__state(board)) {
    const out = new _M0TPB8MutLocalGsE("moonbit-crdt-board-local\n");
    out.val = `${out.val}version 1\n`;
    out.val = `${out.val}writer ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(writer)}\n`;
    const _tmp = out.val;
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGlE(_string_builder, clock);
    out.val = `${_tmp}clock ${_M0MPB13StringBuilder10to__string(_string_builder)}\n`;
    out.val = `${out.val}snapshot\n`;
    return `${out.val}${_M0MP28kkkkikun14moonbit_2dcrdt5Board16encode__snapshot(board)}`;
  }
  const out = new _M0TPB8MutLocalGsE("moonbit-crdt-board-local\n");
  out.val = `${out.val}version 2\n`;
  out.val = `${out.val}writer ${_M0FP28kkkkikun14moonbit_2dcrdt13escape__field(writer)}\n`;
  const _tmp = out.val;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGlE(_string_builder, clock);
  out.val = `${_tmp}clock ${_M0MPB13StringBuilder10to__string(_string_builder)}\n`;
  const barrier = _M0MP28kkkkikun14moonbit_2dcrdt5Board16compact__barrier(board);
  const writers = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB3Map4iterGsRPB5ArrayGsEE(barrier);
  while (true) {
    let w;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _w = _x._0;
        w = _w;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(writers, w);
    continue;
  }
  const _it$2 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun14moonbit_2dcrdt13sort__strings(writers));
  while (true) {
    let w;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _w = _Some;
        w = _w;
        break _L;
      }
    }
    let seq;
    _L$2: {
      _L$3: {
        const _bind = _M0MPB3Map3getGslE(barrier, w);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _seq = _Some;
          seq = _seq;
          break _L$3;
        }
        break _L$2;
      }
      const _tmp$2 = out.val;
      const _tmp$3 = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(w);
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGlE(_string_builder$2, seq);
      out.val = `${_tmp$2}compact ${_tmp$3} ${_M0MPB13StringBuilder10to__string(_string_builder$2)}\n`;
    }
    continue;
  }
  out.val = `${out.val}snapshot\n`;
  return `${out.val}${_M0MP28kkkkikun14moonbit_2dcrdt5Board20encode__snapshot__v2(board)}`;
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(self) {
  return _M0FP28kkkkikun14moonbit_2dcrdt13encode__local(self.board, self.writer, self.clock);
}
function _M0MP28kkkkikun14moonbit_2dcrdt7Session6writer(self) {
  return self.writer;
}
function _M0MP28kkkkikun14moonbit_2dcrdt13SnapshotError7message(self) {
  let doc;
  _L: {
    let v;
    _L$2: {
      switch (self.$tag) {
        case 0: {
          return "not a board snapshot";
        }
        case 1: {
          const _UnknownVersion = self;
          const _v = _UnknownVersion._0;
          v = _v;
          break _L$2;
        }
        case 2: {
          return "snapshot is truncated or malformed";
        }
        case 3: {
          const _WrongDocument = self;
          const _doc = _WrongDocument._0;
          doc = _doc;
          break _L;
        }
        default: {
          return "not a local recovery record";
        }
      }
    }
    return `unknown snapshot version: ${v}`;
  }
  return `snapshot belongs to another document: ${doc}`;
}
function _M0MP28kkkkikun14moonbit_2dcrdt5Board7doc__id(self) {
  return self.doc_id;
}
function _M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(self) {
  return self.id;
}
function _M0MP28kkkkikun14moonbit_2dcrdt8CardView8has__tag(self, tag) {
  return _M0MPC15array5Array8containsGsE(self.tags, tag);
}
function _M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(self) {
  return _M0MPC15array5Array4copyGsE(self.cards);
}
function _M0FP28kkkkikun16moonbit_2drounds3err(code, message) {
  return `ERR\t${code}\t${message}`;
}
function _M0FP28kkkkikun16moonbit_2drounds12has__control(text) {
  const _it = _M0MPC16string6String4iter(text);
  while (true) {
    let ch;
    _L: {
      const _bind = _M0MPB4Iter4nextGcE(_it);
      if (_bind === -1) {
        break;
      } else {
        const _Some = _bind;
        const _ch = _Some;
        ch = _ch;
        break _L;
      }
    }
    if (ch === 9 || (ch === 10 || ch === 13)) {
      return true;
    }
    continue;
  }
  return false;
}
function _M0FP28kkkkikun16moonbit_2drounds11clean__text(raw) {
  const text = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  return text === "" || _M0FP28kkkkikun16moonbit_2drounds12has__control(text) ? undefined : text;
}
function _M0FP28kkkkikun16moonbit_2drounds12valid__label(raw) {
  const text = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(raw, undefined));
  return _M0IP016_24default__implPB2Eq10not__equalGsE(text, "") && !_M0FP28kkkkikun16moonbit_2drounds12has__control(text);
}
function _M0FP28kkkkikun16moonbit_2drounds10is__status(status) {
  return status === "pending" || (status === "ok" || status === "issue");
}
function _M0FP28kkkkikun16moonbit_2drounds12status__rank(status) {
  return status === "issue" ? 0 : status === "pending" ? 1 : 2;
}
function _M0FP28kkkkikun16moonbit_2drounds19round__lexical__cmp(a, b) {
  const ua = _M0MPC16string6String11code__units(a);
  const ub = _M0MPC16string6String11code__units(b);
  const limit = _M0MPC15array9ArrayView6lengthGkE(ua) < _M0MPC15array9ArrayView6lengthGkE(ub) ? _M0MPC15array9ArrayView6lengthGkE(ua) : _M0MPC15array9ArrayView6lengthGkE(ub);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < limit) {
      if (_M0MPC15array9ArrayView2atGkE(ua, i.val) < _M0MPC15array9ArrayView2atGkE(ub, i.val)) {
        return -1;
      }
      if (_M0MPC15array9ArrayView2atGkE(ua, i.val) > _M0MPC15array9ArrayView2atGkE(ub, i.val)) {
        return 1;
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array9ArrayView6lengthGkE(ua) < _M0MPC15array9ArrayView6lengthGkE(ub) ? -1 : _M0MPC15array9ArrayView6lengthGkE(ua) > _M0MPC15array9ArrayView6lengthGkE(ub) ? 1 : 0;
}
function _M0FP28kkkkikun16moonbit_2drounds11sort__cards(cards) {
  const out = new _M0TPB5ArrayGRP28kkkkikun14moonbit_2dcrdt8CardViewE([], 0);
  const _it = _M0MPC15array5Array4iterGUssEE(cards);
  while (true) {
    let card;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _card = _Some;
        card = _card;
        break _L;
      }
    }
    const pos = new _M0TPB8MutLocalGiE(_M0MPC15array5Array6lengthGsE(out));
    while (true) {
      if (pos.val > 0) {
        const prev = _M0MPC15array5Array2atGsE(out, pos.val - 1 | 0);
        const prev_rank = _M0FP28kkkkikun16moonbit_2drounds12status__rank(_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(prev));
        const rank = _M0FP28kkkkikun16moonbit_2drounds12status__rank(_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card));
        const after = rank < prev_rank ? true : rank > prev_rank ? false : _M0FP28kkkkikun16moonbit_2drounds19round__lexical__cmp(_M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(card), _M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(prev)) < 0;
        if (!after) {
          break;
        }
        pos.val = pos.val - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array6insertGsE(out, pos.val, card);
    continue;
  }
  return out;
}
function _M0FP28kkkkikun16moonbit_2drounds12sorted__tags(tags) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPC15array5Array4iterGUssEE(tags);
  while (true) {
    let tag;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _tag = _Some;
        tag = _tag;
        break _L;
      }
    }
    const pos = new _M0TPB8MutLocalGiE(_M0MPC15array5Array6lengthGsE(out));
    while (true) {
      if (pos.val > 0 && _M0FP28kkkkikun16moonbit_2drounds19round__lexical__cmp(tag, _M0MPC15array5Array2atGsE(out, pos.val - 1 | 0)) < 0) {
        pos.val = pos.val - 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC15array5Array6insertGsE(out, pos.val, tag);
    continue;
  }
  return out;
}
function _M0FP28kkkkikun16moonbit_2drounds9tags__key(tags) {
  const sorted = _M0FP28kkkkikun16moonbit_2drounds12sorted__tags(tags);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const first = new _M0TPB8MutLocalGbE(true);
  const _it = _M0MPC15array5Array4iterGUssEE(sorted);
  while (true) {
    let tag;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _tag = _Some;
        tag = _tag;
        break _L;
      }
    }
    if (first.val) {
      first.val = false;
    } else {
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
    }
    _M0IPB13StringBuilderPB6Logger13write__string(buf, tag);
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds20parse__nonneg__int64(s) {
  const units = _M0MPC16string6String11code__units(s);
  if (_M0MPC15array9ArrayView6lengthGkE(units) === 0) {
    return undefined;
  }
  const value = new _M0TPB8MutLocalGlE(0n);
  const i = new _M0TPB8MutLocalGiE(0);
  while (true) {
    if (i.val < _M0MPC15array9ArrayView6lengthGkE(units)) {
      const d = _M0MPC15array9ArrayView2atGkE(units, i.val);
      if (d < 48 || d > 57) {
        return undefined;
      }
      const digit = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(d)) - 48n);
      const _tmp = value.val;
      const _tmp$2 = BigInt.asUintN(64, 9223372036854775807n - digit);
      if (10n === 0n) {
        $panic();
      }
      if (BigInt.asIntN(64, _tmp) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$2) / BigInt.asIntN(64, 10n)))) {
        return undefined;
      }
      value.val = BigInt.asUintN(64, BigInt.asUintN(64, value.val * 10n) + digit);
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return value.val;
}
function _M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(s) {
  const _bind = _M0FP28kkkkikun16moonbit_2drounds20parse__nonneg__int64(s);
  return !(_bind === undefined);
}
function _M0FP28kkkkikun16moonbit_2drounds13format__lines(text) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(text, _M0FP28kkkkikun16moonbit_2drounds13format__linesN6recordS3072));
  while (true) {
    let line;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _line = _Some;
        line = _line;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(out, _M0MPC16string10StringView9to__owned(line));
    continue;
  }
  return out;
}
function _M0FP28kkkkikun16moonbit_2drounds14format__fields(line) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(line, _M0FP28kkkkikun16moonbit_2drounds14format__fieldsN6recordS3082));
  while (true) {
    let part;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _part = _Some;
        part = _part;
        break _L;
      }
    }
    _M0MPC15array5Array4pushGUssEE(out, _M0MPC16string10StringView9to__owned(part));
    continue;
  }
  return out;
}
function _M0FP28kkkkikun16moonbit_2drounds19join__format__lines(lines, start, sep) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const first = new _M0TPB8MutLocalGbE(true);
  const i = new _M0TPB8MutLocalGiE(start);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      if (first.val) {
        first.val = false;
      } else {
        _M0IPB13StringBuilderPB6Logger13write__string(buf, sep);
      }
      _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPC15array5Array2atGsE(lines, i.val));
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds24scan__snapshot__integers(text) {
  const lines = _M0FP28kkkkikun16moonbit_2drounds13format__lines(text);
  if (_M0MPC15array5Array6lengthGsE(lines) < 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, 0), "moonbit-crdt-board-snapshot")) {
    return 2;
  }
  const version_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 1));
  if (_M0MPC15array5Array6lengthGsE(version_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 0), "version")) {
    return 2;
  }
  let v2;
  if (_M0MPC15array5Array2atGsE(version_fields, 1) === "2") {
    v2 = true;
  } else {
    if (_M0MPC15array5Array2atGsE(version_fields, 1) === "1") {
      v2 = false;
    } else {
      return 2;
    }
  }
  if (_M0MPC15array5Array6lengthGsE(lines) < 4) {
    return 2;
  }
  const doc_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 2));
  if (_M0MPC15array5Array6lengthGsE(doc_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(doc_fields, 0), "doc")) {
    return 2;
  }
  const clock_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 3));
  if (_M0MPC15array5Array6lengthGsE(clock_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(clock_fields, 0), "clock")) {
    return 2;
  }
  if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(clock_fields, 1))) {
    return 1;
  }
  const i = new _M0TPB8MutLocalGiE(4);
  const saw_end = new _M0TPB8MutLocalGbE(false);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      const line = _M0MPC15array5Array2atGsE(lines, i.val);
      if (line.length === 0) {
        i.val = i.val + 1 | 0;
        continue;
      }
      if (line === "end") {
        saw_end.val = true;
        i.val = i.val + 1 | 0;
        break;
      }
      const fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(line);
      if (_M0MPC15array5Array6lengthGsE(fields) === 0) {
        return 2;
      }
      if (_M0MPC15array5Array2atGsE(fields, 0) === "del") {
        if (_M0MPC15array5Array6lengthGsE(fields) !== 2 && _M0MPC15array5Array6lengthGsE(fields) !== 4) {
          return 2;
        }
        if (_M0MPC15array5Array6lengthGsE(fields) === 4) {
          if (!v2) {
            return 2;
          }
          if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(fields, 3))) {
            return 1;
          }
        }
        i.val = i.val + 1 | 0;
      } else {
        if (_M0MPC15array5Array2atGsE(fields, 0) === "compact") {
          if (!v2 || _M0MPC15array5Array6lengthGsE(fields) !== 3) {
            return 2;
          }
          if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(fields, 2))) {
            return 1;
          }
          i.val = i.val + 1 | 0;
        } else {
          if (_M0MPC15array5Array2atGsE(fields, 0) === "card") {
            if (_M0MPC15array5Array6lengthGsE(fields) !== 2) {
              return 2;
            }
            i.val = i.val + 1 | 0;
            if (i.val >= _M0MPC15array5Array6lengthGsE(lines)) {
              return 2;
            }
            const title_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, i.val));
            if (_M0MPC15array5Array6lengthGsE(title_fields) !== 5 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(title_fields, 0), "title")) {
              return 2;
            }
            if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(title_fields, 1)) || !_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(title_fields, 2))) {
              return 1;
            }
            i.val = i.val + 1 | 0;
            if (i.val >= _M0MPC15array5Array6lengthGsE(lines)) {
              return 2;
            }
            const column_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, i.val));
            if (_M0MPC15array5Array6lengthGsE(column_fields) !== 5 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(column_fields, 0), "column")) {
              return 2;
            }
            if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(column_fields, 1)) || !_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(column_fields, 2))) {
              return 1;
            }
            i.val = i.val + 1 | 0;
            while (true) {
              if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
                const tag_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, i.val));
                if (_M0MPC15array5Array6lengthGsE(tag_fields) === 0 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "taglive") && (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "tagdead") && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(tag_fields, 0), "tagcount"))) {
                  break;
                }
                if (_M0MPC15array5Array2atGsE(tag_fields, 0) === "taglive" || _M0MPC15array5Array2atGsE(tag_fields, 0) === "tagdead") {
                  if (_M0MPC15array5Array6lengthGsE(tag_fields) < 3) {
                    return 2;
                  }
                } else {
                  if (_M0MPC15array5Array6lengthGsE(tag_fields) !== 3) {
                    return 2;
                  }
                  if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(tag_fields, 2))) {
                    return 1;
                  }
                }
                i.val = i.val + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return 2;
          }
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (!saw_end.val) {
    return 2;
  }
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      if (_M0MPC15array5Array2atGsE(lines, i.val).length !== 0) {
        return 2;
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP28kkkkikun16moonbit_2drounds29scan__local__record__integers(text) {
  const lines = _M0FP28kkkkikun16moonbit_2drounds13format__lines(text);
  if (_M0MPC15array5Array6lengthGsE(lines) < 6 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, 0), "moonbit-crdt-board-local")) {
    return 2;
  }
  const version_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 1));
  if (_M0MPC15array5Array6lengthGsE(version_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(version_fields, 0), "version")) {
    return 2;
  }
  let v2;
  if (_M0MPC15array5Array2atGsE(version_fields, 1) === "2") {
    v2 = true;
  } else {
    if (_M0MPC15array5Array2atGsE(version_fields, 1) === "1") {
      v2 = false;
    } else {
      return 2;
    }
  }
  const writer_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 2));
  if (_M0MPC15array5Array6lengthGsE(writer_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(writer_fields, 0), "writer")) {
    return 2;
  }
  const clock_fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, 3));
  if (_M0MPC15array5Array6lengthGsE(clock_fields) !== 2 || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(clock_fields, 0), "clock")) {
    return 2;
  }
  if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(clock_fields, 1))) {
    return 1;
  }
  const snapshot_at = new _M0TPB8MutLocalGiE(4);
  if (v2) {
    while (true) {
      if (snapshot_at.val < _M0MPC15array5Array6lengthGsE(lines)) {
        const fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, snapshot_at.val));
        if (_M0MPC15array5Array6lengthGsE(fields) === 3 && _M0MPC15array5Array2atGsE(fields, 0) === "compact") {
          if (!_M0FP28kkkkikun16moonbit_2drounds17is__nonneg__int64(_M0MPC15array5Array2atGsE(fields, 2))) {
            return 1;
          }
          snapshot_at.val = snapshot_at.val + 1 | 0;
        } else {
          break;
        }
        continue;
      } else {
        break;
      }
    }
  }
  if (snapshot_at.val >= _M0MPC15array5Array6lengthGsE(lines) || _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, snapshot_at.val), "snapshot")) {
    return 2;
  }
  const embedded = _M0FP28kkkkikun16moonbit_2drounds19join__format__lines(lines, snapshot_at.val + 1 | 0, "\n");
  return _M0FP28kkkkikun16moonbit_2drounds24scan__snapshot__integers(embedded);
}
function _M0FP28kkkkikun16moonbit_2drounds23snapshot__number__check(snapshot) {
  const _bind = _M0FP28kkkkikun16moonbit_2drounds24scan__snapshot__integers(snapshot);
  if (_bind === 1) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_number", "file contains a negative or out-of-range number");
  } else {
    return undefined;
  }
}
function _M0FP28kkkkikun16moonbit_2drounds23clock__exhausted__error() {
  return _M0FP28kkkkikun16moonbit_2drounds3err("clock_exhausted", "logical clock is at the largest Int64; this device can read and export but cannot write again");
}
function _M0FP28kkkkikun16moonbit_2drounds25counter__exhausted__error() {
  return _M0FP28kkkkikun16moonbit_2drounds3err("counter_exhausted", "tag counter is at the largest Int64; a tag cannot be added without wrapping");
}
function _M0FP28kkkkikun16moonbit_2drounds25session__clock__exhausted(session) {
  return BigInt.asIntN(64, _M0MP28kkkkikun14moonbit_2dcrdt7Session5clock(session)) >= BigInt.asIntN(64, 9223372036854775807n);
}
function _M0FP28kkkkikun16moonbit_2drounds17tag__counter__for(record, card_id, writer) {
  const lines = _M0FP28kkkkikun16moonbit_2drounds13format__lines(record);
  const snapshot_at = new _M0TPB8MutLocalGiE(4);
  while (true) {
    if (snapshot_at.val < _M0MPC15array5Array6lengthGsE(lines) && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGsE(lines, snapshot_at.val), "snapshot")) {
      snapshot_at.val = snapshot_at.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (snapshot_at.val >= _M0MPC15array5Array6lengthGsE(lines)) {
    return undefined;
  }
  const escaped_id = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(card_id);
  const escaped_writer = _M0FP28kkkkikun14moonbit_2dcrdt13escape__field(writer);
  const inside = new _M0TPB8MutLocalGbE(false);
  const i = new _M0TPB8MutLocalGiE(snapshot_at.val + 1 | 0);
  while (true) {
    if (i.val < _M0MPC15array5Array6lengthGsE(lines)) {
      const fields = _M0FP28kkkkikun16moonbit_2drounds14format__fields(_M0MPC15array5Array2atGsE(lines, i.val));
      if (_M0MPC15array5Array6lengthGsE(fields) === 2 && _M0MPC15array5Array2atGsE(fields, 0) === "card") {
        inside.val = _M0MPC15array5Array2atGsE(fields, 1) === escaped_id;
      } else {
        if (_M0MPC15array5Array6lengthGsE(fields) === 3 && (_M0MPC15array5Array2atGsE(fields, 0) === "tagcount" && (inside.val && _M0MPC15array5Array2atGsE(fields, 1) === escaped_writer))) {
          return _M0FP28kkkkikun16moonbit_2drounds20parse__nonneg__int64(_M0MPC15array5Array2atGsE(fields, 2));
        } else {
          if (_M0MPC15array5Array6lengthGsE(fields) === 1 && _M0MPC15array5Array2atGsE(fields, 0) === "end") {
            inside.val = false;
          }
        }
      }
      i.val = i.val + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP28kkkkikun16moonbit_2drounds13load__session(record) {
  const _bind = _M0FP28kkkkikun16moonbit_2drounds29scan__local__record__integers(record);
  if (_bind === 0) {
    let saved;
    _L: {
      const _bind$2 = _M0FP28kkkkikun14moonbit_2dcrdt13decode__local(record);
      if (_bind$2.$tag === 0) {
        const _Restored = _bind$2;
        const _saved = _Restored._0;
        saved = _saved;
        break _L;
      } else {
        return undefined;
      }
    }
    return _M0MP28kkkkikun14moonbit_2dcrdt7Session7restore(saved);
  } else {
    return undefined;
  }
}
function _M0FP28kkkkikun16moonbit_2drounds21snapshot__error__code(error) {
  if (error.$tag === 3) {
    return "wrong_document";
  } else {
    return "invalid_file";
  }
}
function _M0FP28kkkkikun16moonbit_2drounds17validate__visible(session) {
  const _it = _M0MPC15array5Array4iterGUssEE(_M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session)));
  while (true) {
    let card;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _card = _Some;
        card = _card;
        break _L;
      }
    }
    if (!_M0FP28kkkkikun16moonbit_2drounds10is__status(_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card))) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_status", "only pending, ok and issue are allowed");
    }
    let cleaned;
    _L$2: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(_M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(card));
      if (_bind === undefined) {
        return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_title", "item title cannot be empty");
      } else {
        const _Some = _bind;
        const _cleaned = _Some;
        cleaned = _cleaned;
        break _L$2;
      }
    }
    if (_M0IP016_24default__implPB2Eq10not__equalGsE(cleaned, _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(card))) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_title", "item title has leading/trailing space or control characters");
    }
    const _it$2 = _M0MPC15array5Array4iterGUssEE(_M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(card));
    while (true) {
      let tag;
      _L$3: {
        const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
        if (_bind === undefined) {
          break;
        } else {
          const _Some = _bind;
          const _tag = _Some;
          tag = _tag;
          break _L$3;
        }
      }
      let cleaned$2;
      _L$4: {
        const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(tag);
        if (_bind === undefined) {
          return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_tag", "tag cannot be empty");
        } else {
          const _Some = _bind;
          const _cleaned = _Some;
          cleaned$2 = _cleaned;
          break _L$4;
        }
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGsE(cleaned$2, tag)) {
        return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_tag", "tag has leading/trailing space or control characters");
      }
      continue;
    }
    continue;
  }
  return undefined;
}
function _M0FP28kkkkikun16moonbit_2drounds12view__counts(cards) {
  const total = new _M0TPB8MutLocalGiE(0);
  const checked = new _M0TPB8MutLocalGiE(0);
  const issues = new _M0TPB8MutLocalGiE(0);
  const pending = new _M0TPB8MutLocalGiE(0);
  const _it = _M0MPC15array5Array4iterGUssEE(cards);
  while (true) {
    let card;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _card = _Some;
        card = _card;
        break _L;
      }
    }
    total.val = total.val + 1 | 0;
    const status = _M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card);
    if (status === "ok" || status === "issue") {
      checked.val = checked.val + 1 | 0;
    }
    if (status === "issue") {
      issues.val = issues.val + 1 | 0;
    } else {
      if (status === "pending") {
        pending.val = pending.val + 1 | 0;
      }
    }
    continue;
  }
  return { _0: total.val, _1: checked.val, _2: issues.val, _3: pending.val };
}
function _M0FP28kkkkikun16moonbit_2drounds10new__round(writer, doc_id, items_text) {
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(writer)) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_writer", "writer identity is empty or contains control characters");
  }
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(doc_id)) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_doc", "inspection id is empty or contains control characters");
  }
  const titles = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPB4Iter4iterGRPC16string10StringViewE(_M0MPC16string6String5split(items_text, _M0FP28kkkkikun16moonbit_2drounds10new__roundN6recordS3186));
  while (true) {
    let line;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _line = _Some;
        line = _line;
        break _L;
      }
    }
    if (_M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView4trim(line, undefined), _M0FP28kkkkikun16moonbit_2drounds10new__roundN6recordS3187)) {
      continue;
    }
    let title;
    _L$2: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(_M0MPC16string10StringView9to__owned(line));
      if (_bind === undefined) {
        return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_title", "item title cannot be empty");
      } else {
        const _Some = _bind;
        const _title = _Some;
        title = _title;
        break _L$2;
      }
    }
    _M0MPC15array5Array4pushGUssEE(titles, title);
    continue;
  }
  if (_M0MPC15array5Array6lengthGsE(titles) === 0) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_title", "an inspection needs at least one item");
  }
  const session = _M0MP28kkkkikun14moonbit_2dcrdt7Session5start(_M0MP28kkkkikun14moonbit_2dcrdt5Board3new(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(doc_id, undefined))), _M0MP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity3new(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(writer, undefined)), 0n));
  const _it$2 = _M0MPC15array5Array4iterGUssEE(titles);
  while (true) {
    let title;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _title = _Some;
        title = _title;
        break _L;
      }
    }
    _M0MP28kkkkikun14moonbit_2dcrdt7Session12create__card(session, title, "pending");
    continue;
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session);
}
function _M0FP28kkkkikun16moonbit_2drounds11set__status(record, card_id, status) {
  if (!_M0FP28kkkkikun16moonbit_2drounds10is__status(status)) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_status", "only pending, ok and issue are allowed");
  }
  let session;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind;
    const _s = _Some;
    session = _s;
  }
  let card;
  _L: {
    const _bind$2 = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView4find(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session), card_id);
    if (_bind$2 === undefined) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
    } else {
      const _Some = _bind$2;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  if (_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card) === status) {
    return record;
  }
  if (_M0FP28kkkkikun16moonbit_2drounds25session__clock__exhausted(session)) {
    return _M0FP28kkkkikun16moonbit_2drounds23clock__exhausted__error();
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session10move__card(session, card_id, status) ? _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session) : _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
}
function _M0FP28kkkkikun16moonbit_2drounds12rename__item(record, card_id, title) {
  let cleaned;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(title);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_title", "item title cannot be empty");
  } else {
    const _Some = _bind;
    const _v = _Some;
    cleaned = _v;
  }
  let session;
  const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind$2 === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    session = _s;
  }
  let card;
  _L: {
    const _bind$3 = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView4find(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session), card_id);
    if (_bind$3 === undefined) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
    } else {
      const _Some = _bind$3;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  if (_M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(card) === cleaned) {
    return record;
  }
  if (_M0FP28kkkkikun16moonbit_2drounds25session__clock__exhausted(session)) {
    return _M0FP28kkkkikun16moonbit_2drounds23clock__exhausted__error();
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session12rename__card(session, card_id, cleaned) ? _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session) : _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
}
function _M0FP28kkkkikun16moonbit_2drounds8add__tag(record, card_id, tag) {
  let cleaned;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(tag);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_tag", "tag cannot be empty");
  } else {
    const _Some = _bind;
    const _v = _Some;
    cleaned = _v;
  }
  let session;
  const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind$2 === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    session = _s;
  }
  let card;
  _L: {
    const _bind$3 = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView4find(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session), card_id);
    if (_bind$3 === undefined) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
    } else {
      const _Some = _bind$3;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  if (_M0MP28kkkkikun14moonbit_2dcrdt8CardView8has__tag(card, cleaned)) {
    return record;
  }
  let counter;
  _L$2: {
    _L$3: {
      const _bind$3 = _M0FP28kkkkikun16moonbit_2drounds17tag__counter__for(record, card_id, _M0MP28kkkkikun14moonbit_2dcrdt7Session6writer(session));
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _counter = _Some;
        counter = _counter;
        break _L$3;
      }
      break _L$2;
    }
    if (BigInt.asIntN(64, counter) >= BigInt.asIntN(64, 9223372036854775807n)) {
      return _M0FP28kkkkikun16moonbit_2drounds25counter__exhausted__error();
    }
  }
  if (_M0FP28kkkkikun16moonbit_2drounds25session__clock__exhausted(session)) {
    return _M0FP28kkkkikun16moonbit_2drounds23clock__exhausted__error();
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session8add__tag(session, card_id, cleaned) ? _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session) : _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
}
function _M0FP28kkkkikun16moonbit_2drounds11remove__tag(record, card_id, tag) {
  let cleaned;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds11clean__text(tag);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_tag", "tag cannot be empty");
  } else {
    const _Some = _bind;
    const _v = _Some;
    cleaned = _v;
  }
  let session;
  const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind$2 === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    session = _s;
  }
  let card;
  _L: {
    const _bind$3 = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView4find(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session), card_id);
    if (_bind$3 === undefined) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
    } else {
      const _Some = _bind$3;
      const _card = _Some;
      card = _card;
      break _L;
    }
  }
  if (!_M0MP28kkkkikun14moonbit_2dcrdt8CardView8has__tag(card, cleaned)) {
    return record;
  }
  if (_M0FP28kkkkikun16moonbit_2drounds25session__clock__exhausted(session)) {
    return _M0FP28kkkkikun16moonbit_2drounds23clock__exhausted__error();
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session11remove__tag(session, card_id, cleaned) ? _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session) : _M0FP28kkkkikun16moonbit_2drounds3err("not_found", "item not found");
}
function _M0FP28kkkkikun16moonbit_2drounds16export__snapshot(record) {
  let session;
  _L: {
    const _bind = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
    if (_bind === undefined) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
    } else {
      const _Some = _bind;
      const _session = _Some;
      session = _session;
      break _L;
    }
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session16export__snapshot(session);
}
function _M0FP28kkkkikun16moonbit_2drounds4view(record, filter) {
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(filter, "all") && (_M0IP016_24default__implPB2Eq10not__equalGsE(filter, "pending") && (_M0IP016_24default__implPB2Eq10not__equalGsE(filter, "issue") && _M0IP016_24default__implPB2Eq10not__equalGsE(filter, "ok")))) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_filter", "filter must be all, pending, issue or ok");
  }
  let session;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind;
    const _s = _Some;
    session = _s;
  }
  const all_cards = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session));
  const _it = _M0MPC15array5Array4iterGUssEE(all_cards);
  while (true) {
    let card;
    _L: {
      const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind$2 === undefined) {
        break;
      } else {
        const _Some = _bind$2;
        const _card = _Some;
        card = _card;
        break _L;
      }
    }
    if (!_M0FP28kkkkikun16moonbit_2drounds10is__status(_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card))) {
      return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_status", "only pending, ok and issue are allowed");
    }
    continue;
  }
  let issues;
  let total;
  let checked;
  let pending;
  _L: {
    const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds12view__counts(all_cards);
    const _total = _bind$2._0;
    const _checked = _bind$2._1;
    const _issues = _bind$2._2;
    const _pending = _bind$2._3;
    issues = _issues;
    total = _total;
    checked = _checked;
    pending = _pending;
    break _L;
  }
  const ordered = _M0FP28kkkkikun16moonbit_2drounds11sort__cards(all_cards);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "ROUND\t");
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt5Board7doc__id(_M0MP28kkkkikun14moonbit_2dcrdt7Session5board(session)));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, total);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, checked);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$2));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, issues);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$3));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, pending);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$4));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, filter);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt7Session6writer(session));
  const _it$2 = _M0MPC15array5Array4iterGUssEE(ordered);
  while (true) {
    let card;
    _L$2: {
      const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind$2 === undefined) {
        break;
      } else {
        const _Some = _bind$2;
        const _card = _Some;
        card = _card;
        break _L$2;
      }
    }
    if (_M0IP016_24default__implPB2Eq10not__equalGsE(filter, "all") && _M0IP016_24default__implPB2Eq10not__equalGsE(_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card), filter)) {
      continue;
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, "ITEM\t");
    _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(card));
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card));
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(card));
    const _it$3 = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun16moonbit_2drounds12sorted__tags(_M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(card)));
    while (true) {
      let tag;
      _L$3: {
        const _bind$2 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$3);
        if (_bind$2 === undefined) {
          break;
        } else {
          const _Some = _bind$2;
          const _tag = _Some;
          tag = _tag;
          break _L$3;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
      _M0IPB13StringBuilderPB6Logger13write__string(buf, tag);
      continue;
    }
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds19card__summary__line(prefix, card) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, prefix);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(card));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(card));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(card));
  const _it = _M0MPC15array5Array4iterGUssEE(_M0FP28kkkkikun16moonbit_2drounds12sorted__tags(_M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(card)));
  while (true) {
    let tag;
    _L: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _tag = _Some;
        tag = _tag;
        break _L;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, tag);
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds12cards__equal(a, b) {
  return _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(a) === _M0MP28kkkkikun14moonbit_2dcrdt8CardView5title(b) && (_M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(a) === _M0MP28kkkkikun14moonbit_2dcrdt8CardView6column(b) && _M0FP28kkkkikun16moonbit_2drounds9tags__key(_M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(a)) === _M0FP28kkkkikun16moonbit_2drounds9tags__key(_M0MP28kkkkikun14moonbit_2dcrdt8CardView4tags(b)));
}
function _M0FP28kkkkikun16moonbit_2drounds15preview__import(record, incoming) {
  let local_session;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind;
    const _s = _Some;
    local_session = _s;
  }
  let temp;
  const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind$2 === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    temp = _s;
  }
  let message;
  _L: {
    _L$2: {
      const _bind$3 = _M0FP28kkkkikun16moonbit_2drounds23snapshot__number__check(incoming);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _message = _Some;
        message = _message;
        break _L$2;
      }
      break _L;
    }
    return message;
  }
  let e;
  _L$2: {
    _L$3: {
      const _bind$3 = _M0MP28kkkkikun14moonbit_2dcrdt7Session17receive__snapshot(temp, incoming);
      if (_bind$3.$tag === 1) {
        const _Rejected = _bind$3;
        const _e = _Rejected._0;
        e = _e;
        break _L$3;
      }
      break _L$2;
    }
    return _M0FP28kkkkikun16moonbit_2drounds3err(_M0FP28kkkkikun16moonbit_2drounds21snapshot__error__code(e), `file cannot be merged: ${_M0MP28kkkkikun14moonbit_2dcrdt13SnapshotError7message(e)}`);
  }
  let message$2;
  _L$3: {
    _L$4: {
      const _bind$3 = _M0FP28kkkkikun16moonbit_2drounds17validate__visible(temp);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _message = _Some;
        message$2 = _message;
        break _L$4;
      }
      break _L$3;
    }
    return message$2;
  }
  const local_cards = _M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(local_session));
  const merged_cards = _M0FP28kkkkikun16moonbit_2drounds11sort__cards(_M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(temp)));
  let issues;
  let total;
  let checked;
  let pending;
  _L$4: {
    const _bind$3 = _M0FP28kkkkikun16moonbit_2drounds12view__counts(merged_cards);
    const _total = _bind$3._0;
    const _checked = _bind$3._1;
    const _issues = _bind$3._2;
    const _pending = _bind$3._3;
    issues = _issues;
    total = _total;
    checked = _checked;
    pending = _pending;
    break _L$4;
  }
  const new_count = new _M0TPB8MutLocalGiE(0);
  const changed_count = new _M0TPB8MutLocalGiE(0);
  const details = new _M0TPB5ArrayGsE([], 0);
  const _it = _M0MPC15array5Array4iterGUssEE(merged_cards);
  while (true) {
    let card;
    _L$5: {
      const _bind$3 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _card = _Some;
        card = _card;
        break _L$5;
      }
    }
    const found = new _M0TPB8MutLocalGORP28kkkkikun14moonbit_2dcrdt8CardViewE(undefined);
    const _it$2 = _M0MPC15array5Array4iterGUssEE(local_cards);
    while (true) {
      let existing;
      _L$6: {
        const _bind$3 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
        if (_bind$3 === undefined) {
          break;
        } else {
          const _Some = _bind$3;
          const _existing = _Some;
          existing = _existing;
          break _L$6;
        }
      }
      if (_M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(existing) === _M0MP28kkkkikun14moonbit_2dcrdt8CardView2id(card)) {
        found.val = existing;
        break;
      }
      continue;
    }
    let previous;
    _L$6: {
      _L$7: {
        const _bind$3 = found.val;
        if (_bind$3 === undefined) {
          new_count.val = new_count.val + 1 | 0;
          _M0MPC15array5Array4pushGUssEE(details, _M0FP28kkkkikun16moonbit_2drounds19card__summary__line("NEW", card));
        } else {
          const _Some = _bind$3;
          const _previous = _Some;
          previous = _previous;
          break _L$7;
        }
        break _L$6;
      }
      if (!_M0FP28kkkkikun16moonbit_2drounds12cards__equal(previous, card)) {
        changed_count.val = changed_count.val + 1 | 0;
        _M0MPC15array5Array4pushGUssEE(details, _M0FP28kkkkikun16moonbit_2drounds19card__summary__line("CHANGED", card));
      }
    }
    continue;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "PREVIEW\t");
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, new_count.val);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, changed_count.val);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$2));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, total);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$3));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, checked);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$4));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, issues);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$5));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$6, pending);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$6));
  const _it$2 = _M0MPC15array5Array4iterGUssEE(details);
  while (true) {
    let line;
    _L$5: {
      const _bind$3 = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it$2);
      if (_bind$3 === undefined) {
        break;
      } else {
        const _Some = _bind$3;
        const _line = _Some;
        line = _line;
        break _L$5;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, line);
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds13apply__import(record, incoming) {
  let session;
  const _bind = _M0FP28kkkkikun16moonbit_2drounds13load__session(record);
  if (_bind === undefined) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_record", "local record is not valid");
  } else {
    const _Some = _bind;
    const _s = _Some;
    session = _s;
  }
  let message;
  _L: {
    _L$2: {
      const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds23snapshot__number__check(incoming);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _message = _Some;
        message = _message;
        break _L$2;
      }
      break _L;
    }
    return message;
  }
  let e;
  _L$2: {
    _L$3: {
      const _bind$2 = _M0MP28kkkkikun14moonbit_2dcrdt7Session17receive__snapshot(session, incoming);
      if (_bind$2.$tag === 1) {
        const _Rejected = _bind$2;
        const _e = _Rejected._0;
        e = _e;
        break _L$3;
      }
      break _L$2;
    }
    return _M0FP28kkkkikun16moonbit_2drounds3err(_M0FP28kkkkikun16moonbit_2drounds21snapshot__error__code(e), `file cannot be merged: ${_M0MP28kkkkikun14moonbit_2dcrdt13SnapshotError7message(e)}`);
  }
  let message$2;
  _L$3: {
    _L$4: {
      const _bind$2 = _M0FP28kkkkikun16moonbit_2drounds17validate__visible(session);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _message = _Some;
        message$2 = _message;
        break _L$4;
      }
      break _L$3;
    }
    return message$2;
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session);
}
function _M0FP28kkkkikun16moonbit_2drounds12preview__new(snapshot, writer) {
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(writer)) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_writer", "writer identity is empty or contains control characters");
  }
  let message;
  _L: {
    _L$2: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds23snapshot__number__check(snapshot);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _message = _Some;
        message = _message;
        break _L$2;
      }
      break _L;
    }
    return message;
  }
  let board;
  let e;
  _L$2: {
    _L$3: {
      const _bind = _M0FP28kkkkikun14moonbit_2dcrdt16decode__snapshot(snapshot);
      if (_bind.$tag === 0) {
        const _Decoded = _bind;
        const _board = _Decoded._0;
        board = _board;
      } else {
        const _Failed = _bind;
        const _e = _Failed._0;
        e = _e;
        break _L$3;
      }
      break _L$2;
    }
    return _M0FP28kkkkikun16moonbit_2drounds3err(_M0FP28kkkkikun16moonbit_2drounds21snapshot__error__code(e), `file cannot be opened: ${_M0MP28kkkkikun14moonbit_2dcrdt13SnapshotError7message(e)}`);
  }
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(_M0MP28kkkkikun14moonbit_2dcrdt5Board7doc__id(board))) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_doc", "inspection id is empty or contains control characters");
  }
  const session = _M0MP28kkkkikun14moonbit_2dcrdt7Session5start(board, _M0MP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity3new(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(writer, undefined)), 0n));
  let message$2;
  _L$3: {
    _L$4: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds17validate__visible(session);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _message = _Some;
        message$2 = _message;
        break _L$4;
      }
      break _L$3;
    }
    return message$2;
  }
  const cards = _M0FP28kkkkikun16moonbit_2drounds11sort__cards(_M0MP28kkkkikun14moonbit_2dcrdt9BoardView5cards(_M0MP28kkkkikun14moonbit_2dcrdt7Session4view(session)));
  let issues;
  let total;
  let checked;
  let pending;
  _L$4: {
    const _bind = _M0FP28kkkkikun16moonbit_2drounds12view__counts(cards);
    const _total = _bind._0;
    const _checked = _bind._1;
    const _issues = _bind._2;
    const _pending = _bind._3;
    issues = _issues;
    total = _total;
    checked = _checked;
    pending = _pending;
    break _L$4;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "PREVIEW\t");
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, total);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, "0");
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, total);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$2));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, checked);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$3));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, issues);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$4));
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, pending);
  _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0MPB13StringBuilder10to__string(_string_builder$5));
  const _it = _M0MPC15array5Array4iterGUssEE(cards);
  while (true) {
    let card;
    _L$5: {
      const _bind = _M0MPB4Iter4nextGUsRPB5ArrayGsEEE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _card = _Some;
        card = _card;
        break _L$5;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
    _M0IPB13StringBuilderPB6Logger13write__string(buf, _M0FP28kkkkikun16moonbit_2drounds19card__summary__line("NEW", card));
    continue;
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0FP28kkkkikun16moonbit_2drounds11import__new(snapshot, writer) {
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(writer)) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_writer", "writer identity is empty or contains control characters");
  }
  let message;
  _L: {
    _L$2: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds23snapshot__number__check(snapshot);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _message = _Some;
        message = _message;
        break _L$2;
      }
      break _L;
    }
    return message;
  }
  let board;
  let e;
  _L$2: {
    _L$3: {
      const _bind = _M0FP28kkkkikun14moonbit_2dcrdt16decode__snapshot(snapshot);
      if (_bind.$tag === 0) {
        const _Decoded = _bind;
        const _board = _Decoded._0;
        board = _board;
      } else {
        const _Failed = _bind;
        const _e = _Failed._0;
        e = _e;
        break _L$3;
      }
      break _L$2;
    }
    return _M0FP28kkkkikun16moonbit_2drounds3err(_M0FP28kkkkikun16moonbit_2drounds21snapshot__error__code(e), `file cannot be opened: ${_M0MP28kkkkikun14moonbit_2dcrdt13SnapshotError7message(e)}`);
  }
  if (!_M0FP28kkkkikun16moonbit_2drounds12valid__label(_M0MP28kkkkikun14moonbit_2dcrdt5Board7doc__id(board))) {
    return _M0FP28kkkkikun16moonbit_2drounds3err("invalid_doc", "inspection id is empty or contains control characters");
  }
  const session = _M0MP28kkkkikun14moonbit_2dcrdt7Session5start(board, _M0MP28kkkkikun14moonbit_2dcrdt15ReplicaIdentity3new(_M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(writer, undefined)), 0n));
  let message$2;
  _L$3: {
    _L$4: {
      const _bind = _M0FP28kkkkikun16moonbit_2drounds17validate__visible(session);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _message = _Some;
        message$2 = _message;
        break _L$4;
      }
      break _L$3;
    }
    return message$2;
  }
  return _M0MP28kkkkikun14moonbit_2dcrdt7Session11save__local(session);
}
(() => {
  _M0FP48kkkkikun16moonbit_2drounds3cmd3web16register__rounds(_M0FP28kkkkikun16moonbit_2drounds10new__round, _M0FP28kkkkikun16moonbit_2drounds11set__status, _M0FP28kkkkikun16moonbit_2drounds12rename__item, _M0FP28kkkkikun16moonbit_2drounds8add__tag, _M0FP28kkkkikun16moonbit_2drounds11remove__tag, _M0FP28kkkkikun16moonbit_2drounds16export__snapshot, _M0FP28kkkkikun16moonbit_2drounds4view, _M0FP28kkkkikun16moonbit_2drounds15preview__import, _M0FP28kkkkikun16moonbit_2drounds13apply__import, _M0FP28kkkkikun16moonbit_2drounds12preview__new, _M0FP28kkkkikun16moonbit_2drounds11import__new);
})();
//# sourceMappingURL=web.js.map
