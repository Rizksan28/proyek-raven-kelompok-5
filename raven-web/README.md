# Raven Web

Website agency digital Raven. Dibangun dengan Vue 3, Vite, dan Tailwind CSS v4. Font Plus Jakarta Sans, logo berupa teks "raven." (komponen BaseWordmark).

## Menjalankan

```bash
cd raven-web
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

Supabase opsional. Salin `.env.example` menjadi `.env.local`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_KEY` (publishable key). Kalau dikosongkan, web tetap jalan dengan data bawaan dan admin menyimpan ke localStorage.

## Prinsip folder

Folder disusun **per fitur**. Semua yang dipakai satu halaman (halaman, komponen khususnya, teks/konten, dan gambar) ada dalam satu folder di `src/features/`. Yang dipakai banyak halaman ada di `src/shared/`. Import memakai alias `@` yang menunjuk ke `src`, contoh: `@/shared/ui/BaseButton.vue`.

## Peta folder

```
raven-web/
├─ index.html                  cangkang Vite: judul tab, favicon, satu elemen root
├─ vercel.json                 setting deploy (SPA rewrite)
├─ .env.example                contoh env Supabase (isi di .env.local, jangan di-commit)
├─ supabase/schema.sql         tabel, Row Level Security, dan bucket gambar untuk Supabase
├─ vite.config.js              plugin Vue dan Tailwind, alias "@" ke src
├─ public/                     favicon dan ikon (disajikan apa adanya)
└─ src/
   ├─ main.js                  titik masuk aplikasi
   ├─ App.vue                  kerangka: navbar, isi halaman, footer
   ├─ router/index.js          daftar URL dan halaman
   ├─ styles/main.css          warna, font, dan scrollbar (design tokens)
   │
   ├─ features/                SATU FOLDER PER FITUR / HALAMAN
   │  ├─ home/                 URL /
   │  │  ├─ HomePage.vue
   │  │  ├─ home.data.js       teks "kenapa Raven"
   │  │  ├─ components/        HeroSection, StatsRow, ServicesWorks, ProjectsArc (roda karya), WhyRaven, TeamTeaser
   │  │  └─ images/            ilustrasi gedung hero
   │  ├─ services/             URL /services
   │  │  ├─ ServicesPage.vue
   │  │  └─ services.data.js   layanan, cara kerja, target klien
   │  ├─ work/                 URL /work dan /work/:slug
   │  │  ├─ WorkPage.vue       daftar karya
   │  │  ├─ ProjectDetailPage.vue  detail satu proyek
   │  │  ├─ projects.data.js   data bawaan semua karya (teks, peran anggota, tautan)
   │  │  └─ images/<slug>/     screenshot tiap proyek
   │  ├─ team/                 URL /team
   │  │  ├─ TeamPage.vue
   │  │  ├─ team.data.js       data bawaan anggota, role, specialties, LinkedIn, portfolio
   │  │  └─ images/            foto anggota
   │  ├─ about/                URL /about
   │  │  ├─ AboutPage.vue
   │  │  └─ about.data.js      teks pembuka, paragraf, prinsip kerja
   │  ├─ admin/                URL /admin (kelola konten)
   │  │  ├─ AdminPage.vue      tab Karya, Tim, About, plus Export, Import, Reset
   │  │  ├─ admin.ui.js        kelas form dan helper teks dua bahasa
   │  │  └─ components/        AdminLogin, ProjectsAdmin, ProjectForm, TeamAdmin, MemberForm, AboutAdmin, MessagesAdmin, BiField, ImageField, RepeatList
   │  └─ contact/              URL /contact
   │     └─ ContactPage.vue
   │
   └─ shared/                  DIPAKAI BANYAK HALAMAN
      ├─ layout/               AppNavbar, AppFooter, ScrollProgress
      ├─ ui/                   BaseButton, BaseWordmark (logo teks), Eyebrow (label bergaris), PageHero, LangSwitch (tombol ID/EN), SocialLink (link berikon), LearnToggle (tombol Mode Belajar), LearnTooltip (tooltip konsep), DataStatus (status memuat, gagal, kosong), DataStatus (status memuat, gagal, kosong)
      ├─ sections/             CtaBand, ProcessSteps
      ├─ lib/                  supabase.js (klien Auth, database, dan Storage berbasis fetch)
      ├─ composables/          useLang (bahasa ID/EN), useLenis (smooth scroll), useReveal (animasi muncul), useParallax (efek geser), useLearn (state Mode Belajar), useContent (store karya, tim, About yang bisa diubah dari admin)
      └─ data/                 site.data.js (nama, tagline, email, menu), learn.data.js (isi tooltip Mode Belajar)
```

