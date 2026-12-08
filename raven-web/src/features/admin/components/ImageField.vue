<script setup>
// Gambar dari URL atau unggahan. Unggahan disimpan sebagai data URL, jadi ukurannya dibatasi.
import { ref } from 'vue'
import { input, label as labelClass, btn } from '@/features/admin/admin.ui.js'

const model = defineModel({ type: String, default: '' })
defineProps({ label: String, required: Boolean })

const MAX_KB = 400
const error = ref('')

function upload(e) {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  if (file.size > MAX_KB * 1024) { error.value = `max ${MAX_KB} KB`; return }
  const reader = new FileReader()
  reader.onload = () => { model.value = reader.result; error.value = '' }
  reader.readAsDataURL(file)
}
</script>

<template>
  <div>
    <span :class="labelClass">{{ label }}<span v-if="required" class="text-brand"> *</span></span>
    <div class="flex items-start gap-3">
      <img v-if="model" :src="model" alt="" class="h-16 w-16 shrink-0 rounded-lg border border-line bg-soft object-cover" />
      <div class="min-w-0 flex-1 space-y-2">
        <input
          :value="model.startsWith('data:') ? '' : model"
          :placeholder="model.startsWith('data:') ? $t('Gambar hasil unggahan', 'Uploaded image') : 'https://...'"
          :required="required && !model" :class="input" type="text"
          @input="model = $event.target.value.trim()"
        />
        <div class="flex flex-wrap items-center gap-3">
          <label :class="btn.ghost" class="cursor-pointer !px-3 !py-1.5 text-xs">
            {{ $t('Unggah gambar', 'Upload image') }}
            <input type="file" accept="image/*" class="sr-only" @change="upload" />
          </label>
          <span class="text-xs text-muted">{{ $t(`Maks ${MAX_KB} KB`, `Max ${MAX_KB} KB`) }}</span>
          <span v-if="error" class="text-xs font-semibold text-red-600" role="alert">{{ $t('File terlalu besar', 'File too large') }} ({{ error }})</span>
        </div>
      </div>
    </div>
  </div>
</template>
