# 巡记验收记录（G06 / R01–R04 / H01–H11）

2026-12-21 已从 Mooncakes 公开版 0.1.0 升级至 0.2.0。moon tree 确认使用 registry 包，moon check、moon test 7/7、两份 0.1.0 固定样本校验与本地 Chrome 五组场景均通过。

正式升级已验收。[PR #1 的五组浏览器测试](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50742943283) 和 [main CI](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50743194190) 均通过。 [正式证据](UPGRADE.md)。下列历史记录按实施时点保留。

> **自有下游声明**：`kkkkikun/moonbit-rounds` 由 moonbit-crdt 同一作者维护，是用于验证公开包实际可用性的自有独立下游产品，不计入 B06、C03 或 F05，也不伪装为第三方采用。全部巡检数据均为合成数据。

## 公开包与工具链
- 当前依赖为公开版 kkkkikun/moonbit-crdt@0.2.0。早期测试使用 0.1.0。
- 公开依赖：`kkkkikun/moonbit-crdt@0.1.0`（Mooncakes）。`moon add kkkkikun/moonbit-crdt@0.1.0` 输出 `Using cached kkkkikun/moonbit-crdt@0.1.0`，`moon.mod` 写入 `import { "kkkkikun/moonbit-crdt@0.1.0" }`。下游没有上游源码路径依赖、没有内部字段引用；`.mooncakes/` 为包缓存，已加入 `.gitignore`。
- 工具链：`moon 0.1.20261126 (ccd306a 2026-11-26)`、`moonc 1.0.0-rc1+3c0520448 (2026-11-26)`、`moonrun 0.1.20261126`、Python 3.10.12、Node v22.21.0、npm 10.9.4、Chrome 159.0.8154.108、`playwright-core@1.65.2`。
- 主机：WSL2 `Linux 5.15.167.4-microsoft-standard-WSL2 x86_64`，AMD Ryzen 7 8845H（16 核）。移动视口验证尺寸 390×844。

## R01 公开包试接

目标：在独立模块从 Mooncakes 获取 `kkkkikun/moonbit-crdt@0.1.0`，只用公开接口跑通 README 双端故事，先写 MoonBit 测试再做 UI；验证不同身份、编号不复用、保存恢复与双方字段。

- 命令：`moon check`（0 errors、0 warnings）、`moon test` → `Total tests: 7, passed: 7, failed: 0.`（根包 `public_api_test.mbt` 2 例 + `rounds_test.mbt` 4 例 + H07 新增 `upgrade_migration_test.mbt` 固定 0.1.0 样本迁移 1 例；前 6 例为 R01–R03 基线）。
- 公开 API 故事（`public_api_test.mbt`）：`alpha` 建东门/机柜/备用电源，ID 依次 `alpha@1..3`；`save_local` 后 `Session::restore` 保持相同 writer 与 clock=3 并能继续写入；`beta` 只从解码后的快照以新身份启动，创建临时项得到 `beta@4` 后删除，不复制 `alpha` 的本地记录；`alpha` 改名为「机柜 03」，`beta` 标 `issue` 并加标签「温度偏高」，双方互收快照后所有字段一致；`beta` 复查为 `ok` 再交换，双方收敛。另有恢复身份继续写 `dev@2` 不复用 `dev@1` 的用例。
- 领域层（`rounds.mbt`）只调用公开 `Session`/`Board`/`CardView` API，负责校验、稳定排序、计数、视图投影、临时会话预览与导入；无任何 CRDT 合并逻辑复写。

## R02 离线巡检

目标：首页与清单、断网刷新、编辑并关闭浏览器后重开、状态/标签/计数、存储失败不误报且可重试、同文档多标签避免相同身份并发写。

- 构建：`bash tools/build_web.sh` → `moon check` + `moon build --target js cmd/web`，产物 `web/rounds_core.js` 在 `globalThis.MoonRounds` 上注册 11 个领域函数。
- 浏览器检查：`node tools/browser_test.cjs --screenshots docs/screenshots` 的 `[r02] ok` 场景通过：
  - 新建巡检 3 项待检，状态文字为「○ 待检 / ✓ 正常 / ! 异常」（不只靠颜色），标记机柜异常并添加「温度偏高」后计数 1/3、异常 1、待检 2；重命名「机柜 03」后字段与计数保持；异常优先、同组按稳定 ID 排序。
  - 首次加载并完成 Service Worker 控制后 `context.setOffline(true)` 刷新页面仍可读取；离线标记备用电源正常，计数变为已检 2/异常 1/待检 1；关闭浏览器后以离线状态重新打开，记录、身份、标题、标签与计数保持（IndexedDB + SW 缓存）。
  - `?failstorage=1` 模拟 IndexedDB 事务中止：界面显示「未保存到本机：模拟存储失败」与可用的「重试保存」，不显示已保存；重试后显示已保存，去掉参数重开记录仍在。
  - 同一浏览器上下文第二标签页打开同一文档：显示只读横幅与禁用控件，第一标签页仍可写入，第二标签页不误报可写。
- 截图：`docs/screenshots/01-home-empty.png`、`02-list-issue.png`、`03-offline-edit.png`、`04-storage-failed.png`。

## R03 文件交班

目标：预览、取消、确认、导出；两个隔离浏览器配置完成 README 故事；初始 3 项待检；首次同步后 1 项已检、1 项异常、2 项待检；复查后 1 项已检、0 项异常；重复导入与迟到旧文件不重复计数、不撤销复查；损坏文件、未知状态、错误单号、取消后本机记录不变；记录同字段冲突结果与限制。

- `node tools/browser_test.cjs --screenshots docs/screenshots` 的 `[r03] ok` 场景（两个隔离持久化配置 `r03-a` / `r03-b`）通过：
  1. A 新建 3 项待检并导出初始交班文件；B 以全新本机身份导入（预览「新增 3 项」，卡 ID 保留 A 的身份前缀，B writer 不同，不复制 A 的本地记录）。
  2. 双方断网后编辑：A 改名「机柜 03」；B 标「异常」并加「温度偏高」。双方关闭浏览器后离线重开，各自字段保持。
  3. 断网状态下互相导出并导入文件：预览显示「新增 0 项，变更 1 项」且展示合并后的「机柜 03 · 异常 · 温度偏高」；先取消预览，A 字段与计数不变；再确认合并。双向合并后双方顺序为「机柜 03（异常，温度偏高）、东门、备用电源」，计数已检 1 / 总数 3 / 异常 1 / 待检 2；交班页异常项在前、待检 2 项。
  4. 重复导入同一文件：预览 0/0，确认后不重复、不改变计数与字段。
  5. B 复查为正常：计数已检 1 / 异常 0 / 待检 2；交班页异常 0、待检 2；导出状态先显示「已导出 …；之后有修改，需重新导出」，重新导出并合并到 A 后双方一致，标签「温度偏高」保留。
  6. 迟到旧文件（复查前 B 的异常文件）导入预览 0/0，确认后不撤销复查、不重复计数；重复复查文件同样 0/0。
- 失败用例验证（均不打开确认弹窗、本机计数与字段不变）：损坏文本 → `invalid_file`「文件已损坏或不是巡记交班文件」；另一单号 → `wrong_document`「这是另一张巡检单的交班文件，不能合并」；同单号未知状态 → `invalid_status`「状态只能是待检、正常或异常」；同单号空标题 → `invalid_title`「名称不能为空，也不能包含制表符或换行」；存储失败见 R02。确认合并前宿主比较当前本机记录与预览基线，不一致会取消并要求重新预览（`web/host.js`）。
- 同字段并发结果与限制（`rounds_test.mbt` + 编译后 core 实测）：A、B 同时把同一卡改名（A→「机柜 03」、B→「机柜 04」，同一时钟不同写者），双向合并后双方均为「机柜 04」，即库裁决保留一方；**不保证保留双方备注**。不同字段并发（A 改名、B 标记异常+标签）双方字段全部保留并收敛。
- 截图：`docs/screenshots/05-handover-initial.png`、`06-import-preview.png`、`07-offline-reopen-list.png`、`08-import-preview-changed.png`、`09-handover-after-first-sync.png`、`10-handover-review-ok.png`、`11-list-review-ok.png`、`12-handover-final.png`。

## R04 独立复现与升级（部分完成，未勾选）

状态（2026-12-21）：本地干净副本、样本、复现步骤、截图与接口清单已完成；远程 GitHub Actions 因未授权推送尚未执行，`0.2.0` 尚未在 Mooncakes 发布、升级复验待完成，因此本项保持未完成。目标：干净副本只检出本仓库完成检查、测试、构建与浏览器交班；保留公开版生成的合成样本与生成命令；第二个公开版本可用时升级、恢复、再编辑并与另一端合并，未发布时标记升级待办；交付复现步骤、截图、失败轨迹与接口问题清单。

- 干净副本（2026-12-21，仅本仓库，复制时排除 `.git`、`_build`、`.mooncakes`、`node_modules`、`docs/screenshots`、`samples`、`web/rounds_core.js`）：
  ```sh
  export PATH="$HOME/.moon/bin:$PATH"
  moon check && moon test && bash tools/build_web.sh && bash tools/make_samples.sh
  # Windows Git Bash，指向干净副本：
  node tools/browser_test.cjs --screenshots docs/screenshots
  ```
  结果：`moon check` 0 errors、0 warnings（H03 已消除此前 97 条 `test_unqualified_package` 警告）、`moon test` 6/6；`web/rounds_core.js` 与三份样本重新生成后的 SHA-256 与仓库提交版本逐字节一致；浏览器 `[r02] ok`、`[r03] ok`（含损坏/未知状态/空标题拒绝）、`[h01] ok`、`[h02] ok`，共 4 个场景通过并重新生成 12 张截图。原始日志见 `docs/evidence/h04_clean_build.log`、`docs/evidence/h04_browser_test.log`、`docs/evidence/checks_summary.txt`、`docs/evidence/artifacts.sha256`。
- **CI 状态**：`.github/workflows/ci.yml` 只检出本仓库并安装 MoonBit、Node 22、`playwright-core`，执行检查、精确 7 例测试断言、公开 0.1.0 固定样本再生校验、构建、合成样本字节校验、Chrome 路径检查与 5 场景浏览器交班并上传截图；H09 已在本地干净副本按同等步骤复核（`docs/evidence/h09_clean_ci.log`、`h09_browser_test.log`）。由于本批禁止推送/公开发布，**GitHub Actions 远程运行尚未执行**，列为待推送后确认项（`docs/evidence/upgrade_check.log` 为升级错误原文）。

### 合成样本

- 生成命令：`bash tools/make_samples.sh`（内部为 `moon run --target native cmd/sample -- initial|invalid-status|empty-title`），只用公开包 API，数据为合成。
- 样本与 SHA-256（`sha256sum samples/*.rounds`）：
  - `samples/round-initial.rounds` `4f1887ef356c8b9e2b5e400622077e2a8acc410d9ed42f1a5fad836149c00909`
  - `samples/invalid-status.rounds` `0fffee203c6d732b3f51ffac82c5e43720d2b2820023d5bdfff6bab3df100f43`
  - `samples/empty-title.rounds` `ded63e8d4a508455dfe66a90067e088a31bac5fecab33d90014c2e4333aa4368`
  - 构建产物 `web/rounds_core.js` `cafd81b2df3921ae59bd774d745855ae937ae483fce811614349694abc9935c7`
- 复现步骤、环境与命令见 `docs/REPRODUCE.md`；CI 工作流 `.github/workflows/ci.yml` 只检出本仓库并执行 `moon check` / `moon test` / 构建 / 样本生成 / 浏览器交班。AI 不可运行 GitHub Actions，已在本地干净副本模拟同样步骤，原始结果填在上方 CLEAN 段落。

### 升级缺口

- 第二个公开版本 `0.2.0` 检查：在临时空模块执行 `moon add kkkkikun/moonbit-crdt@0.2.0` 得到 `Error: Module \`kkkkikun/moonbit-crdt\` has no version 0.2.0`，`moon.mod` 仍保持 `0.1.0`。因此正式发布版的“升级、恢复、再编辑并与另一端合并”按约定标记为**升级待办**，待 0.2.0 发布后执行：改依赖版本 → `moon check/test` → 用新版本生成/恢复记录 → 本端再编辑 → 与旧端快照双向合并 → 复跑浏览器双端交班。
- 2026-12-21 已完成 **0.2.0 候选包** 的公开 API 迁移验证（见 H05）：临时 workspace 中下游以候选 `0.2.0` 构建通过、6/6 测试、4 浏览器场景通过，并以公开 `0.1.0` 生成的本机记录与快照验证恢复、再编辑与双端合并。该结果明确标记为候选包实验，不替代正式发布后的 registry 升级复验。H07 已将临时实验固化为固定 `0.1.0` 样本、`upgrade_migration_test.mbt` 与 `tools/candidate_upgrade_check.sh`，当前正式升级仍待办，细节见 `docs/UPGRADE.md`。
- 当前 `0.1.0` 公开 API 满足文件快照交班需求；未使用私有字段或本地路径。

## H01–H11 整改记录

- **H01 多标签页存储竞争修复**：失败复现提交 `379b26e`（`docs/evidence/h01_before_fix.log`：`concurrent blank create must not overwrite stored doc`）；修复提交 `b9c870e`：锁改为与单一 `current` 存储范围一致的记录范围 Web Lock `rounds-record-current`（空白标签页也参与），IndexedDB 写入携带递增 `revision` 并在同一事务比较旧版本，冲突标签页拒绝覆盖并转为只读/提示刷新，Service Worker 缓存升到 `v2`。`node tools/browser_test.cjs --only h01` 覆盖空白页并发新建、旧标签页过期写入、无 Web Locks、导入与新建并发、存储失败重试、重启恢复共 5 项全部通过（`docs/evidence/h01_after_fix.log`），原有 r02/r03 断言未弱化。
- **H02 异常与并发回归**：新增 h02 四场景——单标签页快速连续编辑串行落盘、`?failstorage=2` 连续失败后重试、先导入后过期空白标签新建被拒、持锁标签关闭后其他标签刷新恢复写入；全部通过（`docs/evidence/h02.log`）。
- **H03 警告与状态**：97 条 `test_unqualified_package` 警告全部来自 `rounds_test.mbt`；改用 `@moonbit-rounds.*` 后 `moon check` 0 warnings/0 errors，`moon test` 6/6（`docs/evidence/h03_checks.log`）。PLAN 的 R04 与本节上方 R04 状态修正为部分完成/未勾选，保留远程 CI 与正式 0.2.0 升级缺口。
- **H04 干净构建与 CI 复核**：`git archive HEAD` 干净副本完成 `moon check`、`moon test` 6/6、`build_web`、`make_samples`，重建前后 `web/rounds_core.js` 与三份样本 SHA-256 逐字节一致；浏览器 4 个场景全部通过并重新生成 12 张截图；日志 `docs/evidence/h04_clean_build.log`、`h04_browser_test.log`。远程 GitHub Actions 仍未执行。
- **H05 0.2.0 候选公开 API 迁移验证与发布准备**：上游 0.2.0 候选包（SHA-256 `9da5c51d…`）通过空目录安装烟测与 `moon publish --dry-run`（未发布，见上游 `docs/H05_*.log`）。临时 workspace `moon tree` 确认下游解析到 `kkkkikun/moonbit-crdt@0.2.0`（本地候选）：`moon check`、`moon test` 6/6、候选 `web/rounds_core.js`（SHA-256 `38f63b01…`）、三份样本哈希与 4 个浏览器场景通过；公开 `0.1.0` 生成的本机记录（writer alpha、doc round-demo、clock 4）与 `0.1.0` 快照在 0.2.0 候选上完成恢复→标记异常/加标签→再保存恢复（clock 6）→新增 `alpha@7`→另一设备 beta 从旧快照启动并合并，具体字段（机柜 03/issue/温度偏高、备用电源 ok、新增项）与快照收敛；临时迁移测试 7/7。原始日志 `docs/evidence/h05_0.2.0_candidate_{build,browser,migration}.log`。`moon add kkkkikun/moonbit-crdt@0.2.0` 仍失败，仓库依赖保持公开 `0.1.0`，R04 不勾选。
- **H06 Service Worker 缓存隔离**：失败复现 `154a4e8`（`docs/evidence/h06_before_fix.log`：激活删除所有非当前版本缓存，其他应用缓存丢失）；修复后 `web/sw.js` 只清理 `^moonbit-rounds-v[0-9]+$` 的自有历史缓存，读取/写入/导航回退仅使用当前版本缓存，缓存名升级 `moonbit-rounds-v3`。`h06` 三场景通过：清理隔离、其他缓存读取陷阱隔离、v2→当前版本升级与旧页面离线重载；全量浏览器 5 场景通过（`docs/evidence/h06_after_fix.log`、`h06_full_suite.log`）。
- **H07 跨版本迁移验证固化**：`samples/upgrade/0.1.0/{local_record,snapshot}.txt` 由 `tools/make_upgrade_fixtures.sh` 从 Mooncakes 真实公开 `kkkkikun/moonbit-crdt@0.1.0` 生成，SHA-256 记录于 `SHA256SUMS`、`docs/evidence/h07_fixture_generation.log`。长期测试源码 `upgrade_migration_test.mbt` 仅用公开 API，覆盖 0.1.0 恢复、继续编辑（clock 5/6）、保存/重启后连续 `alpha@7`/`alpha@8`、第二设备 beta 从旧快照启动 `beta@5` 并编辑备用电源、双向合并后快照一致与 6 张卡具体业务字段、合并重启后 `alpha@9`；当前公开 `0.1.0` 基线 `moon test` 7/7。`tools/candidate_upgrade_check.sh` 针对上游 0.2.0 候选包（`9da5c51d…`）临时 workspace 校验固定样本、解析本地候选 `0.2.0`、下游 `moon check`/`moon test` 7/7（另上游依赖 101/101）与 JS 构建 `38f63b01…` 通过，日志 `docs/evidence/h07_candidate_migration.log`；脚本首尾明确标注 `CANDIDATE VALIDATION ONLY (NOT A PUBLISHED UPGRADE)`。正式 0.2.0 发布与升级仍为待办，`moon.mod` 保持公开 `0.1.0`，R04 仍不勾选；候选/正式区分说明见 `docs/UPGRADE.md`。
- **H08 发布基线同步**：上游完成 PR #44/#45/本地分支提交关系核对、安全合并顺序记录、公开版本/测试数文档统一与完整树候选包重建（上游证据 `docs/H08_RELEASE_BASELINE.log`）。本仓库对重建后的上游 0.2.0 候选包再次运行 `tools/candidate_upgrade_check.sh`：固定样本校验通过、`moon tree` 解析本地候选 `0.2.0`、下游 7/7（含 H07 迁移用例）与上游依赖 101/101、候选 JS 构建 SHA-256 `38f63b01…` 一致，日志 `docs/evidence/h08_candidate_migration.log`；仍明确标注候选验证，非正式发布版升级，`moon.mod` 保持公开 `0.1.0`，R04 不勾选。
- **H09 远程 CI 准备**：`.github/workflows/ci.yml` 更新为显式 Node 22（`actions/setup-node@v4`）、打印 moon/node/npm/python 版本、安装 `playwright-core@1.65.2`、精确断言 `Total tests: 7, passed: 7, failed: 0`、由公开 `0.1.0` 重新生成固定升级样本并校验 `SHA256SUMS` 与文件差异、校验三份合成样本字节、检查 `CHROME_PATH` 并输出版本后运行全部 5 个浏览器场景。干净副本按同等步骤复核：`moon check` 0 warnings/errors、`moon test` 7/7、`web/rounds_core.js`、三份合成样本与固定升级样本重建前后 SHA-256 逐字节一致，浏览器 `[r02]/[r03]/[h01]/[h02]/[h06]` 5 场景通过（`docs/evidence/h09_clean_ci.log`、`h09_browser_test.log`、`checks_summary.txt`、`artifacts.sha256`）。上游 H09 最终候选包（SHA-256 `17f28abc…`）复验 `tools/candidate_upgrade_check.sh` 通过（下游 7/7 + 上游 101/101，`docs/evidence/h09_final_candidate_migration.log`），仍为候选验证。远程 GitHub Actions 因未获推送授权尚未实际运行，列为待确认项；R04 保持未勾选。
- **H10 固定提交可复现候选包复验**：上游改为要求显式 `--commit`、仅从固定 Git 提交打包并固定元数据/顺序，负向回归证明 `review-untracked.txt` 与脏工作区修改不入包且两个干净克隆字节一致（上游提交 `7e88e93`，311 文件，SHA-256 `b5ac6d03…`）。本仓库对该候选包运行 `tools/candidate_upgrade_check.sh` 通过：固定 `0.1.0` 样本 SHA-256 校验、`moon tree` 解析本地候选 `0.2.0`、下游 7/7（含 `upgrade_migration_test.mbt`）与上游依赖 101/101、候选 JS 构建 `38f63b01…` 一致，日志 `docs/evidence/h10_candidate_migration.log`。脚本明确标注 `CANDIDATE VALIDATION ONLY (NOT A PUBLISHED UPGRADE)`；`moon.mod` 保持公开 `0.1.0`，R04 保持未勾选。
- **H11 最终发布集成方案与正式升级复验准备**：上游准备 PR #44 → PR #45 → 本地最终新 PR 的整合步骤、发布前检查、Mooncakes 发布命令、registry 正式安装验证、发布说明与 GitHub Release 附件清单（上游 `docs/RELEASE_0.2.0_CHECKLIST.md`、`docs/RELEASE_NOTES_0.2.0.md`、`docs/H11_RELEASE_BASELINE.log`、`docs/H10_H11_FINAL_REPORT.md`），全部只准备、未执行。本仓库在 `docs/UPGRADE.md` 补全正式 0.2.0 升级复验清单并在 `docs/evidence/h11_baseline_checks.log` 记录当前基线：`moon check`、`moon test` 7/7、固定 `0.1.0` 样本校验 `OK`、`moon.mod` 保持公开 `0.1.0`、R04 仍未勾选。正式升级需等上游 `0.2.0` 真正发布并在授权后执行：改公开依赖、`moon tree` 确认 registry 0.2.0、`moon check`/`moon test` 7/7、固定样本校验、构建与样本哈希、浏览器 5 场景、远程 CI 全绿；候选验证不替代正式升级。

## 库接口问题与升级缺口

- **阻塞性缺陷**：本批 R01–R04 未发现阻塞性上游缺陷；最小消费者即本仓库测试与浏览器用例，全部只经公开 API。
- **非阻塞接口观察**：
  1. `0.1.0` 没有快照预览/差异 API；巡记通过 `Session::restore` 临时会话 `receive_snapshot` + `view()` 实现“预览不改本机”，可行但没有只读合并/差异摘要的专用接口。
  2. `0.1.0` 只提供 v1 快照导出；v2 快照/压缩/历史相关 API 不在该公开版本中。第一版文件交班不需要，若后续实时或长期离线同步升级，需依赖 0.2.0 及更高公开 API，并重新评估记录进度/能力协商。
  3. 同字段并发按库裁决（本库实测同时钟不同写者保留写者序较大一方），宿主无法在公开 API 层提示“该字段被并发覆盖”；产品文档已注明不保证保留双方备注。
- **升级缺口**：`kkkkikun/moonbit-crdt@0.2.0` 尚未在 Mooncakes 发布（原始错误见上），正式升级验证列为待办，不计为完成；H07 已固化 `0.1.0` 固定样本、迁移测试与候选验证脚本（见 `docs/UPGRADE.md`），候选包结果不替代正式发布后升级。

## 已知限制

- 自有下游：同一作者维护，仅用于独立下游验证；不计 B06/C03/F05；样本与测试数据全部合成。
- 仅单张巡检单、移动浏览器 PWA；无账号/云同步/实时同步/照片/定位；快照为可能含明文的全量文件，只适合可信设备间交换；首版不提供删除检查项。
- 同字段并发遵守库裁决，只保留一方；不支持合并双方备注。
- 本机身份保存在 `localStorage`、记录保存在 IndexedDB；清除站点数据或换浏览器配置会表现为新设备（需重新导入交班文件）。单一 `current` 记录使用记录范围 Web Lock（空白标签页也参与）与 IndexedDB 递增版本校验；其他标签页只读，无 Web Locks 或锁失效时过期标签页写入被拒绝并提示刷新，不支持跨浏览器实时刷新。
- 浏览器端断网与重启用 Playwright 持久化配置 + `setOffline` 模拟，并验证了 Service Worker 缓存与 IndexedDB 持久化；未在真实手机硬件上人工试用。
- 升级到 0.2.0 的正式验证待公开版本发布后执行；当前仓库依赖仍为 `0.1.0`，0.2.0 候选包迁移验证见 H05/H07 与 `docs/UPGRADE.md`，不冒充正式发布版升级完成。


## R06-C 整数边界与损坏本机记录（2026-12-25）

- **反例（修复前，`ac7afa8` 的 `web/rounds_core.js`，日志 `docs/evidence/r06c_counterexample_before.log`）**：对 `samples/round-initial.rounds` 只改 `clock`，`clock 3` 导入后 `set_status` 到 4 正常；`clock 9223372036854775807` 导入后 `set_status` 把时钟写成 `-9223372036854775808`；`clock 18446744073709551617` 导入后时钟读成 1、写入后为 2；`clock -1` 读成 0，字段戳越界或负数也被接受。原因：公开 `moonbit-crdt@0.2.0` 的 `parse_i64` 逐位累乘不查上界且接受负号，`reserve_time` 与 ORSet 标签计数在 Int64 最大值上加一回绕。
- **修复（提交 `529ae4f`）**：在巡记应用边界（`rounds.mbt`）按 0.2.0 的格式布局扫描交班快照 v1/v2 与本机记录 v1/v2 的每个整数——快照/本机时钟（写入进度）、`del` 与 `compact` 序号、`title`/`column` 字段戳与计数、`tagcount`——只接受非负 Int64（逐位检查上界，不经过 JS Number）。`preview_new`、`import_new`、`preview_import`、`apply_import` 与 `load_session` 共用该检查：越界、负数、超长或非数字返回 `invalid_number`，损坏本机记录返回 `invalid_record`，结构错误仍由库解码器拒绝。最大时钟的合法记录仍可读取与导出；`set_status`、`rename_item`、`add_tag`、`remove_tag` 在实际写入前返回 `clock_exhausted`，标签计数到顶返回 `counter_exhausted`，均不修改记录、不重置时钟或身份（最大减一允许一次写入到最大值）。依赖仍是 Mooncakes 正式的 `kkkkikun/moonbit-crdt@0.2.0`，未复制 CRDT 合并实现，未改数据格式或合并语义。
- **宿主（`web/host.js`、`web/index.html`、`web/app.css`）**：`invalid_number`、`clock_exhausted`、`counter_exhausted` 显示可理解的中文提示；失败导入不弹预览、不写存储、不误报成功。损坏本机记录原样保留在 IndexedDB，首页显示「本机记录无法读取」面板与恢复说明，可下载原始记录备份（`rounds-damaged-record-*.txt`），继续/导入/导航禁用，导入合法文件被明确拒绝；「新建巡检」需在「替换损坏的本机记录？」中显式确认后才替换。Service Worker 缓存 `moonbit-rounds-v7`，保留 R06-A 更新生命周期（没有 `skipWaiting`）。
- **验证**：`moon check` 0 warnings/0 errors、`moon test` 14/14（`integer_safety_test.mbt` 7 例，修复前 5 例失败）；`node tools/integer_regression_test.cjs` 153 项（修复前在最大时钟写入处失败）；真实 Chrome `node tools/browser_test.cjs --screenshots docs/screenshots` 8 个场景通过（新增 `r06c` 的 6 组用例，截图 23–27）；固定 0.1.0 样本 `SHA256SUMS` 通过；`bash tools/make_samples.sh` 与 `bash tools/build_web.sh` 重建字节一致（`web/rounds_core.js` `a839fb0e…`）；`bash tools/verify_deploy.sh` 七项通过（`deploy/artifacts.sha256` 重新生成）；H09 历史清单 `docs/evidence/artifacts.sha256` 未改（对当前树 5 OK + `web/rounds_core.js` FAILED、对 `git archive 4bdf050` 6/6）。日志 `docs/evidence/r06c_*.log`；`git archive 275766d` 的干净副本复核通过（`moon check` 0 warnings/0 errors、`moon test` 14/14、固定 0.1.0 样本重生成一致、构建/样本/清单逐字节一致、整数回归 153 项、浏览器八场景，日志 `docs/evidence/r06c_clean_ci.log`）。
- **缺口**：上游 0.2.0 自身的解码与时钟回绕只在巡记应用边界被拦截，上游修复见 `moonbit-crdt` G04-C；逻辑时钟已是最大值的交班文件交到任何设备都无法继续写入（不自动重置），页面提示新建巡检单或导入另一张单；损坏本机记录不会被自动修复，只保留原件并给出备份与显式新建路径；远程 GitHub Actions 因未推送未运行，分支仍只有本地提交，未推送、未合并、未部署 Pages。

## 最终上线验收（2026-12-25）

以上 R06-C 的远程未验收项已完成：PR [#2](https://github.com/kkkkikun/moonbit-rounds/pull/2) 合并到 `main`（merge commit `341a9cd4d65860ecd65570970d6a88458e0cd1e3`）；PR CI 与合并后 main CI 全绿，包含 MoonBit 14/14、整数回归 153 项、部署制品清单和浏览器 8 场景。Pages 部署工作流成功，线上体验站返回 Service Worker `moonbit-rounds-v7`。第二轮公开招募帖 [Issue #46](https://github.com/kkkkikun/moonbit-crdt/issues/46) 已补充新版保护说明与模拟数据提醒；真人反馈仍待收集。
