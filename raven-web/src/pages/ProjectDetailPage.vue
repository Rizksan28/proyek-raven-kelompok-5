<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '../components/ui/PageHero.vue'
import Eyebrow from '../components/ui/Eyebrow.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { projects, findProject } from '../data/projects'

const route = useRoute()
// Slug dikunci saat halaman dibuat, supaya isi tidak berganti di tengah transisi keluar.
const slug = route.params.slug
const project = findProject(slug)
const next = computed(() => projects[(projects.indexOf(project) + 1) % projects.length])
const facts = [
  ['Sektor', project.sector],
  ['Jenis', project.type],
  ['Tahun', project.year],
  ['Status', project.status],
  ['Tim', project.team],
]
watchEffect(() => { document.title = `${project.name} | Raven` })
</script>

<template>
  <div class="container-page pt-10">
    <RouterLink to="/work" class="text-sm font-semibold text-muted hover:text-brand">← Semua karya</RouterLink>
  </div>

  <PageHero :eyebrow="`${project.sector} · ${project.type}`" :title="project.name" :text="project.summary" />

  <section class="container-page">
    <div class="flex flex-wrap items-center gap-4">
      <BaseButton :href="project.liveUrl" target="_blank" rel="noopener" arrow>Buka live demo</BaseButton>
      <p v-if="project.result" class="text-sm font-semibold">{{ project.result }}</p>
    </div>
    <img :src="project.cover" :alt="`Tampilan proyek ${project.name}`" class="mt-10 aspect-[16/10] w-full rounded-2xl object-cover" />
    <dl class="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-5">
      <div v-for="[label, value] in facts" :key="label">
        <dt class="wide text-[10px] text-muted">{{ label }}</dt>
        <dd class="mt-2 text-sm font-semibold leading-relaxed">{{ value }}</dd>
      </div>
    </dl>
  </section>

  <section class="container-page section grid gap-12 md:grid-cols-2 md:gap-20">
    <div v-reveal>
      <Eyebrow>Tentang proyek</Eyebrow>
      <p class="lead mt-6">{{ project.overview }}</p>
      <ul class="mt-6 flex flex-wrap gap-2">
        <li v-for="c in [...project.capabilities, ...project.stack]" :key="c" class="rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium">{{ c }}</li>
      </ul>
    </div>
    <div v-reveal="{ delay: 100 }">
      <Eyebrow>Masalah</Eyebrow>
      <ol class="mt-6 border-t border-line">
        <li v-for="(c, i) in project.challenges" :key="c" class="flex gap-5 border-b border-line py-4">
          <span class="wide text-[11px] text-brand">0{{ i + 1 }}</span><span>{{ c }}</span>
        </li>
      </ol>
    </div>
  </section>

  <section class="container-page">
    <Eyebrow v-reveal>Solusi dan fitur</Eyebrow>
    <div class="mt-8 grid gap-5 sm:grid-cols-2">
      <div v-for="f in project.features" :key="f.title" v-reveal class="rounded-2xl bg-soft p-7">
        <h3 class="text-xl font-bold tracking-tight">{{ f.title }}</h3>
        <p class="mt-3 leading-relaxed text-muted">{{ f.text }}</p>
      </div>
    </div>
  </section>

  <section class="container-page section">
    <Eyebrow v-reveal>Tampilan</Eyebrow>
    <div v-if="project.screens.length" class="mt-8 grid grid-cols-2 items-start gap-5" :class="project.screens.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'">
      <figure v-for="s in project.screens" :key="s.caption" v-reveal>
        <img :src="s.image" :alt="s.caption" loading="lazy" class="mx-auto w-full max-w-[320px] rounded-2xl border border-line" />
        <figcaption class="mt-3 text-center text-sm text-muted">{{ s.caption }}</figcaption>
      </figure>
    </div>
    <figure v-for="s in project.wideScreens" :key="s.caption" v-reveal class="mt-10">
      <img :src="s.image" :alt="s.caption" loading="lazy" class="mx-auto h-auto w-full max-w-5xl rounded-2xl border border-line" />
      <figcaption class="mt-3 text-center text-sm text-muted">{{ s.caption }}</figcaption>
    </figure>
    <figure v-if="project.proof" v-reveal class="mt-16">
      <img :src="project.proof.image" :alt="project.proof.caption" loading="lazy" class="mx-auto h-auto w-full max-w-5xl rounded-2xl" />
      <figcaption class="mt-3 text-center text-sm text-muted">{{ project.proof.caption }}</figcaption>
    </figure>
    <p v-if="project.note" class="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">{{ project.note }}</p>

    <RouterLink :to="`/work/${next.slug}`" class="mt-16 flex items-center justify-between gap-4 border-y border-line py-8 hover:text-brand">
      <span><span class="wide block text-[10px] text-muted">Proyek berikutnya</span><span class="display mt-2 block text-3xl">{{ next.name }}</span></span>
      <span class="text-2xl" aria-hidden="true">→</span>
    </RouterLink>
  </section>

  <CtaBand line1="Proyek Anda" line2="bisa jadi berikutnya." />
</template>
