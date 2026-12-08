<script setup>
// Tab Karya: daftar, urutan, tambah, edit, dan hapus karya.
import { ref, computed } from 'vue'
import ProjectForm from '@/features/admin/components/ProjectForm.vue'
import { content, status, saveProject, removeProject, move } from '@/shared/composables/useContent.js'
import { btn } from '@/features/admin/admin.ui.js'
import { t } from '@/shared/composables/useLang.js'

const emit = defineEmits(['notify'])

// null = daftar, 'new' = form baru, selain itu = slug yang sedang diedit.
const editing = ref(null)
const confirmSlug = ref(null)
const current = computed(() => content.projects.find((p) => p.slug === editing.value) ?? null)
const slugs = computed(() => content.projects.map((p) => p.slug))
const members = computed(() => content.team.map((m) => m.name))

async function onSave(data) {
  const ok = await saveProject(data, editing.value === 'new' ? null : editing.value)
  emit('notify', ok ? { id: `${data.name} tersimpan.`, en: `${data.name} saved.` } : status.error)
  editing.value = null
}
async function onRemove(p) {
  confirmSlug.value = null
  const ok = await removeProject(p.slug)
  emit('notify', ok ? { id: `${p.name} dihapus.`, en: `${p.name} deleted.` } : status.error)
}
const reorder = async (i, dir) => { if (!(await move(content.projects, i, dir)) && status.error) emit('notify', status.error) }
</script>

<template>
  <ProjectForm
    v-if="editing" :key="editing" :project="current" :taken-slugs="slugs" :members="members"
    @save="onSave" @cancel="editing = null"
  />

  <div v-else>
    <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
      <p class="text-sm text-muted">{{ $t(`${content.projects.length} karya. Urutan di sini sama dengan urutan di halaman Work dan roda karya.`, `${content.projects.length} projects. The order here matches the Work page and the project wheel.`) }}</p>
      <button type="button" :class="btn.primary" @click="editing = 'new'">+ {{ $t('Tambah karya', 'New project') }}</button>
    </div>

    <ul data-learn="adminlist" class="divide-y divide-line border-y border-line">
      <li v-for="(p, i) in content.projects" :key="p.slug" class="flex flex-wrap items-center gap-4 py-4">
        <img :src="p.cover" alt="" class="h-14 w-20 shrink-0 rounded-lg bg-soft object-cover" />
        <div class="min-w-0 flex-1">
          <p class="font-bold">{{ p.name }}</p>
          <p class="truncate text-xs text-muted">/work/{{ p.slug }} · {{ t(p.sector) }} · {{ p.year }}</p>
        </div>

        <div v-if="confirmSlug === p.slug" class="flex flex-wrap items-center gap-2" role="alert">
          <span class="text-sm font-semibold text-red-700">{{ $t('Hapus karya ini?', 'Delete this project?') }}</span>
          <button type="button" :class="btn.danger" class="!py-1.5" @click="onRemove(p)">{{ $t('Ya, hapus', 'Yes, delete') }}</button>
          <button type="button" :class="btn.ghost" class="!py-1.5" @click="confirmSlug = null">{{ $t('Batal', 'Cancel') }}</button>
        </div>
        <div v-else class="flex flex-wrap items-center gap-1.5">
          <button type="button" :class="btn.icon" :disabled="i === 0" :aria-label="$t('Naikkan', 'Move up')" @click="reorder(i, -1)">↑</button>
          <button type="button" :class="btn.icon" :disabled="i === content.projects.length - 1" :aria-label="$t('Turunkan', 'Move down')" @click="reorder(i, 1)">↓</button>
          <RouterLink :to="`/work/${p.slug}`" :class="btn.ghost" class="!py-1.5">{{ $t('Lihat', 'View') }}</RouterLink>
          <button type="button" :class="btn.ghost" class="!py-1.5" @click="editing = p.slug">Edit</button>
          <!-- Roda karya di beranda butuh minimal satu karya. -->
          <button type="button" :class="btn.danger" class="!py-1.5" :disabled="content.projects.length === 1" @click="confirmSlug = p.slug">{{ $t('Hapus', 'Delete') }}</button>
        </div>
      </li>
    </ul>
  </div>
</template>
