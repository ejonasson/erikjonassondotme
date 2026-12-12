---
title: Hello, world
description: A sample post that shows how writing for this blog works. Delete it or replace it with your own.
date: 2026-12-12
draft: true
---

This file lives at `content/blog/hello-world.md`, so it is published at `/blog/hello-world`. Add another Markdown file next to it to create another post.

Because `draft: true` is set above, this post only appears while running `npm run dev`. Remove that line to publish it.

## Front matter

Every post starts with a short block of settings:

| Field         | Required | What it does                                    |
| ------------- | -------- | ----------------------------------------------- |
| `title`       | Yes      | The headline, also used for the browser tab     |
| `description` | Yes      | The summary on the blog index and in previews   |
| `date`        | Yes      | Publish date as `YYYY-MM-DD`, used for ordering |
| `updated`     | No       | Date of the last meaningful edit                |
| `draft`       | No       | `true` keeps the post out of the built site     |

## Writing

Regular Markdown works: **bold**, *italic*, [links](https://erikjonasson.me), and `inline code`.

> Block quotes pick up the highlight color from the current theme.

- Lists use the accent color for their markers
- And follow the same rhythm as paragraphs

### Code

Fenced code blocks are highlighted at build time in both themes:

```ts
export function greet(name: string) {
  return `Hello, ${name}`
}
```

Images go in `public/` and are referenced by absolute path, for example `![Alt text](/assets/social-preview.jpg)`.
