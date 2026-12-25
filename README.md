# 巡记 · MoonBit Rounds

**断网照常巡检，交班时用一份文件汇总。** 两位值班员可以各自改设备名称、标记异常、补充标签，回到有信号的地方再交换记录。无需注册。

**[打开巡记在线体验 ↗](https://kkkkikun.github.io/moonbit-rounds/)**　·　[试用反馈](https://github.com/kkkkikun/moonbit-rounds/issues/new)　·　[本地运行](#本地运行)

| ① 现场标记异常 | ② 核对导入变化 | ③ 查看交班汇总 |
| :---: | :---: | :---: |
| ![巡检清单中的异常项和待检项](docs/screenshots/02-list-issue.png) | ![导入交班文件时预览变更项](docs/screenshots/08-import-preview-changed.png) | ![合并后交班页显示异常和待检设备](docs/screenshots/09-handover-after-first-sync.png) |

*Chrome 手机视口实测截图，390 × 844，使用模拟巡检数据。*

## 试一次离线巡检

1. 联网打开[体验站](https://kkkkikun.github.io/moonbit-rounds/)，等页面加载完成。点 **新建巡检**，清单里会有东门、机柜和备用电源。
2. 断网后，把机柜标为 **异常**，加上「温度偏高」标签。等页面显示 **已保存到本机**，刷新页面，再点 **继续上次巡检**。
3. 打开 **交班**，应看到 1 项异常、2 项待检。点 **导出交班文件**，把 `.rounds` 文件交给接班人。

> 首次访问需要联网。记录保存在当前浏览器的 IndexedDB 中，每个浏览器配置只保留一张当前单据。新建替换、清除站点数据或换设备前，请先导出备份。体验时请用模拟数据，交班文件含明文，只与可信设备交换。

## 第一次打开

首页顶部有两枚状态标记，各说一件事：**网络**（联网 / 离线）是浏览器报告的连接状态；**离线可用**（检测中 / 准备中 / 已就绪 / 失败）是断网后能否再打开本页，只有离线资源确实全部写入缓存才显示「已就绪（缓存 vN）」。联网不代表离线可用，离线但已就绪时照常巡检。准备失败时会写明原因并给出「重试」；联网时仍可继续使用，此时断网将无法打开。

有新版本时不会打断正在使用的页面：新版本的离线资源下载完后等待，正在打开的页面继续用原来的版本，不会被刷新；关闭所有巡记页面后重新打开，新版本才生效。等待期间首页会同时写出新版本和当前使用的版本。

交班文件里的数字会先核对：负数、超出 Int64 范围或过长的数字会被拒绝，原有项目和状态不会改变，也不会显示为已导入。本机记录若已损坏无法读取，首页会原样保留原始记录，说明恢复办法并可下载原始记录备份；确认「新建巡检」前不会替换它。逻辑时钟达到上限的巡检单仍可查看和导出，但不能继续写入，页面会提示更换数据文件（新建巡检单，或导入另一张巡检单的交班文件）。

![首次打开：状态标记与三步引导](docs/screenshots/13-first-run-ready.png)

第一次访问会看到三步引导（怎么开始、断网也能用、交班靠文件），点「知道了」后不再出现；已有巡检单的设备不受打扰。首页另有「试用反馈」入口与模拟数据、明文文件的提示。首页把「已保存到本机」和「交班文件：已导出 / 之后有修改，需重新导出」分两行显示，导出后的新修改不会让旧的导出状态继续成立。

## 两个人改同一项，会留下什么？

先在甲设备新建并导出清单，乙设备通过 **导入交班文件** 接收同一张单。也可以在一台电脑上使用两个独立浏览器配置。分别新建的单据有不同编号，无法合并。

| 甲离线操作 | 乙离线操作 | 双向交班后 |
| --- | --- | --- |
| 把「机柜」改为「机柜 03」 | 把该项标为异常并添加「温度偏高」 | 两端都显示「机柜 03 · 异常 · 温度偏高」 |

甲将文件发给乙。乙预览变更、确认合并，再把合并后的文件导回甲。重复导入同一份文件不会重复计数。两人同时修改同一字段时，由同步库选定结果。巡记目前不提供云端实时同步或完整操作审计。

## 本地运行

已提交可直接运行的网页资源。安装 Python 3 后执行以下命令，再访问 [本地站点](http://127.0.0.1:8765/)。

```sh
git clone https://github.com/kkkkikun/moonbit-rounds.git
cd moonbit-rounds
python3 -m http.server 8765 --directory web
```

### 修改与验证

领域逻辑由 MoonBit 实现，使用 Mooncakes 公开包 [moonbit-crdt 0.2.0](https://github.com/kkkkikun/moonbit-crdt/releases/tag/v0.2.0)。浏览器负责本机存储、文件交换与离线缓存。两个项目由同一作者维护，巡记作为独立应用验证公开 API 和跨版本升级。

安装 MoonBit、Node.js 22 和 Chrome 后，在仓库根目录运行以下命令。Linux 或 macOS 请将 `CHROME_PATH` 指向 Chrome 可执行文件。

```sh
moon update
moon check && moon test
bash tools/build_web.sh
node tools/integer_regression_test.cjs
npm install --no-save playwright-core@1.65.2
node tools/browser_test.cjs
```

部署的是 `web/` 目录。部署前先核对制品清单：`bash tools/deploy_manifest.sh` 从当前树生成 `deploy/artifacts.sha256`（`web/` 下每个文件的 SHA-256，同一提交重复生成结果相同；改了 `web/` 里的文件就要重新生成并一起提交），`bash tools/verify_deploy.sh` 核对清单与文件集合、从当前源码重建的 `web/rounds_core.js`、0.1.0 固定样本与 `moon test` 14/14；`node tools/integer_regression_test.cjs` 对构建出的 `web/rounds_core.js` 校验整数边界（`bash tools/verify.sh` 一次跑完检查、样本、清单、整数回归与浏览器套件）。CI 与部署工作流都会执行这一检查。`docs/evidence/artifacts.sha256` 是 H09 的历史证据，只对提交 `4bdf050` 有效，不能用当前工作树校验，见[证据目录说明](docs/evidence/README.md)。

[产品设计](PLAN.md) · [复现步骤](docs/REPRODUCE.md) · [升级验证](docs/UPGRADE.md) · [CI](https://github.com/kkkkikun/moonbit-rounds/actions/workflows/ci.yml)

## 反馈

[提交试用反馈](https://github.com/kkkkikun/moonbit-rounds/issues/new)，告诉我们你用的设备和浏览器、哪一步遇到了困难、期望看到什么。请勿附上真实巡检数据。当前版本不用于安全关键巡检或审计留痕。
