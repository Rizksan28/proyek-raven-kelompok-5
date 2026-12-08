<script setup>
// Form tambah atau edit karya. Bekerja di salinan (draft), data asli baru berubah saat Simpan.
import { reactive, ref, computed } from 'vue'
import BiField from '@/features/admin/components/BiField.vue'
import ImageField from '@/features/admin/components/ImageField.vue'
import RepeatList from '@/features/admin/components/RepeatList.vue'
import { input, label, btn, copy, bi, tidy, toList, toText } from '@/features/admin/admin.ui.js'

const props = defineProps({
  project: { type: Object, default: null },
  takenSlugs: { type: Array, default: () => [] },
  members: { type: Array, default: () => [] },
})
const emit = defineEmits(['save', 'cancel'])

const blank = () => ({
  slug: '', name: '', type: bi(''), sector: bi(''), year: String(new Date().getFullYear()),
  summary: bi(''), capabilities: [], result: '', cover: '', status: bi(''), team: bi(''),
  liveUrl: '', repoUrl: '', overview: bi(''), challenges: [], features: [], contributions: [],
  stack: [], layout: 'wide', screens: [], wideScreens: [], proof: null, note: '',
})

const draft = reactive({ ...blank(), ...copy(props.project ?? {}) })
const tags = reactive({ capabilities: toText(draft.capabilities), stack: toText(draft.stack) })
const error = ref('')
const isNew = computed(() => !props.project)

const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
function onName(e) {
  draft.name = e.target.value
  if (isNew.value) draft.slug = slugify(draft.name)
}

function submit() {
  const slug = slugify(draft.slug)
  if (!draft.name.trim() || !slug) { error.value = 'name'; return }
  if (props.takenSlugs.includes(slug) && slug !== props.project?.slug) { error.value = 'slug'; return }
  if (!draft.cover) { error.value = 'cover'; return }
  error.value = ''
  emit('save', {
    ...copy(draft),
    slug,
    name: draft.name.trim(),
    capabilities: toList(tags.capabilities),
    stack: toList(tags.stack),
    result: tidy(bi(draft.result)),
    note: tidy(bi(draft.note)),
  })
}

const errors = {
  name: { id: 'Nama dan slug wajib diisi.', en: 'Name and slug are required.' },
  slug: { id: 'Slug sudah dipakai karya lain.', en: 'This slug is already used by another project.' },
  cover: { id: 'Gambar cover wajib diisi.', en: 'A cover image is required.' },
}
</script>

