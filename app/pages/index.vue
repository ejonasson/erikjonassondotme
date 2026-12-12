<script setup lang="ts">
const { siteUrl } = useRuntimeConfig().public
const title = 'Erik Jonasson — Engineer / Solutions Architect / Girl Dad'
const description = 'I’m Erik Jonasson, a software engineer and solutions architect. Explore my work on GitHub or get in touch.'
const imageAlt = 'Erik Jonasson in pixel art against a neon skyline. Engineer / Solutions Architect / Girl Dad.'

useSeoMeta({
  title,
  description,
  ogType: 'profile',
  ogUrl: `${siteUrl}/`,
  ogTitle: title,
  ogDescription: description,
  profileFirstName: 'Erik',
  profileLastName: 'Jonasson',
  ogImage: { url: `${siteUrl}/assets/social-preview.jpg`, type: 'image/jpeg', width: 1200, height: 630, alt: imageAlt },
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: { url: `${siteUrl}/assets/social-preview.jpg`, alt: imageAlt },
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/` }],
  meta: [
    { name: 'google-site-verification', content: 'nZSu3yefjF8MsNt6P_SZNpoHhYSCVzyeZ-6UcAT2sLs' },
    { name: 'msvalidate.01', content: '1D023DEDB5F3E45BC8B5580D4477F0E2' },
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: `${siteUrl}/`,
      name: title,
      mainEntity: {
        '@type': 'Person',
        '@id': `${siteUrl}/#erik-jonasson`,
        name: 'Erik Jonasson',
        url: `${siteUrl}/`,
        image: `${siteUrl}/assets/erik.webp`,
        jobTitle: ['Software Engineer', 'Solutions Architect'],
        knowsAbout: ['Software development', 'Solutions architecture'],
        sameAs: [
          'https://github.com/ejonasson',
          'https://www.linkedin.com/in/erik-jonasson/',
          'https://x.com/ehjonasson',
        ],
      },
    }),
  }],
})

const hero = ref<HTMLElement>()
const wordmark = ref<HTMLImageElement>()

onMounted(() => {
  const el = hero.value!
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')

  // CSS loads the visible theme. Warm the other one without competing with the hero.
  const startsDark = document.documentElement.dataset.theme === 'dark'
  const alternateArt = startsDark
    ? ['solar-skyline.webp', 'erik-day.webp', 'contact-day.webp']
    : ['skyline.webp', 'night-aircraft.webp', 'erik.webp', 'contact-night.webp']
  const preloadedImages = alternateArt.map((file) => {
    const image = new Image()
    image.fetchPriority = 'low'
    image.src = '/assets/' + file
    return image
  })
  // The dark wordmark is already an <img>, even when hidden.
  if (!startsDark) preloadedImages.push(wordmark.value!)
  const warmup: Promise<unknown>[] = preloadedImages.map(image => image.decode())
  if (startsDark) {
    warmup.push(document.fonts.load('700 1em Philosopher'), document.fonts.load('500 1em "Space Grotesk"'))
  }
  Promise.allSettled(warmup)

  // Parallax: the landscape and portrait drift with scroll and pointer position.
  let drift = 0
  let pending = false
  function paint() {
    pending = false
    const offset = motion.matches ? Math.max(0, Math.min(scrollY, el.offsetHeight)) : 0
    el.style.setProperty('--horizon', offset * .32 + 'px')
    el.style.setProperty('--near', offset * .12 + 'px')
    el.style.setProperty('--drift', motion.matches ? drift + 'px' : '0px')
  }
  function requestPaint() {
    if (!pending) requestAnimationFrame(paint)
    pending = true
  }
  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || !motion.matches) return
    drift = (event.clientX / innerWidth - .5) * 12
    requestPaint()
  }
  el.addEventListener('pointermove', onPointerMove)
  window.addEventListener('scroll', requestPaint, { passive: true })
  window.addEventListener('resize', requestPaint)
  motion.addEventListener('change', requestPaint)
  paint()

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', requestPaint)
    window.removeEventListener('resize', requestPaint)
    motion.removeEventListener('change', requestPaint)
  })
})
</script>

<template>
  <main>
    <section ref="hero" class="hero" id="home" aria-label="Introduction">
      <div class="scene">
        <div class="landscape"></div>
        <div class="shade"></div>
        <div class="portrait" role="img" aria-label="Pixel art portrait of Erik in glasses and a high-collared jacket"></div>
      </div>
      <div class="wrap hero-inner">
        <div class="intro">
          <p class="hello"><span aria-hidden="true">&gt;</span> Hello, I'm<span class="cursor" aria-hidden="true"></span></p>
          <h1>
            <img width="676" height="204" ref="wordmark" src="/assets/wordmark.svg" alt="Erik Jonasson">
            <span class="day-name">Erik <span>Jonasson</span></span>
          </h1>
          <p class="roles">Engineer <b>/</b> Solutions Architect <b>/</b> Girl Dad</p>
          <div class="actions">
            <a class="btn solid" href="https://github.com/ejonasson" target="_blank" rel="noopener">
              <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
              </svg>
              GitHub
            </a>
            <a class="btn outline" href="#contact">Get in touch <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5h20v14H2zM2 5l10 8L22 5"/></svg></a>
          </div>
        </div>
      </div>
    </section>
    <section id="contact" aria-labelledby="contact-heading">
      <div class="wrap">
        <h2 id="contact-heading">Get in touch<span>.</span></h2>
        <div class="contact-links">
          <a href="https://x.com/ehjonasson" class="text-link social" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-label="X"><path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-7-6.1 7H2l7.8-8.9L1.4 2h7l4.8 6.4ZM17.6 20h1.9L7.4 3.9h-2Z"/></svg>@ehjonasson</a>
          <a href="https://www.linkedin.com/in/erik-jonasson/" class="text-link social" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm3.3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.6 8.6v11.8H7V8.6Zm5.8 0v11.8H13v-6.2c0-1.6.5-2.8 2.2-2.8s1.9 1.5 1.9 2.9v6.1h3.5v-6.9c0-3.1-.7-5.2-4.1-5.2a4 4 0 0 0-3.6 2V8.6Z"/>
            </svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
