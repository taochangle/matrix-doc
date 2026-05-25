import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/matrix-doc/',
  title: 'Matrix Framework',
  description: 'A modern PHP micro-framework',
  lang: 'zh-CN',
  srcExclude: ['**/vendor/**'],
  ignoreDeadLinks: true,

  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/' },
      { text: 'API', link: '/api/' },
    ],

    sidebar: {
      '/guide/': [
        { text: '快速开始', link: '/guide/' },
        { text: '安装', link: '/guide/installation' },
        { text: '目录结构', link: '/guide/structure' },
        { text: '路由', link: '/guide/routing' },
        { text: '控制器', link: '/guide/controllers' },
        { text: '中间件', link: '/guide/middleware' },
        { text: 'IoC 容器', link: '/guide/container' },
        { text: '请求', link: '/guide/request' },
        { text: '响应', link: '/guide/response' },
      ],
      '/api/': [
        { text: '概览', link: '/api/' },
        { text: 'Application', link: '/api/application' },
        { text: 'RouteCollector', link: '/api/router' },
        { text: 'Twig', link: '/api/twig' },
        { text: 'Logger', link: '/api/logger' },
        { text: 'Console', link: '/api/console' },
        { text: 'Request', link: '/api/request' },
        { text: 'Response', link: '/api/response' },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com' },
    ],
  },
})
