<script setup>
import { process } from '../../../data/services'
import Eyebrow from '../../ui/Eyebrow.vue'
</script>

<template>
  <section class="container-page section">
    <Eyebrow v-reveal>Cara kerja</Eyebrow>
    <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">Dari ide sampai <span class="text-brand">rilis</span>.</h2>
    <ol class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="(p, i) in process" :key="p.step" v-reveal="{ delay: i * 90 }" class="rounded-2xl border border-line bg-white/60 p-7">
        <span class="display text-5xl text-brand">{{ p.step }}</span>
        <h3 class="mt-6 text-xl font-bold tracking-tight">{{ p.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted">{{ p.text }}</p>
      </li>
    </ol>
  </section>
</template>
