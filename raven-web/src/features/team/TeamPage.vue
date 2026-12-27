<script setup>
import SocialLink from '@/shared/ui/SocialLink.vue'
import PageHero from '@/shared/ui/PageHero.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import DataStatus from '@/shared/ui/DataStatus.vue'
import { content } from '@/shared/composables/useContent.js'

const team = content.team

const tint = ['bg-brand/10', 'bg-soft', 'bg-sky/30', 'bg-brand/15']
</script>

<template>
  <PageHero eyebrow="Team" :title="$t('Tim di balik', 'The team behind')" accent="Raven" :text="$t('Empat spesialis. Masing-masing memegang satu bidang di agency, dan semuanya terlibat dari diskusi awal sampai rilis.', 'Four specialists. Each owns one area of the agency, and all of them are involved from the first discussion to launch.')" />

  <DataStatus :empty="team.length === 0" empty-id="Belum ada anggota tim yang ditampilkan." empty-en="No team members to show yet." />

  <section data-learn="teamcard" class="container-page section !pt-14">
    <article
      v-for="(m, i) in team" :key="m.name" v-reveal
      class="grid items-center gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,0.8fr)_1.2fr] md:gap-16"
    >
      <div class="overflow-hidden rounded-2xl" :class="[tint[i % 4], i % 2 ? 'md:order-2' : '']">
        <img :src="m.photo" :alt="`${$t('Foto', 'Photo of')} ${m.name}`" loading="lazy" class="mx-auto aspect-[4/5] w-full max-w-sm object-contain object-bottom" />
      </div>
      <div>
        <p class="wide text-[11px] text-brand">{{ m.position }}</p>
        <h2 class="display mt-3 text-[clamp(3rem,7vw,5.5rem)]">{{ m.name }}</h2>
        <p class="mt-3 text-lg font-bold tracking-tight">{{ m.role }}</p>
        <p class="lead mt-4 max-w-lg">{{ $t(m.focus) }}</p>

        <p class="wide mt-8 text-[11px] text-muted">{{ $t('Keahlian', 'Specialties') }}</p>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li v-for="s in m.specialties" :key="s.en" class="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium">{{ $t(s) }}</li>
        </ul>
        <div v-if="m.links.length" class="mt-8 flex flex-wrap gap-3">
          <SocialLink v-for="l in m.links" :key="l.type" :type="l.type" :url="l.url" :label="l.type === 'portfolio' ? $t(`Portfolio ${m.name}`, `${m.name}'s portfolio`) : 'LinkedIn'" />
        </div>
      </div>
    </article>
  </section>

  <CtaBand :line1="{ id: 'Bekerja dengan', en: 'Work with' }" :line2="{ id: 'tim kami.', en: 'our team.' }" />
</template>
