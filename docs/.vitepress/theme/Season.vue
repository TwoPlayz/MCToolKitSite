<script setup>
// The season on every page: one canvas behind the page for what falls and what has come down, one over
// the top bar for December's lights, and little canvases on the home page's cards and on the logo.
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { MARGIN, drawCard, drawLights, drawLogo, drawSky, season, seasonOfMonth } from './season.js'

const sky = ref(null)
const string = ref(null)
const route = useRoute()
const { isDark } = useData()

let still // whether the visitor asks for less motion
let today // gives the season by the clock
let frame = 0
let last = 0
let clock = 0
let fallen = 0
let measured = 0
let month = 0
let later = 0
// Where across the window texts lie right on the page, not on cards; and where the lights begin.
let falling = null
let lying = null
let lightsFrom = 0

const shown = () => (season.on ? season.now : 'none')
const moves = () => shown() !== 'none' && !still.matches

// What the text inside `element` covers, not the box around it.
function inked(element) {
  const range = document.createRange()
  range.selectNodeContents(element)
  return range.getBoundingClientRect()
}

function measure() {
  const column = document.querySelector('.VPDoc .vp-doc') || document.querySelector('.VPHero .main')
  const box = column?.getBoundingClientRect()
  falling = box?.width ? [box.left, box.right] : null
  // At the window's foot it is the text there that counts: the column's on a long page, and the
  // footer's once it is in sight.
  lying = document.querySelector('.VPDoc .vp-doc') ? falling : null
  const footer = document.querySelector('.VPFooter .message')
  // (A page with a side bar has a footer too, but hidden.)
  if (footer?.getClientRects().length && footer.getBoundingClientRect().top < window.innerHeight) {
    const text = inked(footer)
    lying = [text.left, text.right]
  }
  const title = document.querySelector('.VPNavBarTitle .title')
  lightsFrom = title ? inked(title).right + 14 : 14
}

// A canvas sized for its place, in the screen's own pixels, and empty.
function fit(canvas, width, height) {
  const ratio = window.devicePixelRatio || 1
  const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
  }
  const g = canvas.getContext('2d')
  g.setTransform(ratio, 0, 0, ratio, 0, 0)
  g.clearRect(0, 0, width, height)
  return g
}

// The side of one square of the pictures: two points, in whole pixels of the screen so it is crisp.
function squares() {
  const ratio = window.devicePixelRatio || 1
  return { side: Math.max(Math.round(2 * ratio), 1) / ratio, snap: (v) => Math.round(v * ratio) / ratio }
}

function draw() {
  if (!sky.value) return
  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  const behind = fit(sky.value, width, height)
  const above = fit(string.value, width, 30)
  const kind = shown()
  if (kind === 'none') return
  const light = !document.documentElement.classList.contains('dark')
  const bg = getComputedStyle(document.body).backgroundColor.match(/\d+/g)?.map(Number) || [27, 27, 31]
  drawSky(behind, { kind, width, height, clock, fallen, falls: moves(), light, bg, falling, lying, ...squares() })
  if (kind === 'festive') drawLights(above, { left: lightsFrom, right: width - 14, clock, moves: moves(), light, ...squares() })
}

function tick(now) {
  frame = moves() ? requestAnimationFrame(tick) : 0
  // 30 pictures a second are enough.
  if (now - last < 32) return
  // (A hidden tab gets no frames: it goes on from where it was.)
  const passed = Math.min(Math.max((now - last) / 1000, 0), 0.1)
  last = now
  clock += passed
  fallen += passed / (window.innerHeight + 2 * MARGIN)
  // (Texts move as a page fills in and is scrolled.)
  if (now - measured > 250) {
    measured = now
    measure()
  }
  draw()
}

// The canvases on the cards and the logo, made afresh.
function dress() {
  for (const old of document.querySelectorAll('canvas.season-worn')) old.remove()
  const kind = shown()
  document.documentElement.classList.toggle('season-on', kind !== 'none')
  if (kind === 'none') return
  const light = !document.documentElement.classList.contains('dark')
  const { side, snap } = squares()
  const wear = (host, left, top, width, height) => {
    const canvas = document.createElement('canvas')
    canvas.className = 'season-worn'
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.left = `${left}px`
    canvas.style.top = `${top}px`
    host.appendChild(canvas)
    return fit(canvas, width, height)
  }
  document.querySelectorAll('.VPFeature').forEach((card, n) => {
    const width = card.offsetWidth
    drawCard(wear(card, -1, -7 * side - 1, width, 11 * side), { kind, width, n, light, side, snap })
  })
  const logo = document.querySelector('.VPNavBarTitle img.logo')
  if (logo) {
    const size = logo.offsetHeight
    const g = wear(logo.parentElement, logo.offsetLeft - 2 * side, logo.offsetTop - 8 * side, size + 4 * side, 13 * side)
    drawLogo(g, { kind, size, light, side })
  }
}

function show() {
  cancelAnimationFrame(frame)
  dress()
  measure()
  draw()
  frame = moves() ? requestAnimationFrame(tick) : 0
}

// After the page has had a moment to lay itself out.
function soon() {
  clearTimeout(later)
  later = setTimeout(show, 80)
}

function scrolled() {
  if (!frame) {
    measure()
    draw()
  }
}

onMounted(() => {
  still = window.matchMedia('(prefers-reduced-motion: reduce)')
  try {
    season.on = localStorage.getItem('mctk-season') !== 'off'
  } catch {
    // Storage refused: the effects are on.
  }
  // `?season=fall` (or winter, festive, none) on an address shows that one, whatever the date.
  const asked = new URLSearchParams(window.location.search).get('season')
  today = () => (['fall', 'winter', 'festive', 'none'].includes(asked) ? asked : seasonOfMonth(new Date().getMonth() + 1))
  season.now = today()
  // (A page may stay open as a month begins.)
  month = setInterval(() => (season.now = today()), 60000)
  window.addEventListener('resize', soon)
  window.addEventListener('load', soon)
  window.addEventListener('scroll', scrolled, { passive: true })
  still.addEventListener('change', show)
  nextTick(soon)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearInterval(month)
  clearTimeout(later)
  window.removeEventListener('resize', soon)
  window.removeEventListener('load', soon)
  window.removeEventListener('scroll', scrolled)
  still.removeEventListener('change', show)
})

watch(() => [season.now, season.on, isDark.value, route.path], soon)
</script>

<template>
  <canvas ref="sky" class="season-sky" aria-hidden="true" />
  <canvas ref="string" class="season-string" aria-hidden="true" />
</template>

<style>
.season-sky,
.season-string {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
}

/* Behind everything: texts, cards and buttons cover what falls. */
.season-sky {
  z-index: -1;
}

/* Over the top bar, under anything opened on top of the page. */
.season-string {
  z-index: calc(var(--vp-z-index-nav) + 1);
}

/* On a narrow window the top bar scrolls away with the page, and the lights go with it. */
@media (max-width: 959px) {
  .season-string {
    position: absolute;
  }
}

.season-worn {
  position: absolute;
  max-width: none;
  pointer-events: none;
}

.VPFeature,
.VPNavBarTitle .title {
  position: relative;
}

/* What has come down at the window's foot shows behind the footer's text. */
html.season-on .VPFooter {
  background-color: transparent;
}
</style>
