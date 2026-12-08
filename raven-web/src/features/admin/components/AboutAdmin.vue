<script setup>
// Tab About: ubah teks pembuka, paragraf, dan prinsip kerja di halaman About.
import { reactive } from 'vue'
import BiField from '@/features/admin/components/BiField.vue'
import RepeatList from '@/features/admin/components/RepeatList.vue'
import { content, status, saveAbout } from '@/shared/composables/useContent.js'
import { btn, copy, bi } from '@/features/admin/admin.ui.js'

const emit = defineEmits(['notify'])
const draft = reactive(copy(content.about))

async function submit() {
  const ok = await saveAbout({ ...copy(draft), paragraphs: draft.paragraphs.filter((p) => bi(p).id.trim() || bi(p).en.trim()) })
  emit('notify', ok ? { id: 'Halaman About tersimpan.', en: 'About page saved.' } : status.error)
}
const undo = () => Object.assign(draft, copy(content.about))
</script>

<template>
  <form data-learn="adminform" class="space-y-8 rounded-2xl border border-line bg-soft p-5 sm:p-8" @submit.prevent="submit">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-2xl font-extrabold tracking-tight">{{ $t('Halaman About', 'About page') }}</h2>
      <RouterLink to="/about" class="text-sm font-semibold text-brand">{{ $t('Lihat halaman', 'View page') }} →</RouterLink>
    </div>

    <BiField v-model="draft.intro" :label="$t('Teks pembuka (di bawah judul)', 'Intro (below the title)')" multiline required />
    <BiField v-model="draft.heading" :label="$t('Judul bagian', 'Section heading')" required />

    <RepeatList v-model="draft.paragraphs" :label="$t('Paragraf', 'Paragraphs')" :blank="() => bi('')" :add-label="{ id: 'Tambah paragraf', en: 'Add paragraph' }">
      <template #default="{ item, set }"><BiField :model-value="item" multiline @update:model-value="set" /></template>
    </RepeatList>

    <RepeatList v-model="draft.principles" :label="$t('Prinsip kerja', 'Principles')" :blank="() => ({ title: bi(''), text: bi('') })" :add-label="{ id: 'Tambah prinsip', en: 'Add principle' }">
      <template #default="{ item }">
        <div class="space-y-3"><BiField v-model="item.title" :label="$t('Judul', 'Title')" /><BiField v-model="item.text" :label="$t('Isi', 'Text')" multiline /></div>
      </template>
    </RepeatList>

    <div class="flex flex-wrap gap-3 border-t border-line pt-6">
      <button type="submit" :class="btn.primary" :disabled="status.saving">{{ status.saving ? $t('Menyimpan...', 'Saving...') : $t('Simpan', 'Save') }}</button>
      <button type="button" :class="btn.ghost" @click="undo">{{ $t('Batalkan perubahan', 'Discard changes') }}</button>
    </div>
  </form>
</template>
