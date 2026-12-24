# 复现步骤

2026-12-21 已从 Mooncakes 公开版 0.1.0 升级至 0.2.0。moon tree 确认使用 registry 包，moon check、moon test 7/7、两份 0.1.0 固定样本校验与本地 Chrome 五组场景均通过。

以下保留原始基线、候选实验与实施步骤，版本状态以上述正式结果为准。

本仓库只依赖 Mooncakes 公开发布的 `kkkkikun/moonbit-crdt@0.2.0`（见 `moon.mod` 的依赖项），不引用上游源码、本地路径依赖或内部字段。合并逻辑全部由公开 `Session` API 完成，巡记只做领域操作、校验、视图投影与浏览器宿主。

## 环境

- MoonBit 工具链（`moon version --all` 记入 `docs/ACCEPTANCE.md`）
- Node.js 22（仅浏览器端到端检查）
- 本机 Chrome 或 Chromium（`CHROME_PATH` 可覆盖路径）
- `playwright-core@1.65.2`（`npm install` 或 `PLAYWRIGHT_CORE` 指向已有安装）

## 检查与测试

```sh
export PATH="$HOME/.moon/bin:$PATH"
moon update && moon tree   # 解析 moon.mod 中的 0.2.0 正式包
moon check
moon test
```

领域和跨版本测试只调用公开 API，输入保留 0.1.0 的历史数据。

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

## 部署制品清单与部署前校验

一次部署发布的是 `web/` 目录。`deploy/artifacts.sha256` 列出其中每个文件的 SHA-256（按路径排序，同一提交重复生成结果相同）：

```sh
bash tools/deploy_manifest.sh                 # 写 deploy/artifacts.sha256；改了 web/ 里的文件后重新生成并一起提交
bash tools/verify_deploy.sh                   # 部署前校验（需要 MoonBit 工具链）
SKIP_REBUILD=1 bash tools/verify_deploy.sh    # 只做前 1–3 项，不需要工具链（部署工作流用的就是这一种）
```

`tools/verify_deploy.sh` 依次核对：

1. 清单里的每个文件都与工作树一致；
2. 清单列出的恰好是 `web/` 下的全部文件——没有未列入的文件会被发布，也没有列出的文件缺失；
3. 在 Git 检出里，`web/` 与清单本身没有未提交或未跟踪的改动，所以提交的清单描述的就是要部署的内容；
4. 依赖是 Mooncakes 正式版 `kkkkikun/moonbit-crdt@0.2.0`；
5. 0.1.0 固定升级样本仍然通过校验；
6. 从当前源码重建的 `web/rounds_core.js` 与清单里的逐字节相同（重建后重复第 1、2 项）；
7. `moon test` 报告 7/7（含内嵌 0.1.0 样本的升级测试）。

任何一项不满足都以非零退出码结束，并列出是哪个文件、哪一项。CI 工作流在重建样本之后执行完整检查，部署工作流在上传前执行第 1–3 项。

`docs/evidence/artifacts.sha256` 是另一份文件：H09 当时的历史证据，只对提交 `4bdf050` 有效（当时的依赖是公开 0.1.0），用当前工作树校验会在 `web/rounds_core.js` 上失败，这是预期结果，见[证据目录说明](evidence/README.md)。

## 浏览器端到端检查

```sh
node tools/browser_test.cjs --screenshots docs/screenshots
# 或只跑离线巡检 / 双端交班 / 并发回归 / 首次体验 / 更新生命周期
node tools/browser_test.cjs --only r02
node tools/browser_test.cjs --only r03
node tools/browser_test.cjs --only h01
node tools/browser_test.cjs --only h02
node tools/browser_test.cjs --only h06
node tools/browser_test.cjs --only r06
node tools/browser_test.cjs --only r06a
```

