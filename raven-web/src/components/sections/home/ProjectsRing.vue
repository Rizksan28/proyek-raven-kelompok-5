<script setup>
// Karusel melingkar 3D untuk karya terpilih: tarik, geser, atau pakai panah untuk memutar.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { projects } from '../../../data/projects'
import BaseButton from '../../ui/BaseButton.vue'

const router = useRouter()
const n = projects.length
const step = 360 / n

const pos = ref(0) // posisi dalam satuan kartu (boleh pecahan saat bergerak)
let target = 0
const stageW = ref(1000)
const dragging = ref(false)
const paused = ref(false)
const visible = ref(false)
const stage = ref(null)

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const cardW = computed(() => Math.min(Math.max(stageW.value * 0.5, 250), 520))
const radius = computed(() => stageW.value * 0.4)
const stageH = computed(() => cardW.value * 0.625 + 70)
const active = computed(() => ((Math.round(pos.value) % n) + n) % n)

const clamp = (v, a, b) => Math.min(Math.max(v, a), b)

// Gaya tiap kartu: ditaruh di lingkaran, makin ke belakang makin kecil dan pudar.
function cardStyle(i) {
  const th = (i - pos.value) * step
  const rad = (th * Math.PI) / 180
  const x = radius.value * Math.sin(rad)
  const z = radius.value * (Math.cos(rad) - 1)
  const c = Math.cos(rad)
  const scale = 0.8 + 0.2 * ((1 + c) / 2)
  const opacity = clamp(0.55 + (c + 0.5) * 1.1, 0, 1)
  return {
    width: cardW.value + 'px',
    transform: `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-th * 0.28}deg) scale(${scale})`,
    opacity,
    zIndex: Math.round(c * 100) + 100,
    pointerEvents: opacity < 0.05 ? 'none' : 'auto',
  }
}

let raf = 0
function tick() {
  if (!dragging.value) {
    const d = target - pos.value
    if (reduced) pos.value = target
    else if (Math.abs(d) > 0.0008) pos.value += d * 0.11
    else pos.value = target
  }
  raf = requestAnimationFrame(tick)
}

const go = (d) => { target = Math.round(target) + d }
const goTo = (i) => {
  let d = i - pos.value
  d = ((((d + n / 2) % n) + n) % n) - n / 2
  target = Math.round(pos.value) + Math.round(d)
}

// Tarik dengan mouse atau sentuhan.
let startX = 0, startPos = 0, moved = 0
function down(e) {
  dragging.value = true
  startX = e.clientX; startPos = pos.value; moved = 0
  stage.value.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!dragging.value) return
  const dx = e.clientX - startX
  moved = Math.max(moved, Math.abs(dx))
  pos.value = startPos - dx / (cardW.value * 0.75)
  target = pos.value
}
function up() {
  if (!dragging.value) return
  dragging.value = false
  target = Math.round(pos.value)
}
function clickCard(i, e) {
  if (moved > 6) { e.preventDefault(); return }
  if (i === active.value) return // biarkan link bekerja
  e.preventDefault()
  goTo(i)
}

// Geser horizontal di trackpad.
let wheelTimer
function wheel(e) {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
  e.preventDefault()
  pos.value += e.deltaX / (cardW.value * 1.6)
  target = pos.value
  clearTimeout(wheelTimer)
  wheelTimer = setTimeout(() => { target = Math.round(pos.value) }, 140)
}
function key(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
}

let ro, io, timer
onMounted(() => {
  stageW.value = stage.value.clientWidth
  ro = new ResizeObserver(() => { stageW.value = stage.value.clientWidth })
  ro.observe(stage.value)
  io = new IntersectionObserver(([en]) => { visible.value = en.isIntersecting }, { threshold: 0.35 })
  io.observe(stage.value)
  stage.value.addEventListener('wheel', wheel, { passive: false })
  raf = requestAnimationFrame(tick)
  if (!reduced) timer = setInterval(() => { if (visible.value && !paused.value && !dragging.value) go(1) }, 5200)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(wheelTimer)
  ro?.disconnect(); io?.disconnect()
  stage.value?.removeEventListener('wheel', wheel)
})
</script>

<template>
  <div @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div
      ref="stage"
      class="relative mx-auto w-full cursor-grab select-none overflow-hidden active:cursor-grabbing"
      :style="{ height: stageH + 'px', perspective: '1500px', touchAction: 'pan-y' }"
      tabindex="0" role="group" :aria-label="$t('Karya terpilih, gunakan panah kiri dan kanan untuk memutar', 'Selected works, use the left and right arrows to rotate')"
      @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @keydown="key"
    >
      <div class="absolute inset-0" style="transform-style: preserve-3d">
        <a
          v-for="(p, i) in projects" :key="p.slug"
          :href="`/work/${p.slug}`" draggable="false"
          class="absolute left-1/2 top-1/2 block"
          :style="cardStyle(i)"
          :aria-current="i === active ? 'true' : undefined"
          @click="clickCard(i, $event); if (i === active && moved <= 6) { $event.preventDefault(); router.push(`/work/${p.slug}`) }"
        >
          <div class="aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_18px_36px_-22px_rgba(10,20,80,0.3)]">
            <img :src="p.cover" :alt="`${$t('Tampilan proyek', 'Project preview')} ${p.name}`" draggable="false" class="h-full w-full object-cover" />
          </div>
        </a>
      </div>
    </div>

    <!-- Info proyek yang sedang di depan -->
    <div class="mx-auto mt-10 max-w-2xl text-center sm:mt-14">
      <Transition name="fade" mode="out-in">
        <div :key="active">
          <p class="wide text-[11px] text-brand">{{ $t(projects[active].sector) }} · {{ $t(projects[active].type) }}</p>
          <h3 class="display mt-3 text-[clamp(2rem,4vw,3rem)]">{{ projects[active].name }}</h3>
          <p class="mx-auto mt-4 max-w-xl leading-relaxed text-muted">{{ $t(projects[active].summary) }}</p>
          <p v-if="projects[active].result" class="mt-3 text-sm font-semibold">{{ $t(projects[active].result) }}</p>
          <div class="mt-7"><BaseButton :to="`/work/${projects[active].slug}`" arrow>{{ $t('Lihat detail', 'View details') }}</BaseButton></div>
        </div>
      </Transition>
    </div>

    <!-- Kontrol -->
    <div class="mt-10 flex items-center justify-center gap-5">
      <button type="button" class="grid h-11 w-11 place-items-center rounded-full border border-ink/70 transition-colors hover:bg-ink hover:text-white" :aria-label="$t('Sebelumnya', 'Previous')" @click="go(-1)">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <div class="flex items-center gap-2" role="tablist">
        <button v-for="(p, i) in projects" :key="p.slug" type="button" role="tab" :aria-selected="i === active" :aria-label="p.name"
          class="h-2 rounded-full transition-all duration-300" :class="i === active ? 'w-8 bg-brand' : 'w-2 bg-ink/25 hover:bg-ink/50'" @click="goTo(i)"></button>
      </div>
      <button type="button" class="grid h-11 w-11 place-items-center rounded-full border border-ink/70 transition-colors hover:bg-ink hover:text-white" :aria-label="$t('Berikutnya', 'Next')" @click="go(1)">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
    <p class="mt-4 text-center text-xs text-muted">{{ $t('Tarik atau geser untuk memutar', 'Drag or swipe to rotate') }}</p>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>