## Mode Belajar
Tombol "Mode Belajar" di navbar menyalakan garis putus pada setiap komponen. Arahkan kursor (atau fokus dengan keyboard) ke komponen untuk melihat tooltip berisi nama file, konsep UI Lanjut yang dipakai (props, slot, v-for, computed, v-model, dan seterusnya), serta penjelasan singkat dalam dua bahasa. Pilihan tersimpan di browser.

## Modul admin

Halaman `/admin` dibuka dari link "Admin" di footer. Ada empat tab:

| Tab | Bisa apa |
|---|---|
| Karya | Tambah, edit, hapus, dan urutkan karya. Form mencakup info utama, cover, ringkasan, masalah, fitur, kontribusi anggota, dan screenshot. |
| Tim | Tambah, edit, hapus, dan urutkan anggota. Ganti nama anggota ikut memperbarui kontribusinya di setiap karya, hapus anggota ikut menghapus kontribusinya. |
| About | Ubah teks pembuka, judul bagian, paragraf, dan prinsip kerja. |
| Pesan | Baca dan hapus pesan dari form Contact. Hanya muncul kalau Supabase aktif. |

Cara kerja datanya:

1. Data bawaan ada di `projects.data.js`, `team.data.js`, dan `about.data.js`.
2. `shared/composables/useContent.js` memuat data itu ke satu store reaktif. Semua halaman publik membaca dari store ini, jadi hasil edit langsung terlihat.
3. Ke mana perubahan disimpan tergantung env:

| Mode | Kapan | Simpan ke | Login | Gambar |
|---|---|---|---|---|
| Supabase | `VITE_SUPABASE_URL` dan `VITE_SUPABASE_KEY` terisi | Tabel `site_content` (satu baris JSON), terlihat semua pengunjung | Wajib, akun admin Supabase | Bucket Storage `raven-images`, maksimal 2 MB |
| Lokal | Env kosong | localStorage browser yang dipakai mengedit | Tidak ada | Data URL, maksimal 400 KB |

**Export JSON** menyimpan salinan konten, **Import JSON** memuatnya kembali, dan **Reset** mengembalikan data bawaan (dengan Supabase, data bawaan ditulis ke database). Hapus memakai konfirmasi di tempat, dan karya serta anggota terakhir tidak bisa dihapus supaya halaman tidak kosong.

## Supabase

Project: `raven-incorporate` (region Singapura). Skema lengkap ada di `supabase/schema.sql` dan aman dijalankan ulang.

| Bagian | Isi | Akses |
|---|---|---|
| `site_content` | Konten karya, tim, dan About | Semua orang membaca, hanya admin yang menyimpan |
| `messages` | Pesan dari form Contact | Pengunjung mengirim, hanya admin yang membaca dan menghapus |
| `admins` | Daftar user yang boleh mengubah data | Dicek lewat fungsi `is_admin()` di setiap policy |
| Storage `raven-images` | Gambar dari halaman admin | Publik dibaca, hanya admin yang mengunggah |

Semua tabel memakai Row Level Security. Klien di `shared/lib/supabase.js` memanggil REST API Supabase (Auth, database, Storage) dengan `fetch`, tanpa library tambahan. Router menunggu konten termuat (paling lama 4 detik) sebelum halaman pertama tampil, supaya karya baru bisa dibuka langsung lewat `/work/<slug>`.

Menambah admin:

1. Buat user di Supabase: Authentication, Users, Add user (isi email dan password).
2. Jalankan di SQL Editor: `insert into public.admins (user_id) select id from auth.users where email = 'email-admin';`

Env untuk deploy diisi di Vercel (Project Settings, Environment Variables) dengan nama yang sama seperti `.env.example`, lalu deploy ulang.

### Status data: memuat, gagal, kosong

Halaman publik Work, Team, dan About memakai komponen `shared/ui/DataStatus.vue` yang membaca `status` dari `useContent`. Tiga keadaan ditangani:

| Keadaan | Penyebab | Tampilan |
|---|---|---|
| Memuat | Request ke `site_content` sedang berjalan | Teks "Memuat data terbaru..." (`role="status"`) |
| Gagal | Request error, misalnya jaringan putus atau status 4xx/5xx | Pesan error (`role="alert"`) dan tombol "Coba lagi" yang memanggil `reload()` |
| Kosong | Daftar karya atau anggota berisi nol item | Pesan "Belum ada karya yang ditampilkan." atau padanannya |

Saat request gagal, halaman tetap memakai data yang sudah ada (bawaan atau hasil muat sebelumnya), jadi pengunjung tidak melihat layar kosong.

## Pengujian

