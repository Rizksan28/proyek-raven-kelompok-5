<script setup>
import BaseButton from '../components/ui/BaseButton.vue'
import PageHero from '../components/ui/PageHero.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { team } from '../data/team'

const tint = ['bg-brand/10', 'bg-soft', 'bg-sky/30', 'bg-brand/15']
</script>

<template>
  <PageHero eyebrow="Team" title="Tim di balik" accent="Raven" text="Empat spesialis. Masing-masing memegang satu bidang di agensi, dan semuanya terlibat dari diskusi awal sampai rilis." />

  <section class="container-page section !pt-14">
    <article
      v-for="(m, i) in team" :key="m.name" v-reveal
      class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,0.8fr)_1.2fr] md:gap-16"
    >
      <div class="overflow-hidden rounded-2xl" :class="[tint[i % 4], i % 2 ? 'md:order-2' : '']">
        <img :src="m.photo" :alt="`Foto ${m.name}`" loading="lazy" class="mx-auto aspect-[4/5] w-full max-w-sm object-contain object-bottom" />
      </div>
      <div>
        <p class="wide text-[11px] text-brand">{{ m.position }}</p>
        <h2 class="display mt-3 text-[clamp(3rem,7vw,5.5rem)]">{{ m.name }}</h2>
        <p class="mt-3 text-lg font-bold tracking-tight">{{ m.role }}</p>
        <p class="lead mt-4 max-w-lg">{{ m.focus }}</p>

        <p class="wide mt-8 text-[11px] text-muted">Specialties</p>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="s in m.specialties" :key="s" class="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium">{{ s }}</li>
        </ul>
        <div v-if="m.portfolio" class="mt-8"><BaseButton :href="m.portfolio" target="_blank" rel="noopener" variant="secondary" arrow>Lihat portfolio {{ m.name }}</BaseButton></div>
      </div>
    </article>
  </section>

  <CtaBand line1="Bekerja dengan" line2="tim kami." />
</template>
