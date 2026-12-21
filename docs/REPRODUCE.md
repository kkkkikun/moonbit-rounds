# 复现步骤

2026-12-21 已从 Mooncakes 公开版 0.1.0 升级至 0.2.0。moon tree 确认使用 registry 包，moon check、moon test 7/7、两份 0.1.0 固定样本校验与本地 Chrome 五组场景均通过。

以下保留原始基线、候选实验与实施步骤，版本状态以上述正式结果为准。

本仓库只依赖 Mooncakes 公开发布的 `kkkkikun/moonbit-crdt@0.1.0`（见 `moon.mod` 的依赖项），不引用上游源码、本地路径依赖或内部字段。合并逻辑全部由公开 `Session` API 完成，巡记只做领域操作、校验、视图投影与浏览器宿主。

## 环境

- MoonBit 工具链（`moon version --all` 记入 `docs/ACCEPTANCE.md`）
- Node.js 22（仅浏览器端到端检查）
- 本机 Chrome 或 Chromium（`CHROME_PATH` 可覆盖路径）
- `playwright-core@1.65.2`（`npm install` 或 `PLAYWRIGHT_CORE` 指向已有安装）

## 检查与测试

```sh
export PATH="$HOME/.moon/bin:$PATH"
moon add kkkkikun/moonbit-crdt@0.1.0   # 首次解析依赖；已写在 moon.mod
moon check
moon test
```

领域测试在根包（`public_api_test.mbt`、`rounds_test.mbt`），只用公开 `kkkkikun/moonbit-crdt` API。正式 `0.2.0` 发布后的升级复验步骤（仅准备、未执行）见 `docs/UPGRADE.md`；候选包实验与正式安装结果严格分开。

## 构建离线网页

```sh
bash tools/build_web.sh
```

该脚本运行 `moon check`、`moon build --target js cmd/web`，并把编译产物复制到 `web/rounds_core.js`。网页是纯静态文件（`web/`），可由任意静态文件服务器提供：

```sh
cd web
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765/index.html
```

首次在线加载后 Service Worker 缓存全部静态资源，之后可在浏览器 DevTools 离线模式下刷新和继续编辑。

## 合成样本

```sh
bash tools/make_samples.sh
```

样本由 `cmd/sample` 仅通过公开 API 生成：`samples/round-initial.rounds` 是正常初始巡检单；`samples/invalid-status.rounds` 与 `samples/empty-title.rounds` 用于负向导入校验。样本均为合成数据。

## 浏览器端到端检查

```sh
node tools/browser_test.cjs --screenshots docs/screenshots
# 或只跑离线巡检 / 双端交班 / 并发回归
node tools/browser_test.cjs --only r02
node tools/browser_test.cjs --only r03
node tools/browser_test.cjs --only h01
node tools/browser_test.cjs --only h02
node tools/browser_test.cjs --only h06
```

Windows 本机使用 `C:\Users\kikun\node_modules\playwright-core` 或 `npm install` 安装的 `playwright-core`，Chrome 默认路径 `C:/Program Files/Google/Chrome/Application/chrome.exe`。Linux CI 通过 `CHROME_PATH=$(command -v google-chrome)` 与 `npm install --no-save playwright-core@1.65.2` 运行同一脚本。

脚本启动本地静态服务器，用两个隔离的持久化浏览器配置目录模拟两台设备，覆盖：

1. 首页/清单/交班/新建（3 个待检项）；
2. 断网刷新、离线编辑、关闭浏览器后离线/在线重开；
3. 模拟 IndexedDB 写入失败（`?failstorage=1`/`?failstorage=2`）不得显示已保存，可重试及重启恢复；
4. 单一 `current` 记录的记录范围锁：同配置其他空白/已有标签页只读，无 Web Locks 时过期写入被拒绝；
5. 空白页并发新建、导入与新建竞争、旧标签页过期写入、持锁标签关闭后的锁恢复；
6. Service Worker 只清理自身历史缓存、隔离其他同源应用缓存、版本升级与旧页面离线重载；
7. 两台设备文件导出/导入预览/取消/确认、复查、重复导入、迟到旧文件；
8. 损坏文件、未知状态、空标题、错误单号拒绝且本机记录不变。

## 干净副本验证

```sh
rm -rf /tmp/rounds-clean && mkdir -p /tmp/rounds-clean
tar --exclude=.git --exclude=_build --exclude=node_modules -cf - . | tar -xf - -C /tmp/rounds-clean
cd /tmp/rounds-clean
export PATH="$HOME/.moon/bin:$PATH"
moon check && moon test && bash tools/build_web.sh && bash tools/make_samples.sh
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
# 在 Windows Git Bash 中：
# cd //wsl.localhost/Ubuntu-22.04/tmp/rounds-clean
# node tools/browser_test.cjs --screenshots docs/screenshots
```

GitHub Actions 工作流 `.github/workflows/ci.yml` 在只检出本仓库的 Ubuntu runner 上执行同样步骤：安装 MoonBit、Node 22 与 `playwright-core@1.65.2`，`moon check`，从公开 0.1.0 重新生成固定升级样本并校验字节，精确断言 `moon test` 7/7，重建网页包与合成样本并校验字节，检查 Chrome 路径后运行 5 个浏览器场景；本批未推送，远程 Actions 尚未执行，已在本地干净副本按同等步骤复核（`docs/evidence/h09_clean_ci.log`、`h09_browser_test.log`）。

## 跨版本迁移验证

### 正式发布基线（当前公开 `0.1.0`）

```sh
# 固定样本来源：从 Mooncakes 真实公开版 0.1.0 生成
bash tools/make_upgrade_fixtures.sh
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
moon check && moon test   # 7/7，含 upgrade_migration_test.mbt
```

固定样本与生成脚本见 `samples/upgrade/0.1.0/`、`tools/make_upgrade_fixtures.sh`；生成日志 `docs/evidence/h07_fixture_generation.log`。正式 `0.2.0` 升级验证必须等 `0.2.0` 发布到 Mooncakes、`moon.mod` 实际切换到公开 `0.2.0` 后再执行，目前仍是待办（R04 未勾选）。

### 0.2.0 候选包验证（非正式升级）

```sh
# 传入上游候选包 tar.gz 或已解压目录；只做本地候选验证，不修改本仓库 moon.mod
bash tools/candidate_upgrade_check.sh ../moonbit-crdt/dist/moonbit-crdt-0.2.0-candidate.tar.gz
# 可选：在候选 workspace 追加浏览器套件（需 Node/Chrome/playwright-core）
RUN_BROWSER=1 bash tools/candidate_upgrade_check.sh ../moonbit-crdt/dist/moonbit-crdt-0.2.0-candidate.tar.gz
```

脚本在临时 workspace 中将仓库副本与候选 `0.2.0` 并列，`moon tree` 断言解析到本地候选 `0.2.0`；执行固定样本校验、`moon check`、`moon test`（下游 7/7，含 `upgrade_migration_test.mbt`；上游依赖 101/101）与候选 JS 构建，并明确打印 `CANDIDATE VALIDATION ONLY` / `NOT A PUBLISHED UPGRADE`。实测日志见 `docs/evidence/h07_candidate_migration.log` 与 H08 重建候选包复验 `docs/evidence/h08_candidate_migration.log`，覆盖对照与状态区分见 `docs/UPGRADE.md`。

未发布版本的原始错误与候选包记录另见 `docs/ACCEPTANCE.md`；候选验证不得描述为正式发布版升级完成。
