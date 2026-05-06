import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Gradescope Submitter',
  description: 'A live coding environment for D2L Brightspace with Gradescope integration',
  base: '/gradescope-submitter-docs/',
  outDir: './.vitepress/dist',
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'API', link: '/api/endpoints' },
      { text: 'Architecture', link: '/architecture/overview' },
      {
        text: 'Resources',
        items: [
          { text: 'GitHub', link: 'https://github.com/GGC-SD/gradescope-submitter' },
          { text: 'Gradescope', link: 'https://www.gradescope.com/' }
        ]
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Quick Start', link: '/guide/quick-start' },
            { text: 'Features', link: '/guide/features' }
          ]
        },
        {
          text: 'Instructor Setup',
          items: [
            { text: 'Server Installation', link: '/guide/instructor/installation' },
            { text: 'Environment Config', link: '/guide/instructor/environment' },
            { text: 'Gradescope Setup', link: '/guide/instructor/gradescope' },
            { text: 'D2L Integration', link: '/guide/instructor/d2l-integration' },
            { text: 'Creating Assignments', link: '/guide/instructor/assignments' },
            { text: 'HTTPS Configuration', link: '/guide/instructor/https' }
          ]
        },
        {
          text: 'Student Guide',
          items: [
            { text: 'Using the Editor', link: '/guide/student/editor' },
            { text: 'Running Code', link: '/guide/student/running-code' },
            { text: 'Submitting Code', link: '/guide/student/submitting' }
          ]
        },
        {
          text: 'Troubleshooting',
          items: [
            { text: 'Common Issues', link: '/guide/troubleshooting/common-issues' },
            { text: 'Debug Mode', link: '/guide/troubleshooting/debug' }
          ]
        }
      ],
      '/api/': [
        {
          text: 'API Reference',
          items: [
            { text: 'Endpoints', link: '/api/endpoints' },
            { text: 'Gradescope API', link: '/api/gradescope' },
            { text: 'LTI Authentication', link: '/api/lti-auth' }
          ]
        }
      ],
      '/architecture/': [
        {
          text: 'Architecture',
          items: [
            { text: 'Overview', link: '/architecture/overview' },
            { text: 'System Components', link: '/architecture/components' },
            { text: 'Data Flow', link: '/architecture/data-flow' },
            { text: 'Security', link: '/architecture/security' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/GGC-SD/gradescope-submitter' }
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: '© 2026 Bug Bunnies — Georgia Gwinnett College'
    },

    search: {
      provider: 'local'
    },

    editLink: {
      pattern: 'https://github.com/GGC-SD/gradescope-submitter/edit/main/docs/docs/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
