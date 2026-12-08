<script setup>
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import { content } from '@/shared/composables/useContent.js'

const team = content.team
</script>

<template>
  <section data-learn="teamteaser" class="container-page section">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Eyebrow v-reveal>{{ $t('Tim', 'The team') }}</Eyebrow>
        <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">{{ $t('Empat spesialis, satu tujuan.', 'Four specialists, one goal.') }}</h2>
      </div>
      <BaseButton to="/team" variant="secondary" arrow>{{ $t('Kenalan dengan tim', 'Meet the team') }}</BaseButton>
    </div>
    <ul class="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
      <li v-for="(m, i) in team" :key="m.name" v-reveal="{ delay: i * 80 }" class="border-b border-line py-7 sm:pr-6">
        <p class="wide text-[10px] text-brand">{{ m.position }}</p>
        <h3 class="display mt-2 text-3xl">{{ m.name }}</h3>
        <p class="mt-2 text-sm text-muted">{{ m.role }}</p>
      </li>
    </ul>
  </section>
</template>
