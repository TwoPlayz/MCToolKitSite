// The seasonal themes, the same as the app's own (crates/mctk-gui/src/season.rs in the MCToolKit
// repository): leaves fall behind the page in the fall (September to November) and snow in the winter,
// and in December lights hang from the top and the logo wears a hat. All of it is drawn in little
// squares, crisp like the game's own pictures. This file has the pictures and where each thing goes;
// Season.vue has the canvases and the clock.

import { reactive } from 'vue'

// Shared with the switch in the top bar: the season by the visitor's clock, and whether it is shown.
export const season = reactive({ now: 'none', on: true })

// 'fall', 'winter', 'festive' or 'none', for a month from 1 to 12.
export function seasonOfMonth(month) {
  if (month >= 9 && month <= 11) return 'fall'
  if (month === 12) return 'festive'
  if (month === 1 || month === 2) return 'winter'
  return 'none'
}

// How far outside the window a piece begins and ends its fall, so none appears or goes in sight.
export const MARGIN = 24
// The most pieces falling at a time, however big the window is.
const MOST = 60

// ---- Pictures: '.' where there is nothing, and 1, 2 and 3 for the first, second and third color ----

export const MAPLE = ['.....1.....', '....132....', '11..132..22', '.111132222.', '.131132232.', '..1313232..', '1111332222.', '..11132222.', '....132....', '.....3.....', '.....3.....']
const BIRCH = ['...1...', '..132..', '.11322.', '.11322.', '..132..', '...3...', '...3...']
const LAUREL = ['....113', '..11132', '.111322', '.11322.', '.13222.', '.3222..', '3......']
const LEAFLET = ['...13', '.1132', '.1322', '.322.', '3....']
// Leaves that have come down, as they lie on something.
const LYING = [
  ['.......', '.......', '.......', '....11.', '..11131', '.113322', '3.222..'],
  ['......', '......', '1.....', '1113..', '.13222', '..33..'],
  LEAFLET,
]
// The snowflakes, from the nearest to a far one.
export const FLAKE = ['...2...', '.2.1.2.', '..111..', '2111112', '..111..', '.2.1.2.', '...2...']
const STAR = ['2.1.2', '.111.', '11111', '.111.', '2.1.2']
const CROSS = ['.2.', '212', '.2.']
const SPECK = ['2']
// The hat on the logo in December: red, its shadow, and the white of the brim and the bobble.
const HAT = ['.........', '.........', '.........', '...1111..', '..111122.', '.11111233', '.11112.33', '33333333.', '33333333.']
// A light on the string: its color, a glint on it, and the cap it hangs by.
const BULB = ['..3..', '.111.', '.211.', '.111.', '..1..']

// The colors of a leaf, light half, dark half and vein: orange, red, gold, rust and brown.
const LEAF_COLORS = [
  [[0xf0, 0x9a, 0x3e], [0xd8, 0x77, 0x28], [0x93, 0x49, 0x17]],
  [[0xd9, 0x5b, 0x43], [0xb4, 0x3b, 0x30], [0x75, 0x23, 0x20]],
  [[0xeb, 0xbe, 0x4c], [0xcf, 0x97, 0x2d], [0x8c, 0x60, 0x1a]],
  [[0xdb, 0x74, 0x33], [0xb5, 0x51, 0x22], [0x78, 0x31, 0x16]],
  [[0xb0, 0x7d, 0x50], [0x87, 0x5a, 0x37], [0x56, 0x37, 0x22]],
]
const LIGHT_COLORS = [[0xe8, 0x4b, 0x45], [0xf2, 0xb9, 0x3b], [0x43, 0xb8, 0x6a], [0x4c, 0x8d, 0xf0], [0xd0, 0x6a, 0xd8]]
// Snow lying on something: lit, a shade darker, and in its own shadow. (On the light theme it is a
// soft blue-grey: white would not be seen. A flake in the air is a little darker still: it is so small.)
const SNOW = [[0xec, 0xf3, 0xfc], [0xc6, 0xd6, 0xea], [0x93, 0xa9, 0xc4]]
const SNOW_LIGHT = [[0xc6, 0xd8, 0xed], [0xae, 0xc5, 0xe1], [0x8c, 0xa9, 0xcc]]
const FLAKES_LIGHT = [[0x8f, 0xad, 0xd2], [0x9f, 0xb9, 0xda], [0, 0, 0]]

const rgba = ([r, g, b], alpha = 1) => `rgba(${r},${g},${b},${Math.min(Math.max(alpha, 0), 1).toFixed(3)})`
const snow = (light, alpha) => (light ? SNOW_LIGHT : SNOW).map((c) => rgba(c, alpha))

