<script setup>
import { navLinks, site } from '@/shared/data/site.data.js'
import BaseWordmark from '@/shared/ui/BaseWordmark.vue'
</script>

<template>
  <footer data-learn="footer" class="bg-navy text-white">
    <div class="container-page grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
      <div>
        <BaseWordmark light size="text-[40px]" />
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">{{ $t(site.tagline) }}</p>
      </div>
      <ul class="space-y-2.5 text-sm">
        <li v-for="l in navLinks" :key="l.to"><RouterLink :to="l.to" class="text-white/70 hover:text-white">{{ $t(l.label) }}</RouterLink></li>
        <li><RouterLink to="/contact" class="text-white/70 hover:text-white">{{ $t('Kontak', 'Contact') }}</RouterLink></li>
      </ul>
      <ul class="space-y-2.5 text-sm text-white/70">
        <li><a :href="`mailto:${site.email}`" class="hover:text-white">{{ site.email }}</a></li>
        <li>{{ site.location }}</li>
        <li><a :href="site.github" target="_blank" rel="noopener" class="hover:text-white">GitHub</a></li>
      </ul>
    </div>
    <p class="border-t border-white/10 py-5 text-center text-xs text-white/50">© 2026 {{ site.name }} {{ site.descriptor }} · <RouterLink to="/admin" class="hover:text-white">Admin</RouterLink></p>
  </footer>
</template>
