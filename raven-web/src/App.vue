<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import AppNavbar from '@/shared/layout/AppNavbar.vue'
import AppFooter from '@/shared/layout/AppFooter.vue'
import LearnTooltip from '@/shared/ui/LearnTooltip.vue'
import { startLenis, stopLenis } from '@/shared/composables/useLenis.js'

onMounted(startLenis)
onBeforeUnmount(stopLenis)
</script>

<template>
  <!-- Skip link: pengguna keyboard bisa langsung lompat ke isi halaman tanpa melewati navbar. -->
  <a href="#konten" class="sr-only z-[60] rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{{ $t('Lewati ke konten', 'Skip to content') }}</a>
  <AppNavbar />
  <main id="konten" tabindex="-1" class="outline-none" data-learn="app">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in"><component :is="Component" :key="$route.path" /></Transition>
    </RouterView>
  </main>
  <AppFooter />
  <LearnTooltip />
</template>
