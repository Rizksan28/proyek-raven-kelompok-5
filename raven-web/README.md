# Raven Web

Website agency digital Raven. Dibangun dengan Vue 3, Vite, dan Tailwind CSS v4. Font Plus Jakarta Sans, logo berupa teks "raven." (komponen BaseWordmark).

## Menjalankan

```bash
cd raven-web
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

## Prinsip folder

Folder disusun **per fitur**. Semua yang dipakai satu halaman (halaman, komponen khususnya, teks/konten, dan gambar) ada dalam satu folder di `src/features/`. Yang dipakai banyak halaman ada di `src/shared/`. Import memakai alias `@` yang menunjuk ke `src`, contoh: `@/shared/ui/BaseButton.vue`.

## Peta folder

```
raven-web/
├─ index.html                  cangkang Vite: judul tab, favicon, satu elemen root
├─ vercel.json                 setting deploy (SPA rewrite)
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
   │  │  ├─ projects.data.js   semua karya (teks, peran anggota, tautan)
   │  │  └─ images/<slug>/     screenshot tiap proyek
   │  ├─ team/                 URL /team
   │  │  ├─ TeamPage.vue
   │  │  ├─ team.data.js       anggota, role, specialties, LinkedIn, portfolio
   │  │  └─ images/            foto anggota
   │  ├─ about/                URL /about
   │  │  └─ AboutPage.vue
   │  ├─ achievements/         URL /achievements
   │  │  ├─ AchievementsPage.vue
   │  │  └─ achievements.data.js   penghargaan
   │  └─ contact/              URL /contact
   │     └─ ContactPage.vue
   │
   └─ shared/                  DIPAKAI BANYAK HALAMAN
      ├─ layout/               AppNavbar, AppFooter, ScrollProgress
      ├─ ui/                   BaseButton, BaseWordmark (logo teks), Eyebrow (label bergaris), PageHero, LangSwitch (tombol ID/EN), SocialLink (link berikon), LearnToggle (tombol Mode Belajar), LearnTooltip (tooltip konsep)
      ├─ sections/             CtaBand, ProcessSteps
      ├─ composables/          useLang (bahasa ID/EN), useLenis (smooth scroll), useReveal (animasi muncul), useParallax (efek geser), useLearn (state Mode Belajar)
      └─ data/                 site.data.js (nama, tagline, email, menu), learn.data.js (isi tooltip Mode Belajar)
```

## Mode Belajar
Tombol "Mode Belajar" di navbar menyalakan garis putus pada setiap komponen. Arahkan kursor (atau fokus dengan keyboard) ke komponen untuk melihat tooltip berisi nama file, konsep UI Lanjut yang dipakai (props, slot, v-for, computed, v-model, dan seterusnya), serta penjelasan singkat dalam dua bahasa. Pilihan tersimpan di browser.

## Cari berdasarkan halaman

| Halaman | URL | Buka folder | Teks / konten |
|---|---|---|---|
| Beranda | `/` | `features/home/` | `home.data.js`, plus `services.data.js` dan `projects.data.js` |
| Layanan | `/services` | `features/services/` | `services.data.js` |
| Karya | `/work` | `features/work/` | `projects.data.js` |
| Detail karya | `/work/:slug` | `features/work/ProjectDetailPage.vue` | `projects.data.js` |
| Tim | `/team` | `features/team/` | `team.data.js` |
| Tentang | `/about` | `features/about/` | langsung di `AboutPage.vue` |
| Penghargaan | `/achievements` | `features/achievements/` | `achievements.data.js` |
| Kontak | `/contact` | `features/contact/` | `shared/data/site.data.js` |

## Cara menemukan sesuatu

| Yang dicari | Buka |
|---|---|
| Teks atau konten | file `*.data.js` di folder fiturnya |
| Pembagian peran anggota per proyek ("Siapa mengerjakan apa") | `features/work/projects.data.js` (array `contributions`) |
| Tautan kode GitHub proyek | `features/work/projects.data.js` (field `repoUrl`; `liveUrl` boleh kosong) |
| Role, specialties, LinkedIn, dan link portfolio anggota | `features/team/team.data.js` (array `links`) |
| Roda karya melingkar di Home | `features/home/components/ProjectsArc.vue` |
| Menu navigasi, nama, email | `shared/data/site.data.js` |
| Tombol, label, logo teks | `shared/ui/` |
| Navbar dan footer | `shared/layout/` |
| Ganti bahasa ID/EN | `shared/composables/useLang.js` dan `shared/ui/LangSwitch.vue` |
| Tooltip Mode Belajar (konsep UI Lanjut per komponen) | isi di `shared/data/learn.data.js`, dipasang lewat atribut `data-learn="kunci"` di komponen, tampilan di `shared/ui/LearnTooltip.vue` |
| Warna, font, scrollbar | `styles/main.css` |
| Daftar URL | `router/index.js` |
| Screenshot proyek | `features/work/images/<slug>/` |
| Foto anggota | `features/team/images/` |

## Bahasa (ID/EN)

Teks data memakai `L('indonesia', 'english')`, dan di template dipanggil `$t('indonesia', 'english')`. Istilah teknis yang lazim dalam bahasa Inggris tetap dipertahankan di versi Indonesia.

## Deploy

Situs dihosting di Vercel dari folder `raven-web`:

```bash
cd raven-web
npx vercel --prod
```
