import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vReveal } from './composables/useReveal'
import { vParallax } from './composables/useParallax'
import 'lenis/dist/lenis.css'
import './styles/main.css'

createApp(App).use(router).directive('reveal', vReveal).directive('parallax', vParallax).mount('#app')
