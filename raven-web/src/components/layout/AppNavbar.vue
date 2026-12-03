<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks } from '../../data/site'
import BaseWordmark from '../ui/BaseWordmark.vue'
import BaseButton from '../ui/BaseButton.vue'
import ScrollProgress from './ScrollProgress.vue'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <ScrollProgress />
  <header class="sticky top-0 z-50 bg-paper/85 backdrop-blur-md">
    <div class="mx-auto grid h-[76px] w-full max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-6 px-5 sm:px-8">
      <RouterLink to="/" aria-label="Raven, ke beranda"><BaseWordmark /></RouterLink>

      <nav class="hidden items-center justify-center gap-10 md:flex" aria-label="Utama">
        <RouterLink v-for="l in navLinks" :key="l.to" :to="l.to" class="relative py-2 text-[15px] font-medium text-ink transition-colors hover:text-brand" exact-active-class="!text-brand nav-active">{{ l.label }}</RouterLink>
      </nav>
      <span class="md:hidden"></span>

      <div class="hidden md:block"><BaseButton to="/contact" arrow>Start a Project</BaseButton></div>
      <button class="grid h-10 w-10 place-items-center rounded-lg border border-line md:hidden" :aria-expanded="open" aria-label="Buka menu" @click="open = !open">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" /><path v-else d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </div>

    <nav v-show="open" class="border-t border-line bg-paper px-5 pb-5 pt-2 md:hidden" aria-label="Menu seluler">
      <RouterLink v-for="l in navLinks" :key="l.to" :to="l.to" class="block border-b border-line py-3.5 text-lg font-semibold" @click="open = false">{{ l.label }}</RouterLink>
      <BaseButton to="/contact" arrow class="mt-4 w-full">Start a Project</BaseButton>
    </nav>
  </header>
</template>

<style scoped>
.nav-active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: var(--color-brand); }
</style>
