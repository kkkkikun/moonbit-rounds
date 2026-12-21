# G06 · 从一张巡检单到两台设备交班

## 界面与数据

- 首页提供「新建巡检」「导入交班文件」「继续上次巡检」。已有单据时禁止静默替换。导入同一单据先预览新增项和变更项，再确认合并。不同单号拒绝合并。
- 列表顶部显示已检数、总数和异常数。每行有设备名、状态文字和标签，支持单手标记正常或异常。筛选待检、异常、全部。异常优先，同组按稳定 ID 排序。状态不单靠颜色传达。
- 交班页汇总异常和未检，显示最后一次本地保存结果、导出和导入入口。明确「已保存到本机」与「已导出」的区别。持久化失败须可见且可重试。
- 一个文档对应一次巡检。稳定卡 ID 对应检查项，标题为位置或设备，列为 pending / ok / issue，标签为异常描述。已检数为 ok 与 issue 之和。计数由当前视图计算。仅允许已知状态，标题不能为空。第一版不提供删除。
- MoonBit 负责领域操作和视图投影。浏览器提供 IndexedDB、文件和离线资源缓存。合并使用公开 Session API。预览在临时会话执行，确认时检查本地进度，避免覆盖预览期间的新修改。

## 实施顺序

- [x] **R01 公开包试接**。在独立模块从 Mooncakes 获取 kkkkikun/moonbit-crdt@0.1.0，记录工具链与实际解析版本。用公开接口跑通 README 的两端故事，先写 MoonBit 测试，再做 UI。保存本机记录后恢复同一身份并继续写入。第二台设备以新身份接收快照，禁止复制本机记录。验证不同身份、编号不复用和双方所有字段。若版本不可取，保留错误并单列替代版本结果。
  - 2026-12-21：`moon add kkkkikun/moonbit-crdt@0.1.0` → `Using cached kkkkikun/moonbit-crdt@0.1.0`；`moon.mod` 写入 `import { "kkkkikun/moonbit-crdt@0.1.0" }`；工具链 `moon 0.1.20261126 (ccd306a 2026-11-26)`、moonc `1.0.0-rc1+3c0520448`、Python 3.10.12、Node v22.21.0、Chrome 159.0.8154.108、WSL2 Linux 5.15.167.4 x86_64（AMD Ryzen 7 8845H 16 核）。
  - 公开 API 测试 `public_api_test.mbt` 2 例 + 领域测试 `rounds_test.mbt`（R01 故事 1 例等）：`moon check` 0 errors，`moon test` 6/6。故事验证：alpha 建 3 项（alpha@1..3）保存恢复后写同一身份/下一编号；beta 从解码快照新建身份（beta@4，删除临时卡），不复制 alpha 本地记录；互收后双方标题「机柜 03」、状态 issue、标签「温度偏高」与其余字段一致；复查 ok 后再次交换收敛。完整记录见 `docs/ACCEPTANCE.md`。
- [x] **R02 离线巡检**。实现首页和清单，首次加载后断网刷新，编辑并关闭浏览器后重新打开。检查状态、标签、计数和下一次写入。模拟存储失败，不得误报已保存。同一文档避免多标签同时以相同身份写入。
  - 2026-12-21：`bash tools/build_web.sh` 生成 `web/rounds_core.js`（`moon build --target js cmd/web`，`globalThis.MoonRounds` 暴露 11 个领域函数）；`web/` 为纯静态 PWA（Service Worker 缓存、IndexedDB 本机记录、记录范围 Web Lock + 写入版本校验）。
  - `node tools/browser_test.cjs --only r02` 通过：新建 3 项待检→标记机柜异常并加标签「温度偏高」→计数 1/1/2→改名「机柜 03」→断网刷新离线可读可写→关闭后离线重启记录/身份/计数保持→离线标记备用电源正常；`?failstorage=1` 首次写入失败显示「未保存到本机：模拟存储失败」且不误报、重试保存后重开仍在；同上下文第二标签页显示只读横幅且控件禁用，第一标签页仍可写。截图见 `docs/screenshots/01..04`。
