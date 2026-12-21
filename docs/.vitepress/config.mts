import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Idevance',
  description: 'Idevance 用户指南、核心概念与技术架构说明',
  cleanUrls: true,
  lastUpdated: true,

  rewrites: {
    '/system/authorization': '/goal-chat/states-and-authorization'
  },  themeConfig: {
    siteTitle: 'Idevance 文档',
    nav: [
      { text: '使用手册', link: '/guide/' },
      { text: 'Goal-Chat', link: '/goal-chat/' },
      { text: '核心概念', link: '/concepts/' },
      { text: '系统与架构', link: '/system/' }
    ],
    sidebar: {
      '/goal-chat/': [
        {
          text: '使用流程',
          items: [
            { text: 'Goal-Chat 总览', link: '/goal-chat/' },
            { text: '围绕目标开展讨论', link: '/goal-chat/discussion' },
            { text: '整理讨论成果', link: '/goal-chat/discussion-outputs' },
            { text: '提交候选成果', link: '/goal-chat/candidate-intake' }
          ]
        },
        {
          text: '概念与授权',
          items: [
            { text: 'Goal、Conversation 与 Subject', link: '/goal-chat/goal-conversation-subject' },
            { text: 'Discussion Output', link: '/goal-chat/discussion-output' },
            { text: 'Candidate Intake', link: '/goal-chat/candidate-intake-concept' },
            { text: 'CUT', link: '/goal-chat/cut' },
            { text: '认知更新全链路', link: '/goal-chat/cognition-update' },
            { text: '状态与授权原则', link: '/goal-chat/states-and-authorization' }
          ]
        }
      ],
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '使用手册总览', link: '/guide/' },
            { text: '从哪里开始', link: '/guide/starting-point' },
            { text: '如何使用 Idevance', link: '/guide/how-to-use' },
            { text: '第一次使用', link: '/guide/first-session' },
            { text: '系统定位与使用边界', link: '/guide/overview' },
            { text: '一次完整的工作流程', link: '/guide/workflow' }
          ]
        },
        {
          text: 'AI-PM 与执行',
          items: [
            { text: '审阅与确认 CUT', link: '/guide/cut-review' },
            { text: '知识与认知更新', link: '/guide/cognition' },
            { text: '常见疑问与处理方式', link: '/guide/troubleshooting' }
          ]
        }
      ],
      '/concepts/': [
        {
          text: '核心概念',
          items: [
            { text: '概念索引', link: '/concepts/' },
            { text: '术语表', link: '/concepts/glossary' }
          ]
        }
      ],
      '/system/': [
        {
          text: '系统与架构',
          items: [
            { text: '系统边界与职责', link: '/system/' },
            { text: '逻辑架构与信息流', link: '/system/architecture' },
            { text: 'SEM 通信协议', link: '/system/sem-protocols' },
            { text: 'Runner 通信协议', link: '/system/runner-protocols' },
            { text: '状态与授权原则', link: '/system/authorization' },
            { text: '权威资料与技术贡献', link: '/system/developer-onboarding' },
            { text: 'Alpha 阶段说明', link: '/system/alpha' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Idevance/docs' }
    ],
    footer: {
      message: 'Idevance · 使用文档',
      copyright: 'Copyright © Idevance'
    },
    search: { provider: 'local' },
    editLink: {
      pattern: 'https://github.com/Idevance/docs/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    }
  }
})
