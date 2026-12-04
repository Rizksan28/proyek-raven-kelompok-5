import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import { vReveal } from '@/shared/composables/useReveal.js'
import { vParallax } from '@/shared/composables/useParallax.js'
import { t, L } from '@/shared/composables/useLang.js'
import 'lenis/dist/lenis.css'
import './styles/main.css'

const app = createApp(App)
// $t('indonesia', 'english') atau $t(objek {id,en}) di template.
app.config.globalProperties.$t = (a, b) => (b === undefined ? t(a) : t(L(a, b)))
app.use(router)
  .directive('reveal', vReveal)
  .directive('parallax', vParallax)
  .mount('#app')
