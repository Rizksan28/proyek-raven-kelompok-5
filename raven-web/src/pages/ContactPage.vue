<script setup>
import { reactive } from 'vue'
import Eyebrow from '../components/ui/Eyebrow.vue'
import { site } from '../data/site'

const types = ['Website / company profile', 'Platform / aplikasi web', 'UI/UX design', 'Konsultasi', 'Lainnya']
const form = reactive({ name: '', email: '', type: types[0], message: '' })

// Belum ada backend: form membuka aplikasi email dengan isi yang sudah terisi.
function submit() {
  const subject = encodeURIComponent(`Inquiry: ${form.type}`)
  const body = encodeURIComponent(`Nama: ${form.name}\nEmail: ${form.email}\nKebutuhan: ${form.type}\n\n${form.message}`)
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
}
const field = 'mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'
</script>

<template>
  <section class="container-page grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.1fr]">
    <div>
      <Eyebrow>Contact</Eyebrow>
      <h1 class="display mt-6 text-[clamp(2.5rem,6vw,5rem)]">Ceritakan <span class="text-brand">proyekmu</span></h1>
      <p class="lead mt-8 max-w-md">Isi formulir singkat ini. Kami akan membalas dengan gambaran scope dan langkah berikutnya.</p>
      <dl class="mt-10 space-y-5 text-sm">
        <div><dt class="wide text-[11px] text-brand">Email</dt><dd class="mt-1"><a :href="`mailto:${site.email}`" class="font-semibold hover:text-brand">{{ site.email }}</a></dd></div>
        <div><dt class="wide text-[11px] text-brand">Lokasi</dt><dd class="mt-1 font-semibold">{{ site.location }}</dd></div>
        <div><dt class="wide text-[11px] text-brand">GitHub</dt><dd class="mt-1"><a :href="site.github" target="_blank" rel="noopener" class="font-semibold hover:text-brand">Repositori proyek</a></dd></div>
      </dl>
    </div>

    <form class="rounded-2xl bg-soft p-7 sm:p-9" @submit.prevent="submit">
      <label class="block text-sm font-semibold">Nama
        <input v-model="form.name" required type="text" autocomplete="name" :class="field" />
      </label>
      <label class="mt-5 block text-sm font-semibold">Email
        <input v-model="form.email" required type="email" autocomplete="email" :class="field" />
      </label>
      <label class="mt-5 block text-sm font-semibold">Kebutuhan
        <select v-model="form.type" :class="field"><option v-for="t in types" :key="t">{{ t }}</option></select>
      </label>
      <label class="mt-5 block text-sm font-semibold">Ceritakan singkat
        <textarea v-model="form.message" required rows="5" :class="field"></textarea>
      </label>
      <button type="submit" class="mt-7 inline-flex rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark">Kirim lewat email ↗</button>
    </form>
  </section>
</template>
