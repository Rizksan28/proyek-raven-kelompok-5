import { describe, it, expect } from 'vitest'
import { L, t, lang, setLang } from '@/shared/composables/useLang.js'

describe('useLang', () => {
  it('L membuat objek dua bahasa', () => {
    expect(L('halo', 'hello')).toEqual({ id: 'halo', en: 'hello' })
  })
  it('t memilih teks sesuai bahasa aktif', () => {
    setLang('id'); expect(t(L('halo', 'hello'))).toBe('halo')
    setLang('en'); expect(t(L('halo', 'hello'))).toBe('hello')
  })
  it('t mengembalikan nilai biasa apa adanya', () => {
    expect(t('teks')).toBe('teks')
    expect(t(null)).toBe(null)
  })
  it('setLang menyimpan pilihan di localStorage', () => {
    setLang('en')
    expect(lang.value).toBe('en')
    expect(localStorage.getItem('raven-lang')).toBe('en')
  })
})
