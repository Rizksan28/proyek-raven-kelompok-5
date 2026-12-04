<script setup>
import { process } from '@/features/services/services.data.js'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
</script>

<template>
  <section data-learn="process" class="container-page section">
    <Eyebrow v-reveal>{{ $t('Cara kerja', 'How we work') }}</Eyebrow>
    <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">{{ $t('Dari ide sampai', 'From idea to') }} <span class="text-brand">{{ $t('rilis', 'launch') }}</span>.</h2>
    <ol class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="(p, i) in process" :key="p.step" v-reveal="{ delay: i * 90 }" class="rounded-2xl border border-line bg-white/60 p-7">
        <span class="display text-5xl text-brand">{{ p.step }}</span>
        <h3 class="mt-6 text-xl font-bold tracking-tight">{{ p.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">{{ $t(p.text) }}</p>
      </li>
    </ol>
  </section>
</template>
