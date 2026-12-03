// Bahasa situs: 'id' atau 'en'. Pilihan disimpan di browser.
// Teks yang punya dua bahasa ditulis L('indonesia', 'english'), lalu ditampilkan dengan t(...).
import { ref, watchEffect } from 'vue'

const KEY = 'raven-lang'
let saved = null
try { saved = localStorage.getItem(KEY) } catch { /* abaikan */ }

export const lang = ref(saved === 'en' || saved === 'id' ? saved : 'id')

export function setLang(next) {
  lang.value = next
  try { localStorage.setItem(KEY, next) } catch { /* abaikan */ }
}

if (typeof document !== 'undefined') watchEffect(() => { document.documentElement.lang = lang.value })

export const L = (id, en) => ({ id, en })
export const t = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'id' in v && 'en' in v ? v[lang.value] : v)