- [x] **R03 文件交班**。实现预览、取消、确认和导出。两个隔离浏览器配置完成 README 故事。初始 3 项待检，首次同步后 1 项已检、1 项异常、2 项待检，复查后 1 项已检、0 项异常。重复导入、迟到旧文件不得重复计数或撤销复查。损坏文件、未知状态、错误单号和取消导入后本机记录保持不变。记录同字段冲突结果及限制。
  - 2026-12-21：`node tools/browser_test.cjs --screenshots docs/screenshots` 双隔离持久化配置（`r03-a`/`r03-b`）全流程通过：A 建单 3 项待检导出 → B 全新身份导入保留原卡 ID（writer 不同）→ 双方断网编辑（A 改名「机柜 03」，B 标异常+标签「温度偏高」）→ 关闭后离线重启字段/计数保持 → 双向导出/预览/取消/确认 → 合并后双方顺序「机柜 03·异常·温度偏高」在待检前，计数已检 1/异常 1/待检 2 → 重复导入预览 0/0 计数不变 → B 复查 ok 后计数已检 1/异常 0/待检 2、导出状态显示「之后有修改，需重新导出」，再导出合并到 A 双方一致 → 迟到旧异常文件预览 0/0 不撤销复查。
  - 负向：损坏文件、同单号未知状态、同单号空标题、另一单号导入均显示错误且无预览/本机计数与字段不变；取消预览无变动。同字段并发（A 改名「机柜 03」、B 改名「机柜 04」，同时刻不同写者）双方合并后均为「机柜 04」，库裁决保留一方、限制是不能保证保留双方备注（`rounds_test.mbt` 同字段用例）。截图 `docs/screenshots/05..12`。
- [x] **R04 独立复现与升级**。在干净 CI 中只检出本仓库，安装依赖、检查、测试、构建并跑浏览器交班。保留由公开版生成的合成样本与生成命令。第二个公开版本可用时升级、恢复、再编辑并与另一端合并。未发布时标记升级待办。交付复现步骤、截图、失败轨迹及库接口问题清单。
  - 状态（2026-12-21）：**部分完成，保持未勾选**。本地干净副本、样本、复现步骤、截图与接口清单已完成；远程 GitHub Actions 因未授权推送尚未执行，`0.2.0` 尚未在 Mooncakes 发布，升级验证待完成。待远程 CI 通过且 0.2.0 公开版本完成升级复验后再勾选。
  - 2026-12-21：干净副本（排除 `.git/_build/.mooncakes/node_modules/docs/screenshots/samples/web/rounds_core.js`）按 CI 步骤验证：`moon check` 0 errors、`moon test` 6/6、`bash tools/build_web.sh`、`bash tools/make_samples.sh`，生成物 SHA-256 与仓库一致；Windows Node 对干净副本运行 `node tools/browser_test.cjs --screenshots docs/screenshots` 通过 `[r02] ok`、`[r03] ok` 并生成 12 张 390×844 截图。`.github/workflows/ci.yml` 已就绪；远程 GitHub Actions 因未授权推送未执行，列为待确认项。
  - 样本由 `bash tools/make_samples.sh`（公开 API）生成并保留于 `samples/`；复现步骤 `docs/REPRODUCE.md`；证据 `docs/evidence/`；失败轨迹、接口观察与限制见 `docs/ACCEPTANCE.md`。
  - 升级：`moon add kkkkikun/moonbit-crdt@0.2.0` 返回 `Module \`kkkkikun/moonbit-crdt\` has no version 0.2.0`，按约定标记**升级待办**（待 0.2.0 发布后：升级→恢复→再编辑→与另一端合并复验）。

## 独立评审整改（H01–H11）

- [x] **H01 修复多标签页存储竞争**。锁范围必须与单一 `current` 记录存储范围一致；覆盖空白页并发新建、旧标签页过期写入、无 Web Locks、导入与新建并发、失败重试、浏览器重启恢复。
  - 失败复现（`379b26e`）：`node tools/browser_test.cjs --only h01` 在修复前失败于 `concurrent blank create must not overwrite stored doc`，原始输出 `docs/evidence/h01_before_fix.log`。
  - 修复（`b9c870e`）：`web/host.js` 将 Web Lock 改为记录范围 `rounds-record-current`（空白页也持有），IndexedDB 记录写入携带递增 `revision` 并在同一事务内比较旧版本；冲突标签页拒绝覆盖、转为只读并提示刷新；Service Worker 缓存升级为 `v2`。
  - 验证：`node tools/browser_test.cjs --only h01` 5 个子场景通过（空白并发新建、无锁并发新建、旧标签页过期写入、导入与新建竞争、存储失败重试及重启恢复），日志 `docs/evidence/h01_after_fix.log`；原有 r02/r03 断言未弱化并全部通过。
