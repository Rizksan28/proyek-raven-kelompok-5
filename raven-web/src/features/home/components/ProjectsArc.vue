<script setup>
// Roda karya melingkar: potongan lingkaran berisi proyek, diputar dengan tarik, geser, atau panah.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { content } from '@/shared/composables/useContent.js'

const router = useRouter()
// Jumlah karya dibaca saat roda dibuat. Perubahan dari admin terlihat saat beranda dibuka lagi.
const projects = content.projects
const n = projects.length
const reps = Math.ceil(9 / n)
const S = n * reps // jumlah potongan di roda (proyek diulang supaya roda penuh)
const STEP = 360 / S
const GAP = 0.9 // celah antar potongan, derajat
const half = STEP / 2 - GAP

// Geometri roda dalam satuan viewBox.
const CX = 600, CY = -70, R_IN = 255, R_OUT = 530, VB_H = 480
const rad = (d) => (d * Math.PI) / 180
const pt = (r, a) => `${(CX + r * Math.cos(rad(a))).toFixed(2)} ${(CY + r * Math.sin(rad(a))).toFixed(2)}`
const a1 = 90 - half, a2 = 90 + half
const wedge = `M ${pt(R_OUT, a1)} A ${R_OUT} ${R_OUT} 0 0 1 ${pt(R_OUT, a2)} L ${pt(R_IN, a2)} A ${R_IN} ${R_IN} 0 0 0 ${pt(R_IN, a1)} Z`
const img = {
  x: CX - R_OUT * Math.sin(rad(half)),
  y: CY + R_IN,
  w: 2 * R_OUT * Math.sin(rad(half)),
  h: R_OUT - R_IN,
}

const pos = ref(0)
let target = 0
const stage = ref(null)
const stageW = ref(1100)
const dragging = ref(false)
const paused = ref(false)
const visible = ref(false)

const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const vbW = computed(() => (stageW.value < 700 ? 540 : 1200))
const scale = computed(() => stageW.value / vbW.value)
const stageH = computed(() => VB_H * scale.value)
const viewBox = computed(() => `${600 - vbW.value / 2} 0 ${vbW.value} ${VB_H}`)
const activeSlot = computed(() => ((Math.round(pos.value) % S) + S) % S)
const active = computed(() => activeSlot.value % n)

function wrap(d) { return ((((d + S / 2) % S) + S) % S) - S / 2 }
function segStyle(i) {
  const d = wrap(i - pos.value)
  const ad = Math.abs(d)
  return {
    transform: `rotate(${(-d * STEP).toFixed(3)}deg)`,
    transformOrigin: `${CX}px ${CY}px`,
    opacity: ad > 3.2 ? 0 : 1 - Math.min(ad, 1) * 0.55,
  }
}

let raf = 0
function tick() {
  if (!dragging.value) {
    const d = target - pos.value
    if (reduced) pos.value = target
    else if (Math.abs(d) > 0.0008) pos.value += d * 0.12
    else pos.value = target
  }
  raf = requestAnimationFrame(tick)
}
const go = (d) => { target = Math.round(target) + d }
const goTo = (slot) => { target = Math.round(pos.value) + Math.round(wrap(slot - pos.value)) }
const goProject = (pi) => { // lompat ke slot terdekat milik proyek ini
  let best = 0, bd = 1e9
  for (let k = 0; k < S; k++) if (k % n === pi) { const d = Math.abs(wrap(k - pos.value)); if (d < bd) { bd = d; best = k } }
  goTo(best)
}

let startX = 0, startPos = 0, moved = 0
const pxPerSlot = () => R_OUT * rad(STEP) * scale.value
function down(e) {
  dragging.value = true; startX = e.clientX; startPos = pos.value; moved = 0
  stage.value.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!dragging.value) return
  const dx = e.clientX - startX
  moved = Math.max(moved, Math.abs(dx))
  pos.value = startPos - dx / pxPerSlot()
  target = pos.value
}
function up() {
  if (!dragging.value) return
  dragging.value = false
  target = Math.round(pos.value)
}
function clickSeg(i) {
  if (moved > 6) return
  if (i === activeSlot.value) router.push(`/work/${projects[i % n].slug}`)
  else goTo(i)
}

