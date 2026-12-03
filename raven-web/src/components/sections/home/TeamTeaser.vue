<script setup>
import { team } from '../../../data/team'
import Eyebrow from '../../ui/Eyebrow.vue'
import BaseButton from '../../ui/BaseButton.vue'
</script>

<template>
  <section class="container-page section">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Eyebrow v-reveal>The team</Eyebrow>
        <h2 v-reveal class="display mt-6 text-[clamp(2rem,4vw,3.25rem)]">Empat spesialis, satu tujuan.</h2>
      </div>
      <BaseButton to="/team" variant="secondary" arrow>Meet the team</BaseButton>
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
