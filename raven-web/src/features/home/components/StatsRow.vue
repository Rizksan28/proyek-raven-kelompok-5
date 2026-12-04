<script setup>
import { services } from '@/features/services/services.data.js'
import { achievements } from '@/features/achievements/achievements.data.js'
import { projects } from '@/features/work/projects.data.js'
import { L } from '@/shared/composables/useLang.js'

const stats = [
  { value: '4', label: L('Spesialis dalam satu tim', 'Specialists in one team') },
  { value: String(services.length), label: L('Layanan inti', 'Core services') },
  { value: String(projects.filter((p) => p.type.en === 'Product concept').length), label: L('Konsep produk', 'Product concepts') },
  { value: String(achievements.length), label: L('Penghargaan kompetisi', 'Competition awards') },
]
</script>

<template>
  <section data-learn="stats" class="container-page">
    <dl class="grid grid-cols-2 gap-y-8 border-y border-line py-10 lg:grid-cols-4">
      <div v-for="(s, i) in stats" :key="s.label" v-reveal="{ delay: i * 80 }">
        <dt class="display text-[clamp(2.75rem,5vw,4rem)] text-brand">{{ s.value }}</dt>
        <dd class="mt-1 text-sm text-muted">{{ $t(s.label) }}</dd>
      </div>
    </dl>
  </section>
</template>
