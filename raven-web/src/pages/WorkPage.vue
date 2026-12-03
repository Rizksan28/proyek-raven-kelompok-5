<script setup>
import PageHero from '../components/ui/PageHero.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { projects } from '../data/projects'
</script>

<template>
  <PageHero eyebrow="Work" title="Karya" accent="terpilih" text="Konsep produk yang kami rancang dan prototipe-kan. Klik salah satu untuk melihat detail proyeknya." />

  <section class="container-page section !pt-14">
    <div class="grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2">
      <RouterLink
        v-for="(p, i) in projects" :key="p.slug" v-reveal="{ delay: (i % 2) * 100 }"
        :to="`/work/${p.slug}`" class="group block" :class="i === 0 ? 'md:col-span-2' : ''"
      >
        <div class="aspect-[16/10] overflow-hidden rounded-2xl bg-soft">
          <img :src="p.cover" :alt="`Tampilan proyek ${p.name}`" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <p class="wide mt-6 text-[11px] text-brand">{{ p.sector }} · {{ p.type }}</p>
        <h2 class="display mt-3 text-[clamp(2rem,4vw,3rem)] transition-colors group-hover:text-brand">{{ p.name }}</h2>
        <p class="mt-3 max-w-2xl leading-relaxed text-muted">{{ p.summary }}</p>
        <p v-if="p.result" class="mt-3 text-sm font-semibold">{{ p.result }}</p>
        <p class="mt-5 text-sm font-semibold text-brand">Lihat detail <span aria-hidden="true">→</span></p>
      </RouterLink>
    </div>
  </section>

  <CtaBand line1="Proyek Anda" line2="bisa jadi berikutnya." />
</template>
