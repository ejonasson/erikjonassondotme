<script setup lang="ts">
const route = useRoute()
const isHome = computed(() => route.path === '/')
const year = ref(new Date().getFullYear())
onMounted(() => { year.value = new Date().getFullYear() })
</script>

<template>
  <a v-if="isHome" class="skip" href="#contact">Skip to contact</a>
  <a v-else class="skip" href="#content">Skip to content</a>
  <SiteHeader :is-home="isHome" />
  <slot />
  <footer>
    <div class="wrap">
      <span>© {{ year }} Erik Jonasson</span>
      <span class="disclaimer">All Images are AI Generated</span>
      <a :href="isHome ? '#home' : '#top'">Back to top ↑</a>
    </div>
  </footer>
</template>
