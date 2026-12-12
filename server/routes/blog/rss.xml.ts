// Prerendered to /blog/rss.xml at build time.
const escape = (text = '') => text.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const posts = await queryCollection(event, 'blog').where('draft', '=', false).order('date', 'DESC').all()
  setResponseHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Erik Jonasson — Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Notes on software engineering and solutions architecture by Erik Jonasson.</description>
    <language>en</language>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml"/>
${posts.map(post => `    <item>
      <title>${escape(post.title)}</title>
      <link>${siteUrl + post.path}</link>
      <guid>${siteUrl + post.path}</guid>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(post.description)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`
})
