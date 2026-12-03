<script setup>
// About = tentang Raven sebagai perusahaan. Profil anggota ada di TeamPage.
import PageHero from '../components/ui/PageHero.vue'
import Eyebrow from '../components/ui/Eyebrow.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import CtaBand from '../components/sections/shared/CtaBand.vue'
import { site } from '../data/site'
import { services } from '../data/services'
import { achievements } from '../data/achievements'

const facts = [
  { value: '4', label: 'Spesialis dalam satu tim' },
  { value: String(services.length), label: 'Layanan inti' },
  { value: String(achievements.length), label: 'Penghargaan kompetisi' },
]
const principles = [
  { title: 'Jelas sebelum cepat', text: 'Scope disepakati dulu supaya tidak ada pekerjaan ulang.' },
  { title: 'Dirancang untuk pengguna', text: 'Keputusan desain diuji ke pengguna, bukan ditebak.' },
  { title: 'Transparan', text: 'Progres dan kendala disampaikan di setiap sprint.' },
  { title: 'Teknologi secukupnya', text: 'Kami memilih tools yang sesuai kebutuhan, bukan yang paling baru.' },
]
</script>

<template>
  <PageHero eyebrow="About Raven" title="Mengenal" accent="Raven" text="Raven adalah agensi digital yang membangun website, platform, dan desain UI/UX untuk perusahaan." />

  <section class="container-page section grid gap-10 !pt-14 md:grid-cols-2 md:gap-20">
    <h2 v-reveal class="display text-[clamp(2rem,4vw,3.25rem)]">Apa yang kami kerjakan</h2>
    <div v-reveal="{ delay: 100 }" class="space-y-5 text-lg leading-relaxed text-muted">
      <p>{{ site.tagline }}</p>
      <p>Kami berbasis di {{ site.location }} dan bekerja dengan perusahaan yang ingin tampil profesional secara online, punya ide platform, atau perlu mengubah proses manual menjadi sistem web.</p>
      <p>Klien berbicara dengan satu tim yang sama dari diskusi awal sampai rilis, tanpa estafet antar vendor.</p>
    </div>
  </section>

  <section class="bg-soft">
    <div class="container-page grid gap-8 py-14 sm:grid-cols-3 sm:py-20">
      <div v-for="(f, i) in facts" :key="f.label" v-reveal="{ delay: i * 100 }">
        <p class="display text-[clamp(3.5rem,7vw,5.5rem)] text-brand">{{ f.value }}</p>
        <p class="mt-1 text-sm text-muted">{{ f.label }}</p>
      </div>
    </div>
  </section>

  <section class="container-page section">
    <Eyebrow v-reveal>Prinsip</Eyebrow>
    <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">Cara kami <span class="text-brand">bekerja</span></h2>
    <div class="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="(v, i) in principles" :key="v.title" v-reveal="{ delay: i * 90 }" class="border-t-2 border-brand pt-6">
        <h3 class="text-lg font-bold tracking-tight">{{ v.title }}</h3>
        <p class="mt-3 text-muted">{{ v.text }}</p>
      </div>
    </div>
  </section>

  <section class="container-page pb-24 sm:pb-32">
    <div v-reveal class="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-soft p-8 sm:p-12">
      <p class="display text-[clamp(1.75rem,3.5vw,2.75rem)]">Kenalan dengan <span class="text-brand">tim</span></p>
      <BaseButton to="/team" arrow>Meet the team</BaseButton>
    </div>
  </section>
  <CtaBand />
</template>
