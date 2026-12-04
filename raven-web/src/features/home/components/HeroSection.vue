<script setup>
import BaseButton from '@/shared/ui/BaseButton.vue'
import Eyebrow from '@/shared/ui/Eyebrow.vue'
import building from '@/features/home/images/building.svg'
import { site } from '@/shared/data/site.data.js'

const steps = ['Analysis', 'Design', 'Development', 'Launch']
</script>

<template>
  <section data-learn="hero" class="container-page grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24">
    <div>
      <Eyebrow v-reveal>{{ site.descriptor }} · {{ site.location }}</Eyebrow>
      <h1 class="display mt-7 text-[clamp(2.75rem,6vw,5.25rem)]">
        <span v-reveal class="block">{{ $t('Kami membangun', 'We build digital') }}</span>
        <span v-reveal="{ delay: 100 }" class="block">{{ $t('produk digital untuk', 'products for') }}</span>
        <span v-reveal="{ delay: 200 }" class="block text-brand">{{ $t('perusahaan.', 'companies.') }}</span>
      </h1>
      <p v-reveal="{ delay: 300 }" class="lead mt-8 max-w-md">{{ $t(site.tagline) }}</p>
      <div v-reveal="{ delay: 400 }" class="mt-9 flex flex-wrap gap-3">
        <BaseButton to="/contact" arrow>Start a Project</BaseButton>
        <BaseButton to="/work" variant="secondary">{{ $t('Lihat karya kami', 'See our work') }}</BaseButton>
      </div>
    </div>

    <div v-reveal="{ delay: 150 }" class="relative min-h-[340px] sm:min-h-[460px] lg:min-h-[520px]">
      <div class="absolute right-0 top-0 h-[82%] w-[80%] bg-brand lg:-mr-8"></div>
      <ol class="absolute right-6 top-7 space-y-1 text-white sm:right-10">
        <li class="mb-3 h-px w-12 bg-white/80"></li>
        <li v-for="s in steps" :key="s" class="text-base font-medium sm:text-lg">{{ s }}</li>
      </ol>
      <img :src="building" alt="" aria-hidden="true" class="absolute bottom-0 right-0 w-[88%] lg:-mr-8" />
    </div>
  </section>
</template>
