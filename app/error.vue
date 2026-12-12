<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => `${notFound.value ? 'Page not found' : 'Something went wrong'} — Erik Jonasson`, robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <main id="content" class="blog">
      <div class="column">
        <p class="kicker"><span aria-hidden="true">&gt;</span> Error {{ error.statusCode }}</p>
        <h1>{{ notFound ? 'Page not found' : 'Something went wrong' }}<span>.</span></h1>
        <p class="lede">{{ notFound ? 'That page doesn’t exist, or it has moved.' : 'Please try again in a moment.' }}</p>
        <div class="actions">
          <a class="btn solid" href="/">Back home</a>
          <a class="btn outline" href="/blog">Read the blog</a>
        </div>
      </div>
    </main>
  </NuxtLayout>
</template>
