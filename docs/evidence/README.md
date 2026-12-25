# 证据目录说明

本目录里的文件分两类，校验时不要混用：H09 的历史证据，以及各任务当时的原始输出。当前部署候选的制品清单不在这里，在仓库根目录的 `deploy/artifacts.sha256`。

## 历史证据（H09，2026-12-21）

`artifacts.sha256`、`checks_summary.txt`、`h09_clean_ci.log`、`h09_browser_test.log` 是 H09「远程 CI 准备」当时的记录，对应提交 `4bdf050`（清单首次提交于 `fe28c1e`）。当时的公开依赖是 `kkkkikun/moonbit-crdt@0.1.0`，`web/rounds_core.js` 的 SHA-256 是 `cafd81b2…`。它们描述的是那一次的制品，**不随之后的修改更新**：同日 `239171a` 切换到公开 0.2.0 后，`web/rounds_core.js` 变为 `38f63b01…`，清单里其余五个文件没有变。

所以用当前工作树执行 `sha256sum -c docs/evidence/artifacts.sha256` 会在 `web/rounds_core.js` 这一行失败（其余五行通过）。这是预期结果，不是证据损坏；这一份清单保持原样，不用新哈希覆盖。

历史清单只对它自己的提交有效。复核时取出那一次的树再校验：

```sh
rm -rf /tmp/rounds-h09 && mkdir -p /tmp/rounds-h09
git archive --format=tar 4bdf050 | tar -x -C /tmp/rounds-h09
(cd /tmp/rounds-h09 && sha256sum -c docs/evidence/artifacts.sha256)   # 六个文件全部 OK
```

## 当前部署候选的制品清单

一次部署发布的是 `web/` 目录。这些文件的清单是 [`deploy/artifacts.sha256`](../../deploy/artifacts.sha256)，由 `bash tools/deploy_manifest.sh` 从当前树生成（按路径排序，同一提交重复生成结果相同），`bash tools/verify_deploy.sh` 在部署前核对它。CI 与部署工作流都执行这一检查。命令与每一项核对的内容见[复现步骤](../REPRODUCE.md)「部署制品清单与部署前校验」。

## 其余文件

其余 `*.log` 与 `r06_checks.txt`、`r06a_checks.txt` 是各任务当时的原始输出，按任务名前缀区分（`h01`–`h11`、`r06`、`r06a`、`r06b`、`r06c`），对应关系见 [PLAN.md](../../PLAN.md)。R06-C 的 `r06c_before_fix.log` 与 `r06c_counterexample_before.log` 是修复前（`ac7afa8` 与新回归测试）的失败输出，`r06c_after_fix.log`、`r06c_counterexample_after.log`、`r06c_full_suite.log` 与 `r06c_clean_ci.log` 是修复后的验证输出。
