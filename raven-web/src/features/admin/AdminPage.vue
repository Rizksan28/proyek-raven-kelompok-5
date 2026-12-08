<script setup>
// Halaman admin: kelola karya, anggota tim, dan isi About tanpa mengubah kode.
import { ref, computed } from 'vue'
import ProjectsAdmin from '@/features/admin/components/ProjectsAdmin.vue'
import TeamAdmin from '@/features/admin/components/TeamAdmin.vue'
import AboutAdmin from '@/features/admin/components/AboutAdmin.vue'
import { status, exportContent, importContent, resetContent } from '@/shared/composables/useContent.js'
import { btn } from '@/features/admin/admin.ui.js'
import { L, lang } from '@/shared/composables/useLang.js'

const tabs = [
  { key: 'projects', label: L('Karya', 'Work'), component: ProjectsAdmin },
  { key: 'team', label: L('Tim', 'Team'), component: TeamAdmin },
  { key: 'about', label: L('About', 'About'), component: AboutAdmin },
]
const active = ref('projects')
const current = computed(() => tabs.find((tab) => tab.key === active.value).component)
// Naik setiap import atau reset, supaya form yang terbuka dibuat ulang dari data terbaru.
const version = ref(0)

const notice = ref(null)
let timer
function notify(message) {
  const storageFull = L('Gagal menyimpan: penyimpanan browser penuh. Perkecil atau hapus gambar hasil unggahan.', 'Save failed: browser storage is full. Shrink or remove uploaded images.')
  notice.value = { text: message === 'storage' ? storageFull : message, error: message === 'storage' }
  clearTimeout(timer)
  timer = setTimeout(() => { notice.value = null }, 4000)
}

function download() {
  const url = URL.createObjectURL(new Blob([exportContent()], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'raven-content.json' })
  a.click()
  URL.revokeObjectURL(url)
}

async function upload(e) {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  try {
    const ok = importContent(JSON.parse(await file.text()))
    version.value++
    notify(ok ? L('Data berhasil diimpor.', 'Data imported.') : 'storage')
  } catch {
    notify(L('File tidak valid. Pakai file hasil Export.', 'Invalid file. Use a file from Export.'))
  }
}

const confirmReset = ref(false)
function reset() {
  resetContent()
  confirmReset.value = false
  version.value++
  notify(L('Data kembali ke bawaan.', 'Data restored to default.'))
}

const savedAt = computed(() => status.savedAt && new Date(status.savedAt).toLocaleString(lang.value === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }))
</script>

<template>
  <section data-learn="admin" class="container-page pb-24 pt-12 sm:pt-16">
    <p class="wide flex items-center gap-4 text-[11px] text-brand"><span class="h-px w-8 bg-brand"></span>Admin</p>
    <div class="mt-5 flex flex-wrap items-end justify-between gap-6">
      <h1 class="display text-[clamp(2.25rem,5vw,3.75rem)]">{{ $t('Kelola konten', 'Manage content') }}</h1>
      <div class="flex flex-wrap gap-2">
        <button type="button" :class="btn.ghost" @click="download">Export JSON</button>
        <label :class="btn.ghost" class="cursor-pointer">Import JSON<input type="file" accept="application/json,.json" class="sr-only" @change="upload" /></label>
        <button type="button" :class="btn.danger" :disabled="!status.edited" @click="confirmReset = true">Reset</button>
      </div>
    </div>

    <div class="mt-6 rounded-xl border border-line bg-soft px-5 py-4 text-sm leading-relaxed text-muted">
      <p v-if="status.edited"><strong class="text-ink">{{ $t('Memakai data hasil edit', 'Using edited data') }}</strong> · {{ $t('terakhir disimpan', 'last saved') }} {{ savedAt }}</p>
      <p v-else><strong class="text-ink">{{ $t('Memakai data bawaan', 'Using default data') }}</strong> {{ $t('dari file *.data.js.', 'from the *.data.js files.') }}</p>
      <p class="mt-1">{{ $t('Perubahan tersimpan di browser ini saja. Supaya terlihat oleh semua pengunjung, Export JSON lalu salin isinya ke file data dan deploy ulang.', 'Changes are stored in this browser only. To show them to every visitor, export the JSON, copy it into the data files, and redeploy.') }}</p>
    </div>

    <div v-if="confirmReset" class="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4" role="alert">
      <span class="text-sm font-semibold text-red-700">{{ $t('Semua perubahan di browser ini akan hilang. Lanjutkan?', 'All changes in this browser will be lost. Continue?') }}</span>
      <button type="button" :class="btn.danger" class="!py-1.5" @click="reset">{{ $t('Ya, reset', 'Yes, reset') }}</button>
      <button type="button" :class="btn.ghost" class="!py-1.5" @click="confirmReset = false">{{ $t('Batal', 'Cancel') }}</button>
    </div>

    <div role="tablist" :aria-label="$t('Bagian konten', 'Content sections')" class="mt-10 flex gap-1 border-b border-line">
      <button
        v-for="tab in tabs" :key="tab.key" type="button" role="tab" :aria-selected="active === tab.key"
        class="-mb-px border-b-2 px-5 py-3 text-sm font-bold transition-colors"
        :class="active === tab.key ? 'border-brand text-brand' : 'border-transparent text-muted hover:text-ink'"
        @click="active = tab.key"
      >{{ $t(tab.label) }}</button>
    </div>

    <div class="mt-8" role="tabpanel">
      <component :is="current" :key="`${active}-${version}`" @notify="notify" />
    </div>

    <Transition name="page">
      <p
        v-if="notice" role="status"
        class="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg"
        :class="notice.error ? 'bg-red-600' : 'bg-ink'"
      >{{ $t(notice.text) }}</p>
    </Transition>
  </section>
</template>
