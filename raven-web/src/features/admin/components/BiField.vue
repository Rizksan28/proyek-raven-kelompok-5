<script setup>
// Input dua bahasa. v-model berisi { id, en }.
import { computed } from 'vue'
import { input, label as labelClass, bi } from '@/features/admin/admin.ui.js'

const model = defineModel({ type: [Object, String], default: () => ({ id: '', en: '' }) })
defineProps({ label: String, multiline: Boolean, required: Boolean })

const value = computed(() => bi(model.value))
const set = (lang, text) => { model.value = { ...value.value, [lang]: text } }
</script>

<template>
  <div data-learn="bifield">
    <span :class="labelClass">{{ label }}<span v-if="required" class="text-brand"> *</span></span>
    <div class="grid gap-2 sm:grid-cols-2">
      <label v-for="lang in ['id', 'en']" :key="lang" class="relative block">
        <span class="absolute left-3 top-2.5 text-[10px] font-bold uppercase text-brand">{{ lang }}</span>
        <component
          :is="multiline ? 'textarea' : 'input'"
          :value="value[lang]" :rows="multiline ? 3 : undefined" :required="required && lang === 'id'"
          :class="input" class="pl-10"
          :aria-label="`${label || $t('Teks', 'Text')} (${lang.toUpperCase()})`"
          @input="set(lang, $event.target.value)"
        />
      </label>
    </div>
  </div>
</template>
