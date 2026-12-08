<script setup>
// Login admin lewat Supabase Auth (email dan password). Akun dibuat di dashboard Supabase, bukan dari sini.
import { reactive, ref } from 'vue'
import { signIn } from '@/shared/lib/supabase.js'
import { input, label, btn } from '@/features/admin/admin.ui.js'

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const failed = ref(false)

async function submit() {
  loading.value = true
  failed.value = false
  try {
    await signIn(form.email.trim(), form.password)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
    form.password = ''
  }
}
</script>

<template>
  <form data-learn="adminlogin" class="mx-auto mt-10 max-w-md space-y-5 rounded-2xl border border-line bg-soft p-6 sm:p-8" @submit.prevent="submit">
    <div>
      <h2 class="text-2xl font-extrabold tracking-tight">{{ $t('Masuk admin', 'Admin sign in') }}</h2>
      <p class="mt-2 text-sm text-muted">{{ $t('Hanya akun admin Raven yang bisa mengubah konten.', 'Only Raven admin accounts can edit content.') }}</p>
    </div>
    <label class="block"><span :class="label">Email</span>
      <input v-model="form.email" type="email" required autocomplete="username" :class="input" /></label>
    <label class="block"><span :class="label">Password</span>
      <input v-model="form.password" type="password" required autocomplete="current-password" :class="input" /></label>
    <p v-if="failed" class="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{{ $t('Email atau password salah.', 'Wrong email or password.') }}</p>
    <button type="submit" :class="btn.primary" class="w-full" :disabled="loading">{{ loading ? $t('Memeriksa...', 'Checking...') : $t('Masuk', 'Sign in') }}</button>
  </form>
</template>
