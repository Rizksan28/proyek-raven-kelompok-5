<script setup>
// Dua blok terpisah, masing-masing selebar penuh: daftar layanan, lalu karya terpilih.
import { services } from '../../../data/services'
import { projects } from '../../../data/projects'
import Eyebrow from '../../ui/Eyebrow.vue'
import BaseButton from '../../ui/BaseButton.vue'
</script>

<template>
  <!-- Layanan -->
  <section class="container-page section">
    <div class="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
      <div>
        <Eyebrow v-reveal>{{ $t('Layanan kami', 'Our services') }}</Eyebrow>
        <h2 v-reveal class="display mt-6 max-w-4xl text-balance text-[clamp(2.25rem,4.5vw,3.75rem)]">{{ $t('Dari analisis sampai rilis, satu tim.', 'From analysis to launch, one team.') }}</h2>
      </div>
      <div v-reveal><BaseButton to="/services" variant="secondary" arrow>{{ $t('Semua layanan', 'All services') }}</BaseButton></div>
    </div>

    <ul class="mt-16 border-t border-line sm:mt-20">
      <li v-for="(s, i) in services" :key="s.id" v-reveal>
        <RouterLink to="/services" class="group grid gap-3 border-b border-line py-9 sm:py-11 md:grid-cols-[5rem_1fr_1.2fr_2rem] md:items-center md:gap-10">
          <span class="wide text-[11px] text-brand">0{{ i + 1 }}</span>
          <h3 class="display text-[clamp(1.5rem,2.6vw,2.25rem)] transition-colors group-hover:text-brand">{{ $t(s.title) }}</h3>
          <p class="max-w-lg leading-relaxed text-muted">{{ $t(s.summary) }}</p>
          <span class="hidden text-xl text-brand transition-transform duration-300 group-hover:translate-x-1.5 md:block" aria-hidden="true">→</span>
        </RouterLink>
      </li>
    </ul>
  </section>

  <!-- Karya terpilih -->
  <section class="bg-soft">
    <div class="container-page section">
      <div class="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <Eyebrow v-reveal>{{ $t('Karya terpilih', 'Selected works') }}</Eyebrow>
          <h2 v-reveal class="display mt-6 max-w-4xl text-balance text-[clamp(2.25rem,4.5vw,3.75rem)]">{{ $t('Produk yang sudah kami rancang.', 'Products we have designed.') }}</h2>
        </div>
        <div v-reveal><BaseButton to="/work" variant="secondary" arrow>{{ $t('Semua karya', 'All work') }}</BaseButton></div>
      </div>

      <div class="mt-16 grid gap-x-10 gap-y-16 sm:mt-20 md:grid-cols-2">
        <RouterLink
          v-for="(p, i) in projects" :key="p.slug" v-reveal="{ delay: (i % 2) * 100 }"
          :to="`/work/${p.slug}`" class="group block" :class="i === 0 ? 'md:col-span-2' : ''"
        >
          <div class="aspect-[16/10] overflow-hidden rounded-2xl bg-white/60" :class="i === 0 ? 'md:aspect-[16/9]' : ''">
            <img :src="p.cover" :alt="`${$t('Tampilan proyek', 'Project preview')} ${p.name}`" loading="lazy" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <div class="mt-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <div>
              <p class="wide text-[11px] text-brand">{{ $t(p.sector) }}</p>
              <h3 class="display mt-2 text-[clamp(1.75rem,3vw,2.5rem)] transition-colors group-hover:text-brand">{{ p.name }}</h3>
            </div>
            <p class="max-w-md text-sm leading-relaxed text-muted line-clamp-2">{{ $t(p.summary) }}</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
