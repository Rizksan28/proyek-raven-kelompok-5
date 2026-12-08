<script setup>
// Form tambah atau edit anggota tim.
import { reactive, ref, computed } from 'vue'
import BiField from '@/features/admin/components/BiField.vue'
import ImageField from '@/features/admin/components/ImageField.vue'
import RepeatList from '@/features/admin/components/RepeatList.vue'
import { input, label, btn, copy, bi } from '@/features/admin/admin.ui.js'

const props = defineProps({
  member: { type: Object, default: null },
  takenNames: { type: Array, default: () => [] },
})
const emit = defineEmits(['save', 'cancel'])

const blank = () => ({ name: '', position: '', role: '', photo: '', focus: bi(''), specialties: [], links: [] })
const draft = reactive({ ...blank(), ...copy(props.member ?? {}) })
const error = ref('')
const isNew = computed(() => !props.member)

function submit() {
  const name = draft.name.trim()
  if (!name) { error.value = 'name'; return }
  if (props.takenNames.includes(name) && name !== props.member?.name) { error.value = 'taken'; return }
  error.value = ''
  emit('save', { ...copy(draft), name, links: draft.links.filter((l) => l.url.trim()) })
}

const errors = {
  name: { id: 'Nama wajib diisi.', en: 'Name is required.' },
  taken: { id: 'Nama sudah dipakai anggota lain.', en: 'This name is already used by another member.' },
}
</script>

<template>
  <form data-learn="adminform" class="space-y-8 rounded-2xl border border-line bg-soft p-5 sm:p-8" @submit.prevent="submit">
    <h2 class="text-2xl font-extrabold tracking-tight">{{ isNew ? $t('Tambah anggota', 'New member') : $t(`Edit ${member.name}`, `Edit ${member.name}`) }}</h2>

    <section class="grid gap-5 sm:grid-cols-3">
      <label class="block"><span :class="label">{{ $t('Nama', 'Name') }}<span class="text-brand"> *</span></span>
        <input v-model="draft.name" required :class="input" /></label>
      <label class="block"><span :class="label">{{ $t('Jabatan', 'Position') }}</span>
        <input v-model="draft.position" :class="input" placeholder="CEO" /></label>
      <label class="block"><span :class="label">{{ $t('Peran', 'Role') }}</span>
        <input v-model="draft.role" :class="input" placeholder="UI/UX Designer" /></label>
      <BiField v-model="draft.focus" :label="$t('Fokus kerja', 'Focus')" multiline class="sm:col-span-3" />
      <ImageField v-model="draft.photo" :label="$t('Foto', 'Photo')" class="sm:col-span-3" />
    </section>

    <RepeatList v-model="draft.specialties" :label="$t('Keahlian', 'Specialties')" :blank="() => bi('')" :add-label="{ id: 'Tambah keahlian', en: 'Add specialty' }">
      <template #default="{ item, set }"><BiField :model-value="item" @update:model-value="set" /></template>
    </RepeatList>

    <RepeatList v-model="draft.links" :label="$t('Tautan', 'Links')" :blank="() => ({ type: 'linkedin', url: '' })" :add-label="{ id: 'Tambah tautan', en: 'Add link' }">
      <template #default="{ item }">
        <div class="grid gap-3 sm:grid-cols-[10rem_1fr]">
          <select v-model="item.type" :class="input" :aria-label="$t('Jenis tautan', 'Link type')"><option value="linkedin">LinkedIn</option><option value="portfolio">Portfolio</option></select>
          <input v-model.trim="item.url" type="url" placeholder="https://..." :class="input" :aria-label="$t('Alamat tautan', 'Link URL')" />
        </div>
      </template>
    </RepeatList>

    <p v-if="error" class="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{{ $t(errors[error]) }}</p>
    <div class="flex flex-wrap gap-3 border-t border-line pt-6">
      <button type="submit" :class="btn.primary">{{ $t('Simpan', 'Save') }}</button>
      <button type="button" :class="btn.ghost" @click="emit('cancel')">{{ $t('Batal', 'Cancel') }}</button>
    </div>
  </form>
</template>
