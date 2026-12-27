// Pengujian store konten (mode lokal: env Supabase kosong).
import { describe, it, expect, beforeEach } from 'vitest'
import {
  content, status, findProject, saveProject, removeProject, saveMember, removeMember,
  move, exportContent, importContent, resetContent,
} from '@/shared/composables/useContent.js'

const proyekBaru = (slug) => ({ slug, name: slug, contributions: [], cover: '', summary: { id: 'a', en: 'a' } })

beforeEach(async () => { await resetContent() })

describe('useContent', () => {
  it('berjalan di mode lokal tanpa Supabase', () => {
    expect(status.source).toBe('local')
    expect(status.loading).toBe(false)
  })

  it('memuat data bawaan: karya dan anggota tidak kosong', () => {
    expect(content.projects.length).toBeGreaterThan(0)
    expect(content.team.length).toBeGreaterThan(0)
  })

  it('saveProject menambah karya baru dan findProject menemukannya', async () => {
    const jumlah = content.projects.length
    expect(await saveProject(proyekBaru('uji-baru'))).toBe(true)
    expect(content.projects).toHaveLength(jumlah + 1)
    expect(findProject('uji-baru').name).toBe('uji-baru')
  })

  it('saveProject dengan slug lama mengganti karya, bukan menambah', async () => {
    const jumlah = content.projects.length
    const lama = content.projects[0].slug
    await saveProject({ ...proyekBaru('slug-ganti') }, lama)
    expect(content.projects).toHaveLength(jumlah)
    expect(findProject(lama)).toBeUndefined()
    expect(findProject('slug-ganti')).toBeDefined()
  })

  it('removeProject menghapus karya', async () => {
    const slug = content.projects[0].slug
    await removeProject(slug)
    expect(findProject(slug)).toBeUndefined()
  })

  it('saveMember: ganti nama anggota ikut memperbarui kontribusi di karya', async () => {
    const anggota = content.team[0]
    const namaLama = anggota.name
    const punyaKontribusi = content.projects.some((p) => p.contributions.some((c) => c.member === namaLama))
    expect(punyaKontribusi).toBe(true)
    await saveMember({ ...anggota, name: 'Nama Baru' }, namaLama)
    expect(content.projects.some((p) => p.contributions.some((c) => c.member === namaLama))).toBe(false)
    expect(content.projects.some((p) => p.contributions.some((c) => c.member === 'Nama Baru'))).toBe(true)
  })

  it('removeMember menghapus anggota beserta kontribusinya', async () => {
    const nama = content.team[0].name
    await removeMember(nama)
    expect(content.team.find((m) => m.name === nama)).toBeUndefined()
    expect(content.projects.some((p) => p.contributions.some((c) => c.member === nama))).toBe(false)
  })

  it('move menggeser urutan dan menolak geser di luar batas', async () => {
    const [a, b] = content.projects.map((p) => p.slug)
    expect(await move(content.projects, 0, 1)).toBe(true)
    expect(content.projects[0].slug).toBe(b)
    expect(content.projects[1].slug).toBe(a)
    expect(await move(content.projects, 0, -1)).toBe(false)
  })

  it('export lalu import mengembalikan data yang sama', async () => {
    const json = exportContent()
    await removeProject(content.projects[0].slug)
    await importContent(JSON.parse(json))
    expect(exportContent()).toBe(json)
  })

  it('importContent menolak format yang salah', () => {
    expect(() => importContent({ foo: 1 })).toThrow('format')
  })

  it('resetContent mengembalikan data bawaan', async () => {
    const awal = exportContent()
    await removeProject(content.projects[0].slug)
    expect(exportContent()).not.toBe(awal)
    await resetContent()
    expect(exportContent()).toBe(awal)
  })
})
