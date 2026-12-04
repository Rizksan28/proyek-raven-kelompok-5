// v-parallax: elemen bergeser sedikit berbeda dari scroll halaman.
// Contoh: <div v-parallax="0.1">. Angka positif = bergerak lebih lambat, negatif = lebih cepat.
const items = new Set()
let ticking = false

function update() {
  ticking = false
  const mid = window.innerHeight / 2
  items.forEach(({ el, speed }) => {
    const r = el.parentElement.getBoundingClientRect()
    if (r.bottom < -200 || r.top > window.innerHeight + 200) return
    const max = r.height * 0.065
    const y = Math.max(-max, Math.min(max, ((r.top + r.height / 2) - mid) * speed * -1))
    el.style.transform = `translate3d(0, ${y}px, 0)`
  })
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update) } }

export const vParallax = {
  mounted(el, binding) {
    const speed = Number(binding.value ?? 0.1)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.style.willChange = 'transform'
    const item = { el, speed }
    el._px = item
    if (!items.size) { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll) }
    items.add(item)
    update()
  },
  unmounted(el) {
    items.delete(el._px)
    if (!items.size) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  },
}
