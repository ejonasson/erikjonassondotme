<script setup lang="ts">
defineProps<{ isHome: boolean }>()

const scrolled = ref(false)
function onScroll() { scrolled.value = window.scrollY > 32 }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ scrolled }">
    <div class="wrap header-inner">
      <NuxtLink :to="isHome ? { hash: '#home' } : '/'" class="brand" aria-label="Erik Jonasson home">
        <svg viewBox="0 0 88 51" aria-hidden="true">
          <g transform="translate(12 2) skewX(-14)">
            <path d="M0 0H40L35 10H0ZM0 18H33L28 28H12V36H33L28 46H0Z"/>
            <path d="M47 0H75V36L65 46H34L39 36H60L63 33V10H42Z"/>
          </g>
        </svg>
      </NuxtLink>
      <nav class="site-nav" aria-label="Site">
        <NuxtLink to="/blog" class="nav-link">Blog</NuxtLink>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>
