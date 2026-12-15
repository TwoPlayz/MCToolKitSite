import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import Downloads from './Downloads.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  // The download buttons sit under the home page's title.
  Layout: () => h(DefaultTheme.Layout, null, { 'home-hero-actions-after': () => h(Downloads) }),
  enhanceApp({ app }) {
    app.component('Downloads', Downloads)
  },
}
