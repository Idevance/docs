# Goal-Chat

Goal-Chat 是用户与固定 LLM 软件团队围绕目标、问题和想法开展自然语言讨论的独立工作空间。用户不需要预先填写 Goal 归属——讨论中逐步澄清和结构化，阶段性成果可以独立保留，直到用户明确选择并授权提交。

Goal-Chat 是 AI-PM 内部的一个领域模块（HCI-01 人机交互与目标驱动协作工作流），不是独立微服务。

## 本章内容

**使用流程**（按顺序）：

1. [围绕目标开展讨论](/goal-chat/discussion) — 如何发起和推进讨论。
2. [整理讨论成果](/goal-chat/discussion-outputs) — 事实、结论、方案与未解决问题的整理方式；可以只整理、不提交。
3. [提交候选成果](/goal-chat/candidate-intake) — 用户明确授权后，成果进入正式受理入口。

**概念与授权**：

- [Goal、Conversation 与 Subject](/goal-chat/goal-conversation-subject) — 讨论的组织方式。
- [Discussion Output](/goal-chat/discussion-output) — 为什么讨论成果可以独立保留。
- [Candidate Intake](/goal-chat/candidate-intake-concept) — 候选材料如何进入正式入口。
- [CUT](/goal-chat/cut) — AI-PM 管理的工作对象。
- [认知更新全链路](/goal-chat/cognition-update) — 确认之后，CUT 如何进入 KB / PC / ProjC 并被各域独立吸收。
- [状态与授权原则](/goal-chat/states-and-authorization) — 讨论、保留、提交、受理、创建、确认是不同的授权状态；人工确认不可被隐式替代。

## 与其他章节的关系

- 后续的审阅与确认：[审阅与确认 CUT](/guide/cut-review)（使用手册）。
- 确认后的知识 / 认知更新：[认知更新全链路](/goal-chat/cognition-update)（本章）；使用手册视角另见[知识与认知更新](/guide/cognition)。
- 授权边界说明：本章节只覆盖 Goal-Chat → CUT 链路的授权。认知域（KB / PC / ProjC）的团队与成员授权、执行域（SEM / Runner）的准入与派发授权属于各自独立的授权域，分别见[知识与认知更新](/guide/cognition)、[SEM 通信协议](/system/sem-protocols)与 [Runner 通信协议](/system/runner-protocols)。
- 系统级职责与架构：[系统边界与职责](/system/)。