Pengujian memakai Vitest dengan jsdom. Env Supabase dikosongkan saat tes, sehingga store berjalan di mode lokal dan tes tidak menyentuh database asli.

```bash
npm test
```

| File | Yang diuji |
|---|---|
| `supabase.api.test.js` | Request-response REST: URL dan header `apikey`, hasil kosong, error 401, jaringan putus, insert |
| `useContent.test.js` | Simpan, ganti slug, hapus karya; ganti nama dan hapus anggota beserta kontribusinya; urutan; export, import, reset |
| `useLang.test.js` | Helper `L`, `t`, dan penyimpanan bahasa |
| `DataStatus.test.js` | Keadaan memuat, error dengan tombol coba lagi, kosong, dan normal |

Hasil terakhir: 4 file, 26 tes, semua lulus.

## Cari berdasarkan halaman

| Halaman | URL | Buka folder | Teks / konten |
|---|---|---|---|
| Beranda | `/` | `features/home/` | `home.data.js`, plus `services.data.js` dan `projects.data.js` |
| Layanan | `/services` | `features/services/` | `services.data.js` |
| Karya | `/work` | `features/work/` | `projects.data.js` |
| Detail karya | `/work/:slug` | `features/work/ProjectDetailPage.vue` | `projects.data.js` |
| Tim | `/team` | `features/team/` | `team.data.js` |
| Tentang | `/about` | `features/about/` | `about.data.js` |
| Kontak | `/contact` | `features/contact/` | `shared/data/site.data.js`, LinkedIn anggota dari data tim (pesan masuk ke tabel `messages` kalau Supabase aktif) |
| Admin | `/admin` | `features/admin/` | mengubah data karya, tim, dan About |

## Cara menemukan sesuatu

| Yang dicari | Buka |
|---|---|
| Teks atau konten | file `*.data.js` di folder fiturnya |
| Store konten yang bisa diubah dari admin (simpan, hapus, export, import, reset) | `shared/composables/useContent.js` |
| Koneksi Supabase (login, database, upload gambar) | `shared/lib/supabase.js` |
| Tabel, policy, dan bucket Supabase | `supabase/schema.sql` |
| Form admin (karya, anggota, About) | `features/admin/components/` |
| Pembagian peran anggota per proyek ("Siapa mengerjakan apa") | `features/work/projects.data.js` (array `contributions`) |
| Tautan kode GitHub proyek | `features/work/projects.data.js` (field `repoUrl`; `liveUrl` boleh kosong) |
| Role, specialties, LinkedIn, dan link portfolio anggota | `features/team/team.data.js` (array `links`) |
| Roda karya melingkar di Home | `features/home/components/ProjectsArc.vue` |
| Menu navigasi, nama, email kontak (raven@gmail.com) | `shared/data/site.data.js` |
| Tombol, label, logo teks | `shared/ui/` |
| Navbar dan footer | `shared/layout/` |
| Ganti bahasa ID/EN | `shared/composables/useLang.js` dan `shared/ui/LangSwitch.vue` |
| Tooltip Mode Belajar (konsep UI Lanjut per komponen) | isi di `shared/data/learn.data.js`, dipasang lewat atribut `data-learn="kunci"` di komponen, tampilan di `shared/ui/LearnTooltip.vue` |
| Warna, font, scrollbar | `styles/main.css` |
| Daftar URL | `router/index.js` |
| Screenshot proyek | `features/work/images/<slug>/` |
| Foto anggota | `features/team/images/` |

## Aksesibilitas dan responsif

| Aspek | Penerapan |
|---|---|
| Keyboard | Skip link "Lewati ke konten" di `App.vue`, outline fokus global di `styles/main.css` (putih di atas latar biru), roda karya bisa digerakkan dengan panah |
| Pembaca layar | `alt` di semua gambar, label di semua field form, `aria-expanded` pada menu, `role="tab"` di admin, atribut `lang` ikut pilihan bahasa |
| Kontras | Teks utama lolos WCAG AA (rasio minimal 4.5:1) |
| Gerak | Lenis, parallax, dan putaran otomatis roda karya mati saat `prefers-reduced-motion` aktif |
| Responsif | Tanpa scroll horizontal di 375, 768, 1024, dan 1280 px. Menu lengkap muncul mulai 1024 px, di bawahnya memakai menu hamburger |

## Bahasa (ID/EN)

Teks data memakai `L('indonesia', 'english')`, dan di template dipanggil `$t('indonesia', 'english')`. Istilah teknis yang lazim dalam bahasa Inggris tetap dipertahankan di versi Indonesia.

## Deploy

Situs dihosting di Vercel dari folder `raven-web`:

```bash
cd raven-web
npx vercel --prod
```