<template>
  <form data-learn="adminform" class="space-y-8 rounded-2xl border border-line bg-soft p-5 sm:p-8" @submit.prevent="submit">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <h2 class="text-2xl font-extrabold tracking-tight">{{ isNew ? $t('Tambah karya', 'New project') : $t(`Edit ${project.name}`, `Edit ${project.name}`) }}</h2>
      <p class="text-xs text-muted">{{ $t('Kolom bertanda * wajib diisi.', 'Fields marked * are required.') }}</p>
    </div>

    <section class="grid gap-5 sm:grid-cols-2">
      <label class="block"><span :class="label">{{ $t('Nama', 'Name') }}<span class="text-brand"> *</span></span>
        <input :value="draft.name" required :class="input" @input="onName" /></label>
      <label class="block"><span :class="label">Slug (URL /work/...)<span class="text-brand"> *</span></span>
        <input v-model="draft.slug" required :class="input" /></label>
      <BiField v-model="draft.sector" :label="$t('Sektor', 'Sector')" />
      <BiField v-model="draft.type" :label="$t('Jenis', 'Type')" />
      <label class="block"><span :class="label">{{ $t('Tahun', 'Year') }}</span>
        <input v-model="draft.year" :class="input" inputmode="numeric" /></label>
      <label class="block"><span :class="label">{{ $t('Tata letak tampilan', 'Screens layout') }}</span>
        <select v-model="draft.layout" :class="input"><option value="wide">wide</option><option value="phones">phones</option></select></label>
      <BiField v-model="draft.status" label="Status" />
      <BiField v-model="draft.team" :label="$t('Tim', 'Team')" />
      <BiField v-model="draft.result" :label="$t('Pencapaian (opsional)', 'Achievement (optional)')" class="sm:col-span-2" />
      <label class="block"><span :class="label">Live URL</span>
        <input v-model.trim="draft.liveUrl" type="url" placeholder="https://..." :class="input" /></label>
      <label class="block"><span :class="label">Repo URL</span>
        <input v-model.trim="draft.repoUrl" type="url" placeholder="https://github.com/..." :class="input" /></label>
      <ImageField v-model="draft.cover" label="Cover" required class="sm:col-span-2" />
    </section>

    <section class="space-y-5">
      <BiField v-model="draft.summary" :label="$t('Ringkasan', 'Summary')" multiline required />
      <BiField v-model="draft.overview" :label="$t('Tentang proyek', 'Overview')" multiline />
      <div class="grid gap-5 sm:grid-cols-2">
        <label class="block"><span :class="label">{{ $t('Kapabilitas (pisahkan dengan koma)', 'Capabilities (comma separated)') }}</span>
          <input v-model="tags.capabilities" :class="input" placeholder="UI/UX, Prototype" /></label>
        <label class="block"><span :class="label">{{ $t('Stack (pisahkan dengan koma)', 'Stack (comma separated)') }}</span>
          <input v-model="tags.stack" :class="input" placeholder="Vue 3, Vite" /></label>
      </div>
      <BiField v-model="draft.note" :label="$t('Catatan (opsional)', 'Note (optional)')" multiline />
    </section>

    <RepeatList v-model="draft.challenges" :label="$t('Masalah', 'Challenges')" :blank="() => bi('')" :add-label="{ id: 'Tambah masalah', en: 'Add challenge' }">
      <template #default="{ item, set }"><BiField :model-value="item" @update:model-value="set" /></template>
    </RepeatList>

    <RepeatList v-model="draft.features" :label="$t('Fitur', 'Features')" :blank="() => ({ title: bi(''), text: bi('') })" :add-label="{ id: 'Tambah fitur', en: 'Add feature' }">
      <template #default="{ item }">
        <div class="space-y-3"><BiField v-model="item.title" :label="$t('Judul', 'Title')" /><BiField v-model="item.text" :label="$t('Isi', 'Text')" multiline /></div>
      </template>
    </RepeatList>

    <RepeatList v-model="draft.contributions" :label="$t('Kontribusi anggota', 'Member contributions')" :blank="() => ({ member: members[0] ?? '', short: bi(''), text: bi('') })" :add-label="{ id: 'Tambah kontribusi', en: 'Add contribution' }">
      <template #default="{ item }">
        <div class="space-y-3">
          <label class="block"><span :class="label">{{ $t('Anggota', 'Member') }}</span>
            <select v-model="item.member" :class="input"><option v-for="m in members" :key="m" :value="m">{{ m }}</option></select></label>
          <BiField v-model="item.short" :label="$t('Ringkas (kartu Work)', 'Short (Work card)')" />
          <BiField v-model="item.text" :label="$t('Penjelasan (halaman detail)', 'Details (project page)')" multiline />
        </div>
      </template>
    </RepeatList>

    <RepeatList v-model="draft.screens" :label="$t('Tampilan ponsel', 'Phone screens')" :blank="() => ({ image: '', caption: bi('') })" :add-label="{ id: 'Tambah tampilan', en: 'Add screen' }">
      <template #default="{ item }"><div class="space-y-3"><ImageField v-model="item.image" :label="$t('Gambar', 'Image')" /><BiField v-model="item.caption" :label="$t('Keterangan', 'Caption')" /></div></template>
    </RepeatList>

    <RepeatList v-model="draft.wideScreens" :label="$t('Tampilan lebar', 'Wide screens')" :blank="() => ({ image: '', caption: bi('') })" :add-label="{ id: 'Tambah tampilan', en: 'Add screen' }">
      <template #default="{ item }"><div class="space-y-3"><ImageField v-model="item.image" :label="$t('Gambar', 'Image')" /><BiField v-model="item.caption" :label="$t('Keterangan', 'Caption')" /></div></template>
    </RepeatList>

    <p v-if="error" class="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{{ $t(errors[error]) }}</p>
    <div class="flex flex-wrap gap-3 border-t border-line pt-6">
      <button type="submit" :class="btn.primary">{{ $t('Simpan', 'Save') }}</button>
      <button type="button" :class="btn.ghost" @click="emit('cancel')">{{ $t('Batal', 'Cancel') }}</button>
    </div>
  </form>
</template>
