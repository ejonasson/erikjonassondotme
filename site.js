const themes = document.querySelector('.themes')
function syncThemeControl() {
  for (const input of themes.querySelectorAll('input')) {
    input.checked = input.value === document.documentElement.dataset.theme
  }
}
syncThemeControl()
themes.hidden = false
themes.addEventListener('change', event => {
  savedTheme = event.target.value
  applyTheme()
  try { localStorage.setItem('portfolio-theme', savedTheme) } catch {}
})
systemTheme.addEventListener('change', () => {
  if (savedTheme) return
  applyTheme()
  syncThemeControl()
})

const header = document.querySelector('.site-header')
const hero = document.querySelector('#home')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')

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
