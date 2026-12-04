<script setup>
// Pembuka halaman dalam: label, judul besar, paragraf.
import Eyebrow from '@/shared/ui/Eyebrow.vue'
defineProps({ eyebrow: String, title: String, accent: String, text: String })
</script>

<template>
  <section data-learn="pagehero" class="container-page pb-6 pt-16 sm:pt-24">
    <Eyebrow v-reveal>{{ eyebrow }}</Eyebrow>
    <h1 v-reveal class="display mt-6 max-w-4xl text-[clamp(2.5rem,6vw,5rem)]">
      {{ title }}<template v-if="accent">{{ ' ' }}<span class="text-brand">{{ accent }}</span></template>
    </h1>
    <p v-if="text" v-reveal="{ delay: 100 }" class="lead mt-6 max-w-xl">{{ text }}</p>
  </section>
</template>
