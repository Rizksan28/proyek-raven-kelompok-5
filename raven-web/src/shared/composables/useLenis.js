// Smooth scroll pakai Lenis. Dinyalakan sekali dari App.vue.
import Lenis from 'lenis'

let lenis = null

export function startLenis() {
  if (lenis) return
  // Pengguna yang memilih kurangi animasi tetap memakai scroll bawaan browser.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // Rasa ala lenis.dev: durasi panjang dengan easing eksponensial, jadi scroll terasa "berbobot".
  lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    wheelMultiplier: 0.95,
    smoothWheel: true,
    anchors: true,
    autoRaf: true,
  })
}

export function stopLenis() {
  lenis?.destroy()
  lenis = null
}

// Dipakai router: saat pindah halaman, lompat ke atas tanpa animasi.
export function scrollTopNow() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

// Scroll halus ke sebuah elemen (dipakai navigasi titik di beranda).
export function scrollToEl(el) {
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
