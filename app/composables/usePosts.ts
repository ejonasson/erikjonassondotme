// Newest first. Drafts are only listed while running `npm run dev`.
export function usePosts() {
  return useAsyncData('blog-posts', () => {
    const query = queryCollection('blog').select('path', 'title', 'description', 'date')
    if (!import.meta.dev) query.where('draft', '=', false)
    return query.order('date', 'DESC').all()
  })
}
