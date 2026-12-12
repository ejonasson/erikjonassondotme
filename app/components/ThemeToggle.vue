<script setup lang="ts">
type Theme = 'light' | 'dark'
const STORAGE_KEY = 'portfolio-theme'

// The inline script in <head> has already set data-theme. Until we mount and read it,
// the control stays hidden, exactly as it does without JavaScript.
const theme = ref<Theme>()
let saved: Theme | undefined
let system: MediaQueryList
let motion: MediaQueryList

useHead({
  meta: [{ name: 'theme-color', content: () => (theme.value === 'light' ? '#fffbed' : '#06071a') }],
})

function show(next: Theme) {
  const update = () => {
    document.documentElement.dataset.theme = next
    theme.value = next
    return nextTick()
  }
  if (motion.matches && document.startViewTransition) document.startViewTransition(update)
  else update()
}
function choose(next: Theme) {
  saved = next
  show(next)
  try { localStorage.setItem(STORAGE_KEY, next) } catch {}
}
function followSystem() {
  if (!saved) show(system.matches ? 'light' : 'dark')
}

onMounted(() => {
  system = matchMedia('(prefers-color-scheme: light)')
  motion = matchMedia('(prefers-reduced-motion: no-preference)')
  try { saved = (localStorage.getItem(STORAGE_KEY) as Theme) || undefined } catch {}
  theme.value = document.documentElement.dataset.theme as Theme
  system.addEventListener('change', followSystem)
})
onBeforeUnmount(() => system?.removeEventListener('change', followSystem))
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
