<script setup>
// Tombol. Pakai `to` untuk halaman internal, `href` untuk link luar.
defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: { type: String, default: 'primary' }, // primary | secondary | light
  arrow: Boolean,
})
const styles = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'border border-ink/70 text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-brand hover:bg-soft',
}
</script>

<template>
  <component data-learn="button"
    :is="to ? 'RouterLink' : href ? 'a' : 'button'"
    :to="to || undefined"
    :href="href || undefined"
    class="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold transition-colors duration-200"
    :class="styles[variant]"
  ><slot /><span v-if="arrow" aria-hidden="true">↗</span></component>
</template>
