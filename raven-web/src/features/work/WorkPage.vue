<script setup>
import PageHero from '@/shared/ui/PageHero.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import DataStatus from '@/shared/ui/DataStatus.vue'
import { content } from '@/shared/composables/useContent.js'

const { projects, team } = content

const photo = (name) => team.find((m) => m.name === name)?.photo
</script>

<template>
  <PageHero eyebrow="Work" :title="$t('Karya', 'Selected')" :accent="$t('terpilih', 'work')" :text="$t('Konsep produk yang kami rancang dan buat prototype-nya. Klik salah satu untuk melihat detail proyeknya.', 'Product concepts we designed and prototyped. Click one to see the project details.')" />

  <DataStatus :empty="projects.length === 0" empty-id="Belum ada karya yang ditampilkan." empty-en="No works to show yet." />

  <section data-learn="workcard" class="container-page section !pt-14">
    <div class="grid gap-x-8 gap-y-14 border-t border-line pt-12 md:grid-cols-2">
      <RouterLink
        v-for="(p, i) in projects" :key="p.slug" v-reveal="{ delay: (i % 2) * 100 }"
        :to="`/work/${p.slug}`" class="group block" :class="i === 0 ? 'md:col-span-2' : ''"
      >
        <div class="aspect-[16/10] overflow-hidden rounded-2xl bg-soft">
          <img :src="p.cover" :alt="`${$t('Tampilan proyek', 'Project preview')} ${p.name}`" loading="lazy" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
        <p class="wide mt-6 text-[11px] text-brand">{{ $t(p.sector) }} · {{ $t(p.type) }}</p>
        <h2 class="display mt-3 text-[clamp(2rem,4vw,3rem)] transition-colors group-hover:text-brand">{{ p.name }}</h2>
        <p class="mt-3 max-w-2xl leading-relaxed text-muted">{{ $t(p.summary) }}</p>
        <p v-if="p.result" class="mt-3 text-sm font-semibold">{{ $t(p.result) }}</p>
        <ul class="mt-6 grid max-w-3xl gap-x-8 gap-y-3 border-t border-line pt-5 sm:grid-cols-2">
          <li v-for="c in p.contributions" :key="c.member" class="flex items-center gap-3">
            <img :src="photo(c.member)" :alt="c.member" loading="lazy" class="h-9 w-9 shrink-0 rounded-full bg-soft object-cover object-top" />
            <p class="text-sm leading-snug"><span class="font-bold">{{ c.member }}</span><span class="text-muted"> · {{ $t(c.short) }}</span></p>
          </li>
        </ul>
        <p class="mt-5 text-sm font-semibold text-brand">{{ $t('Lihat detail', 'View details') }} <span aria-hidden="true">→</span></p>
      </RouterLink>
    </div>
  </section>

  <CtaBand :line1="{ id: 'Proyek Anda', en: 'Your project' }" :line2="{ id: 'bisa jadi berikutnya.', en: 'could be next.' }" />
</template>
