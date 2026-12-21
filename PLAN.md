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
  - 2026-12-21：`bash tools/build_web.sh` 生成 `web/rounds_core.js`（`moon build --target js cmd/web`，`globalThis.MoonRounds` 暴露 11 个领域函数）；`web/` 为纯静态 PWA（Service Worker 缓存、IndexedDB 本机记录、Web Locks 同文档只读保护）。
  - `node tools/browser_test.cjs --only r02` 通过：新建 3 项待检→标记机柜异常并加标签「温度偏高」→计数 1/1/2→改名「机柜 03」→断网刷新离线可读可写→关闭后离线重启记录/身份/计数保持→离线标记备用电源正常；`?failstorage=1` 首次写入失败显示「未保存到本机：模拟存储失败」且不误报、重试保存后重开仍在；同上下文第二标签页显示只读横幅且控件禁用，第一标签页仍可写。截图见 `docs/screenshots/01..04`。
- [x] **R03 文件交班**。实现预览、取消、确认和导出。两个隔离浏览器配置完成 README 故事。初始 3 项待检，首次同步后 1 项已检、1 项异常、2 项待检，复查后 1 项已检、0 项异常。重复导入、迟到旧文件不得重复计数或撤销复查。损坏文件、未知状态、错误单号和取消导入后本机记录保持不变。记录同字段冲突结果及限制。
  - 2026-12-21：`node tools/browser_test.cjs --screenshots docs/screenshots` 双隔离持久化配置（`r03-a`/`r03-b`）全流程通过：A 建单 3 项待检导出 → B 全新身份导入保留原卡 ID（writer 不同）→ 双方断网编辑（A 改名「机柜 03」，B 标异常+标签「温度偏高」）→ 关闭后离线重启字段/计数保持 → 双向导出/预览/取消/确认 → 合并后双方顺序「机柜 03·异常·温度偏高」在待检前，计数已检 1/异常 1/待检 2 → 重复导入预览 0/0 计数不变 → B 复查 ok 后计数已检 1/异常 0/待检 2、导出状态显示「之后有修改，需重新导出」，再导出合并到 A 双方一致 → 迟到旧异常文件预览 0/0 不撤销复查。
  - 负向：损坏文件、同单号未知状态、同单号空标题、另一单号导入均显示错误且无预览/本机计数与字段不变；取消预览无变动。同字段并发（A 改名「机柜 03」、B 改名「机柜 04」，同时刻不同写者）双方合并后均为「机柜 04」，库裁决保留一方、限制是不能保证保留双方备注（`rounds_test.mbt` 同字段用例）。截图 `docs/screenshots/05..12`。
- [x] **R04 独立复现与升级**。在干净 CI 中只检出本仓库，安装依赖、检查、测试、构建并跑浏览器交班。保留由公开版生成的合成样本与生成命令。第二个公开版本可用时升级、恢复、再编辑并与另一端合并。未发布时标记升级待办。交付复现步骤、截图、失败轨迹及库接口问题清单。
  - 2026-12-21：干净副本（排除 `.git/_build/.mooncakes/node_modules/docs/screenshots/samples/web/rounds_core.js`）按 CI 步骤验证：`moon check` 0 errors、`moon test` 6/6、`bash tools/build_web.sh`、`bash tools/make_samples.sh`，生成物 SHA-256 与仓库一致；Windows Node 对干净副本运行 `node tools/browser_test.cjs --screenshots docs/screenshots` 通过 `[r02] ok`、`[r03] ok` 并生成 12 张 390×844 截图。`.github/workflows/ci.yml` 已就绪；远程 GitHub Actions 因未授权推送未执行，列为待确认项。
  - 样本由 `bash tools/make_samples.sh`（公开 API）生成并保留于 `samples/`；复现步骤 `docs/REPRODUCE.md`；证据 `docs/evidence/`；失败轨迹、接口观察与限制见 `docs/ACCEPTANCE.md`。
  - 升级：`moon add kkkkikun/moonbit-crdt@0.2.0` 返回 `Module \`kkkkikun/moonbit-crdt\` has no version 0.2.0`，按约定标记**升级待办**（待 0.2.0 发布后：升级→恢复→再编辑→与另一端合并复验）。

## 交接

当前从 R01 开始。单独记录模拟双端和真人试用。库的缺陷附最小消费者、预期、实际和版本，交回上游规划者。任何候选包实验与正式安装结果分开。