let wheelTimer
function wheel(e) {
  const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0
  if (!dx) return
  e.preventDefault()
  pos.value += dx / (pxPerSlot() * 1.4)
  target = pos.value
  clearTimeout(wheelTimer)
  wheelTimer = setTimeout(() => { target = Math.round(pos.value) }, 140)
}
function key(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  if (e.key === 'Enter') router.push(`/work/${projects[active.value].slug}`)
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
  <div data-learn="arc" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div
      ref="stage"
      class="relative mx-auto w-full cursor-grab select-none overflow-hidden rounded-3xl bg-navy active:cursor-grabbing"
      :style="{ height: stageH + 'px', touchAction: 'pan-y', containerType: 'inline-size' }"
      tabindex="0" role="group"
      :aria-label="$t('Karya terpilih, gunakan panah kiri dan kanan untuk memutar roda', 'Selected works, use the left and right arrows to turn the wheel')"
      @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up" @keydown="key"
    >
      <svg class="absolute inset-0 h-full w-full" :viewBox="viewBox" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <defs><clipPath id="arc-wedge"><path :d="wedge" /></clipPath></defs>
        <g v-for="i in S" :key="i" :style="segStyle(i - 1)" class="cursor-pointer" @click="clickSeg(i - 1)">
          <g clip-path="url(#arc-wedge)">
            <image :href="projects[(i - 1) % n].cover" :x="img.x" :y="img.y" :width="img.w" :height="img.h" preserveAspectRatio="xMidYMid slice" />
          </g>
        </g>
      </svg>

      <!-- Info proyek di tengah lubang roda -->
      <div class="pointer-events-none absolute left-1/2 top-0 w-[58%] -translate-x-1/2 text-center text-white" style="padding-top: 3.5cqw">
        <Transition name="fade" mode="out-in">
          <div :key="active">
            <p class="wide whitespace-nowrap" style="font-size: clamp(8px, 1.1cqw, 12px); color: #8fa3ff">{{ $t(projects[active].sector) }} · {{ $t(projects[active].type) }}</p>
            <h3 class="display" style="font-size: clamp(1.25rem, 4.2cqw, 2.6rem); margin-top: 0.4em">{{ projects[active].name }}</h3>
            <RouterLink
              :to="`/work/${projects[active].slug}`"
              class="pointer-events-auto mt-3 inline-block rounded-full border border-white/70 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-ink sm:text-[11px]"
              @pointerdown.stop
            >{{ $t('Lihat proyek', 'View project') }}</RouterLink>
          </div>
        </Transition>
      </div>

      <button type="button" class="absolute left-3 top-[52%] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white hover:text-ink sm:left-5" :aria-label="$t('Sebelumnya', 'Previous')" @pointerdown.stop @click="go(-1)">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" class="absolute right-3 top-[52%] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white hover:text-ink sm:right-5" :aria-label="$t('Berikutnya', 'Next')" @pointerdown.stop @click="go(1)">
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>

    <div class="mt-6 flex items-center justify-center gap-2" role="tablist">
      <button v-for="(p, i) in projects" :key="p.slug" type="button" role="tab" :aria-selected="i === active" :aria-label="p.name"
        class="h-2 rounded-full transition-all duration-300" :class="i === active ? 'w-8 bg-brand' : 'w-2 bg-ink/25 hover:bg-ink/50'" @click="goProject(i)"></button>
    </div>
    <p class="mt-3 text-center text-xs text-muted">{{ $t('Tarik atau geser kiri dan kanan untuk memutar', 'Drag or swipe left and right to turn the wheel') }}</p>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>
