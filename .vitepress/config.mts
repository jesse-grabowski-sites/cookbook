import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  srcDir: "src",
  
  title: "Jesse's Cookbook",
  description: "Java Application Patterns & Practices",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ],

    sidebar: [],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/jesse-grabowski' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/jesse-grabowski'}
    ]
  }
})
