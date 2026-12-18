<script setup>
import { computed, onMounted, ref } from 'vue'

const REPO = 'TwoPlayz/MCToolKit'
const DISCORD = 'https://discord.gg/wC6zC93fTS'
const LATEST = `https://github.com/${REPO}/releases/latest`

// The builds a release carries (see the app's build workflow). `match` finds each one's file.
const BUILDS = [
  { id: 'windows-x64', label: 'Windows 64-bit', note: 'Windows 10 and 11, most PCs', match: /windows-x64\.zip$/i },
  { id: 'win32-x86', label: 'Windows 32-bit', note: 'older PCs that cannot run the 64-bit build', match: /win32-x86\.zip$/i },
  { id: 'linux-x64', label: 'Linux 64-bit', note: 'needs GTK 3', match: /linux-x64\.tar\.gz$/i },
  { id: 'macos-arm64', label: 'macOS (Apple silicon)', note: 'M1 and newer', match: /macos-arm64\.tar\.gz$/i },
  { id: 'macos-x64', label: 'macOS (Intel)', note: 'older Macs', match: /macos-x64\.tar\.gz$/i },
]

// Without JavaScript, or if GitHub's API refuses (it limits anonymous callers), the button
// still goes to the latest release page.
const release = ref(null)
const guess = ref(null) // a BUILDS id, or null when the system is not one of them
const showAll = ref(false)

const files = computed(() => {
  if (!release.value) return []
  return BUILDS.map((b) => {
    const asset = release.value.assets.find((a) => b.match.test(a.name))
    return asset ? { ...b, asset } : null
  }).filter(Boolean)
})
const chosen = computed(() => files.value.find((f) => f.id === guess.value) || null)
const href = computed(() => (chosen.value ? chosen.value.asset.browser_download_url : LATEST))
const title = computed(() => (chosen.value ? `Download for ${chosen.value.label}` : 'Download from GitHub'))
const detail = computed(() => {
  if (!release.value) return ''
  const date = new Date(release.value.published_at).toLocaleDateString(undefined, { dateStyle: 'medium' })
  const size = chosen.value ? ` · ${(chosen.value.asset.size / 1048576).toFixed(1)} MB` : ''
  return `${release.value.tag_name}${size} · ${date}`
})

const megabytes = (a) => `${(a.size / 1048576).toFixed(1)} MB`

// Which build this computer wants. The browser only says so much: a 32-bit or 64-bit Windows is
// read from the client hints (Chrome, Edge) or the user agent text, and an Apple silicon Mac is
// told from an Intel one by the hints or the graphics card's name; anything unsure is why the
// other downloads are one click away.
async function detect() {
  const ua = navigator.userAgent || ''
  const hints = navigator.userAgentData
  const platform = (hints?.platform || navigator.platform || '').toLowerCase()
  let high = {}
  try {
    high = (await hints?.getHighEntropyValues?.(['architecture', 'bitness'])) || {}
  } catch {
    // Not offered here: the user agent text is used.
  }
  if (/android|iphone|ipad|ipod|cros/i.test(ua)) return null
  if (platform.includes('win') || /windows/i.test(ua)) {
    if (high.architecture === 'x86' && high.bitness === '32') return 'win32-x86'
    if (high.architecture) return 'windows-x64' // x86 64-bit, or Arm (which runs the 64-bit build)
    if (/win64|x64|wow64|arm64|amd64/i.test(ua)) return 'windows-x64'
    return 'win32-x86'
  }
  if (platform.includes('mac') || /mac os x|macintosh/i.test(ua)) {
    if (high.architecture === 'arm') return 'macos-arm64'
    if (high.architecture === 'x86') return 'macos-x64'
    // Safari and Firefox say "Intel" on every Mac: the graphics card tells.
    try {
      const gl = document.createElement('canvas').getContext('webgl')
      const ext = gl?.getExtension('WEBGL_debug_renderer_info')
      const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
      if (/apple m\d/i.test(renderer)) return 'macos-arm64'
      if (/intel|amd|radeon|nvidia/i.test(renderer)) return 'macos-x64'
    } catch {
      // No graphics information.
    }
    return 'macos-arm64' // (Most Macs in use now.)
  }
  if (platform.includes('linux') || /linux|x11/i.test(ua)) return 'linux-x64'
  return null
}

onMounted(async () => {
  guess.value = await detect()
  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
    if (!response.ok) return
    release.value = await response.json()
  } catch {
    // Offline or blocked: keep the release page link.
  }
})
</script>

<template>
  <div class="downloads">
    <div class="buttons">
      <a class="button github" :href="href">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.6 0 0 3.6 0 8c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.3c-2.2.5-2.7-1.1-2.7-1.1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.2-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.2 0 3.1-1.9 3.8-3.6 4 .3.3.5.7.5 1.5v2.2c0 .2.1.5.6.4C13.7 14.5 16 11.5 16 8c0-4.4-3.6-8-8-8z"/></svg>
        {{ title }}
      </a>
      <a class="button discord" :href="DISCORD">
        <svg viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" d="M20.3 1.5A19.8 19.8 0 0 0 15.4 0l-.6 1.3a18.3 18.3 0 0 0-5.5 0L8.6 0a19.7 19.7 0 0 0-4.9 1.5C.6 6.1-.3 10.6.1 15.1a19.9 19.9 0 0 0 6 3l1.3-2.1-2-1 .5-.4a14.2 14.2 0 0 0 12.2 0l.5.4-2 1 1.3 2.1a19.8 19.8 0 0 0 6-3c.5-5.2-.8-9.7-3.6-13.6zM8 12.3c-1.2 0-2.2-1.1-2.2-2.4S6.8 7.5 8 7.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4zm8 0c-1.2 0-2.2-1.1-2.2-2.4S14.8 7.5 16 7.5s2.2 1.1 2.2 2.4-1 2.4-2.2 2.4z"/></svg>
        Join the Discord
      </a>
    </div>
    <p class="detail">
      <span v-if="detail">{{ detail }} · </span>
      <button v-if="files.length" class="more" type="button" :aria-expanded="showAll" @click="showAll = !showAll">
        {{ showAll ? 'Hide other downloads' : 'Other downloads' }}
      </button>
      <span v-if="files.length"> · </span>
      <a :href="LATEST">Release notes</a>
    </p>
    <ul v-if="showAll" class="all">
      <li v-for="f in files" :key="f.id" :class="{ picked: f.id === guess }">
        <a :href="f.asset.browser_download_url">{{ f.label }}</a>
        <span class="size">{{ megabytes(f.asset) }}</span>
        <span class="note">{{ f.note }}<template v-if="f.id === guess"> · chosen for this computer</template></span>
      </li>
    </ul>
  </div>
</template>
