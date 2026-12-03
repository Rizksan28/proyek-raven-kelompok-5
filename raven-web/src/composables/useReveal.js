// v-reveal: elemen muncul pelan saat masuk layar. Contoh: <h2 v-reveal> atau v-reveal="{ delay: 120 }"
const io = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
  }
}, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })

export const vReveal = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value?.delay) el.style.transitionDelay = `${binding.value.delay}ms`
    if (io) io.observe(el); else el.classList.add('is-in')
  },
  unmounted(el) { io?.unobserve(el) },
}
