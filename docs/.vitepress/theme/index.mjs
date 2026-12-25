import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Downloads from './Downloads.vue'
import Slideshow from './Slideshow.vue'
import Season from './Season.vue'
import SeasonSwitch from './SeasonSwitch.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // The home page has the download buttons under its title and the screenshots beside it. The app's
  // seasonal effects are on every page, with their switch in the top bar.
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-actions-after': () => h(Downloads),
      'home-hero-image': () => h(Slideshow),
      'layout-top': () => h(Season),
      'nav-bar-content-after': () => h(SeasonSwitch),
    }),
  enhanceApp({ app }) {
    app.component('Downloads', Downloads)
    if (typeof window !== 'undefined') keepClickedOutlineLink()
  },
}

// The page's outline marks the section the scroll position is in. Near the end of a page two
// headings can both be on screen and the page cannot scroll further, so a click on the one above
// the last would light the last. Keep the clicked entry marked until the reader scrolls again.
function keepClickedOutlineLink() {
  let pinned = null
  let until = 0
  const links = () => [...document.querySelectorAll('.VPDocAsideOutline .outline-link')]
  const mark = () => {
    if (!pinned) return
    const all = links()
    const target = all.find((a) => a.getAttribute('href') === pinned)
    const now = all.find((a) => a.classList.contains('active'))
    if (!target) return
    if (now !== target) {
      const marker = document.querySelector('.VPDocAsideOutline .outline-marker')
      if (marker && now) {
        const offset = parseFloat(marker.style.top || '0') - now.offsetTop
        marker.style.top = target.offsetTop + offset + 'px'
      }
      all.forEach((a) => a.classList.toggle('active', a === target))
    }
    if (performance.now() < until) requestAnimationFrame(mark)
  }
  const release = () => {
    pinned = null
  }
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('.VPDocAsideOutline .outline-link') : null
    if (!a) return
    pinned = a.getAttribute('href')
    until = performance.now() + 1500
    requestAnimationFrame(mark)
  })
  for (const ev of ['wheel', 'touchmove', 'keydown'])
    window.addEventListener(ev, release, { passive: true })
}
