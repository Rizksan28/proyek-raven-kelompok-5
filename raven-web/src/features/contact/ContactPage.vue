<script setup>
import { computed, reactive, ref } from 'vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import SocialLink from '@/shared/ui/SocialLink.vue'
import { site } from '@/shared/data/site.data.js'
import { lang } from '@/shared/composables/useLang.js'
import { content } from '@/shared/composables/useContent.js'
import { enabled, db } from '@/shared/lib/supabase.js'

// value tetap sama di dua bahasa, label menyesuaikan bahasa aktif.
const types = [
  { value: 'website', id: 'Website / company profile', en: 'Website / company profile' },
  { value: 'platform', id: 'Platform / aplikasi web', en: 'Platform / web application' },
  { value: 'uiux', id: 'UI/UX design', en: 'UI/UX design' },
  { value: 'consult', id: 'Konsultasi', en: 'Consultation' },
  { value: 'other', id: 'Lainnya', en: 'Other' },
]
const form = reactive({ name: '', email: '', type: types[0].value, message: '' })

// LinkedIn anggota diambil dari data tim, jadi ikut berubah kalau diedit dari /admin.
const linkedins = computed(() => content.team.flatMap((m) => {
  const link = m.links.find((l) => l.type === 'linkedin')
  return link ? [{ name: m.name, url: link.url }] : []
}))

// idle | sending | sent | failed
const state = ref('idle')

// Dengan Supabase, pesan disimpan ke tabel messages dan dibaca admin di /admin.
// Tanpa Supabase (atau kalau gagal), form membuka aplikasi email dengan isi yang sudah terisi.
async function submit() {
  if (!enabled) return openMail()
  state.value = 'sending'
  try {
    await db.insert('messages', { name: form.name.trim(), email: form.email.trim(), type: types.find((x) => x.value === form.type).en, message: form.message.trim() })
    state.value = 'sent'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    state.value = 'failed'
  }
}

function openMail() {
  const label = types.find((x) => x.value === form.type)[lang.value]
  const subject = encodeURIComponent(`Inquiry: ${label}`)
  const body = encodeURIComponent(
    lang.value === 'en'
      ? `Name: ${form.name}\nEmail: ${form.email}\nNeed: ${label}\n\n${form.message}`
      : `Nama: ${form.name}\nEmail: ${form.email}\nKebutuhan: ${label}\n\n${form.message}`,
  )
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
}
const field = 'mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'
</script>

<template>
  <section class="container-page grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-[1fr_1.1fr]">
    <div>
      <Eyebrow>Contact</Eyebrow>
      <h1 class="display mt-6 text-[clamp(2.5rem,6vw,5rem)]">{{ $t('Ceritakan', 'Tell us about') }} <span class="text-brand">{{ $t('proyekmu', 'your project') }}</span></h1>
      <p class="lead mt-8 max-w-md">{{ $t('Isi formulir singkat ini. Kami akan membalas dengan gambaran scope dan langkah berikutnya.', 'Fill in this short form. We will reply with an outline of scope and next steps.') }}</p>
      <dl class="mt-10 space-y-5 text-sm">
        <div><dt class="wide text-[11px] text-brand">Email</dt><dd class="mt-1"><a :href="`mailto:${site.email}`" class="font-semibold hover:text-brand">{{ site.email }}</a></dd></div>
        <div><dt class="wide text-[11px] text-brand">{{ $t('Lokasi', 'Location') }}</dt><dd class="mt-1 font-semibold">{{ site.location }}</dd></div>
        <div><dt class="wide text-[11px] text-brand">GitHub</dt><dd class="mt-1"><a :href="site.github" target="_blank" rel="noopener" class="font-semibold hover:text-brand">{{ $t('Repository proyek', 'Project repository') }}</a></dd></div>
        <div><dt class="wide text-[11px] text-brand">LinkedIn</dt><dd class="mt-2 flex max-w-md flex-wrap gap-2"><SocialLink v-for="l in linkedins" :key="l.name" type="linkedin" :url="l.url" :label="l.name" /></dd></div>
      </dl>
    </div>

    <form data-learn="contact" class="rounded-2xl bg-soft p-7 sm:p-9" @submit.prevent="submit">
      <label class="block text-sm font-semibold">{{ $t('Nama', 'Name') }}
        <input v-model="form.name" required type="text" autocomplete="name" :class="field" />
      </label>
      <label class="mt-5 block text-sm font-semibold">Email
        <input v-model="form.email" required type="email" autocomplete="email" :class="field" />
      </label>
      <label class="mt-5 block text-sm font-semibold">{{ $t('Kebutuhan', 'What you need') }}
        <select v-model="form.type" :class="field"><option v-for="o in types" :key="o.value" :value="o.value">{{ o[lang] }}</option></select>
      </label>
      <label class="mt-5 block text-sm font-semibold">{{ $t('Ceritakan singkat', 'Tell us briefly') }}
        <textarea v-model="form.message" required rows="5" :class="field"></textarea>
      </label>
      <p v-if="state === 'sent'" class="mt-6 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-brand" role="status">{{ $t('Pesan terkirim. Kami akan membalas lewat email.', 'Message sent. We will reply by email.') }}</p>
      <p v-if="state === 'failed'" class="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">
        {{ $t('Pesan gagal terkirim.', 'The message could not be sent.') }}
        <button type="button" class="underline" @click="openMail">{{ $t('Kirim lewat email saja', 'Send by email instead') }}</button>
      </p>
      <button type="submit" :disabled="state === 'sending'" class="mt-7 inline-flex rounded-lg bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50">
        <template v-if="!enabled">{{ $t('Kirim lewat email', 'Send by email') }} ↗</template>
        <template v-else-if="state === 'sending'">{{ $t('Mengirim...', 'Sending...') }}</template>
        <template v-else>{{ $t('Kirim pesan', 'Send message') }}</template>
      </button>
    </form>
  </section>
</template>
