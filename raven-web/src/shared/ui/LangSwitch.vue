<script setup>
import { lang, setLang } from '@/shared/composables/useLang.js'
const options = [{ code: 'id', label: 'ID' }, { code: 'en', label: 'EN' }]
</script>

<template>
  <div data-learn="langswitch" class="inline-flex rounded-lg border border-line bg-white/60 p-0.5 text-xs font-bold" role="group" aria-label="Language">
    <button
      v-for="o in options" :key="o.code" type="button"
      class="rounded-md px-2.5 py-1.5 transition-colors"
      :class="lang === o.code ? 'bg-ink text-white' : 'text-muted hover:text-ink'"
      :aria-pressed="lang === o.code"
      @click="setLang(o.code)"
    >{{ o.label }}</button>
  </div>
</template>
