# Goal-chat、Goal、Main Conversation 与 Subject

这些概念共同组织一次持续讨论，但承担不同职责。**用户面对的是一个 Goal-chat 工作空间，而不是需要手动管理的多层聊天窗口。**

## Goal-chat

Goal-chat 是用户与固定 AI 软件团队围绕想法、问题或目标开展自然语言讨论的独立工作空间，也是这次讨论的生命周期边界。

- 一个 Goal-chat 有且只有一个 Main Conversation。
- 一个 Goal-chat 可以包含零个或多个 Goal。
- 一个 Goal-chat 可以包含多个 Subject。
- Goal-chat 的状态为 Active、Completed 或 Cancelled；只有用户可以决定结束或取消。

Goal-chat 不是正式 Goal、Task、Requirement 或 CUT。

## Goal

Goal 是 Goal-chat 内部逐步识别的目标，不是正式 Product Goal 或 Project Goal。

Goal 包含标题、描述、背景、预期结果和状态。字段可以暂时为空；状态为 Pending 或 Confirmed。

- AI 可以从讨论中识别 Goal 并提出整理建议。
- 只有用户明确确认后，Goal 才成为 Confirmed。
- 修改已确认的 Goal 后，需要重新确认。
- 确认 Goal 不会结束 Goal-chat，也不会创建 CUT 或开发 Task。

开始讨论不要求先创建或填写 Goal。

## Main Conversation

Main Conversation 是一个 Goal-chat 唯一的主要消息流。

原始消息只保存一份。每条消息在追加时归属一个 Subject；Subject 的派生关系决定该主题能看到哪些历史消息。

Main Conversation 不是每个 Goal 或 Subject 各自拥有的一条聊天记录。

## Subject

Subject 是讨论主题和上下文边界，不是 Goal、Task、Conversation 或独立 Branch。

- 初始 Root Subject 由系统在讨论开始时建立，不要求用户填写。
- AI 可以识别新主题并提出建议。
- 用户决定重要的主题创建、切换或派生。
- 派生 Subject 通过 Parent Subject 和 Fork Message 表达来源。
- 派生主题只继承 Fork 边界（含）之前可见的历史；之后各主题独立发展。

切换 Subject 是真正的上下文切换。系统不能因为两个主题属于同一个 Goal-chat，就默认把彼此的全部消息和成果混在一起。

## Chat 与 Subject Workspace

1.0 Alpha 的交互设计采用 Chat + Subject Workspace：

- **Chat** 是用户与统一 AI 团队自然语言讨论的主要界面。
- **Subject Workspace** 展示当前 Subject 的持续工作认知、相关领域对象和当前可用的已保留 Discussion Outputs。
- Workspace 不是第二条 Conversation，也不是全局知识库。
- 正式 Domain Object 仍由其权威领域维护；Subject Workspace 中的工作认知不能取代权威对象。

具体界面和操作是否已在当前部署上线，以实际版本为准。

## 关系示意

```text
Goal-chat（一次持续讨论）
├── Main Conversation（唯一主要消息流）
├── Goal（0..N，逐步识别并由用户确认）
├── Subject（多个讨论主题）
│   ├── Root Subject
│   └── 派生 Subject（Parent + Fork Message）
└── Discussion Outputs（用户明确要求保留的讨论成果）
```

## 不要混淆

| 概念 | 它表示什么 | 不表示什么 |
| --- | --- | --- |
| Goal-chat | 一次持续讨论的工作空间 | 正式 Goal 或 Task |
| Goal | 讨论中识别出的目标 | 已批准的 Product/Project Goal |
| Main Conversation | 唯一的主要消息流 | 每个 Subject 一条独立聊天 |
| Subject | 讨论主题和上下文边界 | Task、Branch 或第二条 Conversation |
| Discussion Output | 有意整理并保留的认知成果 | 正式知识、决策或 CUT |
