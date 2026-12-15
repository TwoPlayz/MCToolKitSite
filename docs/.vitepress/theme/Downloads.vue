<script setup>
import { onMounted, ref } from 'vue'

const REPO = 'TwoPlayz/MCToolKit'
const DISCORD = 'https://discord.gg/wC6zC93fTS'
const LATEST = `https://github.com/${REPO}/releases/latest`

// Without JavaScript, or if GitHub's API refuses (it limits anonymous callers), the button
// still goes to the latest release page.
const href = ref(LATEST)
const detail = ref('')

onMounted(async () => {
  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`)
    if (!response.ok) return
    const release = await response.json()
    const asset = release.assets.find((a) => /windows.*\.zip$/i.test(a.name))
    if (!asset) return
    href.value = asset.browser_download_url
    const size = (asset.size / 1048576).toFixed(1)
    const date = new Date(release.published_at).toLocaleDateString(undefined, { dateStyle: 'medium' })
    detail.value = `${release.tag_name} · Windows x64 · ${size} MB · ${date}`
  } catch {
    // Offline or blocked: keep the release page link.
  }
})
</script>

<template>
  <div class="downloads">
    <div class="buttons">
      <a class="button github" :href="href">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.6 0 0 3.6 0 8c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.3c-2.2.5-2.7-1.1-2.7-1.1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.2 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.2-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.400.1 2 .3c1.500-1 2.200-.8 2.200-.8.4 1.1.2 1.900.1 2.1.5.6.8 1.3.8 2.200 0 3.100-1.900 3.800-3.600 4 .3.300.5.700.5 1.500v2.200c0 .2.1.5.6.4C13.700 14.500 16 11.500 16 8c0-4.400-3.600-8-8-8z"/></svg>
        Download from GitHub
      </a>
      <a class="button discord" :href="DISCORD">
        <svg viewBox="0 0 24 18" aria-hidden="true"><path fill="currentColor" d="M20.3 1.5A19.8 19.8 0 0 0 15.4 0l-.6 1.3a18.3 18.3 0 0 0-5.5 0L8.6 0a19.7 19.7 0 0 0-4.9 1.5C.6 6.1-.3 10.6.1 15.1a19.9 19.9 0 0 0 6 3l1.3-2.1-2-1 .5-.4a14.2 14.2 0 0 0 12.2 0l.5.4-2 1 1.300 2.100a19.800 19.800 0 0 0 6-3c.5-5.200-.8-9.700-3.600-13.600zM8 12.300c-1.200 0-2.200-1.100-2.200-2.400S6.800 7.500 8 7.500s2.200 1.100 2.200 2.400-1 2.400-2.2 2.400zm8 0c-1.200 0-2.200-1.1-2.2-2.4S14.800 7.500 16 7.500s2.200 1.100 2.200 2.400-1 2.400-2.2 2.400z"/></svg>
        Join the Discord
      </a>
    </div>
    <p class="detail">
      <span v-if="detail">{{ detail }} · </span>
      <a :href="LATEST">Release notes</a>
    </p>
  </div>
</template>
