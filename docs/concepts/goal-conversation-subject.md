# Goal、Conversation 与 Subject

## Goal

Goal 表示用户希望通过协作解决的问题或达成的目标。它为讨论提供持续的目的和边界。

## Main Conversation

每个 Goal 有且只有一个 Main Conversation，作为该 Goal 的主要对话上下文。它不是每个主题都要新建的一条独立主对话。

## Subject

Subject 用于把讨论按主题组织起来。Subject 可以通过 Parent/Fork 关系从已有 Subject 延续或派生，适合处理一个主题下的子问题，或探索不同方向。

## Execution 上下文

执行型工作应固定其来源消息，并使用不可变的 Context Manifest 描述执行时采用的上下文。这样可以明确某次执行究竟依据哪些信息，而不是依赖后来可能变化的整段对话。

## 使用时记住

Goal 是目标主线，Conversation 是主要对话存储，Subject 是主题组织方式。它们承担不同职责，不应混为一个概念。
