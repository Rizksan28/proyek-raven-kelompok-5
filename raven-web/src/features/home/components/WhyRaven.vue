<script setup>
// Judul menempel di kiri, poin di kanan berganti saat di-scroll.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { reasons } from '@/features/home/home.data.js'
import Eyebrow from '@/shared/ui/Eyebrow.vue'

const active = ref(0)
const items = ref([])
let io

onMounted(() => {
  io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) active.value = Number(e.target.dataset.i)
  }, { rootMargin: '-45% 0px -45% 0px' })
  items.value.forEach((el) => el && io.observe(el))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section data-learn="why" class="bg-soft">
    <div class="container-page section grid gap-8 md:grid-cols-2 md:gap-16">
      <div>
        <div class="md:sticky md:top-[26vh]">
          <Eyebrow>{{ $t('Kenapa Raven', 'Why Raven') }}</Eyebrow>
          <h2 class="display mt-6 text-[clamp(2.5rem,6vw,4.75rem)]">{{ $t('Kenapa memilih', 'Why choose') }} <span class="text-brand">Raven</span>?</h2>
          <p class="lead mt-6 max-w-md">{{ $t('Raven adalah digital agency yang membangun website dan platform untuk perusahaan. Ini yang membedakan cara kami bekerja.', 'Raven is a digital agency that builds websites and platforms for companies. This is what sets our way of working apart.') }}</p>
        </div>
      </div>
      <div>
        <div
          v-for="(r, i) in reasons" :key="r.title.en" :ref="(el) => (items[i] = el)" :data-i="i"
          class="flex min-h-[50vh] flex-col justify-center py-10 transition-opacity duration-500"
          :class="active === i ? 'opacity-100' : 'opacity-20'"
        >
          <span class="display text-6xl text-brand">0{{ i + 1 }}</span>
          <h3 class="display mt-4 text-[clamp(1.75rem,3vw,2.5rem)]">{{ $t(r.title) }}</h3>
          <p class="mt-4 max-w-lg text-lg leading-relaxed text-muted">{{ $t(r.text) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
