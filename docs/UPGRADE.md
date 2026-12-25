# 跨版本迁移验证（候选与正式分开记录）

2026-12-21 已从 Mooncakes 公开版 0.1.0 升级至 0.2.0。moon tree 确认使用 registry 包，moon check、moon test 7/7、两份 0.1.0 固定样本校验与本地 Chrome 五组场景均通过。

正式升级已验收。[PR #1 的五组浏览器测试](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50742943283) 和 [main CI](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50743194190) 均通过。

- [正式安装、7/7 迁移测试、样本及构建摘要](evidence/h11_formal_upgrade_build.log)
- [GitHub Actions 浏览器日志节选](evidence/h11_formal_upgrade_browser.log)
- 在独立检出中运行 moon update、moon tree、moon check、moon test、bash tools/build_web.sh 和 node tools/browser_test.cjs。固定输入仍使用 0.1.0，当前模块从公开 registry 解析 0.2.0。详见 [复现步骤](REPRODUCE.md)。

## 历史验证计划与候选证据

以下保留原始基线、候选实验与实施步骤，版本状态以上述正式结果为准。


## 正式发布验证（FORMAL）

只使用 Mooncakes 上真实公开的版本，仓库当前公开基线为 `0.1.0`：

- 固定样本：`samples/upgrade/0.1.0/local_record.txt`、`snapshot.txt`，由消费者临时模块安装公开 `kkkkikun/moonbit-crdt@0.1.0` 后经 `Session::save_local()` / `export_snapshot()` 生成，命令 `bash tools/make_upgrade_fixtures.sh`，校验 `samples/upgrade/0.1.0/SHA256SUMS`，生成记录 `docs/evidence/h07_fixture_generation.log`。
- 长期测试源码：`upgrade_migration_test.mbt`，内嵌上述固定字节，只调用公开 API。当前 `moon.mod` 解析公开 `0.2.0`，`moon test` 14/14（含 `upgrade_migration_test.mbt` 固定 0.1.0 样本迁移与 R06-C 的 7 例整数安全回归）。
- 正式 0.2.0 升级步骤（待 0.2.0 真正发布后执行，当前不可标记完成）：把 `moon.mod` 依赖改为公开 `kkkkikun/moonbit-crdt@0.2.0`，`moon check`、`moon test`（同一 `upgrade_migration_test.mbt` 读取固定 0.1.0 样本并恢复/编辑/重启/双端合并）、`bash tools/build_web.sh`、浏览器双端交班复验，并更新 R04 状态。

### 正式 0.2.0 升级复验清单（H11，仅准备，未执行）

前置条件：上游负责人授权并已真正在 Mooncakes 发布 `kkkkikun/moonbit-crdt@0.2.0`，且上游在全新空目录用 registry `0.2.0` 的消费者安装验证通过（步骤见上游 `docs/RELEASE_0.2.0_CHECKLIST.md`）。本轮未执行以下任何步骤：

```sh
export PATH="$HOME/.moon/bin:$PATH"
cd /home/kikun/Competition/moonbit-rounds

# 1. 授权后创建独立升级分支/提交，只改用公开版本依赖：
#    moon.mod: import { "kkkkikun/moonbit-crdt@0.2.0", }
#    禁止引用上游源码、本地路径候选或内部实现。
moon tree                              # 必须解析到 registry kkkkikun/moonbit-crdt@0.2.0（非 workspace 候选）
moon check                             # 0 warnings / 0 errors
moon test                              # 14/14，含 upgrade_migration_test.mbt 固定 0.1.0 样本迁移
( cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS )
bash tools/build_web.sh                # 记录 web/rounds_core.js SHA-256
bash tools/make_samples.sh             # 记录 samples/*.rounds SHA-256
node tools/browser_test.cjs --screenshots docs/screenshots
# 必须通过 [r02]/[r03]/[h01]/[h02]/[h06] 共 5 个场景
```

通过后的更新与勾选条件：

1. 把正式升级构建、测试、样本与浏览器日志保存到 `docs/evidence/`（例如 `h11_formal_upgrade_build.log`、`h11_formal_upgrade_browser.log`），更新本文件 FORMAL 状态与覆盖记录、`PLAN.md`、`docs/ACCEPTANCE.md`、`README.md` 中“0.2.0 未发布/升级待办”表述；如实记录发布日期、registry 解析结果、7/7 与 5 场景。
2. 只有远程 GitHub Actions 在推送后全绿，且上述公开 0.2.0 依赖、7/7、固定样本迁移、构建/样本哈希与 5 个浏览器场景全部通过并归档后，才可评估勾选 R04；任何一项失败则保留失败日志且 R04 继续不勾选。
3. 推送/合并下游前需负责人授权；不强制推送、不改写已有历史。候选包验证（H05/H07/H08/H09/H10 日志）始终与正式发布升级分开记录。

## 候选验证（CANDIDATE ONLY）

本地 `0.2.0` 候选包仅用于提前验证公开 API 兼容性，**不是正式升级完成，也不代表已发布**：

```sh
bash tools/candidate_upgrade_check.sh /path/to/moonbit-crdt-0.2.0-candidate.tar.gz
# 或传入已解压候选目录；RUN_BROWSER=1 可在候选 workspace 追加浏览器套件
```

脚本输出顶部和结尾都带 `CANDIDATE VALIDATION ONLY` / `NOT A PUBLISHED UPGRADE` 标识，并执行：

1. 校验固定 `0.1.0` 样本 SHA-256；
2. 在临时 workspace 并列候选 `moonbit-crdt@0.2.0` 源码与本仓库副本，`moon tree` 断言解析到本地候选 `0.2.0` 而不是 registry `0.1.0`；
3. `moon check`、`moon test`（含 `upgrade_migration_test.mbt`）、候选包 JS 构建；
4. 打印 `web/rounds_core.js` SHA-256 与明确的候选结束语。

2026-12-21 对候选包 SHA-256 `9da5c51dc8ea5bd8e50f875f587f076c23427334c8b8f2022e0f8b252d6e8a7a` 的实测：下游 7/7、上游依赖 101/101、`web/rounds_core.js` `38f63b01f76c75968ad8b190c25d6d7efbeaa88c8fa9d887cb5ade26a645320b`，日志 `docs/evidence/h07_candidate_migration.log`。

2026-12-21 H08 上游统一发布基线并按完整树重建候选包（SHA-256 `3b148afcd42d386e5b9beb2e5afab52727edc2af4f811e8112af5aab8ab117b3`，308 个仓库文件清单一致）后，使用同一脚本复验通过：下游 7/7、上游依赖 101/101、候选 JS 构建哈希同上，日志 `docs/evidence/h08_candidate_migration.log`。这仍是候选验证，不改变“0.2.0 未发布、正式升级待办”的状态。

2026-12-21 H09 上游提交 CI 准备后的最终候选包（SHA-256 `17f28abcccc5a8ce1422cfed462d74bdbbb6a54de3b4b9c77852ab0f5417178c`，310 个仓库文件清单一致）再次用同一脚本复验通过：下游 7/7、上游依赖 101/101、候选 JS 构建哈希同上，日志 `docs/evidence/h09_final_candidate_migration.log`。仍为候选验证，0.2.0 未发布，正式升级待办。

2026-12-21 H10 上游固定提交可复现打包（提交 `7e88e930b78f6871428be0b50f32dad2a8755eed`，311 文件，SHA-256 `b5ac6d03862d95a1a06ec2653f8f4ef69c027595a4125efa0050bb9514895658`，先由负向回归证明未跟踪文件与工作区修改不入包、两个干净克隆字节一致）后，使用同一脚本复验通过：下游 7/7、上游依赖 101/101、候选 JS 构建哈希同上，日志 `docs/evidence/h10_candidate_migration.log`。仍为候选验证，0.2.0 未发布，正式升级待办。

## 覆盖对照

| 要求 | 固定输入/断言 |
| --- | --- |
| 0.1.0 真实公开版本生成记录 | `tools/make_upgrade_fixtures.sh` → `samples/upgrade/0.1.0/{local_record,snapshot}.txt` |
| 0.2.0 候选版本恢复 | 候选脚本 workspace；`upgrade_migration_test.mbt` 用公开 `decode_local` / `Session::restore` / `decode_snapshot` 恢复 |
| 继续编辑、保存和重启 | 恢复旧记录后 `move_card`（clock 5）、`add_tag`（clock 6）→保存→重启→`create_card` `alpha@7`→保存→重启→`create_card` `alpha@8`；合并后再保存重启保留身份与字段 |
| 操作编号连续 | `alpha@7`、`alpha@8`、合并后重启 `alpha@9`；第二设备 `beta@5`，不复用旧编号 |
| 第二设备导入旧快照 | `Session::start(decode_snapshot(0.1.0 snapshot), ReplicaIdentity("beta",0L))`，clock 4、3 张旧卡、`beta@5` |
| 后续合并与具体业务字段 | 双向快照交换后收敛为同一 `export_snapshot()`；6 张卡：`alpha@2`「机柜 03」/ issue /「温度偏高」，`alpha@3` 备用电源 / ok，`alpha@7`/`alpha@8`/`beta@5` 各自标题与 pending 状态 |
