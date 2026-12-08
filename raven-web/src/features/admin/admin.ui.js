// Kelas Tailwind dan helper kecil yang dipakai bersama oleh form admin.
export const input = 'w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'
export const label = 'wide mb-2 block text-[10px] text-muted'
export const btn = {
  primary: 'rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50',
  ghost: 'rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink',
  danger: 'rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white',
  icon: 'grid h-9 w-9 place-items-center rounded-lg border border-line bg-white text-sm transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line',
}

export const copy = (v) => JSON.parse(JSON.stringify(v))

// Teks dua bahasa selalu disimpan sebagai { id, en }. String lama dianggap sama untuk keduanya.
export const bi = (v) => (v && typeof v === 'object' ? { id: v.id ?? '', en: v.en ?? '' } : { id: v ?? '', en: v ?? '' })

// Teks dua bahasa yang kosong disimpan sebagai '' supaya v-if di halaman publik tetap bekerja.
export const tidy = (v) => (v && typeof v === 'object' && !v.id.trim() && !v.en.trim() ? '' : v)

// "a, b, c" <-> ['a', 'b', 'c']
export const toList = (s) => s.split(',').map((x) => x.trim()).filter(Boolean)
export const toText = (a) => (a || []).join(', ')
