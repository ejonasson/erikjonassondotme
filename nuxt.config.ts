// Every route is prerendered to plain HTML by `nuxt generate`. There is no server at runtime.
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css', '~/assets/css/blog.css'],
  runtimeConfig: {
    public: { siteUrl: 'https://erikjonasson.me' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'alternate', type: 'application/rss+xml', title: 'Erik Jonasson — Blog', href: '/blog/rss.xml' },
      ],
      meta: [
        { property: 'og:site_name', content: 'Erik Jonasson' },
        { name: 'twitter:site', content: '@ehjonasson' },
        { name: 'twitter:creator', content: '@ehjonasson' },
      ],
      script: [
        {
          // Honor a saved choice before the first paint. Otherwise follow the system.
          // Runs at the top of <body> so the theme-color meta tag already exists.
          key: 'theme-init',
          tagPosition: 'bodyOpen',
          innerHTML: `(function () {
  var saved
  try { saved = localStorage.getItem('portfolio-theme') } catch (e) {}
  var theme = saved === 'light' || saved === 'dark' ? saved : (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  document.documentElement.dataset.theme = theme
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = theme === 'light' ? '#fffbed' : '#06071a'
  var icon = document.querySelector('link[rel="icon"]')
  if (icon) icon.href = theme === 'light' ? '/assets/ej-light.svg' : '/assets/ej.svg'
})()`,
        },
      ],
    },
  },
  content: {
    // Use the SQLite built into Node (22.13+) so the build needs no native addon.
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        highlight: {
          // `default` is the night theme. blog.css switches to `light` with [data-theme].
          theme: { default: 'github-dark', light: 'github-light' },
        },
      },
    },
  },
  nitro: {
    prerender: {
      // Write /blog.html instead of /blog/index.html so Cloudflare serves /blog without a redirect.
      autoSubfolderIndex: false,
      routes: ['/', '/blog', '/sitemap.xml', '/blog/rss.xml'],
    },
  },
})
