// Mode Belajar: saat aktif, komponen yang punya data-learn diberi garis putus
// dan tooltip yang menjelaskan konsep UI Lanjut di dalamnya.
import { ref, watchEffect } from 'vue'

const KEY = 'raven-learn'
let saved = null
try { saved = localStorage.getItem(KEY) } catch { /* abaikan */ }

export const learnOn = ref(saved === '1')

export function toggleLearn() {
  learnOn.value = !learnOn.value
  try { localStorage.setItem(KEY, learnOn.value ? '1' : '0') } catch { /* abaikan */ }
}

if (typeof document !== 'undefined') {
  watchEffect(() => document.body.classList.toggle('learn-on', learnOn.value))
}
