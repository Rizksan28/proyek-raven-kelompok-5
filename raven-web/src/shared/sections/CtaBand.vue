<script setup>
import BaseButton from '@/shared/ui/BaseButton.vue'
import { site } from '@/shared/data/site.data.js'
defineProps({
  line1: { type: [String, Object], default: () => ({ id: 'Mari bangun', en: "Let's build" }) },
  line2: { type: [String, Object], default: () => ({ id: 'sesuatu yang hebat.', en: 'something great.' }) },
})
</script>

<template>
  <section data-learn="cta" class="container-page pb-16 sm:pb-24">
    <!-- Outline fokus dibuat putih karena latarnya biru brand. -->
    <div class="rounded-[28px] bg-brand px-6 py-16 text-white sm:px-14 sm:py-24 [&_:focus-visible]:outline-white">
      <p v-reveal class="wide flex items-center gap-4 text-[11px] text-white/80"><span class="h-px w-8 bg-sky"></span>{{ $t('Punya proyek digital?', 'Have a digital project?') }}</p>
      <h2 v-reveal class="display mt-6 max-w-3xl text-[clamp(2.5rem,6.5vw,5.5rem)]">{{ $t(line1) }} {{ $t(line2) }}</h2>
      <div v-reveal="{ delay: 120 }" class="mt-10 flex flex-wrap items-center gap-6">
        <BaseButton to="/contact" variant="light" arrow>Start a Project</BaseButton>
        <a :href="`mailto:${site.email}`" class="text-sm text-white/80 underline underline-offset-4 hover:text-white">{{ site.email }}</a>
      </div>
    </div>
  </section>
</template>