- [x] **H02 持续补充异常与并发回归测试**。新增 `h02` 场景：单标签页连续快速编辑串行落盘；`?failstorage=2` 连续失败后第三次重试及重启恢复；导入先提交后过期空白标签新建被拒；持锁标签关闭后另一标签刷新恢复写入。`node tools/browser_test.cjs --only h02` 全过，日志 `docs/evidence/h02.log`。
- [x] **H03 治理检查警告与修正验收状态**。`moon check` 的 97 条 `test_unqualified_package` 警告全部来自 `rounds_test.mbt` 未 Qualified 引用本包函数；改为 `@moonbit-rounds.*` 后 `moon check` 0 warnings、0 errors，`moon test` 6/6。PLAN 的 R04 改为部分完成（未勾选），补齐远程 CI 与 0.2.0 升级缺口；修正交接记录与验收文档状态。
- [x] **H04 干净构建与 CI 复核**。本仓库 `git archive HEAD` 至 `/tmp/moonbit-rounds-h04-clean` 后按 CI 步骤复核：`moon check` 0 warnings/0 errors、`moon test` 6/6、`bash tools/build_web.sh`、`bash tools/make_samples.sh`，重建前后 `web/rounds_core.js` 与 `samples/*.rounds` SHA-256 逐字节一致；Windows Node 对干净副本运行浏览器测试并截图，`[r02] ok`、`[r03] ok`、`[h01] ok`、`[h02] ok` 共 4 场景通过。原始日志 `docs/evidence/h04_clean_build.log`、`docs/evidence/h04_browser_test.log`。远程 GitHub Actions 仍因未授权推送未运行。
- [x] **H05 0.2.0 公开 API 迁移验证与发布准备**。临时 workspace 并列公开 `0.2.0` 候选源码包与下游 HEAD，`moon tree` 解析依赖为 `kkkkikun/moonbit-crdt@0.2.0`（本地候选，未发布）；下游 `moon check` 通过、`moon test` 6/6、候选包构建 `web/rounds_core.js`（SHA-256 `38f63b01…`）与样本哈希、4 个浏览器场景全部通过。另用 registry 公开 `0.1.0` 生成本机记录（alpha/round-demo/clock 4），与 `0.1.0` 固定快照一起在 `0.2.0` 候选上恢复、再编辑、与另一设备合并并验证具体字段与快照收敛，临时迁移测试 7/7（原 6 例 + 1 例）；日志 `docs/evidence/h05_0.2.0_candidate_{build,browser,migration}.log`。`moon add kkkkikun/moonbit-crdt@0.2.0` 仍返回 `has no version 0.2.0`，仓库依赖保持公开 `0.1.0`，R04 仍未勾选；上游候选包 SHA-256 `9da5c51d…`、发布 dry-run 与更新见上游 `docs/CANDIDATE.md`、`docs/H05_*.log`。未推送、未发布。
- [x] **H06 Service Worker 缓存隔离**。失败复现提交 `154a4e8`（`docs/evidence/h06_before_fix.log`：激活后同源其他应用缓存被删除）；修复 `web/sw.js`：缓存名升级 `moonbit-rounds-v3`，仅清理匹配 `^moonbit-rounds-v[0-9]+$` 的自身历史缓存，读取、写入与导航回退都限制在当前缓存，保留其他同源缓存。`node tools/browser_test.cjs --only h06` 覆盖：预置其他应用/无关前缀缓存后激活只删旧自有缓存；其他应用缓存含陷阱响应时仍取网络；从旧 `v2` Service Worker 升级到当前版本后旧缓存被替换、旧页面离线重载保留文档。全量浏览器 5 场景通过（`docs/evidence/h06_after_fix.log`、`h06_full_suite.log`）。
- [x] **H07 固化跨版本迁移验证**。固定 `0.1.0` 公开版生成的本机记录与快照为 `samples/upgrade/0.1.0/{local_record,snapshot}.txt`（`tools/make_upgrade_fixtures.sh` 从 Mooncakes `@0.1.0` 生成，`SHA256SUMS` 校验，日志 `docs/evidence/h07_fixture_generation.log`）。长期测试源码 `upgrade_migration_test.mbt` 内嵌固定字节，仅用公开 API 覆盖：0.1.0 恢复→编辑（clock 5/6）→保存重启→`alpha@7`→保存重启→`alpha@8`；第二设备 beta 从旧快照启动→`beta@5` 并改备用电源正常；双向合并后快照一致且 6 张卡具体字段（机柜 03/issue/温度偏高、备用电源 ok、新增项/二次重启项/乙补充项）；合并后重启继续 `alpha@9`。当前公开依赖 0.1.0 基线 `moon test` 7/7。候选复现脚本 `tools/candidate_upgrade_check.sh` 对上游 0.2.0 候选包（`9da5c51d…`）临时 workspace 解析本地 `0.2.0`、下游 7/7 + 上游 101/101、候选 JS 构建 `38f63b01…` 通过，日志 `docs/evidence/h07_candidate_migration.log`；脚本首尾明确 `CANDIDATE VALIDATION ONLY (NOT A PUBLISHED UPGRADE)`。正式 0.2.0 发布与升级仍待办，R04 不勾选；区分说明见 `docs/UPGRADE.md`。
- [x] **H08 发布基线同步**。上游统一 0.2.0 发布基线：核对 PR #44/#45/本地提交关系与安全合并顺序，修正 README/QUICKSTART/TRIAL 的公开版本表述与 UPGRADE 测试数，候选包改为按完整树重建（含 LICENSE/NOTICE、sdk、ecosystem；最终候选包 SHA-256 `3b148afc…`，完整树 308 文件清单一致，上游证据 `docs/H08_RELEASE_BASELINE.log`）。本仓库用 `tools/candidate_upgrade_check.sh` 针对重建后的上游候选包复验：`moon tree` 仍解析本地候选 `0.2.0`，下游 7/7（含 H07 固定样本迁移）与上游 101/101 通过，候选 JS 构建 `38f63b01…` 一致；日志 `docs/evidence/h08_candidate_migration.log`。仍为候选验证（首尾明确非发布升级），正式 0.2.0 仍未发布，`moon.mod` 保持公开 `0.1.0`，R04 不勾选。
- [x] **H09 远程 CI 准备**。`.github/workflows/ci.yml` 显式 `actions/setup-node@v4` Node 22、打印 moon/node/npm/python 版本、安装 `playwright-core@1.65.2`、精确断言 7 测试通过、从公开 `0.1.0` 再生固定升级样本并校验 `SHA256SUMS` 与差异、校验合成样本字节、明确检查 `CHROME_PATH` 后运行 5 场景浏览器交班并上传截图；无构建产物被提交改变。干净副本按同等步骤复核：`moon check` 0 warnings/errors、`moon test` 7/7、固定样本与三份合成样本及 `web/rounds_core.js` 重建前后哈希逐字节一致、Windows Node v22 + Chrome 运行 `[r02]/[r03]/[h01]/[h02]/[h06]` 5 场景通过；日志 `docs/evidence/h09_clean_ci.log`、`h09_browser_test.log`，哈希汇总 `checks_summary.txt`、`artifacts.sha256`。上游 H09 最终候选包（SHA-256 `17f28abc…`）再次用 `tools/candidate_upgrade_check.sh` 复验通过（下游 7/7 + 上游 101/101，日志 `docs/evidence/h09_final_candidate_migration.log`），仍标注候选验证。远程 GitHub Actions 因未获推送授权尚未实际执行，列为待负责人确认项；R04 仍不勾选。
- [x] **H10 固定提交可复现候选包复验**。上游 `tools/make_candidate.sh` 改为要求显式 `--commit`，仅从固定 Git 提交打包（固定元数据/顺序/清单，负向回归证明误入文件 `review-untracked.txt` 与未提交工作区修改不入包，两个干净克隆 SHA-256 一致；提交 `7e88e93`，311 文件，SHA-256 `b5ac6d03862d95a1a06ec2653f8f4ef69c027595a4125efa0050bb9514895658`）。本仓库用 `tools/candidate_upgrade_check.sh` 对该 H10 候选包复验：固定 0.1.0 样本校验通过、`moon tree` 解析本地候选 `0.2.0`、下游 7/7（含跨版本迁移）与上游 101/101、候选 JS 构建 `38f63b01…` 一致；日志 `docs/evidence/h10_candidate_migration.log`。仍为候选验证（非正式发布升级），仓库 `moon.mod` 保持公开 `0.1.0`，R04 不勾选。
- [x] **H11 最终发布集成方案与正式升级复验准备**。上游完成实际 Git/PR 关系只读核查与最终发布集成方案（`docs/RELEASE_0.2.0_CHECKLIST.md`、`docs/RELEASE_NOTES_0.2.0.md`、`docs/H10_H11_FINAL_REPORT.md`）：合并顺序 PR #44 → PR #45 → 本地最终提交新 PR，Mooncakes 发布、registry 空目录安装、发布快照归档、`v0.2.0` GitHub Release 与下游正式升级步骤均只准备、未执行。本仓库补充正式 0.2.0 升级复验清单（`docs/UPGRADE.md`：改公开依赖 → `moon tree` 确认 registry 0.2.0 → `moon check`/`moon test` 7/7 → 固定 0.1.0 样本校验 → 构建/样本哈希 → 浏览器 5 场景 → 远程 CI 全绿后更新文档并评估 R04）；本地基线复核 `moon check`、`moon test` 7/7、固定样本校验通过（`docs/evidence/h11_baseline_checks.log`）。仍保持 `moon.mod` 公开 `0.1.0`、候选与正式严格分开、R04 未勾选；未推送、未发布、未合并 PR、未创建标签。

