# SEM 通信协议

本页面向技术贡献者，说明 SEM（执行管理基础设施）参与的跨程序通信：有哪几条协议、它们之间是什么关系、一次任务执行从头到尾经过哪些通信、每条协议当前是什么状态。

本页是**说明与导览**。协议的精确字段、模式、错误码与一致性测试以 [Idevance/dev-ai-om](https://github.com/Idevance/dev-ai-om) 仓库根 `protocol/` 目录下的规范正文为准；架构层概览见 [SEM 通信协议概览（dev-ai-om）](https://github.com/Idevance/dev-ai-om/blob/main/docs/架构/SEM-通信-协议-概览.md)。

## 一、SEM 在通信中的位置

SEM 位于 AI-PM（业务中枢）与 Runner（执行端）之间：

```text
AI-PM ──平台通道──▶ SEM ──身份通道──▶ Runner 注册 / 认证 / 轮换
                  ──数据通道──▶ Runner 会话 / 心跳 / 投递 / 观测
运维台 ──运维通道──▶ SEM（读/写操作面）
```

Runner 永远只跟 SEM 通信，不直接与 AI-PM 通信；业务内容（任务提示词、上下文、结果）由 Harness 通过 MCP 与 AI-PM 交互，不经过 SEM。

## 二、四条协议

| 协议 | 两端 | 解决什么问题 | 当前状态 |
|---|---|---|---|
| **IVP-SEM-PLATFORM-001** | AI-PM ↔ SEM | AI-PM 提交执行消息、SEM 回报执行状态 | 提案中（Draft 0.2，双边评审未完成） |
| **IVP-SEM-RUNNER-IDENTITY-001** | SEM ↔ Runner | Runner 一次性注册、挑战-应答认证、密钥轮换 | **已批准 v1.0.0**（2026-12-21） |
| **IVP-SEM-RUNNER-DATA-001** | SEM ↔ Runner | 数据会话、心跳、资源上报、投递领取、回执、进程观测、撤销 | **已批准 v1.0.0**（2026-12-21） |
| **IVP-SEM-OPS-001** | 运维台 ↔ SEM | 运维台的读 / 写操作面 | 已批准 v0.2.0 |

两条 Runner 通道是同一信任根上的上下游：身份通道先建立"这台机器是谁"（本地生成 Ed25519 密钥，公钥登记）；数据通道每次开会话都要用该密钥做持有证明，此后会话绑定到当前密钥版本。密钥轮换后，旧版本的数据会话立即失效。

## 三、一次任务执行的通信链

```text
 ① 管理员签发一次性注册码（带外交付给 Runner 主机）
 ② Runner 注册（本地生成密钥，公钥登记）
 ③ Runner 认证（挑战-应答持有证明）
 ④ Runner 签发数据会话（600 秒，绑定密钥版本）
 ⑤ Runner 持续心跳（15 秒）与资源上报（60 秒）── SEM 据此判定派发资格
 ⑥ AI-PM 提交执行（平台通道，尚未接通）
 ⑦ SEM 创建投递并入队
 ⑧ Runner 长轮询领取投递（首次绑定胜出）
 ⑨ Runner 本地持久保存后发送回执
 ⑩ Runner 启动 Harness（taskId 引导；当前为操作员手动触发）
 ⑪ Harness 经 MCP 获取任务并提交结果（业务内容不经过 SEM）
 ⑫ Runner 上报进程观测（started / exited / uncertain）
 ⑬ 撤销指令经轮询下发，Runner 停止绑定进程并上报
```

①~⑤ 是与具体任务无关的常驻部分；⑥~⑨ 是投递；⑩~⑬ 是执行与管控。

## 四、关键设计不变量

- **单一执行权**：一个任务任一时刻只有一个执行权威；SEM 不产生第二套业务状态。
- **单机单槽（V1）**：一台电脑同时最多一个活动或不确定的执行。
- **内容分离**：Runner 不接收、解析或保存业务任务内容；投递中的引导材料对 Runner 是不透明的。
- **fencing（防串台）**：投递绑定一个纪元号，过期纪元的消息一律被拒绝。
- **不确定即隔离**：无法确认进程退出时上报"不确定"，冻结该机器的新派发，等运营处理；失联永远不会被推断为"已结束"。
- **观测是进程事实的唯一来源**。
- **信任锚带外钉定**：Runner 只信任事先核对过指纹的 SEM 服务公钥，不做首次信任。
- **默认关闭**：通道默认停用；当前启用的内部 HTTP 模式是受控明文，不声称传输安全。

## 五、当前状态（2026-12-21）

- Runner 身份与数据两条通道已冻结（`schema_version 1`）；两平台客户端实现完成，双边一致性验证通过。
- SEM 服务端已部署并启用内部 HTTP 通道；运维台 `/runners` 页可看到已注册设备的实时状态。
- Windows 桌面 Agent 已注册生产实例并持续心跳；Linux 守护进程代码就绪、尚未部署。
- **AI-PM ↔ SEM 平台通道尚未批准**，投递目前不会由 AI-PM 自动产生；Harness 自动启动需要先起草引导协议并立项。
- TLS / 可信入口由负责人延期至 SEM 2.0 之后；生产注册与派发由独立门禁把守。

## 六、权威资料

- SEM 通信协议概览（架构层，dev-ai-om）：[docs/架构/SEM-通信-协议-概览.md](https://github.com/Idevance/dev-ai-om/blob/main/docs/架构/SEM-通信-协议-概览.md)
- Runner 侧视角：[Runner 通信协议概览](/system/runner-protocols)
- 协议规范正文与协议目录：[Idevance/dev-ai-om · protocol/](https://github.com/Idevance/dev-ai-om/tree/main/protocol)
- 执行边界基线（负责人已确认）：[执行-边界-SEM-运行器-执行框架-MCP](https://github.com/Idevance/dev-ai-om/blob/main/docs/认知/执行-边界-SEM-运行器-执行框架-MCP.md)
