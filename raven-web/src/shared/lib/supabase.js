// Klien Supabase kecil berbasis fetch ke REST API Supabase (Auth, database, Storage), tanpa library tambahan.
// Alamat dan publishable key diambil dari env Vite. Kalau kosong, web tetap jalan dengan data bawaan.
import { reactive } from 'vue'

const BASE = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '')
const KEY = import.meta.env.VITE_SUPABASE_KEY
export const enabled = Boolean(BASE && KEY)

const SESSION_KEY = 'raven-session'
const BUCKET = 'raven-images'

function readSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)) } catch { return null }
}
let session = enabled ? readSession() : null

// State login yang dipantau halaman admin.
export const auth = reactive({ user: session?.user ?? null })

function setSession(next) {
  session = next
  auth.user = next?.user ?? null
  try {
    if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next))
    else localStorage.removeItem(SESSION_KEY)
  } catch { /* abaikan */ }
}

// Simpan waktu kedaluwarsa dalam detik supaya bisa dicek sebelum request.
const withExpiry = (s) => ({ ...s, expires_at: s.expires_at ?? Math.floor(Date.now() / 1000) + (s.expires_in ?? 3600) })

async function request(path, { method = 'GET', body, headers = {}, user = false } = {}) {
  if (user) await refreshSession()
  const isFile = body instanceof Blob
  const res = await fetch(BASE + path, {
    method,
    headers: {
      apikey: KEY,
      ...(user && session ? { Authorization: `Bearer ${session.access_token}` } : {}),
      ...(body && !isFile ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body && !isFile ? JSON.stringify(body) : body,
  })
  const text = await res.text()
  let data = null
  try { data = text ? JSON.parse(text) : null } catch { data = text }
  if (!res.ok) {
    if (res.status === 401 && user) setSession(null)
    const error = new Error(data?.msg || data?.message || data?.error_description || data?.error || res.statusText)
    error.status = res.status
    throw error
  }
  return data
}

async function refreshSession() {
  if (!session || session.expires_at - 60 > Date.now() / 1000) return
  try {
    const next = await request('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh_token } })
    setSession(withExpiry(next))
  } catch {
    setSession(null)
  }
}

export async function signIn(email, password) {
  const data = await request('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })
  setSession(withExpiry(data))
  return data.user
}

export async function signOut() {
  try { await request('/auth/v1/logout', { method: 'POST', user: true }) } catch { /* sesi sudah habis */ }
  setSession(null)
}

// Database lewat PostgREST. query contoh: 'id=eq.site&select=data'
export const db = {
  select: (table, query = 'select=*') => request(`/rest/v1/${table}?${query}`, { user: !!session }),
  insert: (table, row) => request(`/rest/v1/${table}`, { method: 'POST', body: row, headers: { Prefer: 'return=minimal' }, user: !!session }),
  upsert: (table, row) => request(`/rest/v1/${table}`, { method: 'POST', body: row, headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, user: true }),
  remove: (table, query) => request(`/rest/v1/${table}?${query}`, { method: 'DELETE', user: true }),
}

// Unggah gambar ke Storage, kembalikan URL publiknya.
export async function uploadImage(file) {
  // Ekstensi dari tipe file (image/png -> png), bukan dari nama file yang bisa apa saja.
  const ext = (file.type?.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z0-9]/g, '')
  const path = `${new Date().toISOString().slice(0, 10)}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
  await request(`/storage/v1/object/${BUCKET}/${path}`, { method: 'POST', body: file, headers: { 'Content-Type': file.type || 'application/octet-stream' }, user: true })
  return `${BASE}/storage/v1/object/public/${BUCKET}/${path}`
}
