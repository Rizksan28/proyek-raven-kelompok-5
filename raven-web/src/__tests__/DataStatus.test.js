// Pengujian komponen DataStatus: keadaan memuat, gagal (coba lagi), kosong, dan normal.
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'

// vi.hoisted: nilai ini harus ada sebelum vi.mock dijalankan (vi.mock di-hoist ke atas file).
const { reload } = vi.hoisted(() => ({ reload: vi.fn() }))
vi.mock('@/shared/composables/useContent.js', async () => {
  const { reactive } = await import('vue')
  return { status: reactive({ loading: false, error: '' }), reload }
})

import DataStatus from '@/shared/ui/DataStatus.vue'
import { status } from '@/shared/composables/useContent.js'
import { t } from '@/shared/composables/useLang.js'

const pasang = (props = {}) => mount(DataStatus, { props, global: { config: { globalProperties: { $t: (a, b) => (b === undefined ? t(a) : t({ id: a, en: b })) } } } })

beforeEach(() => { status.loading = false; status.error = ''; reload.mockClear(); localStorage.setItem('raven-lang', 'id') })

describe('DataStatus', () => {
  it('tidak menampilkan apa pun saat data normal dan tidak kosong', () => {
    const w = pasang()
    expect(w.find('[data-testid="data-loading"]').exists()).toBe(false)
    expect(w.find('[data-testid="data-error"]').exists()).toBe(false)
    expect(w.find('[data-testid="data-empty"]').exists()).toBe(false)
  })

  it('menampilkan keadaan loading', () => {
    status.loading = true
    const w = pasang()
    expect(w.find('[data-testid="data-loading"]').exists()).toBe(true)
    expect(w.find('[role="status"]').exists()).toBe(true)
  })

  it('menampilkan error dengan tombol coba lagi yang memanggil reload', async () => {
    status.error = 'load'
    const w = pasang()
    expect(w.find('[role="alert"]').exists()).toBe(true)
    await w.find('[data-testid="data-retry"]').trigger('click')
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('menampilkan empty state dengan teks yang diberikan', () => {
    const w = pasang({ empty: true, emptyId: 'Belum ada karya.', emptyEn: 'No works.' })
    expect(w.get('[data-testid="data-empty"]').text()).toBe('Belum ada karya.')
  })

  it('loading didahulukan daripada empty', () => {
    status.loading = true
    const w = pasang({ empty: true })
    expect(w.find('[data-testid="data-loading"]').exists()).toBe(true)
    expect(w.find('[data-testid="data-empty"]').exists()).toBe(false)
  })
})
