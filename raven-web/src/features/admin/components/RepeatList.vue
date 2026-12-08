<script setup>
// Daftar yang bisa ditambah, dihapus, dan diurutkan. Isi tiap item diatur lewat scoped slot.
import { btn, label as labelClass } from '@/features/admin/admin.ui.js'

const items = defineModel({ type: Array, default: () => [] })
const props = defineProps({ label: String, blank: { type: Function, required: true }, addLabel: [String, Object] })

const add = () => { items.value = [...items.value, props.blank()] }
const remove = (i) => { items.value = items.value.filter((_, j) => j !== i) }
// Untuk item berupa nilai utuh (mis. teks dua bahasa) yang diganti, bukan diubah propertinya.
const update = (i, value) => { items.value = items.value.map((x, j) => (j === i ? value : x)) }
function shift(i, dir) {
  const next = [...items.value]
  next.splice(i + dir, 0, next.splice(i, 1)[0])
  items.value = next
}
</script>

<template>
  <fieldset data-learn="repeatlist">
    <legend :class="labelClass">{{ label }} ({{ items.length }})</legend>
    <ol class="space-y-3">
      <li v-for="(item, i) in items" :key="i" class="rounded-xl border border-line bg-white/70 p-4">
        <div class="mb-3 flex items-center justify-between gap-2">
          <span class="wide text-[10px] text-brand">#{{ i + 1 }}</span>
          <div class="flex gap-1.5">
            <button type="button" :class="btn.icon" :disabled="i === 0" :aria-label="$t('Naikkan', 'Move up')" @click="shift(i, -1)">↑</button>
            <button type="button" :class="btn.icon" :disabled="i === items.length - 1" :aria-label="$t('Turunkan', 'Move down')" @click="shift(i, 1)">↓</button>
            <button type="button" :class="btn.icon" class="text-red-600" :aria-label="$t('Hapus item', 'Remove item')" @click="remove(i)">✕</button>
          </div>
        </div>
        <slot :item="item" :index="i" :set="(value) => update(i, value)" />
      </li>
    </ol>
    <button type="button" :class="btn.ghost" class="mt-3 !py-2 text-xs" @click="add">+ {{ $t(addLabel || { id: 'Tambah', en: 'Add' }) }}</button>
  </fieldset>
</template>
