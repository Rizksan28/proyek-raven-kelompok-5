<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import AppNavbar from './components/layout/AppNavbar.vue'
import AppFooter from './components/layout/AppFooter.vue'
import { startLenis, stopLenis } from './composables/useLenis'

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