Windows 本机使用 `C:\Users\kikun\node_modules\playwright-core` 或 `npm install` 安装的 `playwright-core`，Chrome 默认路径 `C:/Program Files/Google/Chrome/Application/chrome.exe`。Linux CI 通过 `CHROME_PATH=$(command -v google-chrome)` 与 `npm install --no-save playwright-core@1.65.2` 运行同一脚本。

脚本启动本地静态服务器，用两个隔离的持久化浏览器配置目录模拟两台设备，覆盖：

1. 首页/清单/交班/新建（3 个待检项）；
2. 断网刷新、离线编辑、关闭浏览器后离线/在线重开；
3. 模拟 IndexedDB 写入失败（`?failstorage=1`/`?failstorage=2`）不得显示已保存，可重试及重启恢复；
4. 单一 `current` 记录的记录范围锁：同配置其他空白/已有标签页只读，无 Web Locks 时过期写入被拒绝；
5. 空白页并发新建、导入与新建竞争、旧标签页过期写入、持锁标签关闭后的锁恢复；
6. Service Worker 只清理自身历史缓存、隔离其他同源应用缓存、版本升级时先等待旧页面、关闭后接管与断网打开（`h06`）；
7. 两台设备文件导出/导入预览/取消/确认、复查、重复导入、迟到旧文件；
8. 损坏文件、未知状态、空标题、错误单号拒绝且本机记录不变；
9. 首次体验（R06，`--only r06`，截图 13–19），每一步都对照 Service Worker 的真实结果：
   - 用例 1 首次加载：三步引导可见、可跳过且重开后不再出现；「离线可用」从「准备中」变为「已就绪（缓存 vN）」，N 取自 `web/sw.js` 的 `CACHE_NAME`；整个过程中没有任何请求离开本站；
   - 用例 2 本机保存与文件导出：首页分别显示「已保存到本机」与「交班文件：尚未导出 → 已导出 → 之后有修改，需重新导出」；
   - 用例 3 断网但离线资源已就绪：「网络」显示离线，「离线可用」仍显示已就绪；刷新、关闭浏览器后离线重开都能继续巡检并保存；
   - 用例 4 弱网（测试服务器把每个离线资源的响应延迟 2.5 秒）：状态保持「准备中」直到缓存真的写完，没有模拟进度；
   - 用例 5 缓存失败（`/icon.svg` 返回 404）：安装整体失败，页面写明原因并给出「重试」；期间联网仍可新建巡检；重试后变为已就绪，断网刷新可用；
   - 用例 6 Service Worker 更新（测试服务器改发下一版 `sw.js`）：新版本安装后等待，`active` 仍是旧版本、页面仍由它控制且没有被刷新，页面写出等待中的版本；关闭页面后重开运行新版本，旧缓存被删除，断网重开仍可用。
10. 更新生命周期（R06-A，`--only r06a`，截图 21–22）：同一个 Chrome 配置里的真实多标签页，每一步都读取 `registration` 的 `active` / `waiting` / 控制页面的 worker 与缓存名：
    - 用例 1 首次安装：立即 `activated` 并控制页面，没有等待中的 worker；
    - 用例 2–3 两个旧版本标签页打开时发布新版本：两个标签都是 `active` = 旧版本、`waiting` = 新版本（`installed`）、由 `active` 控制，新旧缓存并存，页面显示“已就绪（缓存 v6）”与“关闭所有巡记页面后重新打开即生效”的提示；保持打开 4 秒，没有 `controllerchange`，页面没有被刷新；
    - 用例 3b 等待期间新打开的页面也运行在旧版本上并显示同一条提示；
    - 用例 4、4b 关闭其中一个标签页后，另一个继续改名、标异常、加标签并保存；刷新最后一个旧页面不算关闭，页面回到旧版本并再次看到提示；
    - 用例 5–6 最后一个标签页关闭后新版本成为 `active`（`waiting` 为 `null`），随后打开的页面由它控制，旧缓存被删除、其他应用的缓存原样保留；断网刷新后单号、身份、条目与字段都恢复；
    - 用例 7 新版本的资源缺失而安装失败：旧版本仍是 `active` 并控制页面，页面仍是“已就绪”，编辑保存与断网刷新照常。
    修复这一缺陷前的失败输出见 `docs/evidence/r06a_before_fix.log`，修复后见 `r06a_after_fix.log`，全量见 `r06a_full_suite.log`。

