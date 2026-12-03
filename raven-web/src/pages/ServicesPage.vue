<script setup>
import PageHero from '../components/ui/PageHero.vue'
import ProcessSteps from '../components/sections/shared/ProcessSteps.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { services } from '../data/services'
</script>

<template>
  <PageHero eyebrow="Services" title="Layanan yang kami" accent="kerjakan" text="Setiap layanan dipegang spesialis berbeda, tapi dikerjakan dalam satu alur supaya tidak ada yang terlewat." />

  <section class="container-page section !pt-14">
    <div class="border-t border-line">
      <article v-for="(s, i) in services" :key="s.id" v-reveal class="grid gap-5 border-b border-line py-9 md:grid-cols-[4rem_1fr_1fr_auto] md:gap-10">
        <span class="wide text-[11px] text-brand">0{{ i + 1 }}</span>
        <h2 class="display text-[clamp(1.75rem,3vw,2.5rem)]">{{ s.title }}</h2>
        <div>
          <p class="text-muted">{{ s.summary }}</p>
          <ul class="mt-4 space-y-1.5 text-sm">
            <li v-for="p in s.points" :key="p" class="flex gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"></span>{{ p }}</li>
          </ul>
        </div>
        <p class="wide text-[10px] text-muted md:text-right">Lead<br /><span class="text-ink">{{ s.owner }}</span></p>
      </article>
    </div>
  </section>
  <ProcessSteps />
  <CtaBand />
</template>
