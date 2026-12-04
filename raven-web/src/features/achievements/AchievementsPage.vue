<script setup>
import PageHero from '@/shared/ui/PageHero.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import { achievements } from '@/features/achievements/achievements.data.js'
</script>

<template>
  <PageHero eyebrow="Achievements" :title="$t('Bukti,', 'Proof,')" :accent="$t('bukan janji', 'not promises')" :text="$t('Penghargaan yang diraih Raven lewat produk yang kami rancang.', 'Awards Raven has won through the products we designed.')" />

  <section data-learn="award" class="container-page section !pt-14">
    <article v-for="(a, i) in achievements" :key="a.project" v-reveal class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-2 md:gap-16">
      <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-soft" :class="i % 2 ? 'md:order-2' : ''">
        <img data-learn="parallax" :src="a.image" :alt="`${$t('Dokumentasi', 'Documentation of')} ${a.project}`" loading="lazy" v-parallax="0.05" class="-mt-[7%] h-[114%] w-full object-cover" />
      </div>
      <div>
        <p class="display text-[clamp(3rem,7vw,5.5rem)] text-brand">{{ $t(a.place) }}</p>
        <h2 class="mt-3 text-xl font-bold leading-snug tracking-tight">{{ a.title }}</h2>
        <p class="mt-3 font-medium">{{ a.event }}</p>
        <p class="text-sm text-muted">{{ a.organizer }} · {{ $t(a.date) }}</p>
        <p class="mt-5 max-w-lg leading-relaxed text-muted"><span class="font-semibold text-ink">{{ a.project }}.</span> {{ $t(a.text) }}</p>
      </div>
    </article>
  </section>
  <CtaBand />
</template>