## 干净副本验证

```sh
rm -rf /tmp/rounds-clean && mkdir -p /tmp/rounds-clean
tar --exclude=.git --exclude=_build --exclude=node_modules -cf - . | tar -xf - -C /tmp/rounds-clean
cd /tmp/rounds-clean
export PATH="$HOME/.moon/bin:$PATH"
moon check && moon test && bash tools/build_web.sh && bash tools/make_samples.sh
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
bash tools/deploy_manifest.sh /tmp/rounds-deploy.sha256 && cmp /tmp/rounds-deploy.sha256 deploy/artifacts.sha256   # 清单可复现：逐字节相同
# 在 Windows Git Bash 中：
# cd //wsl.localhost/Ubuntu-22.04/tmp/rounds-clean
# node tools/browser_test.cjs --screenshots docs/screenshots
```

GitHub Actions 工作流 `.github/workflows/ci.yml` 在只检出本仓库的 Ubuntu runner 上执行同样步骤：安装 MoonBit、Node 22 与 `playwright-core@1.65.2`，`moon check`，从公开 0.1.0 重新生成固定升级样本并校验字节，精确断言 `moon test` 7/7，重建网页包与合成样本并校验字节，核对部署制品清单 `deploy/artifacts.sha256`（`tools/verify_deploy.sh`），检查 Chrome 路径后运行 7 个浏览器场景（原五组、首次体验 `r06` 与更新生命周期 `r06a`）。部署工作流 `.github/workflows/pages.yml` 在上传 `web/` 之前执行清单检查的前 1–3 项，不一致时部署失败。

## 跨版本迁移验证

### 正式发布基线（0.1.0 样本 → 0.2.0 依赖）

```sh
# 固定样本来源：从 Mooncakes 真实公开版 0.1.0 生成
bash tools/make_upgrade_fixtures.sh
(cd samples/upgrade/0.1.0 && sha256sum -c SHA256SUMS)
moon check && moon test   # 7/7，含 upgrade_migration_test.mbt
```

固定样本与生成脚本见 samples/upgrade/0.1.0/ 和 tools/make_upgrade_fixtures.sh，正式验证记录见 [升级验证](UPGRADE.md)。

### 0.2.0 候选包验证（非正式升级）

```sh
# 传入上游候选包 tar.gz 或已解压目录；只做本地候选验证，不修改本仓库 moon.mod
bash tools/candidate_upgrade_check.sh ../moonbit-crdt/dist/moonbit-crdt-0.2.0-candidate.tar.gz
# 可选：在候选 workspace 追加浏览器套件（需 Node/Chrome/playwright-core）
RUN_BROWSER=1 bash tools/candidate_upgrade_check.sh ../moonbit-crdt/dist/moonbit-crdt-0.2.0-candidate.tar.gz
```

脚本在临时 workspace 中将仓库副本与候选 `0.2.0` 并列，`moon tree` 断言解析到本地候选 `0.2.0`；执行固定样本校验、`moon check`、`moon test`（下游 7/7，含 `upgrade_migration_test.mbt`；上游依赖 101/101）与候选 JS 构建，并明确打印 `CANDIDATE VALIDATION ONLY` / `NOT A PUBLISHED UPGRADE`。实测日志见 `docs/evidence/h07_candidate_migration.log` 与 H08 重建候选包复验 `docs/evidence/h08_candidate_migration.log`，覆盖对照与状态区分见 `docs/UPGRADE.md`。

未发布版本的原始错误与候选包记录另见 `docs/ACCEPTANCE.md`；候选验证不得描述为正式发布版升级完成。