// A number from 0 to 1 that looks random and is always the same for the same `n` and `salt`.
function random(n, salt) {
  const s = Math.imul(salt, 0x85ebca6b) >>> 0
  let h = (Math.imul(n, 0x9e3779b9) ^ ((s << 13) | (s >>> 19))) >>> 0
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39) >>> 0
  return ((h ^ (h >>> 15)) >>> 8) / 16777216
}

// A line that wanders between 0 and 1, about one hill or hollow for each 1 of `x`.
function wander(x, salt) {
  const at = Math.floor(x)
  const t = x - at
  const a = random(at, salt)
  return a + (random(at + 1, salt) - a) * (t * t * (3 - 2 * t))
}

// How a picture is held: turned by quarters, mirrored, and seen from its side (narrower than it is).
const flat = (sprite) => ({ quarter: 0, mirrored: false, wide: sprite.length, high: sprite.length })

// Draws `sprite` with its top left corner at (x, y): a rectangle for each run of squares of one color.
function stamp(g, sprite, turn, x, y, side, colors) {
  const n = sprite.length
  for (let row = 0; row < turn.high; row++) {
    let from = 0
    let last = '.'
    for (let col = 0; col <= turn.wide; col++) {
      let here = '.'
      if (col < turn.wide) {
        // (Seen from the side fewer columns show, picked evenly.)
        let r = Math.floor(((2 * row + 1) * n) / (2 * turn.high))
        let c = Math.floor(((2 * col + 1) * n) / (2 * turn.wide))
        if (turn.mirrored) c = n - 1 - c
        const quarter = turn.quarter % 4
        if (quarter === 1) [r, c] = [n - 1 - c, r]
        else if (quarter === 2) [r, c] = [n - 1 - r, n - 1 - c]
        else if (quarter === 3) [r, c] = [c, n - 1 - r]
        here = sprite[r][c]
      }
      if (here === last) continue
      if (last !== '.') {
        g.fillStyle = colors[last - 1]
        g.fillRect(x + side * from, y + side * row, side * (col - from), side)
      }
      from = col
      last = here
    }
  }
}

// Calls `draw` for each run of columns from 0 to `to` that `of` gives the same number for.
function runs(to, of, draw) {
  let start = 0
  let value = to > 0 ? of(0) : 0
  for (let col = 1; col <= to; col++) {
    const next = col < to ? of(col) : null
    if (next === value) continue
    draw(start, col, value)
    start = col
    value = next
  }
}

// ---- What falls ----

const LEAVES = [[MAPLE, 2], [LEAFLET, 0], [LAUREL, 1], [BIRCH, 1], [LEAFLET, 0], [MAPLE, 2], [LAUREL, 2], [BIRCH, 0], [LAUREL, 1]]
const FLAKES = [[FLAKE, 2], [SPECK, 0], [STAR, 1], [CROSS, 0], [SPECK, 0], [CROSS, 1], [STAR, 1], [SPECK, 1], [CROSS, 0]]

// Where the piece numbered `i` is now, and how it is held. `fallen` is how far something falling one
// point a second has come, in heights of the window.
function piece(i, kind, width, height, clock, fallen) {
  const leaf = kind === 'fall'
  const [sprite, near] = (leaf ? LEAVES : FLAKES)[i % 9]
  const speed = (leaf ? [21, 29, 38] : [14, 22, 32])[near] * (0.84 + 0.32 * random(i, 1))
  // How many times it has fallen, and how far it is on its way down now. (The pieces start spread
  // evenly over the window; each fall is in another place than the one before.)
  const way = i * 0.569840291 + fallen * speed
  const fall = Math.floor(way)
  const lane = (i * 0.754877666 + fall * 0.618033989) % 1
  // It sways from side to side.
  const wide = leaf ? 15 + 15 * random(i, 2) : 4 + 7 * random(i, 2)
  const seconds = leaf ? 4.2 + 2.6 * random(i, 3) : 5 + 4 * random(i, 3)
  const swing = clock / seconds + random(i, 4)
  const angle = (swing % 1) * Math.PI * 2
  let x = lane * width + wide * Math.sin(angle)
  let y = (way - fall) * (height + 2 * MARGIN) - MARGIN
  // (And all of it drifts a little with the air, what is near more than what is far.)
  x += (3 + 3 * near) * Math.sin(clock * 0.23 + y * 0.006)
  const turn = flat(sprite)
  if (leaf) {
    y += 5 * Math.sin(2 * angle)
    // A leaf turns over at each end of a swing: seen whole for half of it, from its edge only at the
    // two ends, and its other side on the way back. At every other end it also comes round a quarter.
    const n = sprite.length
    const step = Math.floor((swing % 1) * 12 + 0.5) % 12
    turn.wide = [n, n, n - 2, 3, n - 2, n][step % 6]
    turn.mirrored = step >= 4 && step < 10
    turn.quarter = Math.floor(random(i + Math.imul(fall, 977), 5) * 4) + Math.floor(swing + 0.75)
  }
  return { x, y, sprite, turn, near, color: Math.floor(random(i, 6) * LEAF_COLORS.length) }
}

