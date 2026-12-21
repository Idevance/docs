import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Idevance',
  description: 'Idevance 系统使用手册',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    logo: undefined,
    siteTitle: 'Idevance 使用手册',
    nav: [
      { text: '使用手册', link: '/guide/' },
      { text: '核心概念', link: '/concepts/' },
      { text: '系统说明', link: '/system/' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始使用',
          items: [
            { text: '使用手册总览', link: '/guide/' },
            { text: '系统定位与使用边界', link: '/guide/overview' },
            { text: '一次完整的工作流程', link: '/guide/workflow' }
          ]
        },
        {
          text: 'Goal-chat',
          items: [
            { text: '围绕目标开展讨论', link: '/guide/goal-chat' },
            { text: '整理讨论成果', link: '/guide/discussion-outputs' },
            { text: '提交候选成果', link: '/guide/candidate-intake' }
          ]
        },
        {
          text: 'AI-PM 与执行',
          items: [
            { text: '审阅与确认 CUT', link: '/guide/cut-review' },
            { text: '知识与认知更新', link: '/guide/cognition' }
          ]
        }
      ],
      '/concepts/': [
        {
          text: '核心概念',
          items: [
            { text: '概念索引', link: '/concepts/' },
            { text: 'Goal、Conversation 与 Subject', link: '/concepts/goal-conversation-subject' },
            { text: 'Discussion Output', link: '/concepts/discussion-output' },
            { text: 'Candidate Intake', link: '/concepts/candidate-intake' },
            { text: 'CUT', link: '/concepts/cut' }
          ]
        }
      ],
      '/system/': [
        {
          text: '系统说明',
          items: [
            { text: '系统边界与职责', link: '/system/' },
            { text: '状态与授权原则', link: '/system/authorization' },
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
