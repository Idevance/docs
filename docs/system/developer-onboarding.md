# 权威资料与技术贡献指南

本页帮助技术人员快速找到 Idevance 的权威信息，并避免把某个仓库中的说明误当成全系统规范。

## 一、先判断你要查什么

| 问题 | 首选权威来源 |
| --- | --- |
| 产品目标、Owner 决策、正式架构、治理规则 | [Idevance/dev-ai-om](https://github.com/Idevance/dev-ai-om) 中明确标注为正式/已批准的记录 |
| 跨仓库通信协议 | dev-ai-om 的 [协议注册表](https://github.com/Idevance/dev-ai-om/tree/main/protocol) |
| 某个服务当前实际做了什么 | 对应实现仓库的源码、测试和已批准发布版本 |
| 某个功能是否通过验证 | 精确 commit 对应的测试、CI 和运行证据 |
| 如何构建和部署 | [Idevance/deploy](https://github.com/Idevance/deploy) 中对应场景及运维说明 |
| 面向用户的概念和操作说明 | 本文档站点 |

**重要：** 文件存在、PR 已打开或设计文档写有某项能力，都不代表该能力已经批准、实现或发布。请检查文档自身状态和对应证据。

## 二、理解不同层次的权威性

1. **Owner 决策与正式架构**定义系统应该遵守的产品规则和职责边界。
2. **协议契约**定义跨仓库参与方如何交互、兼容和演进。
3. **实现源码**说明某个提交实际上做了什么。
4. **测试与 CI**说明哪些行为在特定提交和环境下被验证。
5. **发布与运行证据**说明哪些内容真正进入了某个部署版本。

这些来源回答不同问题，不能互相替代。例如，设计批准不代表代码已经实现；CI 通过不代表产品功能已经验收或发布。

## 三、推荐的技术阅读路径

1. 阅读[逻辑架构与信息流](/system/architecture)，先理解模块职责。
2. 阅读[核心概念](/concepts/)，确认 Goal、Subject、Discussion Output、Candidate Intake 和 CUT 的语义。
3. 在 dev-ai-om 查找相关 Owner 决策、正式架构记录和协议。
4. 找到负责该能力的实现仓库，检查当前默认分支、相关源码、测试和发布版本。
5. 对关键结论记录精确 commit、PR、CI run 或运行证据，避免只写“已验证”。

## 四、文档仓库的目录约定

- `docs/guide/`：用户和操作者按目标完成工作的指南。
- `docs/concepts/`：稳定术语、对象语义和对象关系。
- `docs/system/`：逻辑架构、职责边界、授权原则、状态和技术阅读路径。
- `docs/.vitepress/`：站点配置、导航和主题设置。

新增页面应有明确读者、问题和归属。不要在多个页面复制一份定义；请在概念页定义，再从指南和架构页链接过去。

## 五、如何修改并本地检查文档

环境要求：Node.js 与 npm。

```bash
git clone https://github.com/Idevance/docs.git
cd docs
npm ci
npm run docs:dev
```

修改完成后：

```bash
npm run docs:build
npm run docs:preview
```

提交前检查：

- 页面是否放在正确的目录；
- 新页面是否加入 VitePress sidebar；
- 页面中的内部链接是否有效；
- 是否把计划或提案写成已实现能力；
- 是否标明 Alpha 限制和事实来源；
- 是否同步更新相关索引和术语定义。

## 六、构建和部署由谁负责

职责明确分离：

- **docs**：维护文档内容、VitePress 配置、npm lockfile、Dockerfile 和 Nginx 配置。
- **deploy**：检出指定 docs commit，使用运维批准的基础镜像执行 Docker build，负责镜像标记、发布/传输和部署。
- **GitHub Actions**：不执行 docs 源码构建，也不执行 Docker 镜像构建。

Dockerfile 的存在只代表提供了打包定义，不代表 docs 仓库负责构建镜像。部署操作、环境变量、镜像引用和回滚步骤以 deploy 对应场景为准。

## 七、提出文档修正

请通过 [docs Issues](https://github.com/Idevance/docs/issues) 提交问题，至少提供：

- 页面 URL 或文件路径；
- 当前描述及其问题；
- 实际行为或权威依据；
- 建议修正方向（如已明确）。

若修正涉及产品规则、架构或协议，不应只修改 docs；应先由对应权威来源完成决策或契约更新。