// How clearly a piece is seen, by how near it is: soft enough to read a text over it.
function clearness(kind, near, light) {
  if (kind === 'fall') return (light ? [0.62, 0.8, 0.94] : [0.46, 0.66, 0.86])[near]
  return (light ? [0.62, 0.8, 0.95] : [0.38, 0.54, 0.74])[near]
}

// How far `x` is from the texts lying in `texts`: 0 at them, 1 from some way beside them on.
function beside(texts, x) {
  if (!texts) return 1
  return Math.min(Math.max(Math.max(texts[0] - x, x - texts[1]) / 50, 0), 1)
}

// What lies behind the page: the pieces falling (not when nothing may move) and what has come down
// along the window's lower edge. Where texts lie right on the page the pieces are much fainter and
// nothing has come down.
export function drawSky(g, { kind, width, height, clock, fallen, falls, light, bg, side, snap, falling, lying }) {
  if (falls) {
    // (Leaves are bigger than flakes, so there are fewer of them.)
    const count = Math.min(Math.floor((width * height) / (kind === 'fall' ? 20000 : 17000)), MOST)
    for (let i = 0; i < count; i++) {
      const p = piece(i, kind, width, height, clock, fallen)
      const alpha = clearness(kind, p.near, light) * (0.4 + 0.6 * beside(falling, p.x))
      const colors = kind === 'fall' ? LEAF_COLORS[p.color].map((c) => rgba(c, alpha)) : light ? FLAKES_LIGHT.map((c) => rgba(c, alpha)) : snow(false, alpha)
      stamp(g, p.sprite, p.turn, snap(p.x - (side * p.turn.wide) / 2), snap(p.y - (side * p.turn.high) / 2), side, colors)
    }
  }
  foot(g, kind, width, height, side, lying, light, bg)
}

// A low drift of snow, or heaps of leaves with bare ground between them.
function foot(g, kind, width, height, side, texts, light, bg) {
  const columns = Math.ceil(width / side)
  if (kind === 'fall') {
    // (Not see-through but nearer the background's color: they lie on each other.)
    const clear = light ? 0.88 : 0.7
    const paint = (c) => rgba(c.map((v, i) => Math.round(bg[i] + (v - bg[i]) * clear)))
    // The ones on top of a heap first: they lie behind.
    for (const row of [1, 0]) {
      for (let place = 0; place <= columns / 6; place++) {
        const n = 2 * place + row
        const x = side * (place * 6 + Math.floor(random(n, 13) * 4))
        if (wander(place / 7, 11) > [0.5, 0.68][row] && random(n, 12) > 0.2 && beside(texts, x) >= 1) {
          lie(g, x, height - side * 2 * row, 1000 + n, side, paint)
        }
      }
    }
    return
  }
  const colors = snow(light, light ? 0.8 : 0.42)
  const high = (col) => Math.round((0.7 + 2.5 * wander(col / 26, 21) + 1.2 * wander(col / 7, 22)) * beside(texts, side * col))
  runs(columns, high, (a, b, h) => {
    if (h > 0) {
      g.fillStyle = colors[0]
      g.fillRect(side * a, height - side * h, side * (b - a), side)
    }
    if (h > 1) {
      g.fillStyle = colors[1]
      g.fillRect(side * a, height - side * (h - 1), side * (b - a), side * (h - 1))
    }
  })
}

// A leaf that has come down: which one, its color and the way it lies are for `n` to say. (x, y) is
// the lower left corner of where it lies, and `paint` makes the color to draw out of a leaf's own.
function lie(g, x, y, n, side, paint) {
  const sprite = LYING[Math.floor(random(n, 14) * LYING.length)]
  const turn = { ...flat(sprite), mirrored: random(n, 15) > 0.5 }
  const colors = LEAF_COLORS[Math.floor(random(n, 16) * LEAF_COLORS.length)]
  stamp(g, sprite, turn, x, y - side * sprite.length, side, colors.map(paint))
}

// ---- What lies on things and hangs from them ----

