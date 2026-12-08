<script setup>
// Gambar dari URL atau unggahan. Dengan Supabase, unggahan masuk Storage dan yang disimpan URL-nya.
// Tanpa Supabase, unggahan disimpan sebagai data URL, jadi ukurannya dibatasi lebih kecil.
import { ref } from 'vue'
import { input, label as labelClass, btn } from '@/features/admin/admin.ui.js'
import { enabled, uploadImage } from '@/shared/lib/supabase.js'

const model = defineModel({ type: String, default: '' })
defineProps({ label: String, required: Boolean })

const MAX_KB = enabled ? 2048 : 400
const error = ref('')
const uploading = ref(false)

async function upload(e) {
  const file = e.target.files[0]
  e.target.value = ''
  if (!file) return
  if (file.size > MAX_KB * 1024) { error.value = 'size'; return }
  error.value = ''
  if (!enabled) {
    const reader = new FileReader()
    reader.onload = () => { model.value = reader.result }
    reader.readAsDataURL(file)
    return
  }
  uploading.value = true
  try { model.value = await uploadImage(file) } catch { error.value = 'upload' } finally { uploading.value = false }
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
          :aria-label="`${label} (URL)`"
          @input="model = $event.target.value.trim()"
        />
        <div class="flex flex-wrap items-center gap-3">
          <label :class="btn.ghost" class="cursor-pointer !px-3 !py-1.5 text-xs">
            {{ uploading ? $t('Mengunggah...', 'Uploading...') : $t('Unggah gambar', 'Upload image') }}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" class="sr-only" :disabled="uploading" @change="upload" />
          </label>
          <span class="text-xs text-muted">{{ $t(`Maks ${MAX_KB} KB`, `Max ${MAX_KB} KB`) }}</span>
          <span v-if="error" class="text-xs font-semibold text-red-600" role="alert">{{ error === 'size' ? $t('File terlalu besar', 'File too large') : $t('Gagal mengunggah, coba lagi', 'Upload failed, try again') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
