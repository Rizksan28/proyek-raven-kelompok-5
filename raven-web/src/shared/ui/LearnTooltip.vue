<script setup>
// Tooltip global. Satu listener di document mencari elemen terdekat dengan data-learn.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { learn } from '@/shared/data/learn.data.js'
import { learnOn } from '@/shared/composables/useLearn.js'

const key = ref(null)
const pos = ref({ x: 0, y: 0 })
const W = 320
const entry = computed(() => (learnOn.value && key.value ? learn[key.value] : null))

function place(x, y) {
  const left = Math.min(Math.max(12, x + 16), window.innerWidth - W - 12)
  const below = y + 24 + 190 < window.innerHeight
  pos.value = { x: left, y: below ? y + 24 : Math.max(12, y - 190) }
}
function find(target) {
  const el = target instanceof Element ? target.closest('[data-learn]') : null
  return el ? el.dataset.learn : null
}
function over(ev) { key.value = find(ev.target); if (key.value) place(ev.clientX, ev.clientY) }
function move(ev) { if (key.value) place(ev.clientX, ev.clientY) }
function focus(ev) {
  key.value = find(ev.target)
  if (key.value) { const r = ev.target.getBoundingClientRect(); place(r.left, r.bottom - 24) }
}
function clear() { key.value = null }

onMounted(() => {
  document.addEventListener('pointerover', over)
  document.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('focusin', focus)
  document.addEventListener('focusout', clear)
  document.addEventListener('scroll', clear, { passive: true })
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerover', over)
  document.removeEventListener('pointermove', move)
  document.removeEventListener('focusin', focus)
  document.removeEventListener('focusout', clear)
  document.removeEventListener('scroll', clear)
})
</script>

<template>
  <div v-if="entry" role="tooltip" class="pointer-events-none fixed z-[100] rounded-xl bg-navy p-4 text-white shadow-2xl" :style="{ left: pos.x + 'px', top: pos.y + 'px', width: W + 'px' }">
    <p class="text-sm font-bold">{{ entry.name }}</p>
    <p class="mt-0.5 break-all font-mono text-[11px] text-sky">{{ entry.file }}</p>
    <ul class="mt-2.5 flex flex-wrap gap-1.5">
      <li v-for="c in entry.concepts" :key="c" class="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold">{{ c }}</li>
    </ul>
    <p class="mt-2.5 text-[13px] leading-relaxed text-white/85">{{ $t(entry.text) }}</p>
  </div>
</template>
