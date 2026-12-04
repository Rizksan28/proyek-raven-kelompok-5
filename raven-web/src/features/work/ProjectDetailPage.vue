<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/shared/ui/PageHero.vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import { projects, findProject } from '@/features/work/projects.data.js'
import { t, L } from '@/shared/composables/useLang.js'
import { team } from '@/features/team/team.data.js'

const route = useRoute()
// Slug dikunci saat halaman dibuat, supaya isi tidak berganti di tengah transisi keluar.
const slug = route.params.slug
const project = findProject(slug)
const next = computed(() => projects[(projects.indexOf(project) + 1) % projects.length])
const facts = [
  [L('Sektor', 'Sector'), project.sector],
  [L('Jenis', 'Type'), project.type],
  [L('Tahun', 'Year'), project.year],
  ['Status', project.status],
  [L('Tim', 'Team'), project.team],
]
const crew = project.contributions.map((c) => ({ ...c, ...team.find((m) => m.name === c.member) }))
watchEffect(() => { document.title = `${project.name} | Raven` })
</script>

<template>
  <div data-learn="detail" class="container-page pt-10">
    <RouterLink to="/work" class="text-sm font-semibold text-muted hover:text-brand">← {{ $t('Semua karya', 'All work') }}</RouterLink>
  </div>

  <PageHero :eyebrow="`${t(project.sector)} · ${t(project.type)}`" :title="project.name" :text="t(project.summary)" />

  <section class="container-page">
    <div class="flex flex-wrap items-center gap-4">
      <BaseButton v-if="project.liveUrl" :href="project.liveUrl" target="_blank" rel="noopener" arrow>{{ $t('Buka live demo', 'Open live demo') }}</BaseButton>
      <BaseButton v-if="project.repoUrl" :href="project.repoUrl" target="_blank" rel="noopener" :variant="project.liveUrl ? 'secondary' : 'primary'" arrow>{{ $t('Lihat kode di GitHub', 'View code on GitHub') }}</BaseButton>
      <p v-if="project.result" class="text-sm font-semibold">{{ $t(project.result) }}</p>
    </div>
    <img :src="project.cover" :alt="`${$t('Tampilan proyek', 'Project preview')} ${project.name}`" class="mt-10 aspect-[16/10] w-full rounded-2xl object-cover" />
    <dl data-learn="detailfacts" class="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-5">
      <div v-for="[label, value] in facts" :key="label.en">
        <dt class="wide text-[10px] text-muted">{{ $t(label) }}</dt>
        <dd class="mt-2 text-sm font-semibold leading-relaxed">{{ $t(value) }}</dd>
      </div>
    </dl>
  </section>

  <section class="container-page section grid gap-12 md:grid-cols-2 md:gap-20">
    <div v-reveal>
      <Eyebrow>{{ $t('Tentang proyek', 'About the project') }}</Eyebrow>
      <p class="lead mt-6">{{ $t(project.overview) }}</p>
      <ul class="mt-6 flex flex-wrap gap-2">
        <li v-for="c in [...project.capabilities, ...project.stack]" :key="c" class="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium">{{ c }}</li>
      </ul>
    </div>
    <div v-reveal="{ delay: 100 }">
      <Eyebrow>{{ $t('Masalah', 'The problem') }}</Eyebrow>
      <ol class="mt-6 border-t border-line">
        <li v-for="(c, i) in project.challenges" :key="c.en" class="flex gap-5 border-b border-line py-4">
          <span class="wide text-[11px] text-brand">0{{ i + 1 }}</span><span>{{ $t(c) }}</span>
        </li>
      </ol>
    </div>
  </section>

  <section class="container-page">
    <Eyebrow v-reveal>{{ $t('Solusi dan fitur', 'Solution and features') }}</Eyebrow>
    <div class="mt-8 grid gap-5 sm:grid-cols-2">
      <div v-for="f in project.features" :key="f.title.en || f.title" v-reveal class="rounded-2xl bg-soft p-7">
        <h3 class="text-xl font-bold tracking-tight">{{ $t(f.title) }}</h3>
        <p class="mt-3 leading-relaxed text-muted">{{ $t(f.text) }}</p>
      </div>
    </div>
  </section>

  <section class="container-page section">
    <Eyebrow v-reveal>{{ $t('Tim dan peran', 'Team and roles') }}</Eyebrow>
    <h2 v-reveal class="display mt-6 max-w-3xl text-[clamp(1.75rem,3.5vw,2.75rem)]">{{ $t('Siapa mengerjakan apa', 'Who did what') }}</h2>
    <ul data-learn="crew" class="mt-10 grid gap-5 sm:grid-cols-2" :class="crew.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
      <li v-for="(m, i) in crew" :key="m.member" v-reveal="{ delay: i * 80 }" class="rounded-2xl border border-line bg-white/60 p-6">
        <div class="flex items-center gap-4">
          <img :src="m.photo" :alt="m.member" loading="lazy" class="h-14 w-14 shrink-0 rounded-full bg-soft object-cover object-top" />
          <div>
            <h3 class="text-lg font-extrabold tracking-tight">{{ m.member }}</h3>
            <p class="wide text-[10px] text-brand">{{ m.position }} · {{ m.role }}</p>
          </div>
        </div>
        <p class="mt-5 text-sm leading-relaxed text-muted">{{ $t(m.text) }}</p>
      </li>
    </ul>
  </section>

  <section class="container-page section">
    <Eyebrow v-reveal>{{ $t('Tampilan', 'Screens') }}</Eyebrow>
    <div v-if="project.screens.length" class="mt-8 grid grid-cols-2 items-start gap-5" :class="project.screens.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
      <figure v-for="s in project.screens" :key="s.caption.en || s.caption" v-reveal>
        <img :src="s.image" :alt="$t(s.caption)" loading="lazy" class="mx-auto w-full max-w-[320px] rounded-2xl border border-line" />
        <figcaption class="mt-3 text-center text-sm text-muted">{{ $t(s.caption) }}</figcaption>
      </figure>
    </div>
    <figure v-for="s in project.wideScreens" :key="s.caption.en || s.caption" v-reveal class="mt-10">
      <img :src="s.image" :alt="$t(s.caption)" loading="lazy" class="mx-auto h-auto w-full max-w-5xl rounded-2xl border border-line" />
      <figcaption class="mt-3 text-center text-sm text-muted">{{ $t(s.caption) }}</figcaption>
    </figure>
    <figure v-if="project.proof" v-reveal class="mt-16">
      <img :src="project.proof.image" :alt="$t(project.proof.caption)" loading="lazy" class="mx-auto h-auto w-full max-w-5xl rounded-2xl" />
      <figcaption class="mt-3 text-center text-sm text-muted">{{ $t(project.proof.caption) }}</figcaption>
    </figure>
    <p v-if="project.note" class="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">{{ $t(project.note) }}</p>

    <RouterLink :to="`/work/${next.slug}`" class="mt-16 flex items-center justify-between gap-4 border-y border-line py-8 hover:text-brand">
      <span><span class="wide block text-[10px] text-muted">{{ $t('Proyek berikutnya', 'Next project') }}</span><span class="display mt-2 block text-3xl">{{ next.name }}</span></span>
      <span class="text-2xl" aria-hidden="true">→</span>
    </RouterLink>
  </section>

  <CtaBand :line1="{ id: 'Proyek Anda', en: 'Your project' }" :line2="{ id: 'bisa jadi berikutnya.', en: 'could be next.' }" />
</template>
