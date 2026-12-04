<script setup>
// Garis progres scroll di tepi atas layar.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const bar = ref(null)
function update() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
  if (bar.value) bar.value.style.transform = `scaleX(${p})`
}
onMounted(() => { window.addEventListener('scroll', update, { passive: true }); update() })
onBeforeUnmount(() => window.removeEventListener('scroll', update))
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
    <div ref="bar" class="h-full origin-left bg-brand" style="transform: scaleX(0)"></div>
  </div>
</template>
