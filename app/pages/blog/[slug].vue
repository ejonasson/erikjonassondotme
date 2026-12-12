<script setup lang="ts">
const { siteUrl } = useRuntimeConfig().public
const route = useRoute()
const path = `/blog/${route.params.slug}`

const { data: post } = await useAsyncData(path, () => queryCollection('blog').path(path).first())
if (!post.value || (post.value.draft && !import.meta.dev)) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}

const url = siteUrl + path
const title = `${post.value.title} — Erik Jonasson`
useSeoMeta({
  title,
  description: post.value.description,
  ogType: 'article',
  ogUrl: url,
  ogTitle: post.value.title,
  ogDescription: post.value.description,
  ogImage: `${siteUrl}/assets/social-preview.jpg`,
  articlePublishedTime: post.value.date,
  articleModifiedTime: post.value.updated,
  twitterCard: 'summary_large_image',
})
useHead({
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.value.title,
      description: post.value.description,
      datePublished: post.value.date,
      dateModified: post.value.updated || post.value.date,
      url,
      author: { '@type': 'Person', '@id': `${siteUrl}/#erik-jonasson`, name: 'Erik Jonasson', url: `${siteUrl}/` },
    }),
  }],
})
</script>

<template>
  <main v-if="post" id="content" class="blog">
    <article class="column">
      <NuxtLink to="/blog" class="text-link">← All posts</NuxtLink>
      <header class="post-header">
        <p class="kicker">
          <span aria-hidden="true">&gt;</span>
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          <span v-if="post.draft" class="draft">Draft</span>
        </p>
        <h1>{{ post.title }}</h1>
        <p v-if="post.description" class="lede">{{ post.description }}</p>
      </header>
      <ContentRenderer :value="post" class="prose" />
    </article>
  </main>
</template>
