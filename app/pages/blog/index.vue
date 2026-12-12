<script setup lang="ts">
const { siteUrl } = useRuntimeConfig().public
const title = 'Blog — Erik Jonasson'
const description = 'Notes on software engineering and solutions architecture by Erik Jonasson.'

const { data: posts } = await usePosts()

useSeoMeta({
  title,
  description,
  ogType: 'website',
  ogUrl: `${siteUrl}/blog`,
  ogTitle: title,
  ogDescription: description,
  ogImage: `${siteUrl}/assets/social-preview.jpg`,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/blog` }] })
</script>

<template>
  <main id="content" class="blog">
    <div class="column">
      <p class="kicker"><span aria-hidden="true">&gt;</span> Writing</p>
      <h1>Blog<span>.</span></h1>
      <ul v-if="posts?.length" class="posts">
        <li v-for="post in posts" :key="post.path">
          <NuxtLink :to="post.path">
            <time :datetime="post.date">{{ formatDate(post.date) }}</time>
            <h2>{{ post.title }}</h2>
            <p v-if="post.description">{{ post.description }}</p>
          </NuxtLink>
        </li>
      </ul>
      <p v-else class="lede">Nothing here yet. Check back soon.</p>
    </div>
  </main>
</template>
