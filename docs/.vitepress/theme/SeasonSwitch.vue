<script setup>
// Turns the season off and on, from the top bar; there only in a month that has one. The choice is
// kept in this browser.
import { computed } from 'vue'
import { FLAKE, MAPLE, season } from './season.js'

const picture = computed(() => (season.now === 'fall' ? MAPLE : FLAKE))
const squares = computed(() => picture.value.flatMap((row, y) => [...row].map((c, x) => ({ x, y, c })).filter((s) => s.c !== '.')))
const label = computed(() => (season.on ? 'Turn off seasonal effects' : 'Turn on seasonal effects'))

function flip() {
  season.on = !season.on
  try {
    localStorage.setItem('mctk-season', season.on ? 'on' : 'off')
  } catch {
    // Storage refused: it holds until the page is closed.
  }
}
</script>

<template>
  <button v-if="season.now !== 'none'" class="season-switch" :class="[season.now, { off: !season.on }]" type="button" :aria-pressed="season.on" :aria-label="label" :title="label" @click="flip">
    <svg :viewBox="`0 0 ${picture.length} ${picture.length}`" shape-rendering="crispEdges" aria-hidden="true">
      <rect v-for="s in squares" :key="`${s.x},${s.y}`" :x="s.x" :y="s.y" width="1" height="1" fill="currentColor" />
    </svg>
  </button>
</template>

<style scoped>
.season-switch {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  margin-left: 8px;
  border-radius: 8px;
  color: #5b86bd;
}

.season-switch.fall {
  color: #d87728;
}

.dark .season-switch {
  color: #c6d6ea;
}

.dark .season-switch.fall {
  color: #f09a3e;
}

.season-switch.off,
.dark .season-switch.off {
  color: var(--vp-c-text-3);
}

.season-switch:hover {
  background: var(--vp-c-default-soft);
}

svg {
  width: 18px;
  height: 18px;
}

svg rect {
  shape-rendering: crispEdges;
}
</style>
