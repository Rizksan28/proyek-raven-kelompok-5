// Konten yang bisa diubah dari halaman admin: karya, anggota tim, dan isi About.
// Data bawaan ada di file *.data.js. Perubahan dari admin disimpan di localStorage browser ini,
// jadi pengunjung lain tetap melihat data bawaan sampai file datanya diperbarui.
import { reactive } from 'vue'
import { defaultProjects } from '@/features/work/projects.data.js'
import { defaultTeam } from '@/features/team/team.data.js'
import { defaultAbout } from '@/features/about/about.data.js'

const KEY = 'raven-content'
const copy = (v) => JSON.parse(JSON.stringify(v))
const fresh = () => ({ projects: copy(defaultProjects), team: copy(defaultTeam), about: copy(defaultAbout) })

const valid = (d) => d && Array.isArray(d.projects) && Array.isArray(d.team) && d.about && typeof d.about === 'object'

let saved = null
try {
  const raw = JSON.parse(localStorage.getItem(KEY))
  if (valid(raw)) saved = raw
} catch { /* abaikan */ }

const start = saved ?? fresh()
export const content = reactive({ projects: start.projects, team: start.team, about: start.about })

// edited = browser ini memakai data hasil edit, bukan data bawaan.
export const status = reactive({ edited: !!saved, savedAt: saved?.savedAt ?? null, error: '' })

function persist() {
  const savedAt = new Date().toISOString()
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...content, savedAt }))
    Object.assign(status, { edited: true, savedAt, error: '' })
    return true
  } catch {
    status.error = 'storage'
    return false
  }
}

// Isi ulang tanpa mengganti array, supaya komponen yang memegang referensinya ikut berubah.
function replaceAll(next) {
  content.projects.splice(0, content.projects.length, ...next.projects)
  content.team.splice(0, content.team.length, ...next.team)
  Object.keys(content.about).forEach((k) => delete content.about[k])
  Object.assign(content.about, next.about)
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
  if (j < 0 || j >= list.length) return false
  list.splice(j, 0, list.splice(i, 1)[0])
  return persist()
}

export const exportContent = () => JSON.stringify({ projects: content.projects, team: content.team, about: content.about }, null, 2)

export function importContent(data) {
  if (!valid(data)) throw new Error('format')
  replaceAll(copy(data))
  return persist()
}

export function resetContent() {
  replaceAll(fresh())
  try { localStorage.removeItem(KEY) } catch { /* abaikan */ }
  Object.assign(status, { edited: false, savedAt: null, error: '' })
}
