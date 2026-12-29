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

2026-12-25 高级规划者独立验收：G04-A、G04-B 主体、G05 与 R06-A 通过。后续下游顺序由高级规划者决定：**R06-B → 负责人部署验收 → 真人试用 → R07 → R08 → R09**。R06-B 已完成（`519f3e9`）；是否部署 Pages 由负责人决定；真人试用仍无反馈（上游 Issue #46）；R07–R09 的范围待规划者给出，本轮只记录顺序，不启动。上游的对应顺序是 G04-C → H12 → G07 → G08 → G09，见上游 `docs/TASKS.md`。

## R05 公开体验

- [x] [GitHub Pages](https://kkkkikun.github.io/moonbit-rounds/) 通过 [部署工作流](https://github.com/kkkkikun/moonbit-rounds/actions/runs/50748045727) 发布 main 的 web 目录。修改 MoonBit 代码后先执行 bash tools/build_web.sh 并提交生成文件，静态资源更新时同步调整 web/sw.js 的缓存版本。
- 公开 URL 返回 HTTP 200。Chrome 390 × 844 视口下页面宽度为 390，断网标异常并刷新后继续巡检，异常 1 项、待检 2 项。离线导出的 .rounds 文件在另一独立浏览器配置导入确认后仍为 1 项异常。以上为模拟数据自动化验证，等待真人试用反馈。

## R06 首次体验与离线就绪

启动记录（2026-12-21，分支 `feat/r06-first-run-offline`，基线 `main@d7b5be0`；公开依赖保持 Mooncakes `kkkkikun/moonbit-crdt@0.2.0`）。输入：`web/index.html`、`web/host.js`、`web/sw.js`、`web/app.css`、`tools/browser_test.cjs`。预期可观察结果：新用户第一次打开就知道怎么开始，并且能分清「离线资源是否就绪」「网络是否连着」「是否已保存到本机」「交班文件是否已导出」；离线资源准备失败时有可用的重试入口。约束：不加强制注册、后台数据采集或遥测；不用模拟进度假装离线准备完成；现有界面与交班流程保持兼容。

实施记录（2026-12-22，Windows 11，Node v22.21.0，Google Chrome 159.0.8154.108，playwright-core 1.65.2，moon 0.1.20261126）。`moon tree` 仍是 `kkkkikun/moonbit-crdt@0.2.0`，未改任何 MoonBit 代码（`web/rounds_core.js` 无变化），`moon check` 无事可做，`moon test` 7/7。浏览器实测：`node tools/browser_test.cjs --only r06` 输出 `[r06] ok`、`browser tests passed (1 scenarios)`，日志 [docs/evidence/r06_browser_test.log](docs/evidence/r06_browser_test.log)；`node tools/browser_test.cjs --screenshots docs/screenshots` 六组全部通过，`browser tests passed (6 scenarios)`，日志 [docs/evidence/r06_full_suite.log](docs/evidence/r06_full_suite.log)。截图 01–12 随界面更新重拍，新增 13–20（首页首次引导与状态条、断网已就绪、老用户记录、离线失败、本机保存与导出、准备中、更新等待、首页反馈入口），均为 390 × 844 视口的实际输出。各用例的操作与断言见 [docs/REPRODUCE.md](docs/REPRODUCE.md)「浏览器端到端检查」第 9 条。

- [x] **R06-1 首次使用引导**。首次访问（无本机记录）时显示简短引导：怎么开始、断网也能用、交班靠文件；可跳过，不遮挡功能，有记录的老用户不受打扰。实测（用例 1、3）：引导三步含「新建巡检」「断网」「已就绪」「交班」「模拟数据」「明文」，「新建巡检」按钮可点；点「知道了」后写入 `localStorage` 的 `rounds.guideDismissed`，刷新后不再出现；有巡检单的设备重开不显示。截图 13。
- [x] **R06-2 离线资源准备状态**。显示真实的离线资源状态（未就绪 / 准备中 / 已就绪 / 失败）与缓存版本；状态只来自 Service Worker 就绪和缓存写入的实际结果，重试成功后随之更新。实测（用例 1、4、5、6）：`web/sw.js` 的 `offline-status` 每次逐个核对 `CACHE_NAME` 里的每个资源是否真的在缓存里才回答 `ready`，页面不保存任何「已完成」的假设；弱网下保持「准备中」直到写完；`/icon.svg` 404 时 `addAll` 整体失败、状态为「失败」；重试后变「已就绪」。版本号取自 `CACHE_NAME`（当前 v5）。截图 13、16、18。
- [x] **R06-3 网络状态与离线可用分开**。实测（用例 3）：`context.setOffline(true)` 后「网络」变为离线，「离线可用」仍是「已就绪（缓存 v5）」，提示「当前离线：离线资源已就绪，本机记录照常保存到本机」；刷新与关闭浏览器后离线重开都能继续标记并保存；用例 5 中联网时离线可用为「失败」，说明联网不代表离线可用。截图 14、15。
- [x] **R06-4 本机保存与文件导出分开**。实测（用例 2）：首页分别显示「已保存到本机」与「交班文件：尚未导出」；导出后显示「交班文件：已导出」与时间；再改一项后显示「之后有修改，需重新导出」。沿用 R03 的导出语义，未改动交班流程。截图 17。
- [x] **R06-5 失败恢复入口**。实测（用例 5）：失败时显示原因「离线资源准备失败：Service Worker 安装失败（有离线资源未能下载）。联网时可以继续使用，但现在断网后将无法打开本页。」与「重试」按钮；失败期间新建巡检、逐项标记、保存都正常；点「重试」后「已就绪」，随后断网刷新可用。截图 16。
- [x] **R06-6 试用反馈入口**。首页底部「试用反馈」指向 <https://github.com/kkkkikun/moonbit-crdt/issues/46>，后缀「（请勿附上真实巡检数据）」；测试断言 `#feedback-link` 的 `href`。截图 20。
- [x] **R06-7 模拟数据与明文提示**。引导卡片与首页底部各有「体验请使用模拟数据…交班文件含明文，只与可信设备交换」；README 的体验段落保持同一提示。
- [x] **R06-8 兼容性**。首页、清单、交班页的既有元素与 R02/R03 流程未改；R02/R03/H01/H02/H06 五组回归原样通过（同一份 `r06_full_suite.log`）。没有注册、账号、网络上报：测试记录首个浏览器配置的全部请求，在用例 1 结束与整套结束时断言没有任何请求离开本站源（`foreignRequests`）。`web/host.js` 只在 `navigator.serviceWorker` 的消息与 `localStorage` 的引导标记上新增状态。
- [x] **R06-9 验证**。首次加载（用例 1）、弱网（4）、断网刷新（3）、Service Worker 更新（6）、缓存失败（5）、旧页面重开（6：旧页面继续显示 v5，关闭后重开运行 v6，旧缓存删除）、已有数据恢复（用例 1 末尾与 3）逐一实测。新增独立测试 `testR06`（`--only r06`），保留五组回归；CI 步骤改名为 `Browser handover and first run …`，命令不变。

**实测中发现并修复的两处缺陷（Service Worker 更新）**：① 新版本的 `install` 用 `clients.matchAll({type: "window"})` 向页面公告版本，默认只列出被**本 worker** 控制的页面，更新时页面仍由旧版本控制，列表为空，公告从未送达。改为 `includeUncontrolled: true`。② 页面只在已经「已就绪」时才接收公告，而 Chrome 的 `register()` 会等新版本安装完才返回，公告先于就绪到达而被丢弃，用例 6 因此超时。改为只记录公告的版本，渲染时与当前生效版本比较；同时页面先向当前控制的 worker 询问状态，`register()` 期间的等待不再显示为「准备中」；更新安装失败时旧版本仍在控制，不再误报「失败」。修复前用例 6 的超时输出未单独留存（控制台 `page.waitForFunction: Timeout 30000ms exceeded`），修复后的结果见上述日志。

**缺口与说明**：① 以上是模拟数据的自动化验证，尚无真人试用反馈；② 真机上 Service Worker 的更新时机由浏览器决定，测试用本地服务器替换 `sw.js` 模拟新版本，覆盖了「安装并等待」「关闭后接管」两个状态，未覆盖浏览器自动检查更新的 24 小时节流；③ 首页的「离线可用」在 `file://` 等不支持 Service Worker 的环境显示「不可用」，这一分支没有自动化用例。

**接续记录（2026-12-22）**：R06-1..9 全部实测完成。代码与测试提交 `5a867b5`（`Task: R06`），本记录、复现步骤、截图与日志随后单独提交。分支 `feat/r06-first-run-offline` 只有本地提交，未推送、未合并、未更新线上站点，未向外部人员发送消息。下一条可执行动作：负责人独立验收后决定是否合并与部署。外部依赖：真人试用反馈（Issue #46）。MoonBit 侧的 G04/G05 见上游仓库的阶段性报告。

## R06-A 巡记更新生命周期

启动记录（2026-12-24，分支同上，基线 `f6f54a2`；公开依赖保持 Mooncakes `kkkkikun/moonbit-crdt@0.2.0`）。高级规划者验收时发现 `web/sw.js` 的 `install` 仍无条件调用 `self.skipWaiting()`，并给出决定：**首次安装正常启用；已有旧版本页面打开时，新版本等待；全部旧页面关闭后，新版本再接管；不得强制刷新正在编辑的页面。** 输入：`web/sw.js`、`web/host.js`、`tools/browser_test.cjs`。预期可观察结果：`active`、`waiting`、`controller` 与缓存版本在每个阶段都与上述决定一致，实现、注释、产品文案与自动化测试说的是同一件事。

缺陷复现（修复前，`f6f54a2` 的 `web/sw.js`）：两个旧版本标签页开着时发布新版本，新 worker 安装后立即被 `skipWaiting()` 激活，`activate` 随即删掉旧页面正在使用的缓存——`registration.waiting` 始终为 `null`。这与页面文案“关闭所有巡记页面后重新打开即生效”相反；原用例 6 只是在接管完成前碰巧读到了旧状态，从未检查 `active` / `waiting` / `controller`。失败输出 `docs/evidence/r06a_before_fix.log`：`tab a: the new version is installed and waiting expected "installed" got null`。

实施记录（2026-12-24，Windows 11，Node v22.21.0，Google Chrome 159.0.8154.113，playwright-core 1.65.2，moon 0.1.20261126）。

- **实现**（`web/sw.js`）：去掉 `self.skipWaiting()`。首次安装时没有在控制的 worker，浏览器随即激活；更新时新 worker 安装后等待，最后一个旧页面关闭时浏览器激活它，`activate` 再清理自身的旧缓存（其他同源应用的缓存照旧保留）。`install` 完成时仍向作用域内的每个页面公告版本；实测等待中的 worker 也会应答 `offline-status`（原注释说它不应答，是错的）。缓存版本升到 `moonbit-rounds-v6`，新版本写自己的缓存，不碰正在使用的那一份。
- **宿主**（`web/host.js`）：等待时的提示改为“离线资源有新版本（缓存 v7）：当前页面继续使用缓存 v6，不会被刷新；关闭所有巡记页面后重新打开即生效。”；页面就绪后向 `registration.waiting` 直接询问版本（`noteWaitingVersion`），更新等待期间才打开的页面没收到安装公告，也能看到这条提示。宿主没有任何刷新页面的代码。
- **自动化**（`tools/browser_test.cjs`）：新增场景 `r06a`（`--only r06a`，同一 Chrome 配置的真实多标签页）；原用例 `r06` 6 与 `h06` 3 改为按新生命周期断言 `active` / `waiting` / `controller`。全量套件由 6 个场景变为 7 个，CI 命令不变。
- 文档：本节、[docs/REPRODUCE.md](docs/REPRODUCE.md)「浏览器端到端检查」第 9–10 条、README「第一次打开」。

逐项实测（`node tools/browser_test.cjs --only r06a` → `[r06a] ok`，日志 [docs/evidence/r06a_after_fix.log](docs/evidence/r06a_after_fix.log)）：

- [x] **R06-A-1 首次安装立即启用**（用例 1）：`registration.active` 为 `activated`，`waiting` 为 `null`，页面由这个 worker 控制，应答版本 v6。
- [x] **R06-A-2 两个旧版本标签页时新版本等待**（用例 2、3）：标签 A 新建巡检，标签 B 同一配置打开；测试服务器改发 v7 的 `sw.js` 并 `registration.update()`。两个标签读到的都是 `active` = v6（`activated`）、`waiting` = v7（`installed`）、由 `active` 控制、控制方应答 v6、缓存里 v6 与 v7 并存；页面显示“已就绪（缓存 v6）”与上面的提示。保持打开 4 秒后状态不变：没有 `controllerchange`，页面里的标记还在（没有被刷新）。
- [x] **R06-A-3 关闭其中一个，另一个仍能编辑并保存**（用例 4）：关闭 B，A 仍由 v6 控制，v7 仍在等待；A 改名「机柜 03」、标为异常、加标签「温度偏高」，每一步都等到“已保存到本机”，期间没有接管也没有刷新。
- [x] **R06-A-4 全部关闭后重新打开，新版本启用**（用例 5）：关闭 A 后约 1.1 秒，从运行中的 worker 读到 v7 已是 `active`（`activated`）、`waiting` 为 `null`，v6 的 worker 不再运行；随后打开的页面由 v7 控制，缓存只剩 v7 与其他应用的缓存，预置的 `other-app-cache` 及其内容原样保留，没有等待提示。截图 21（两个标签页等待中）、22（新版本生效）。
- [x] **R06-A-5 断网刷新后保存内容正确恢复**（用例 6）：断网刷新，页面仍是“已就绪（缓存 v7）”；单号与本机身份不变，3 项都在，「机柜 03 · 异常 · 温度偏高」与另一项“正常”都在，计数“已检 2/3 · 异常 1 · 待检 1”。
- [x] **R06-A-6 新版本安装失败时旧版本仍可使用**（用例 7）：v7 的资源清单里放一个不存在的文件，`addAll` 整体失败。`waiting` 与 `installing` 都为 `null`，v6 仍是 `active` 并控制页面，页面仍是“已就绪（缓存 v6）”，不显示失败也没有重试按钮，没有等待提示；继续标记并保存，断网刷新后仍在 v6 上恢复。
- [x] **R06-A-7 其他入口的文案与行为一致**：等待期间新打开的页面也运行在旧版本上并显示同一条提示（用例 3b）；刷新最后一个旧页面不算“关闭”，页面回到旧版本、照常可用并再次看到提示（用例 4b）；从旧 v2 Service Worker 升级时同样先等待，旧页面关闭后接管，断网打开的页面由新版本提供且文档还在（`h06` 用例 3）。
- [x] **R06-A-8 验证**：`node tools/browser_test.cjs --screenshots docs/screenshots` 七个场景全部通过（`browser tests passed (7 scenarios)`，日志 [docs/evidence/r06a_full_suite.log](docs/evidence/r06a_full_suite.log)）；`moon check`、`moon test` 7/7、固定样本 `SHA256SUMS`、`bash tools/build_web.sh` 与 `bash tools/make_samples.sh` 通过，`web/rounds_core.js`、样本与依赖均无变化（[docs/evidence/r06a_checks.txt](docs/evidence/r06a_checks.txt)）。截图 01–22 重拍（16、18 两张与之前逐字节相同），新增 21、22。没有任何请求离开本站源。

**干净副本复核（2026-12-25）**：`git archive 00b40bb` 解到 `/tmp/r06a_clean`（不含 `.git`、`_build` 与 `node_modules`），按 CI 的 MoonBit 步骤逐步执行：`moon check`、`moon test` 7/7（计数断言）、`bash tools/build_web.sh`、`bash tools/make_samples.sh`、从正式包重生成 0.1.0 升级样本并校验 `SHA256SUMS`。重建前后 `web/rounds_core.js` 与三份样本的 sha256 相同，样本文件与提交树逐字节相同，依赖仍是 `kkkkikun/moonbit-crdt@0.2.0`；随后用干净副本自己的 `tools/browser_test.cjs`（经 `\\wsl.localhost\…` 的 UNC 路径，Windows Node v22.21.0 + Chrome 159.0.8154.113）跑完整套件，七个场景通过。日志 [docs/evidence/r06a_clean_ci.log](docs/evidence/r06a_clean_ci.log)。

**缺口与说明**：① 刷新（而不是关闭后重新打开）最后一个旧页面时仍是旧版本——这是浏览器生命周期的行为，提示文案写明要“关闭所有巡记页面后重新打开”；② 最后一个旧页面关闭后的极短瞬间（毫秒级）打开新页面，仍可能由旧版本提供，实测出现过一次；这样的页面会显示等待提示，关闭后重开即可切换，自动化里改为先读到接管完成再打开；③ 真机上浏览器自动检查更新的时机（约 24 小时节流）仍由测试服务器的 `registration.update()` 模拟；④ 以上都是模拟数据的自动化验证，尚无真人试用反馈。

**接续记录（2026-12-24）**：R06-A-1..8 实测完成，代码、测试、文档、截图与日志为本地提交（`Task: R06`），未推送、未合并、未更新线上站点，未向外部人员发送消息。下一条可执行动作：高级规划者验收。外部依赖不变（真人试用反馈 Issue #46）。

**接续记录（2026-12-25）**：R06-A 的提交为 `f6e5370`（实现、测试、CI 步骤名与日志）与 `00b40bb`（实测记录、复现步骤与截图），`00b40bb` 的干净副本复核通过（上一段）；R06 旧记录里两处证据日志的相对链接另行修正（`467dd2e`）。分支仍只有本地提交，未推送、未合并、未更新线上站点，未向外部人员发送消息。下一条可执行动作：高级规划者验收 R06-A。外部依赖不变（真人试用反馈 Issue #46）。

## R06-B 部署制品与历史证据整理

启动记录（2026-12-25，分支同上，基线 `4796630`；公开依赖保持 Mooncakes `kkkkikun/moonbit-crdt@0.2.0`）。高级规划者验收时执行 `sha256sum -c docs/evidence/artifacts.sha256`，`web/rounds_core.js` 校验失败，并确认该清单属于 H09 历史证据。输入：`docs/evidence/artifacts.sha256`、`tools/build_web.sh`、`.github/workflows/{ci,pages}.yml`、README 与复现步骤。预期可观察结果：历史清单保持原样并写明来历，能对它自己的提交通过校验；当前部署候选另有一份可复现的制品清单，部署前有脚本校验；旧版本固定样本与完整套件照常通过。约束：不覆盖历史证据，不部署 Pages，不推送。

- [x] **R06-B-1 历史清单的来历**。`docs/evidence/artifacts.sha256` 首次提交于 `fe28c1e`、最后更新于 `4bdf050`（都是 2026-12-21，H09「远程 CI 准备」），此后字节未变。当时依赖是公开 `moonbit-crdt@0.1.0`，`web/rounds_core.js` 为 `cafd81b2…`；同日 `239171a` 切换到公开 0.2.0 后该文件变为 `38f63b01…`，清单里其余五个文件（0.1.0 升级样本两份、合成样本三份）至今未变。实测：`git archive 4bdf050` 的干净目录里六个文件全部 OK；对当前工作树五个 OK、`web/rounds_core.js` FAILED，与规划者看到的一致。
- [x] **R06-B-2 历史证据原样保留并明确区分**。清单文件一个字节都没有改。新增 [docs/evidence/README.md](docs/evidence/README.md)，写明哪些是 H09 历史证据、对应哪个提交、为什么用当前树校验会失败、怎样对它自己的提交复核，以及当前部署候选的清单在哪里。
- [x] **R06-B-3 当前部署候选的清单**。`tools/deploy_manifest.sh` 为一次部署发布的 `web/` 目录生成 `deploy/artifacts.sha256`（七个文件，按路径排序，LF 行尾）。重复生成、以及在不含 `.git` 的干净副本里生成，都与提交的清单逐字节相同。`web/rounds_core.js` 从当前源码重建（`tools/build_web.sh`）前后哈希相同（`38f63b01…`）。
- [x] **R06-B-4 部署前校验**。`tools/verify_deploy.sh` 依次核对七项：清单里的每个文件与工作树一致；清单恰好是 `web/` 下的全部文件；Git 检出里 `web/` 与清单没有未提交或未跟踪的改动；依赖是正式版 `moonbit-crdt@0.2.0`；0.1.0 固定升级样本通过校验；重建的 `web/rounds_core.js` 与清单逐字节相同；`moon test` 7/7。`SKIP_REBUILD=1` 只做前三项。CI 工作流在重建样本之后执行完整检查，部署工作流在上传前执行前三项，`tools/verify.sh` 也调用它。它能失败：改一个部署文件而清单不变 → rc=1；`web/` 多出一个文件 → rc=1 并指出是哪个；清单缺失 → rc=2；清单未提交 → rc=1。
- [x] **R06-B-5 完整套件**。`moon check`、`moon test` 7/7、升级样本重生成与校验、`build_web`、`make_samples` 通过；`node tools/browser_test.cjs` 七个场景通过（Windows Node v22.21.0 + Chrome 159.0.8154.113）。逐步的原始输出在 [docs/evidence/r06b_checks.log](docs/evidence/r06b_checks.log)。
- [x] **R06-B-6 复现命令**。README「修改与验证」、[docs/REPRODUCE.md](docs/REPRODUCE.md)「部署制品清单与部署前校验」与「干净副本验证」已更新。

**缺口与说明**：① CI 与部署工作流里新增的步骤都没有在远程实际运行过（分支未推送），只在本地按同等命令验证；② 部署工作流只做清单、文件集合与未提交改动三项，不安装工具链重建，重建一致性由 CI 工作流负责；③ 没有部署 Pages。

**接续记录（2026-12-25）**：R06-B 完成，提交 `519f3e9`（`Task: R06`），提交后在检出与 `git archive 519f3e9` 的干净副本上 `bash tools/verify_deploy.sh` 都通过（七项全部 `[ok]`），`docs/evidence/artifacts.sha256` 与 `4bdf050` 逐字节相同。未推送、未合并、未部署、未更新线上站点。下一条可执行动作：负责人部署验收（是否部署由负责人决定）。

## R06-C 整数边界与损坏本机记录

启动记录（2026-12-25，分支同上，基线 `ac7afa8`；公开依赖保持 Mooncakes `kkkkikun/moonbit-crdt@0.2.0`）。高级规划者直接加载 `web/rounds_core.js`，用 `samples/round-initial.rounds` 只改 `clock` 复现：`clock 3` 导入后 `set_status` 到 4 正常；`clock 9223372036854775807` 导入后继续 `set_status` 把时钟写成 `-9223372036854775808`；`clock 18446744073709551617` 导入后时钟读成 1、写入后为 2。输入：`rounds.mbt`、`web/host.js`、`web/index.html`、`web/app.css`、`web/sw.js`、`tools/browser_test.cjs`。预期可观察结果：异常数字在巡记应用边界被明确拒绝且提示可见可理解；导入失败不修改本机记录、不误报成功；最大时钟的合法记录仍可读取和导出但写入明确拒绝；损坏本机记录原样保留并提供明确恢复说明；正常导入、0.1.0 固定样本与跨设备合并保持兼容。约束：保持已发布 `moonbit-crdt@0.2.0` 依赖，不引入上游本地路径依赖、不复制整套 CRDT 合并实现、不改数据格式或合并语义，不自动重置时钟或身份，不推送、不部署。

缺陷复现（修复前，`ac7afa8` 的制品）：
- 直接加载 `web/rounds_core.js` 复现上述三个场景，另测负数与异常字段戳也被接受，输出 `docs/evidence/r06c_counterexample_before.log`。
- 先写的回归在 `ac7afa8` 上失败：`integer_safety_test.mbt` 7 例中 5 例失败（root 14 例里 9 过 5 失），`tools/integer_regression_test.cjs` 在 `set_status at max refused` 处失败（exit 1）；完整日志 `docs/evidence/r06c_before_fix.log`。

实施记录（2026-12-25，提交 `529ae4f`，`Task: R06-C`）：

- [x] **R06-C-1 应用边界整数校验**（`rounds.mbt`）：新增 `parse_nonneg_int64`（逐位累乘前先检查上界，不经 JS Number，拒绝负号、非数字与超长字符串）与按 0.2.0 格式布局工作的 `scan_snapshot_integers`、`scan_local_record_integers`。覆盖快照 v1/v2 与本机记录 v1/v2 的：快照 `clock`（时钟提示）与本地记录 `clock`（写入进度）、`del <id> <writer> <seq>` 与 `compact <writer> <seq>` 序号、`title`/`column` 的 wall 与 counter 字段戳、`tagcount` 标签计数；结构问题仍交给公开库解码器。`preview_new`、`import_new`、`preview_import`、`apply_import` 与 `load_session` 共用检查：异常数字返回 `invalid_number`，损坏本机记录返回 `invalid_record`，合并语义、数据格式、依赖与公开函数签名均不变。
- [x] **R06-C-2 写入拒绝**（`rounds.mbt`）：`set_status`、`rename_item`、`add_tag`、`remove_tag` 在实际写入（no-op 之外）前检查有效时钟 `session.clock() >= Int64 最大值`，返回 `clock_exhausted`；`add_tag` 另按已校验的本机记录查目标卡片中本机写者的标签计数，到最大值返回 `counter_exhausted`。最大减一允许一次写入到最大值；最大时钟的合法记录可读、可导出、可合并接收，继续写入被拒绝且记录不变；不重置时钟、不改写者身份、不丢弃旧数据。
- [x] **R06-C-3 损坏本机记录与错误文案**（`web/host.js`、`web/index.html`、`web/app.css`）：启动时用 `view` 探测损坏本机记录；首页显示「本机记录无法读取」面板，写明原件原样保留、未被覆盖或自动重置，并提供「下载原始记录备份」（`rounds-damaged-record-*.txt`，逐字节原件）；继续/导入/导航与导出被禁用，继续、导入与写入路径返回明确错误；「新建巡检」弹出「替换损坏的本机记录？」确认后才替换。新增 `invalid_number`、`clock_exhausted`、`counter_exhausted` 中文提示，失败导入不弹预览、不写存储、不误报成功。
- [x] **R06-C-4 回归测试**：`integer_safety_test.mbt` 7 例——正常样本 clock 3→4；2^53+1 精确与最大减一一次写入后拒绝；最大时钟只读可导出；越界/负数/超长/非数字时钟在所有导入路径被拒且失败后合法合并仍可；字段戳、标签计数、v2 `del`/`compact` 序号与 v2 本机记录；标签计数到最大值拒绝 `add_tag`；0.1.0 固定样本、多设备编辑与 `del` 删除优先。`tools/integer_regression_test.cjs` 153 项直接针对 `web/rounds_core.js`。`tools/browser_test.cjs` 新增 `r06c` 六组用例并纳入全量套件（7→8 场景）；计数断言同步 7→14（`tools/verify_deploy.sh`、`.github/workflows/ci.yml`、文档），CI 与 `tools/verify.sh` 增加整数回归步骤。
- [x] **R06-C-5 部署制品与 Service Worker**：`web/sw.js` 缓存版本 `moonbit-rounds-v6` → `v7`，保留 R06-A 更新生命周期（没有 `skipWaiting`）；`web/rounds_core.js` 重建为 `a839fb0ea72dd7ee2a0b08cb2635af919dca27080f587f086068a2dcf2723b5b`；`bash tools/deploy_manifest.sh` 重新生成 `deploy/artifacts.sha256`（7 项，5 个文件哈希变化），`bash tools/verify_deploy.sh` 七项全部 `[ok]`；H09 历史清单 `docs/evidence/artifacts.sha256` 保持原样。
- [x] **R06-C-6 验证**：`moon check` 0 warnings/0 errors（`moon clean` 后重跑）、`moon test` 14/14、固定 0.1.0 样本 `SHA256SUMS` 通过、`bash tools/make_samples.sh` 三份样本哈希与原来相同、`bash tools/build_web.sh` 与清单逐字节一致、`node tools/integer_regression_test.cjs` 153 项通过、`node tools/browser_test.cjs --screenshots docs/screenshots` 八场景通过（Windows Node v22.21.0 + Chrome 159.0.8154.113，截图 01–22 重拍、新增 23–27）、`bash tools/verify_deploy.sh` 通过。日志 `docs/evidence/r06c_after_fix.log`、`r06c_counterexample_after.log`、`r06c_full_suite.log`，干净副本见接续记录。
- [x] **R06-C-7 文档**：本记录、`docs/REPRODUCE.md`（新增整数边界回归与第 11 条浏览器套件说明、计数与干净副本描述）、`README.md`（第一次打开后的整数/损坏记录说明、验证命令与 14/14）、`docs/ACCEPTANCE.md`（R06-C 段）、`docs/UPGRADE.md`（当前依赖与测试计数）、`docs/evidence/README.md`。

修复后实测（`docs/evidence/r06c_counterexample_after.log`）：`clock 3` → 4；`clock 9223372036854775807` 导入成功、`set_status` 返回 `clock_exhausted`、原记录可读（3 项待检）且可导出；`clock 18446744073709551617`、`clock -1`、字段戳越界/负数均返回 `invalid_number`。

**干净副本复核（2026-12-25）**：`git archive 275766d` 解到 `/tmp/r06c_clean`（不含 `.git`、`_build`、`.mooncakes` 与 `node_modules`），按 CI 的 MoonBit 步骤逐步执行：`moon check` 0 warnings/0 errors、`moon test` 14/14、`bash tools/make_upgrade_fixtures.sh` 从公开 0.1.0 重生成的固定样本与提交树逐字节相同并 `SHA256SUMS` 通过、`bash tools/build_web.sh` 重建的 `web/rounds_core.js` 为 `a839fb0e…`（与清单一致）、`bash tools/make_samples.sh` 三份样本哈希不变、`node tools/integer_regression_test.cjs` 153 项通过、`bash tools/deploy_manifest.sh` 在干净副本中生成的清单与 `deploy/artifacts.sha256` 逐字节相同、`bash tools/verify_deploy.sh` 在所有可执行项上通过；随后用干净副本自己的 `tools/browser_test.cjs`（`\\wsl.localhost\…` 的 UNC 路径，Windows Node v22.21.0 + Chrome 159.0.8154.113）跑完整套件，八个场景通过（含 `r06c`）。日志 [docs/evidence/r06c_clean_ci.log](docs/evidence/r06c_clean_ci.log)。

**缺口与说明**：① 上游 `moonbit-crdt@0.2.0` 的整数解析与时钟回绕只在巡记应用边界被拦截（依赖必须保持正式 0.2.0，不引入本地路径）；最大时钟的交班文件交到任何设备都无法继续写入，这是数据本身的限制，页面提示新建巡检单或导入另一张单，不自动重置；② 损坏本机记录不会自动修复，只原样保留并给出备份下载与显式新建路径；③ H09 历史清单对当前树仍在 `web/rounds_core.js` 上失败（预期，未改）；④ 远程 GitHub Actions 因分支未推送未运行，本地按 CI 同等步骤与干净副本复核。

**接续记录（2026-12-25）**：R06-C 完成。代码、测试、Service Worker 版本、部署清单与 CI 为提交 `529ae4f`（`Task: R06-C`）；实测记录、文档、截图与证据日志为提交 `275766d`；干净副本复核日志与接续记录的最后更新为随后的文档提交。分支 `feat/r06-first-run-offline` 仍只有本地提交，未推送、未合并、未部署 Pages、未发布包、未向外部人员发送消息。下一条可执行动作：高级规划者验收 R06-C（以及是否推进负责人部署验收与后续顺序）。外部依赖不变：真人试用反馈（上游 Issue #46）；R07–R09 范围待规划者给出。

## 上线与下一阶段（2026-12-25）

以下结果更新并取代上方 R06-C 接续记录中的“未推送、未合并、未部署”和“远程 CI 未运行”状态：

- PR [#2](https://github.com/kkkkikun/moonbit-rounds/pull/2) 已合并，merge commit 为 `341a9cd4d65860ecd65570970d6a88458e0cd1e3`。PR CI 与合并后的 main CI 均通过；覆盖 MoonBit 14/14、整数回归 153 项、部署清单与浏览器 8 场景。
- 首轮 PR CI 发现本机旧版 MoonBit 生成物与 runner 新版不一致；按 runner 的 `0.1.20261218` 工具链重建 `web/rounds_core.js` 并更新部署清单后，PR CI 和 main CI 均通过。以后升级 MoonBit 工具链时需重建 bundle 和部署清单。
- GitHub Pages 部署工作流成功；线上 [巡记体验站](https://kkkkikun.github.io/moonbit-rounds/) 已返回 Service Worker 缓存版本 `moonbit-rounds-v7`。
- 第二轮招募帖 [moonbit-crdt Issue #46](https://github.com/kkkkikun/moonbit-crdt/issues/46) 已补充线上更新说明、整数边界保护和模拟数据提醒。当前仍没有真人试用反馈。
- 下一步先收集并归纳真实试用反馈，不安排 cheap 模型进行大规模功能扩张。可让它处理可复现的小问题：按反馈修文案、补浏览器回归、修阻断试用的缺陷。收到至少几份具体反馈后，再由规划者定义 R07–R09 的范围与验收条件。

## 界面视觉与交互优化（2026-12-28）

定位：面向 `moonbit-crdt` 上游演示的离线巡检界面升级，保持纯静态零外链（无外部字体/CDN 请求，符合 `foreignRequests === 0` 约束）、不改动任何 MoonBit 领域代码与合并逻辑、公开依赖保持 `kkkkikun/moonbit-crdt@0.2.0`、`web/rounds_core.js` 与固定样本逐字节不变。

- **轻量化页眉与极简工程工具风**（`web/app.css`、`web/index.html`、`web/icon.svg`、`web/manifest.webmanifest`）：
  - 去掉深色吸顶横幅与常驻占位顶栏，改为浅色单行静态页眉（`position: static`，纯白底 + `1px` 细底线，左侧 `24px` 扁平「巡」字徽标与 `巡记 / 离线巡检 · 文件交班`，右侧低调等宽链接 `moonbit-crdt ↗`），随页面自然滚动，最大化内容区视口；
  - 去除渐变、卡片投影、气泡胶囊与首页宣传卡片/双设备示意框，统一采用冷白工程底（`#f6f7f9`）+ 纯白卡片（`#ffffff`）+ `1px` 结构细线（`#dfe3e8`）+ 紧凑小圆角（`6px`/`8px`）+ 等宽元数据标识；
  - 首页在无单据且含三步引导（`01`/`02`/`03` 等宽序号 + 行内「知道了」）时，390×844 首屏即可完整呈现全部操作按钮与页脚；已有巡检单时隐藏引导与空态卡片，将「继续上次巡检」提升为主操作，「新建巡检」与「导入交班文件」并排次级展示以防误覆盖。
- **清单、交班、导航与弹窗交互**（`web/host.js`、`web/app.css`、`web/index.html`）：
  - 清单页与交班页采用连体 `1px` 分割线三栏统计条与 `4px` 正常（青绿）/ 异常（砖红）分段进度条（异常为 0 时保持中性、非 0 时高亮）；
  - 清单筛选改用扁平分段控制器；检查项卡片「正常 / 异常」按钮新增激活实心状态（`data-active` + `aria-pressed`），改名切换补齐 `aria-expanded`；
  - 交班页采用连体 `1px` 分割线两行账本（`本机保存` / `文件导出`），修复窄屏下「文件导出」标签折行问题并按「已导出 / 之后有修改 / 尚未导出」区分配色，导出与导入双栏并排让异常项与待检项首屏可见；
  - 移动端（`< 720px`）保留单手可达的扁平底栏（顶部 `2px` 激活线）；桌面端（`>= 720px`）自动切换为页眉下方平铺水平标签栏（底部 `2px` 激活下划线），取消悬浮胶囊；导入预览弹窗支持桌面端居中、结构化「新增 / 变更」徽章与 `Escape` 键关闭；切换路由自动滚回顶部。
- **离线缓存与部署清单**（`web/sw.js`、`deploy/artifacts.sha256`）：Service Worker 缓存版本升至 `moonbit-rounds-v8`（保持 R06-A 无 `skipWaiting` 更新生命周期），重新生成 `deploy/artifacts.sha256`（7 个文件，其中 `web/rounds_core.js` SHA-256 `3d3fd998…` 未变）。
- **两轮实测发现并当场修复的界面缺陷**：① 首次引导第 2 步 `<b>已就绪</b>` 在 grid 布局下纵向折行 → 改为相对定位 + `padding-left` 自然行内排版；② 路由与弹窗的 `opacity` 淡入动画导致切换瞬间出现半透明画面 → 移除初始透明淡入；③ 1280×800 桌面端激活态「正常 / 异常」按钮悬停时被低优先级浅底规则覆盖导致白字低对比度 → 用 `:not([data-active="1"])` 隔离未激活悬停态并补齐激活态悬停样式；④ 根据负责人反馈去掉深色吸顶展示栏、首页示意框、渐变阴影与桌面悬浮底栏，收拢为静态单行浅色页眉 + 平铺标签栏的极简工程风格。
- **验证命令与证据**（Linux Ubuntu 24.04，Node v22.23.5，Google Chrome 158.0.8127.36，playwright-core 1.65.2，moon 0.1.20261218 / moonc v1.0.0-rc3+59b6157b9）：
  - `moon tree` 确认为 `kkkkikun/moonbit-crdt@0.2.0`；`moon check` 0 warnings/0 errors；`moon test` 14/14；
  - `(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)` 通过；
  - `node tools/integer_regression_test.cjs` 153 项通过；
  - `CHROME_PATH=/usr/bin/google-chrome node tools/browser_test.cjs --screenshots docs/screenshots` 全部 8 组场景通过（`r02`/`r03`/`h01`/`h02`/`h06`/`r06`/`r06a`/`r06c`，覆盖 390×844 小屏、断网、重启、双隔离浏览器交班、更新等待与整数边界，无外域请求），重拍全部 27 张 `docs/screenshots/*.png` 并逐张目视核查；另在 1280×800 桌面视口实测首页（空态/已有单据）、清单（含正常/异常/待检三态）与交班页；
  - 提交后执行 `bash tools/verify_deploy.sh` 全部 7 项通过（清单一致性、文件集合、Git 洁净、正式依赖 0.2.0、0.1.0 固定样本、源码重建 `web/rounds_core.js` 逐字节一致、`moon test` 14/14）。
- **缺口与下一步**：仅做本地提交，未推送、未部署 Pages、未改动远程站点；真机移动端与不同浏览器（Safari/Firefox）的手感尚待线上预览或真机试用反馈。下一步：交负责人评审视觉与提交记录，确认后再决定是否推送与部署更新。
