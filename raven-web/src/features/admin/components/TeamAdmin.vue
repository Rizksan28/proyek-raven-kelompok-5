<script setup>
// Tab Tim: daftar, urutan, tambah, edit, dan hapus anggota.
import { ref, computed } from 'vue'
import MemberForm from '@/features/admin/components/MemberForm.vue'
import { content, status, saveMember, removeMember, move } from '@/shared/composables/useContent.js'
import { btn } from '@/features/admin/admin.ui.js'

const emit = defineEmits(['notify'])

// null = daftar, 'new' = form baru, selain itu = nama anggota yang sedang diedit.
const editing = ref(null)
const confirmName = ref(null)
const current = computed(() => content.team.find((m) => m.name === editing.value) ?? null)
const names = computed(() => content.team.map((m) => m.name))
const usedIn = (name) => content.projects.filter((p) => p.contributions.some((c) => c.member === name)).length

async function onSave(data) {
  const ok = await saveMember(data, editing.value === 'new' ? null : editing.value)
  emit('notify', ok ? { id: `${data.name} tersimpan.`, en: `${data.name} saved.` } : status.error)
  editing.value = null
}
const reorder = async (i, dir) => { if (!(await move(content.team, i, dir)) && status.error) emit('notify', status.error) }
async function onRemove(m) {
  confirmName.value = null
  const ok = await removeMember(m.name)
  emit('notify', ok ? { id: `${m.name} dihapus.`, en: `${m.name} deleted.` } : status.error)
}
</script>

<template>
  <MemberForm v-if="editing" :key="editing" :member="current" :taken-names="names" @save="onSave" @cancel="editing = null" />

  <div v-else>
    <div class="mb-5 flex flex-wrap items-center justify-between gap-4">
      <p class="text-sm text-muted">{{ $t(`${content.team.length} anggota. Nama dipakai untuk menghubungkan kontribusi di setiap karya.`, `${content.team.length} members. Names link contributions on each project.`) }}</p>
      <button type="button" :class="btn.primary" @click="editing = 'new'">+ {{ $t('Tambah anggota', 'New member') }}</button>
    </div>

    <ul data-learn="adminlist" class="divide-y divide-line border-y border-line">
      <li v-for="(m, i) in content.team" :key="m.name" class="flex flex-wrap items-center gap-4 py-4">
        <img v-if="m.photo" :src="m.photo" alt="" class="h-14 w-14 shrink-0 rounded-full bg-soft object-cover object-top" />
        <span v-else class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-soft font-bold text-muted">{{ m.name[0] }}</span>
        <div class="min-w-0 flex-1">
          <p class="font-bold">{{ m.name }} <span class="wide ml-2 text-[10px] text-brand">{{ m.position }}</span></p>
          <p class="truncate text-xs text-muted">{{ m.role }} · {{ $t(`${usedIn(m.name)} karya`, `${usedIn(m.name)} projects`) }}</p>
        </div>

        <div v-if="confirmName === m.name" class="flex flex-wrap items-center gap-2" role="alert">
          <span class="text-sm font-semibold text-red-700">{{ $t(`Hapus? Kontribusinya di ${usedIn(m.name)} karya ikut terhapus.`, `Delete? Their contributions on ${usedIn(m.name)} projects are removed too.`) }}</span>
          <button type="button" :class="btn.danger" class="!py-1.5" @click="onRemove(m)">{{ $t('Ya, hapus', 'Yes, delete') }}</button>
          <button type="button" :class="btn.ghost" class="!py-1.5" @click="confirmName = null">{{ $t('Batal', 'Cancel') }}</button>
        </div>
        <div v-else class="flex flex-wrap items-center gap-1.5">
          <button type="button" :class="btn.icon" :disabled="i === 0" :aria-label="$t('Naikkan', 'Move up')" @click="reorder(i, -1)">↑</button>
          <button type="button" :class="btn.icon" :disabled="i === content.team.length - 1" :aria-label="$t('Turunkan', 'Move down')" @click="reorder(i, 1)">↓</button>
          <button type="button" :class="btn.ghost" class="!py-1.5" @click="editing = m.name">Edit</button>
          <button type="button" :class="btn.danger" class="!py-1.5" :disabled="content.team.length === 1" @click="confirmName = m.name">{{ $t('Hapus', 'Delete') }}</button>
        </div>
      </li>
    </ul>
  </div>
</template>
