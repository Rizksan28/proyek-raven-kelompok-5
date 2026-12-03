<script setup>
import PageHero from '../components/ui/PageHero.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { achievements } from '../data/achievements'
</script>

<template>
  <PageHero eyebrow="Achievements" title="Bukti," accent="bukan janji" text="Penghargaan yang diraih Raven lewat produk yang kami rancang." />

  <section class="container-page section !pt-14">
    <article v-for="(a, i) in achievements" :key="a.project" v-reveal class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-16">
      <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-soft" :class="i % 2 ? 'md:order-2' : ''">
        <img :src="a.image" :alt="`Dokumentasi ${a.project}`" loading="lazy" v-parallax="0.05" class="-mt-[7%] h-[114%] w-full object-cover" />
      </div>
      <div>
        <p class="display text-[clamp(3rem,7vw,5.5rem)] text-brand">{{ a.place }}</p>
        <h2 class="mt-3 text-xl font-bold leading-snug tracking-tight">{{ a.title }}</h2>
        <p class="mt-3 font-medium">{{ a.event }}</p>
        <p class="text-sm text-muted">{{ a.organizer }} · {{ a.date }}</p>
        <p class="mt-5 max-w-lg leading-relaxed text-muted"><span class="font-semibold text-ink">{{ a.project }}.</span> {{ a.text }}</p>
      </div>
    </article>
  </section>
  <CtaBand />
</template>
