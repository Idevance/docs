# Runner 通信协议

本页面向技术贡献者，说明 Runner（执行端）参与的跨程序通信：Windows 桌面 Agent 与 Linux 守护进程要跟谁通信、按什么顺序、两平台的实现差异，以及实现时必须遵守的红线。

本页是**说明与导览**。协议的精确字段、模式、错误码与一致性测试以 [Idevance/dev-ai-om](https://github.com/Idevance/dev-ai-om) 仓库根 `protocol/` 目录下的规范正文为准；架构层概览见 [Runner 通信协议概览（dev-ai-om）](https://github.com/Idevance/dev-ai-om/blob/main/docs/架构/Runner-通信-协议-概览.md)。

## 一、Runner 是什么

Runner 是安装在被授权执行主机上的常驻程序，**只负责启动并监督 Harness 进程**，不接触业务任务内容：

- **Windows**：桌面常驻 Agent（系统托盘），登录后自动启动，提供操作员控制面板。
- **Linux**：后台守护进程（systemd 管理），面向无人值守主机。

Runner 与 SEM 通信完成身份注册、存活上报和投递领取；启动 Harness 后，任务内容由 Harness 直接通过 MCP 与 AI-PM 交互，Runner 全程不经手。

## 二、Runner 参与的协议

| 协议 | Runner 的角色 | 当前状态 |
|---|---|---|
| **IVP-SEM-RUNNER-IDENTITY-001** | 消费方：一次性注册、挑战-应答认证、密钥轮换 | 已批准 v1.0.0 |
| **IVP-SEM-RUNNER-DATA-001** | 消费方：数据会话、心跳、资源上报、投递领取、回执、进程观测、撤销 | 已批准 v1.0.0 |
| Harness 引导协议 | 尚未立项——自动启动 Harness 的契约必须先写入协议（技术决策基线 TB-007） | 未立项 |
| AI-PM ↔ SEM 平台通道 | Runner **不参与** | 提案中 |
| 运维台通道 | Runner **不参与** | 已批准 |

## 三、Runner 的生命周期

```text
 未注册
   │ ① 管理员签发一次性注册码（带外交付）
   ▼
 注册：本地生成 Ed25519 密钥，公钥登记（key_version=1）
   │ ② 挑战-应答持有证明
   ▼
 认证（300 秒身份断言）
   │ ③ 数据会话（600 秒，绑定密钥版本）
   ▼
 常驻循环：
   ├── 心跳（15 秒）：监督状态 / 准入门 / 槽位占用
   ├── 资源上报（60 秒）：CPU / 内存 / 磁盘 / 自身负载
   ├── 长轮询领投递 ─▶ 本地持久保存 ─▶ 回执 ─▶（授权后）启动 Harness
   ├── 进程观测：started / exited / uncertain
   └── 撤销指令 ─▶ 停止绑定进程并上报
   │ ⑤ 密钥轮换（任意时刻，版本 +1）
   ▼
 旧密钥撤销，旧数据会话立即失效，重新开会话
```

用户注销后 Windows Agent 随会话退出，下次登录自动恢复并核对未完成的投递与观测；Linux 守护进程面向无人值守场景常驻。

## 四、Windows 与 Linux 实现对照

两条实现共享同一套协议语义、状态机与加密测试向量（测试向量文件在两仓库间逐字节一致），仅平台层不同：

| 维度 | Windows | Linux |
|---|---|---|
| 形态 | 桌面常驻 Agent（托盘 + 控制面板） | systemd 守护进程 |
| 实现语言 | C# / .NET 10 | Rust |
| 身份密钥存储 | DPAPI（当前用户）加密文件 | 0600 权限文件，写入后强制刷盘 |
| 进程遏制 | Job Object（两阶段启动：挂起→保存证据→恢复） | cgroup / systemd scope（释放前确认为空） |
| Harness 启动 | 操作员在控制面板手动启动（自动启动待协议立项） | 未实现（同一门禁，投递只收单不启动） |
| 当前状态 | 已部署、已注册生产实例、心跳实时上报 | 代码就绪、守护进程待部署 |

## 五、实现红线

1. 私钥只存平台保护存储，永不进日志、命令行、环境变量或工作目录。
2. 注册码只经隐藏输入 / 标准输入进入，不进命令行、日志、工单或截图。
3. SEM 服务公钥事先核对指纹钉定；密钥或地址不符即停止，不做首次信任。
4. 回执前必须先把投递写入本地持久存储——回执证明"已持久接受"，不是"已启动"。
5. 无法确认进程退出时上报"不确定"并接受派发冻结，绝不假装成功。
6. 缺失的资源指标保持"字段不存在"，不得伪造为 0。
7. Runner 不接收、不解析、不保存业务任务内容；`cpk_` 平台密钥只允许出现在 Harness 的 MCP 配置中，与 Runner 身份严格分离。

## 六、当前状态与已知边界（2026-12-21）

- 两条通道协议已冻结（`schema_version 1`）；两平台客户端实现完成，双边一致性验证通过（含真实服务器对打）。
- Windows：已部署并注册生产实例，心跳实时上报；可在运维台 `/runners` 页看到实时状态。
- Linux：守护进程待部署；部署后即进入相同的心跳 / 轮询循环。
- 自动启动 Harness：等待引导协议立项；在此之前投递由操作员手动启动处理。
- AI-PM → SEM 派发桥尚未接通：当前投递不会由 AI-PM 自动产生。

## 七、权威资料

- Runner 通信协议概览（架构层，dev-ai-om）：[docs/架构/Runner-通信-协议-概览.md](https://github.com/Idevance/dev-ai-om/blob/main/docs/架构/Runner-通信-协议-概览.md)
- SEM 侧全景：[SEM 通信协议](/system/sem-protocols)
- 协议规范正文与协议目录：[Idevance/dev-ai-om · protocol/](https://github.com/Idevance/dev-ai-om/tree/main/protocol)
- 执行边界基线（负责人已确认）：[执行-边界-SEM-运行器-执行框架-MCP](https://github.com/Idevance/dev-ai-om/blob/main/docs/认知/执行-边界-SEM-运行器-执行框架-MCP.md)
