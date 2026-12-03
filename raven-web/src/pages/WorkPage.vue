<script setup>
import PageHero from '../components/ui/PageHero.vue'
import Eyebrow from '../components/ui/Eyebrow.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { projects } from '../data/projects'
</script>

<template>
  <PageHero eyebrow="Work" title="Karya" accent="terpilih" text="Konsep produk yang kami rancang dan prototipe-kan, beserta pengakuan yang diterima. Proyek klien akan ditambahkan setelah terverifikasi." />

  <section class="container-page section !pt-14">
    <article v-for="(p, i) in projects" :key="p.id" v-reveal class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-16">
      <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-soft" :class="i % 2 ? 'md:order-2' : ''">
        <img :src="p.image" :alt="`Tampilan proyek ${p.name}`" loading="lazy" v-parallax="0.05" class="-mt-[7%] h-[114%] w-full object-cover" />
      </div>
      <div>
        <Eyebrow>{{ p.sector }} · {{ p.type }}</Eyebrow>
        <h2 class="display mt-5 text-[clamp(2.5rem,5vw,4rem)]">{{ p.name }}</h2>
        <p class="lead mt-5 max-w-lg">{{ p.summary }}</p>
        <ul class="mt-6 flex flex-wrap gap-2">
          <li v-for="c in p.capabilities" :key="c" class="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium">{{ c }}</li>
        </ul>
        <p class="wide mt-6 text-[11px] text-brand">{{ p.result }}</p>
      </div>
    </article>
  </section>

  <CtaBand line1="Proyek Anda" line2="bisa jadi berikutnya." />
</template>
