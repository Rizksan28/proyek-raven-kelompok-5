<script setup>
import { services } from '../../../data/services'
import { achievements } from '../../../data/achievements'
import { projects } from '../../../data/projects'

const stats = [
  { value: '4', label: 'Spesialis dalam satu tim' },
  { value: String(services.length), label: 'Layanan inti' },
  { value: String(projects.filter((p) => p.type === 'Product concept').length), label: 'Konsep produk dirilis' },
  { value: String(achievements.length), label: 'Penghargaan kompetisi' },
]
</script>

<template>
  <section class="container-page">
    <dl class="grid grid-cols-2 gap-y-8 border-y border-line py-10 lg:grid-cols-4">
      <div v-for="(s, i) in stats" :key="s.label" v-reveal="{ delay: i * 80 }">
        <dt class="display text-[clamp(2.75rem,5vw,4rem)] text-brand">{{ s.value }}</dt>
        <dd class="mt-1 text-sm text-muted">{{ s.label }}</dd>
      </div>
    </dl>
  </section>
</template>
