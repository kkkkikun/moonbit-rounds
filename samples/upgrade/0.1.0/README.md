# 0.1.0 upgrade fixture (FORMAL published-version provenance)

These files are fixed bytes produced by a consumer installing the real
published registry package `kkkkikun/moonbit-crdt@0.1.0`, not by a local or
candidate checkout:

- `local_record.txt` — `Session::save_local()` after two-device setup shape:
  document `round-upgrade`, writer `alpha`, cards `alpha@1` 东门,
  `alpha@2` 机柜 renamed to 机柜 03, `alpha@3` 备用电源 (clock 4).
- `snapshot.txt` — `Session::export_snapshot()` from the same session.

Regenerate the exact bytes (requires registry access to published 0.1.0):

```sh
bash tools/make_upgrade_fixtures.sh
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
```

`upgrade_migration_test.mbt` embeds the same fixed bytes and runs under the
normal `moon test` suite. That test is only a formal published-version
upgrade check once `moon.mod` resolves to the published target version; the
candidate workspace check in `tools/candidate_upgrade_check.sh` is explicitly
labeled candidate validation and is not a formal release upgrade.
