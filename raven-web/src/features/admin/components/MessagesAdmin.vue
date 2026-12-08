<script setup>
// Tab Pesan: daftar pesan dari form Contact yang tersimpan di Supabase.
// Contoh fetch API dengan tiga keadaan: loading, error, dan kosong.
import { ref, onMounted } from 'vue'
import { db } from '@/shared/lib/supabase.js'
import { btn } from '@/features/admin/admin.ui.js'
import { lang } from '@/shared/composables/useLang.js'

const emit = defineEmits(['notify'])

const messages = ref([])
const loading = ref(true)
const failed = ref(false)
const confirmId = ref(null)

async function load() {
  loading.value = true
  failed.value = false
  try {
    messages.value = await db.select('messages', 'select=*&order=created_at.desc')
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

async function remove(m) {
  confirmId.value = null
  try {
    await db.remove('messages', `id=eq.${m.id}`)
    messages.value = messages.value.filter((x) => x.id !== m.id)
    emit('notify', { id: 'Pesan dihapus.', en: 'Message deleted.' })
  } catch {
    emit('notify', 'save')
  }
}

const when = (iso) => new Date(iso).toLocaleString(lang.value === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })
onMounted(load)
</script>

<template>
  <div data-learn="adminmessages">
    <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
      <p class="text-sm text-muted">{{ $t('Pesan dari form Contact, terbaru di atas.', 'Messages from the Contact form, newest first.') }}</p>
      <button type="button" :class="btn.ghost" :disabled="loading" @click="load">{{ $t('Muat ulang', 'Reload') }}</button>
    </div>

    <p v-if="loading" class="py-10 text-center text-sm text-muted" role="status">{{ $t('Memuat pesan...', 'Loading messages...') }}</p>
    <div v-else-if="failed" class="rounded-xl bg-red-50 px-5 py-4 text-sm font-semibold text-red-700" role="alert">
      {{ $t('Pesan gagal dimuat. Pastikan akunmu terdaftar sebagai admin.', 'Messages failed to load. Make sure your account is registered as an admin.') }}
    </div>
    <p v-else-if="!messages.length" class="rounded-xl border border-dashed border-line py-10 text-center text-sm text-muted">{{ $t('Belum ada pesan masuk.', 'No messages yet.') }}</p>

    <ul v-else class="space-y-4">
      <li v-for="m in messages" :key="m.id" class="rounded-xl border border-line bg-white/70 p-5">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p class="font-bold">{{ m.name }} <a :href="`mailto:${m.email}`" class="ml-1 text-sm font-medium text-brand">{{ m.email }}</a></p>
            <p class="mt-1 text-xs text-muted">{{ m.type }} · {{ when(m.created_at) }}</p>
          </div>
          <div v-if="confirmId === m.id" class="flex items-center gap-2" role="alert">
            <span class="text-sm font-semibold text-red-700">{{ $t('Hapus pesan?', 'Delete message?') }}</span>
            <button type="button" :class="btn.danger" class="!py-1.5" @click="remove(m)">{{ $t('Ya', 'Yes') }}</button>
            <button type="button" :class="btn.ghost" class="!py-1.5" @click="confirmId = null">{{ $t('Batal', 'Cancel') }}</button>
          </div>
          <button v-else type="button" :class="btn.danger" class="!py-1.5" @click="confirmId = m.id">{{ $t('Hapus', 'Delete') }}</button>
        </div>
        <p class="mt-3 whitespace-pre-line text-sm leading-relaxed">{{ m.message }}</p>
      </li>
    </ul>
  </div>
</template>
