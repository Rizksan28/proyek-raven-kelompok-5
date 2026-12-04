<script setup>
// Logo Raven berupa tulisan: "raven" dengan titik biru.
defineProps({ size: { type: String, default: 'text-[34px]' }, light: Boolean })
</script>

<template>
  <span data-learn="wordmark" class="font-extrabold leading-none tracking-[-0.06em]" :class="[size, light ? 'text-white' : 'text-ink']">raven<span :class="light ? 'text-sky' : 'text-brand'">.</span></span>
</template>
