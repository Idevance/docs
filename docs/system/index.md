# 系统边界与职责

Idevance 采用明确的模块职责边界，让讨论、候选成果受理、工作管理、执行派发和下游处理各自承担独立责任。

## 核心流转

认知与工作管理侧：

`Goal-chat → Candidate Intake → AI-PM Core → 用户逐项确认 → KB / PC / ProjC`

执行侧（受独立门禁约束，当前部分上线）：

`AI-PM → SEM → Runner → Harness → 经 MCP 回交结果`

这是一条有授权门槛的流转路径，不是无条件自动流水线。讨论成果可以先独立保留；只有用户明确选择并授权提交的材料才进入 Candidate Intake。执行侧的投递派发与自动启动 Harness 仍受协议与授权门禁约束。

## 职责边界

- **Goal-chat**：讨论、主题组织、成果整理。
- **Discussion Outputs**：保留事实、结论、假设、方案和未解决问题。
- **Candidate Intake**：候选材料校验、快照保存、受理凭据与审计。
- **AI-PM Core**：CUT 创建、管理、确认、冻结与调度。
- **KB / PC / ProjC**：消费已确认的 CUT，并按各自职责执行后续处理。
- **SEM**：执行管理基础设施——Runner 身份、投递派发、执行生命周期与运维台。
- **Runner**：执行端，只负责启动并监督 Harness 进程、上报进程事实；不接触业务任务内容。
- **MCP**：Harness 获取任务与提交结果的边界。

## 推荐阅读

- [逻辑架构与信息流](/system/architecture)：从职责层次理解核心信息流。
- [SEM 通信协议](/system/sem-protocols)：SEM 参与的四条协议、一次任务执行的完整通信链与当前状态。
- [Runner 通信协议](/system/runner-protocols)：Runner 的生命周期、两平台实现对照与实现红线。
- [状态与授权原则](/goal-chat/states-and-authorization)：区分讨论、提交、受理、创建和确认。
- [权威资料与技术贡献指南](/system/developer-onboarding)：技术人员查找正式决策、协议和实现证据。
- [Alpha 阶段说明](/system/alpha)：了解当前文档的能力范围和限制。

## 设计原则

1. **用户拥有最终决定权**：AI 可以分析和建议，但不能替用户批准自己的提案。
2. **阶段边界清晰**：讨论、提交、受理、创建和确认是不同状态。
3. **来源可追溯**：候选材料保留原始讨论来源。
4. **成果独立保留**：Goal 的结果不决定讨论成果是否有保留价值。
5. **先简单跑通**：1.0 Alpha 优先使用清晰流程和人工 Review，不引入不必要的自动拆分或复杂规则引擎。

本页描述逻辑职责，不定义具体服务部署拓扑或 API 契约。请以[权威资料与技术贡献指南](/system/developer-onboarding)中的来源层级为准。
