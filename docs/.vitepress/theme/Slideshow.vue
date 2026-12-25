<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

// The screenshots are the app repository's own, so they are kept in one place.
const SCREENSHOTS = 'https://raw.githubusercontent.com/TwoPlayz/MCToolKit/main/docs/screenshots/'
const SLIDES = [
  { file: 'world-explorer', title: 'World Explorer' },
  { file: 'chunk-locator', title: 'Flat map' },
  { file: 'pruner', title: 'Prune' },
  { file: 'nbt-editor', title: 'NBT Editor' },
  { file: 'converter', title: 'Converter' },
  { file: 'grf-editor', title: 'GRF Editor' },
  { file: 'xbox-save', title: 'Saving for Xbox 360' },
  { file: 'ps3-save', title: 'Saving for PlayStation 3' },
  { file: 'wiiu-save', title: 'Saving for Wii U' },
  { file: 'bedrock-save', title: 'Saving for Bedrock' },
]
const INTERVAL = 4000

const current = ref(0)
const paused = ref(false)
// Stays still for people who ask their system for less motion; the arrows still work.
const playing = ref(false)
let timer

function show(index) {
  current.value = (index + SLIDES.length) % SLIDES.length
}

// Restarted on every change, so a slide picked by hand gets its full time.
function schedule() {
  clearTimeout(timer)
  if (playing.value && !paused.value) timer = setTimeout(() => show(current.value + 1), INTERVAL)
}

watch([current, paused, playing], schedule)
onMounted(() => {
  playing.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    class="slideshow"
    aria-roledescription="carousel"
    aria-label="Screenshots"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="frame">
      <img
        v-for="(slide, i) in SLIDES"
        :key="slide.file"
        :src="`${SCREENSHOTS}${slide.file}.png`"
        :alt="`MCToolKit: ${slide.title}`"
        :class="{ active: i === current }"
        :aria-hidden="i !== current"
        :loading="i === 0 ? 'eager' : 'lazy'"
        width="1280"
        height="800"
      />
      <button type="button" class="arrow previous" aria-label="Previous screenshot" @click="show(current - 1)">‹</button>
      <button type="button" class="arrow next" aria-label="Next screenshot" @click="show(current + 1)">›</button>
    </div>
    <p class="caption">{{ SLIDES[current].title }}</p>
    <div class="dots">
      <button
        v-for="(slide, i) in SLIDES"
        :key="slide.file"
        type="button"
        :class="{ active: i === current }"
        :aria-label="slide.title"
        :aria-current="i === current"
        @click="show(i)"
      />
    </div>
  </div>
</template>

<style scoped>
.slideshow {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  text-align: center;
}

.frame {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
}

.frame img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.6s;
}

.frame img.active {
  opacity: 1;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 24px;
  line-height: 1;
  color: #fff;
  background: rgba(0, 0, 0, 0.6);
}

.arrow:hover {
  background: rgba(0, 0, 0, 0.85);
}

.previous {
  left: 8px;
}

.next {
  right: 8px;
}

.caption {
  margin-top: 10px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

/* The button is the touch target; the dot is drawn inside it. */
.dots button {
  width: 22px;
  height: 22px;
}

.dots button::after {
  content: '';
  display: block;
  width: 8px;
  height: 8px;
  margin: auto;
  border-radius: 50%;
  background: var(--vp-c-divider);
}

.dots button.active::after {
  background: var(--vp-c-brand-1);
}
</style>

<style>
/* The hero's image box is a small fixed square meant for a logo: let it fit the slideshow. */
.VPHero .image-container {
  width: 100%;
  height: auto;
  transform: none;
}

.VPHero .image {
  margin: 0 0 32px;
}

@media (min-width: 960px) {
  .VPHero.has-image .main {
    width: 45%;
  }

  .VPHero .image {
    order: 2;
    flex-grow: 1;
    width: 55%;
    min-height: 0;
    margin: 0;
    padding-left: 32px;
    align-self: center;
  }

  .VPHero .name,
  .VPHero .text {
    font-size: 44px;
    line-height: 52px;
  }
}
</style>
