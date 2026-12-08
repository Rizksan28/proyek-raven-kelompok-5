<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks } from '@/shared/data/site.data.js'
import BaseWordmark from '@/shared/ui/BaseWordmark.vue'
import BaseButton from '@/shared/ui/BaseButton.vue'
import LearnToggle from '@/shared/ui/LearnToggle.vue'
import LangSwitch from '@/shared/ui/LangSwitch.vue'
import ScrollProgress from '@/shared/layout/ScrollProgress.vue'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => { open.value = false })
</script>

<template>
  <!-- Menu lengkap baru muat mulai lg (1024px). Di bawahnya, termasuk tablet, pakai menu hamburger. -->
  <ScrollProgress data-learn="scrollprogress" />
  <header data-learn="navbar" class="sticky top-0 z-50 bg-paper/85 backdrop-blur-md">
    <div class="mx-auto grid h-[76px] w-full max-w-[1280px] grid-cols-[auto_1fr_auto] items-center gap-6 px-5 sm:px-8">
      <RouterLink to="/" :aria-label="$t('Raven, ke beranda', 'Raven, go to home')"><BaseWordmark data-learn="wordmark" /></RouterLink>

      <nav class="hidden items-center justify-center gap-7 lg:flex xl:gap-10" :aria-label="$t('Utama', 'Main')">
        <RouterLink v-for="l in navLinks" :key="l.to" :to="l.to" class="relative py-2 text-[15px] font-medium text-ink transition-colors hover:text-brand" exact-active-class="!text-brand nav-active">{{ $t(l.label) }}</RouterLink>
      </nav>
      <span class="lg:hidden"></span>

      <div class="hidden items-center gap-4 lg:flex"><LearnToggle /><LangSwitch /><BaseButton to="/contact" arrow>Start a Project</BaseButton></div>
      <button class="grid h-10 w-10 place-items-center rounded-lg border border-line lg:hidden" :aria-expanded="open" :aria-label="$t('Buka menu', 'Open menu')" @click="open = !open">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path v-if="!open" d="M4 7h16M4 12h16M4 17h16" /><path v-else d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
    </div>

    <nav v-show="open" data-learn="mobilemenu" class="border-t border-line bg-paper px-5 pb-5 pt-2 lg:hidden" :aria-label="$t('Menu seluler', 'Mobile menu')">
      <RouterLink v-for="l in navLinks" :key="l.to" :to="l.to" class="block border-b border-line py-3.5 text-lg font-semibold" @click="open = false">{{ $t(l.label) }}</RouterLink>
      <div class="mt-4 flex flex-wrap items-center gap-3"><LearnToggle /><LangSwitch /><BaseButton to="/contact" arrow class="flex-1">Start a Project</BaseButton></div>
    </nav>
  </header>
</template>

<style scoped>
.nav-active::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 2px; background: var(--color-brand); }
</style>
