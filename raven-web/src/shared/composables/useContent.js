// Konten yang bisa diubah dari halaman admin: karya, anggota tim, dan isi About.
// Data bawaan ada di file *.data.js. Ke mana perubahan disimpan tergantung setelan:
// - Supabase aktif (env terisi): dibaca dan disimpan di tabel site_content, terlihat semua pengunjung.
// - Supabase tidak aktif: disimpan di localStorage browser yang dipakai mengedit.
import { reactive } from 'vue'
import { defaultProjects } from '@/features/work/projects.data.js'
import { defaultTeam } from '@/features/team/team.data.js'
import { defaultAbout } from '@/features/about/about.data.js'
import { enabled, db } from '@/shared/lib/supabase.js'

const KEY = 'raven-content'
const ROW = 'site'
const copy = (v) => JSON.parse(JSON.stringify(v))
const fresh = () => ({ projects: copy(defaultProjects), team: copy(defaultTeam), about: copy(defaultAbout) })
const valid = (d) => d && Array.isArray(d.projects) && Array.isArray(d.team) && d.about && typeof d.about === 'object'
const snapshot = () => ({ projects: copy(content.projects), team: copy(content.team), about: copy(content.about) })

let saved = null
if (!enabled) {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    if (valid(raw)) saved = raw
  } catch { /* abaikan */ }
}

const start = saved ?? fresh()
export const content = reactive({ projects: start.projects, team: start.team, about: start.about })

// source: 'supabase' atau 'local'. edited: data yang tampil berbeda dari data bawaan.
// error: '' | 'load' | 'save' | 'storage' | 'auth'
export const status = reactive({
  source: enabled ? 'supabase' : 'local',
  loading: enabled,
  saving: false,
  edited: !!saved,
  savedAt: saved?.savedAt ?? null,
  error: '',
})

// Isi ulang tanpa mengganti array, supaya komponen yang memegang referensinya ikut berubah.
function replaceAll(next) {
  content.projects.splice(0, content.projects.length, ...next.projects)
  content.team.splice(0, content.team.length, ...next.team)
  Object.keys(content.about).forEach((k) => delete content.about[k])
  Object.assign(content.about, next.about)
}

// Ambil konten dari Supabase. Gagal: error 'load' dan halaman tetap memakai data yang sudah ada.
function load() {
  if (!enabled) return Promise.resolve()
  Object.assign(status, { loading: true, error: '' })
  return db.select('site_content', `id=eq.${ROW}&select=data,updated_at`)
    .then(([row]) => {
      if (row && valid(row.data)) {
        replaceAll(row.data)
        Object.assign(status, { edited: true, savedAt: row.updated_at })
      }
    })
    .catch(() => { status.error = 'load' })
    .finally(() => { status.loading = false })
}

// Dipakai tombol "Coba lagi" di halaman publik.
export const reload = load

// Dipakai router: halaman baru tampil setelah data termuat, paling lama 4 detik.
const loaded = load()
export const ready = Promise.race([loaded, new Promise((r) => setTimeout(r, 4000))])

async function persist() {
  status.saving = true
  try {
    if (enabled) {
      await db.upsert('site_content', { id: ROW, data: snapshot() })
      Object.assign(status, { edited: true, savedAt: new Date().toISOString(), error: '' })
    } else {
      const savedAt = new Date().toISOString()
      localStorage.setItem(KEY, JSON.stringify({ ...snapshot(), savedAt }))
      Object.assign(status, { edited: true, savedAt, error: '' })
    }
    return true
  } catch (e) {
    status.error = !enabled ? 'storage' : e.status === 401 ? 'auth' : 'save'
    return false
  } finally {
    status.saving = false
  }
}

export const findProject = (slug) => content.projects.find((p) => p.slug === slug)

export function saveProject(data, oldSlug = null) {
  const i = oldSlug ? content.projects.findIndex((p) => p.slug === oldSlug) : -1
  if (i >= 0) content.projects.splice(i, 1, copy(data))
  else content.projects.push(copy(data))
  return persist()
}

export function removeProject(slug) {
  const i = content.projects.findIndex((p) => p.slug === slug)
  if (i >= 0) content.projects.splice(i, 1)
  return persist()
}

export function saveMember(data, oldName = null) {
  const i = oldName ? content.team.findIndex((m) => m.name === oldName) : -1
  if (i >= 0) content.team.splice(i, 1, copy(data))
  else content.team.push(copy(data))
  // Nama berubah: kontribusi di setiap karya ikut memakai nama baru.
  if (oldName && oldName !== data.name) {
    content.projects.forEach((p) => p.contributions.forEach((c) => { if (c.member === oldName) c.member = data.name }))
  }
  return persist()
}

export function removeMember(name) {
  const i = content.team.findIndex((m) => m.name === name)
  if (i >= 0) content.team.splice(i, 1)
  content.projects.forEach((p) => { p.contributions = p.contributions.filter((c) => c.member !== name) })
  return persist()
}

export function saveAbout(data) {
  Object.assign(content.about, copy(data))
  return persist()
}

// Geser item di daftar (urutan tampil di halaman publik).
export function move(list, i, dir) {
  const j = i + dir
  if (j < 0 || j >= list.length) return Promise.resolve(false)
  list.splice(j, 0, list.splice(i, 1)[0])
  return persist()
}

export const exportContent = () => JSON.stringify(snapshot(), null, 2)

export function importContent(data) {
  if (!valid(data)) throw new Error('format')
  replaceAll(copy(data))
  return persist()
}

// Kembali ke data bawaan. Dengan Supabase, data bawaan ditulis ke database.
export async function resetContent() {
  replaceAll(fresh())
  if (enabled) {
    const ok = await persist()
    if (ok) status.edited = false
    return ok
  }
  try { localStorage.removeItem(KEY) } catch { /* abaikan */ }
  Object.assign(status, { edited: false, savedAt: null, error: '' })
  return true
}
