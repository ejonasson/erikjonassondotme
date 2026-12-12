import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // One Markdown file per post: content/blog/my-post.md is published at /blog/my-post.
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        date: z.string().date(),
        updated: z.string().date().optional(),
        // Drafts show up in `npm run dev` and are left out of the generated site.
        draft: z.boolean().default(false),
      }),
    }),
  },
})
