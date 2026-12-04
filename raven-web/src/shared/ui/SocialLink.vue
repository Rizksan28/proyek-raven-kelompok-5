<script setup>
// Link kecil dengan ikon: type = 'linkedin' | 'portfolio'.
defineProps({ type: { type: String, required: true }, url: { type: String, required: true }, label: String })
</script>

<template>
  <a data-learn="social" :href="url" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-2 text-sm font-medium transition-colors hover:border-brand hover:text-brand">
    <svg v-if="type === 'linkedin'" class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="8.2" cy="8.3" r="1.1" fill="currentColor" stroke="none" />
      <path d="M8.2 11v6M12 17v-6m0 3c0-2 1.2-3 2.8-3s2.2 1 2.2 2.8V17" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <svg v-else class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.6 2.7 3.8 5.7 3.8 9s-1.2 6.3-3.8 9c-2.6-2.7-3.8-5.7-3.8-9S9.4 5.7 12 3z" />
    </svg>
    {{ label || (type === 'linkedin' ? 'LinkedIn' : 'Portfolio') }}
  </a>
</template>