## 交接

2026-12-21 已从 Mooncakes 公开版 0.1.0 升级至 0.2.0。moon tree 确认使用 registry 包，moon check、moon test 7/7、两份 0.1.0 固定样本校验与本地 Chrome 五组场景均通过。 公开版 0.1.0 的远程基线 CI 50742217623 通过。正式升级已验收。[PR #1 的五组浏览器测试](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50742943283) 和 [main CI](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50743194190) 均通过。 见 docs/evidence/h11_formal_upgrade_build.log 与 h11_formal_upgrade_browser.log。后续等待产品规划。

## R05 公开体验

- [x] [GitHub Pages](https://kkkkikun.github.io/moonbit-rounds/) 通过 [部署工作流](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50748045727) 发布 main 的 web 目录。修改 MoonBit 代码后先执行 bash tools/build_web.sh 并提交生成文件，静态资源更新时同步调整 web/sw.js 的缓存版本。
- 公开 URL 返回 HTTP 200。Chrome 390 × 844 视口下页面宽度为 390，断网标异常并刷新后继续巡检，异常 1 项、待检 2 项。离线导出的 .rounds 文件在另一独立浏览器配置导入确认后仍为 1 项异常。以上为模拟数据自动化验证，等待真人试用反馈。

## R06 首次体验与离线就绪

启动记录（2026-12-21，分支 `feat/r06-first-run-offline`，基线 `main@d7b5be0`；公开依赖保持 Mooncakes `kkkkikun/moonbit-crdt@0.2.0`）。输入：`web/index.html`、`web/host.js`、`web/sw.js`、`web/app.css`、`tools/browser_test.cjs`。预期可观察结果：新用户第一次打开就知道怎么开始，并且能分清「离线资源是否就绪」「网络是否连着」「是否已保存到本机」「交班文件是否已导出」；离线资源准备失败时有可用的重试入口。约束：不加强制注册、后台数据采集或遥测；不用模拟进度假装离线准备完成；现有界面与交班流程保持兼容。

- [ ] **R06-1 首次使用引导**。首次访问（无本机记录）时显示简短引导：怎么开始、断网也能用、交班靠文件；可跳过，不遮挡已有功能，有记录的老用户不受打扰。
- [ ] **R06-2 离线资源准备状态**。显示真实的离线资源状态（未就绪 / 准备中 / 已就绪 / 失败）与缓存版本；状态只来自 Service Worker 就绪和缓存写入的实际结果，重试成功后随之更新。
- [ ] **R06-3 网络状态与离线可用分开**。网络连接状态（联网 / 离线）与离线可用状态（断网后能否打开）分别显示、互不替代：联网不代表离线可用，离线但资源已就绪时仍可继续巡检。
- [ ] **R06-4 本机保存与文件导出分开**。本机保存状态与交班文件导出状态分别显示；导出后有新修改时提示需重新导出（沿用 R03 语义）。
- [ ] **R06-5 失败恢复入口**。离线资源准备失败（Service Worker 注册失败或缓存写入失败）时显示原因和「重试」按钮；失败期间联网仍可使用，并明确提示此时断网后无法打开。
- [ ] **R06-6 试用反馈入口**。首页提供「试用反馈」入口，指向上游 [Issue #46](https://github.com/kkkkikun/moonbit-crdt/issues/46)，并提示不要附上真实巡检数据。
- [ ] **R06-7 模拟数据与明文提示**。明确提示体验请用模拟数据，交班文件含明文，只与可信设备交换。
- [ ] **R06-8 兼容性**。首页、清单、交班页与 R02/R03 的交班流程行为不变；R02/R03/H01/H02/H06 五组浏览器回归原样通过；不强制注册，不采集、不上报任何使用数据。
- [ ] **R06-9 验证**。逐一实测首次加载、弱网、断网刷新、Service Worker 更新、缓存失败、旧页面重开和已有数据恢复；新增独立的首次体验浏览器测试并保留五组回归；截图入 `docs/screenshots`，日志入 `docs/evidence`，复现步骤入 `docs/REPRODUCE.md`。
