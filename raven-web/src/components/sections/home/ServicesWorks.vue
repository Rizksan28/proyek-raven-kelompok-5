<script setup>
// Dua kolom: daftar layanan di kiri, karya terpilih di kanan.
import { services } from '../../../data/services'
import { projects } from '../../../data/projects'
import Eyebrow from '../../ui/Eyebrow.vue'
import BaseButton from '../../ui/BaseButton.vue'
</script>

<template>
  <section class="container-page section grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
    <div>
      <Eyebrow v-reveal>{{ $t('Layanan kami', 'Our services') }}</Eyebrow>
      <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">{{ $t('Dari analisis sampai rilis, satu tim.', 'From analysis to launch, one team.') }}</h2>
      <ul class="mt-10 border-t border-line">
        <li v-for="(s, i) in services" :key="s.id" v-reveal="{ delay: i * 50 }" class="group flex items-center justify-between gap-4 border-b border-line py-5">
          <div class="flex items-baseline gap-5">
            <span class="wide text-[11px] text-brand">0{{ i + 1 }}</span>
            <h3 class="text-lg font-bold tracking-tight transition-colors group-hover:text-brand">{{ $t(s.title) }}</h3>
          </div>
          <span class="text-brand transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
        </li>
      </ul>
      <div v-reveal class="mt-8"><BaseButton to="/services" variant="secondary" arrow>{{ $t('Semua layanan', 'All services') }}</BaseButton></div>
    </div>

    <div>
      <Eyebrow v-reveal>{{ $t('Karya terpilih', 'Selected works') }}</Eyebrow>
      <div class="mt-6 grid gap-5 sm:grid-cols-2">
        <RouterLink v-for="(p, i) in projects" :key="p.slug" v-reveal="{ delay: i * 100 }" :to="`/work/${p.slug}`" class="group block overflow-hidden rounded-2xl bg-soft">
          <div class="aspect-[16/10] overflow-hidden">
            <img :src="p.cover" :alt="`${$t('Tampilan proyek', 'Project preview')} ${p.name}`" loading="lazy" class="h-full w-full object-cover" />
          </div>
          <div class="p-5">
            <p class="wide text-[10px] text-muted">{{ $t(p.sector) }}</p>
            <h3 class="mt-1 text-2xl font-extrabold tracking-tight">{{ p.name }}</h3>
            <p class="mt-2 line-clamp-2 text-sm text-muted">{{ $t(p.summary) }}</p>
          </div>
        </RouterLink>
        <RouterLink v-reveal="{ delay: 200 }" to="/contact" class="flex min-h-[200px] flex-col justify-between rounded-2xl bg-brand p-6 text-white transition-colors hover:bg-brand-dark ">
          <p class="wide text-[10px] text-sky">{{ $t('Proyek Anda', 'Your project') }}</p>
          <p class="display text-3xl">{{ $t('Proyek Anda bisa jadi yang berikutnya', 'Your project could be next') }} <span aria-hidden="true">↗</span></p>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
