<script setup>
// Tombol penyalaan Mode Belajar.
import { learnOn, toggleLearn } from '@/shared/composables/useLearn.js'
</script>

<template>
  <button
    type="button" role="switch" :aria-checked="learnOn"
    class="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors"
    :class="learnOn ? 'border-brand bg-brand text-white' : 'border-line bg-white/60 text-ink hover:border-brand hover:text-brand'"
    :title="$t('Tampilkan penjelasan komponen UI Lanjut', 'Show UI Lanjut component notes')"
    @click="toggleLearn"
  >
    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5" />
    </svg>
    {{ $t('Mode Belajar', 'Learn mode') }}
  </button>
</template>
