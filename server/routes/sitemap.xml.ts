// Prerendered to /sitemap.xml at build time.
export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const posts = await queryCollection(event, 'blog').where('draft', '=', false).order('date', 'DESC').all()
  const urls = [
    { loc: `${siteUrl}/` },
    { loc: `${siteUrl}/blog` },
    ...posts.map(post => ({ loc: siteUrl + post.path, lastmod: post.updated || post.date })),
  ]
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>${url.lastmod ? `
    <lastmod>${url.lastmod}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>
`
})
