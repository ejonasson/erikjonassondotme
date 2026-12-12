const themes = document.querySelector('.themes')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
function syncThemeControl() {
  for (const input of themes.querySelectorAll('input')) {
    input.checked = input.value === document.documentElement.dataset.theme
  }
}
function switchTheme() {
  function update() {
    applyTheme()
    syncThemeControl()
  }
  if (motion.matches && document.startViewTransition) {
    document.startViewTransition(update)
  } else {
    update()
  }
}
syncThemeControl()
themes.hidden = false
themes.addEventListener('change', event => {
  savedTheme = event.target.value
  switchTheme()
  try { localStorage.setItem('portfolio-theme', savedTheme) } catch {}
})
systemTheme.addEventListener('change', () => {
  if (savedTheme) return
  switchTheme()
})

// CSS loads the visible theme. Warm the other one without competing with the hero.
const startsDark = document.documentElement.dataset.theme === 'dark'
const alternateArt = startsDark
  ? ['solar-skyline.webp', 'erik-day.webp', 'contact-day.webp']
  : ['skyline.webp', 'night-aircraft.webp', 'erik.webp', 'contact-night.webp']

const preloadedImages = alternateArt.map(file => {
  const image = new Image()
  image.fetchPriority = 'low'
  image.src = 'assets/' + file
  return image
})
// The dark wordmark is already an <img>, even when hidden.
if (!startsDark) preloadedImages.push(document.querySelector('h1 img'))
const warmup = preloadedImages.map(image => image.decode())
if (startsDark) {
  warmup.push(document.fonts.load('700 1em Philosopher'), document.fonts.load('500 1em "Space Grotesk"'))
}
Promise.allSettled(warmup)

const header = document.querySelector('.site-header')
const hero = document.querySelector('#home')

let drift = 0
let pending = false
function paint() {
  pending = false
  header.classList.toggle('scrolled', scrollY > 32)
  const offset = motion.matches ? Math.max(0, Math.min(scrollY, hero.offsetHeight)) : 0
  hero.style.setProperty('--horizon', offset * .32 + 'px')
  hero.style.setProperty('--near', offset * .12 + 'px')
  hero.style.setProperty('--drift', motion.matches ? drift + 'px' : '0px')
}
function requestPaint() {
  if (!pending) requestAnimationFrame(paint)
  pending = true
}
hero.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !motion.matches) return
  drift = (event.clientX / innerWidth - .5) * 12
  requestPaint()
})
window.addEventListener('scroll', requestPaint, {passive: true})
window.addEventListener('resize', requestPaint)
motion.addEventListener('change', requestPaint)
paint()

document.querySelector('#year').textContent = new Date().getFullYear()
const copy = document.querySelector('.copy')
const feedback = document.querySelector('.feedback')
copy.hidden = !navigator.clipboard
let resetFeedback
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('a[href^="mailto:"]').textContent.trim())
    feedback.textContent = 'Email address copied.'
  } catch {
    feedback.textContent = 'Select the email address above to copy it.'
  }
  clearTimeout(resetFeedback)
  resetFeedback = setTimeout(() => { feedback.textContent = '' }, 3000)
})
