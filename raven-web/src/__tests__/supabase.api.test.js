// Pengujian request-response API (Supabase REST) dengan fetch yang dipalsukan.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const BASE = 'https://contoh.supabase.co'

async function muatKlien() {
  vi.resetModules()
  vi.stubEnv('VITE_SUPABASE_URL', BASE)
  vi.stubEnv('VITE_SUPABASE_KEY', 'kunci-uji')
  return import('@/shared/lib/supabase.js')
}
const balas = (status, body) => Promise.resolve({ ok: status < 400, status, statusText: 'x', text: () => Promise.resolve(JSON.stringify(body)) })

describe('klien Supabase', () => {
  beforeEach(() => { localStorage.clear() })
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

  it('aktif hanya jika URL dan key terisi', async () => {
    const { enabled } = await muatKlien()
    expect(enabled).toBe(true)
    vi.resetModules(); vi.stubEnv('VITE_SUPABASE_URL', ''); vi.stubEnv('VITE_SUPABASE_KEY', '')
    expect((await import('@/shared/lib/supabase.js')).enabled).toBe(false)
  })

  it('select: mengirim GET ke PostgREST dengan header apikey dan mengembalikan data', async () => {
    const fetchMock = vi.fn(() => balas(200, [{ id: 'site', data: {} }]))
    vi.stubGlobal('fetch', fetchMock)
    const { db } = await muatKlien()
    const rows = await db.select('site_content', 'id=eq.site&select=data')
    const [url, opt] = fetchMock.mock.calls[0]
    expect(url).toBe(`${BASE}/rest/v1/site_content?id=eq.site&select=data`)
    expect(opt.method).toBe('GET')
    expect(opt.headers.apikey).toBe('kunci-uji')
    expect(rows).toEqual([{ id: 'site', data: {} }])
  })

  it('select: hasil kosong dikembalikan sebagai array kosong (empty state)', async () => {
    vi.stubGlobal('fetch', vi.fn(() => balas(200, [])))
    const { db } = await muatKlien()
    expect(await db.select('site_content', 'id=eq.tidak-ada')).toEqual([])
  })

  it('select: status 401 dilempar sebagai error berstatus (error state)', async () => {
    vi.stubGlobal('fetch', vi.fn(() => balas(401, { message: 'permission denied' })))
    const { db } = await muatKlien()
    await expect(db.select('messages')).rejects.toMatchObject({ status: 401, message: 'permission denied' })
  })

  it('select: jaringan putus melempar error', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))))
    const { db } = await muatKlien()
    await expect(db.select('site_content')).rejects.toThrow('Failed to fetch')
  })

  it('insert: mengirim POST berisi JSON', async () => {
    const fetchMock = vi.fn(() => balas(201, null))
    vi.stubGlobal('fetch', fetchMock)
    const { db } = await muatKlien()
    await db.insert('messages', { name: 'Uji', email: 'uji@contoh.id' })
    const [, opt] = fetchMock.mock.calls[0]
    expect(opt.method).toBe('POST')
    expect(opt.headers['Content-Type']).toBe('application/json')
    expect(JSON.parse(opt.body)).toEqual({ name: 'Uji', email: 'uji@contoh.id' })
  })
})
