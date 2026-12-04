<script setup>
// Dua blok terpisah, masing-masing selebar penuh: daftar layanan, lalu karya terpilih.
import { services } from '@/features/services/services.data.js'
import ProjectsArc from '@/features/home/components/ProjectsArc.vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
</script>

<template>
  <!-- Layanan -->
  <section data-learn="servicesworks" class="container-page section">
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

      <div class="mt-14 sm:mt-20"><ProjectsArc /></div>
    </div>
  </section>
</template>
