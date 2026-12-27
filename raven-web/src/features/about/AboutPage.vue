<script setup>
// About = tentang Raven sebagai perusahaan. Profil anggota ada di TeamPage.
// Teks diambil dari store useContent (data bawaan di about.data.js, bisa diubah dari /admin).
import PageHero from '@/shared/ui/PageHero.vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import DataStatus from '@/shared/ui/DataStatus.vue'
import { services } from '@/features/services/services.data.js'
import { content } from '@/shared/composables/useContent.js'
import { L } from '@/shared/composables/useLang.js'

const about = content.about
const facts = [
  { value: String(content.team.length), label: L('Spesialis dalam satu tim', 'Specialists in one team') },
  { value: String(services.length), label: L('Layanan inti', 'Core services') },
  { value: String(content.projects.length), label: L('Karya terpilih', 'Selected works') },
]
</script>

<template>
  <PageHero eyebrow="About Raven" :title="$t('Mengenal', 'Get to know')" accent="Raven" :text="$t(about.intro)" />

  <DataStatus />

  <section class="container-page section grid gap-10 !pt-14 md:grid-cols-2 md:gap-20">
    <h2 v-reveal class="display text-[clamp(2rem,4vw,3.25rem)]">{{ $t(about.heading) }}</h2>
    <div v-reveal="{ delay: 100 }" class="space-y-5 text-lg leading-relaxed text-muted">
      <p v-for="(p, i) in about.paragraphs" :key="i">{{ $t(p) }}</p>
    </div>
  </section>

  <section class="bg-soft">
    <div class="container-page grid gap-8 py-14 sm:grid-cols-3 sm:py-20">
      <div data-learn="reveal" v-for="(f, i) in facts" :key="f.label.en" v-reveal="{ delay: i * 100 }">
        <p class="display text-[clamp(3.5rem,7vw,5.5rem)] text-brand">{{ f.value }}</p>
        <p class="mt-1 text-sm text-muted">{{ $t(f.label) }}</p>
      </div>
    </div>
  </section>

  <section data-learn="principles" class="container-page section">
    <Eyebrow v-reveal>{{ $t('Prinsip', 'Principles') }}</Eyebrow>
    <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">{{ $t('Cara kami', 'How we') }} <span class="text-brand">{{ $t('bekerja', 'work') }}</span></h2>
    <div class="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="(v, i) in about.principles" :key="i" v-reveal="{ delay: i * 90 }" class="border-t-2 border-brand pt-6">
        <h3 class="text-lg font-bold tracking-tight">{{ $t(v.title) }}</h3>
        <p class="mt-3 text-muted">{{ $t(v.text) }}</p>
      </div>
    </div>
  </section>

  <section class="container-page pb-24 sm:pb-32">
    <div v-reveal class="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-soft p-8 sm:p-12">
      <p class="display text-[clamp(1.75rem,3.5vw,2.75rem)]">{{ $t('Kenalan dengan', 'Meet the') }} <span class="text-brand">{{ $t('tim', 'team') }}</span></p>
      <BaseButton to="/team" arrow>{{ $t('Kenalan dengan tim', 'Meet the team') }}</BaseButton>
    </div>
  </section>
  <CtaBand />
</template>
