<script setup>
// About = tentang Raven sebagai perusahaan. Profil anggota ada di TeamPage.
import PageHero from '@/shared/ui/PageHero.vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import CtaBand from '@/shared/sections/CtaBand.vue'
import { site } from '@/shared/data/site.data.js'
import { services } from '@/features/services/services.data.js'
import { achievements } from '@/features/achievements/achievements.data.js'
import { L } from '@/shared/composables/useLang.js'

const facts = [
  { value: '4', label: L('Spesialis dalam satu tim', 'Specialists in one team') },
  { value: String(services.length), label: L('Layanan inti', 'Core services') },
  { value: String(achievements.length), label: L('Penghargaan kompetisi', 'Competition awards') },
]
const principles = [
  { title: L('Jelas sebelum cepat', 'Clear before fast'), text: L('Scope disepakati dulu supaya tidak ada pekerjaan ulang.', 'Scope is agreed first so there is no rework.') },
  { title: L('Dirancang untuk pengguna', 'Designed for users'), text: L('Keputusan desain diuji ke pengguna, bukan ditebak.', 'Design decisions are tested with users, not guessed.') },
  { title: L('Transparan', 'Transparent'), text: L('Progres dan kendala disampaikan di setiap sprint.', 'Progress and blockers are shared every sprint.') },
  { title: L('Teknologi secukupnya', 'Just enough technology'), text: L('Kami memilih tools yang sesuai kebutuhan, bukan yang paling baru.', 'We pick tools that fit the need, not the newest ones.') },
]
</script>

<template>
  <PageHero eyebrow="About Raven" :title="$t('Mengenal', 'Get to know')" accent="Raven" :text="$t('Raven adalah digital agency yang membangun website, platform, dan desain UI/UX untuk perusahaan.', 'Raven is a digital agency that builds websites, platforms, and UI/UX design for companies.')" />

  <section class="container-page section grid gap-10 !pt-14 md:grid-cols-2 md:gap-20">
    <h2 v-reveal class="display text-[clamp(2rem,4vw,3.25rem)]">{{ $t('Apa yang kami kerjakan', 'What we do') }}</h2>
    <div v-reveal="{ delay: 100 }" class="space-y-5 text-lg leading-relaxed text-muted">
      <p>{{ $t(site.tagline) }}</p>
      <p>{{ $t(`Kami berbasis di ${site.location} dan bekerja dengan perusahaan yang ingin tampil profesional secara online, punya ide platform, atau perlu mengubah proses manual menjadi sistem web.`, `We are based in ${site.location} and work with companies that want to look professional online, have a platform idea, or need to turn manual processes into a web system.`) }}</p>
      <p>{{ $t('Klien berbicara dengan satu tim yang sama dari diskusi awal sampai rilis, tanpa estafet antar vendor.', 'Clients talk to the same team from the first discussion to launch, with no handoffs between vendors.') }}</p>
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
      <div v-for="(v, i) in principles" :key="v.title.en" v-reveal="{ delay: i * 90 }" class="border-t-2 border-brand pt-6">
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
