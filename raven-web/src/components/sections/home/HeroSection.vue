<script setup>
import BaseButton from '../../ui/BaseButton.vue'
import Eyebrow from '../../ui/Eyebrow.vue'
import { site } from '../../../data/site'

const steps = ['Analysis', 'Design', 'Development', 'Launch']
</script>

<template>
  <section class="container-page grid items-center gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-24">
    <div>
      <Eyebrow v-reveal>{{ site.descriptor }} · {{ site.location }}</Eyebrow>
      <h1 class="display mt-7 text-[clamp(2.75rem,6vw,5.25rem)]">
        <span v-reveal class="block">We build digital</span>
        <span v-reveal="{ delay: 100 }" class="block">products for</span>
        <span v-reveal="{ delay: 200 }" class="block text-brand">companies.</span>
      </h1>
      <p v-reveal="{ delay: 300 }" class="lead mt-8 max-w-md">{{ site.tagline }}</p>
      <div v-reveal="{ delay: 400 }" class="mt-9 flex flex-wrap gap-3">
        <BaseButton to="/contact" arrow>Start a Project</BaseButton>
        <BaseButton to="/work" variant="secondary">See our work</BaseButton>
      </div>
    </div>

    <div v-reveal="{ delay: 150 }" class="relative hidden overflow-hidden rounded-[28px] bg-brand p-10 text-white lg:block lg:min-h-[480px]">
      <svg v-parallax="0.12" class="absolute inset-x-0 top-[-15%] h-[130%] w-full text-white" viewBox="0 0 400 480" fill="none" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="currentColor" opacity=".12">
          <rect x="190" y="150" width="90" height="330" /><rect x="285" y="220" width="70" height="260" /><rect x="90" y="270" width="95" height="210" />
        </g>
        <g stroke="currentColor" stroke-width="1" opacity=".25">
          <path d="M190 190h90M190 230h90M190 270h90M190 310h90M190 350h90M190 390h90M190 430h90" />
          <path d="M285 260h70M285 300h70M285 340h70M285 380h70M285 420h70" />
          <path d="M90 310h95M90 350h95M90 390h95M90 430h95" />
        </g>
      </svg>
      <ol class="relative space-y-3">
        <li v-for="(s, i) in steps" :key="s" class="flex items-baseline gap-4 text-2xl font-bold tracking-tight">
          <span class="wide text-[11px] text-sky">0{{ i + 1 }}</span>{{ s }}
        </li>
      </ol>
    </div>
  </section>
</template>
