<script setup lang="ts">
type Theme = 'light' | 'dark'
const STORAGE_KEY = 'portfolio-theme'

// The inline script sets the initial theme before paint. After mount the same
// selection drives the page, the controls, and the browser chrome.
const theme = ref<Theme>()
let saved: Theme | undefined
let system: MediaQueryList
let motion: MediaQueryList

useHead(() => ({
  meta: [{ name: 'theme-color', content: theme.value === 'light' ? '#fffbed' : '#06071a' }],
  link: [{ key: 'favicon', rel: 'icon', type: 'image/svg+xml', href: theme.value === 'light' ? '/assets/ej-light.svg' : '/assets/ej.svg' }],
}))

function applyTheme() {
  theme.value = saved ?? (system.matches ? 'light' : 'dark')
  document.documentElement.dataset.theme = theme.value
  return nextTick()
}

function switchTheme() {
  if (motion.matches && document.startViewTransition) {
    const transition = document.startViewTransition(applyTheme)
    // Rapid taps can cancel a fade before its first frame.
    transition.ready.catch(error => {
      if (error.name !== 'AbortError') throw error
    })
  } else {
    applyTheme()
  }
}

function choose(next: Theme) {
  saved = next
  try { localStorage.setItem(STORAGE_KEY, next) } catch {}
  switchTheme()
}

function followSystem() {
  if (!saved) switchTheme()
}

function readPreference() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    saved = value === 'light' || value === 'dark' ? value : undefined
  } catch {}
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return
  readPreference()
  switchTheme()
}

function restoreTheme() {
  readPreference()
  applyTheme()
  // History navigation can restore radio inputs without changing Vue state.
  for (const input of document.querySelectorAll<HTMLInputElement>('.themes input')) {
    input.checked = input.value === theme.value
  }
}

onMounted(() => {
  system = matchMedia('(prefers-color-scheme: light)')
  motion = matchMedia('(prefers-reduced-motion: no-preference)')
  restoreTheme()
  system.addEventListener('change', followSystem)
  window.addEventListener('pageshow', restoreTheme)
  window.addEventListener('storage', onStorage)
})
onBeforeUnmount(() => {
  system?.removeEventListener('change', followSystem)
  window.removeEventListener('pageshow', restoreTheme)
  window.removeEventListener('storage', onStorage)
})
</script>

<template>
  <div class="themes" role="radiogroup" aria-label="Color theme" :hidden="!theme">
    <label title="Light mode">
      <input type="radio" name="theme" value="light" aria-label="Light mode" :checked="theme === 'light'" @change="choose('light')">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </svg>
    </label>
    <label title="Dark mode">
      <input type="radio" name="theme" value="dark" aria-label="Dark mode" :checked="theme === 'dark'" @change="choose('dark')">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>
      </svg>
    </label>
  </div>
</template>
