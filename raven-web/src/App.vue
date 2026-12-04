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
  <AppNavbar />
  <main data-learn="app">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in"><component :is="Component" :key="$route.path" /></Transition>
    </RouterView>
  </main>
  <AppFooter />
  <LearnTooltip />
</template>