// Snow lying on the upper edge of something `width` wide, which is at `edge` in the canvas, and
// hanging over it a little, uneven as on the side of a snowy block. It thins out at both ends.
function cap(g, width, edge, side, seed, colors) {
  const columns = Math.floor(width / side)
  // How many squares it reaches above the edge and below it, as one number.
  const reach = (col) => {
    const end = Math.min(col, columns - 1 - col)
    const up = Math.min(Math.round(1 + 1.7 * wander(col / 11, seed)), end)
    const down = Math.min(Math.round(0.6 + 3 * wander(col / 3.3, seed + 1)), end)
    return 16 * up + down
  }
  runs(columns, reach, (a, b, both) => {
    const up = both >> 4
    const down = both & 15
    const row = (from, to, color) => {
      if (to <= from) return
      g.fillStyle = color
      g.fillRect(side * a, edge + side * from, side * (b - a), side * (to - from))
    }
    // Lit on top, and the last square of what hangs down in its own shadow.
    const lit = Math.min(1 - up, down)
    const shadow = down > 1 ? down - 1 : down
    row(-up, lit, colors[0])
    row(lit, shadow, colors[1])
    row(Math.max(shadow, lit), down, colors[2])
  })
}

// The season on a card `width` wide, numbered `n` so that no two are alike: snow on its upper edge,
// or a few leaves that have come down on it. The edge is 7 squares down in the canvas.
export function drawCard(g, { kind, width, n, light, side, snap }) {
  const edge = 7 * side
  if (kind !== 'fall') {
    g.translate(4, 0)
    cap(g, width - 8, edge, side, 31 + 7 * n, snow(light, 1))
    return
  }
  for (let i = 0; i < 3; i++) {
    const seed = 100 * (n + 1) + i
    // (One in each third of the edge, so they do not lie on each other.)
    const third = width / 3
    lie(g, snap(8 + third * i + (third - 30) * random(seed, 41)), edge + 1, seed, side, (c) => rgba(c))
  }
}

// What the logo wears: a hat in December, snow in the winter, a leaf in the fall. The logo is `size`
// wide and high, 2 squares from the canvas's left and 8 from its top.
export function drawLogo(g, { kind, size, light, side }) {
  const left = 2 * side
  const top = 8 * side
  if (kind === 'winter') {
    g.translate(left, 0)
    cap(g, size, top, side, 5, snow(light, 1))
  } else if (kind === 'festive') {
    const colors = [[0xe0, 0x46, 0x40], [0xae, 0x2c, 0x2e], light ? [0xd6, 0xe2, 0xf0] : [0xff, 0xff, 0xff]]
    stamp(g, HAT, flat(HAT), left - side, top - 7 * side, side, colors.map((c) => rgba(c)))
  } else if (kind === 'fall') {
    stamp(g, LEAFLET, flat(LEAFLET), left + size - 3 * side, top - 2 * side, side, LEAF_COLORS[0].map((c) => rgba(c)))
  }
}

// December's string of lights, hung from the window's upper edge between `left` and `right`.
export function drawLights(g, { left, right, clock, moves, light, side, snap }) {
  const span = right - left
  if (span < 96) return
  const bows = Math.max(Math.round(span / 96), 1)
  const bow = span / bows
  // How low the string is at a place along it.
  const hangs = (x) => {
    const t = (x / bow) % 1
    return 4 * 7 * t * (1 - t)
  }
  const wire = rgba(light ? [0x5e, 0x82, 0x6c] : [0x3e, 0x62, 0x50])
  g.fillStyle = wire
  runs(
    Math.floor(span / side),
    (col) => Math.round(hangs(side * (col + 0.5)) / side),
    (a, b, low) => g.fillRect(snap(left) + side * a, side * low, side * (b - a), side),
  )
  for (let i = 0; i < bows * 3; i++) {
    const x = (bow * (i + 0.5)) / 3
    // Each brightens and dims slowly in its own time (all lit when nothing moves).
    let lit = 0.8
    if (moves) {
      const turns = clock / (3.4 + 2.4 * random(i, 51)) + random(i, 52)
      lit = 0.5 + 0.5 * Math.sin((turns % 1) * Math.PI * 2)
    }
    const color = LIGHT_COLORS[i % LIGHT_COLORS.length]
    const mx = snap(left + x)
    const my = snap(hangs(x) + side)
    // Its glow, softer towards the edge.
    g.fillStyle = rgba(color, 0.055 * lit)
    for (const [w, h] of [[11, 5], [9, 9], [5, 11], [7, 7]]) g.fillRect(mx - (side * w) / 2, my + side * (2.5 - h / 2), side * w, side * h)
    const least = light ? 0.78 : 0.58
    const body = color.map((v) => Math.floor(v * (least + (1 - least) * lit)))
    const glint = body.map((v) => Math.floor(v + (255 - v) * (0.25 + 0.45 * lit)))
    stamp(g, BULB, flat(BULB), mx - 2.5 * side, my, side, [rgba(body), rgba(glint), wire])
  }
}
