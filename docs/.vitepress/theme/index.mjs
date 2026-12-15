import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Downloads from './Downloads.vue'
import Slideshow from './Slideshow.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // The home page has the download buttons under its title and the screenshots beside it.
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'home-hero-actions-after': () => h(Downloads),
      'home-hero-image': () => h(Slideshow),
    }),
  enhanceApp({ app }) {
    app.component('Downloads', Downloads)
  },
}
