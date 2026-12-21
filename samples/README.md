# 合成样本

本目录文件全部由 `cmd/sample` 仅通过公开发布的 `kkkkikun/moonbit-crdt@0.1.0` API 生成，巡检数据为合成内容：

| 文件 | 生成命令 | 用途 |
|---|---|---|
| `round-initial.rounds` | `moon run --target native cmd/sample -- initial` | 单据 `round-demo` 的三项待检初始快照（东门、机柜、备用电源） |
| `invalid-status.rounds` | `moon run --target native cmd/sample -- invalid-status` | 含未知状态 `broken`，用于导入校验负向用例 |
| `empty-title.rounds` | `moon run --target native cmd/sample -- empty-title` | 含空标题，用于导入校验负向用例 |

一次性重新生成：

```sh
bash tools/make_samples.sh
```

网页自身的导出文件由 `web/rounds_core.js`（同源 MoonBit 领域代码）在浏览器内生成，不依赖这些样本；这些文件只用于复现和负向测试。
