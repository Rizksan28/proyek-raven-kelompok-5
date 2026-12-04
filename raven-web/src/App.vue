<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import AppNavbar from '@/shared/layout/AppNavbar.vue'
import AppFooter from '@/shared/layout/AppFooter.vue'
import { startLenis, stopLenis } from '@/shared/composables/useLenis.js'

onMounted(startLenis)
onBeforeUnmount(stopLenis)
</script>

<template>
  <AppNavbar />
  <main>
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in"><component :is="Component" :key="$route.path" /></Transition>
    </RouterView>
  </main>
  <AppFooter />
</template>
