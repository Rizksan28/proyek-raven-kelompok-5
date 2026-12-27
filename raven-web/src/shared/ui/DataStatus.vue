<script setup>
// Penanda keadaan data dari API di halaman publik: memuat, gagal (dengan coba lagi), dan kosong.
// Halaman cukup memasang <DataStatus :empty="daftar.length === 0" empty-id="..." empty-en="..." />.
import { status, reload } from '@/shared/composables/useContent.js'

defineProps({
  empty: { type: Boolean, default: false },
  emptyId: { type: String, default: 'Belum ada data untuk ditampilkan.' },
  emptyEn: { type: String, default: 'There is nothing to show yet.' },
})
</script>

<template>
  <div class="container-page">
    <p v-if="status.loading" role="status" data-testid="data-loading" class="flex items-center gap-3 rounded-xl bg-soft px-4 py-3 text-sm text-muted">
      <span class="h-2 w-2 animate-pulse rounded-full bg-brand" aria-hidden="true"></span>
      {{ $t('Memuat data terbaru...', 'Loading the latest data...') }}
    </p>
    <div v-else-if="status.error === 'load'" role="alert" data-testid="data-error" class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm">
      <p>{{ $t('Data terbaru belum bisa dimuat. Yang tampil adalah data bawaan.', 'The latest data could not be loaded. Showing the default data.') }}</p>
      <button type="button" data-testid="data-retry" class="rounded-full bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-dark" @click="reload()">
        {{ $t('Coba lagi', 'Try again') }}
      </button>
    </div>
    <p v-else-if="empty" role="status" data-testid="data-empty" class="rounded-xl border border-dashed border-line px-4 py-10 text-center text-muted">
      {{ $t(emptyId, emptyEn) }}
    </p>
  </div>
</template>
