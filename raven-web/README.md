# Raven Web

Website agency digital Raven. Dibangun dengan Vue 3, Vite, dan Tailwind CSS v4. Font Plus Jakarta Sans, logo berupa teks "raven." (komponen BaseWordmark).

## Menjalankan

```bash
cd raven-web
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

## Peta folder

Cari fitur berdasarkan nama halaman. Satu halaman = satu file di `src/pages`.

```
raven-web/
├─ index.html                 judul tab dan favicon
├─ vercel.json                setting deploy (SPA rewrite)
├─ public/                    favicon dan ikon (disajikan apa adanya)
└─ src/
   ├─ main.js                 titik masuk aplikasi
   ├─ App.vue                 kerangka: navbar, isi halaman, footer
   ├─ router/index.js         daftar URL dan halaman
   ├─ styles/main.css         warna dan font (design tokens)
   ├─ composables/            useLenis.js (smooth scroll ala lenis.dev), useReveal.js (animasi muncul), useParallax.js (efek geser)
   ├─ data/                   ISI KONTEN: ubah teks di sini, bukan di komponen
   │  ├─ site.js              nama, tagline, email, menu
   │  ├─ team.js              anggota tim, role, dan specialties
   │  ├─ home.js              teks beranda (alasan memilih Raven)
   │  ├─ services.js          layanan, cara kerja, target klien
   │  ├─ projects.js          karya (kartu /work dan isi halaman detail)
   │  └─ achievements.js      penghargaan
   ├─ pages/                  SATU FILE PER HALAMAN
   │  ├─ HomePage.vue         /
   │  ├─ ServicesPage.vue     /services
   │  ├─ WorkPage.vue         /work
   │  ├─ ProjectDetailPage.vue /work/:slug (detail satu proyek)
   │  ├─ TeamPage.vue         /team (anggota dan specialties)
   │  ├─ AboutPage.vue        /about (tentang Raven sebagai perusahaan)
   │  ├─ AchievementsPage.vue /achievements
   │  └─ ContactPage.vue      /contact
   ├─ components/
   │  ├─ layout/              AppNavbar, AppFooter, ScrollProgress
   │  ├─ ui/                  BaseButton, BaseWordmark (logo teks), Eyebrow (label bergaris), PageHero
   │  └─ sections/
   │     ├─ home/             bagian khusus Home (Hero, StatsRow, ServicesWorks, WhyRaven, TeamTeaser)
   │     └─ shared/           dipakai banyak halaman (CtaBand, ProcessSteps)
   └─ assets/images/          team, work, home (ilustrasi gedung hero)
```

## Cara menemukan sesuatu

| Yang dicari | Buka |
|---|---|
| Teks / konten | `src/data/*.js` |
| Role, specialties, dan link portfolio anggota | `src/data/team.js` |
| Screenshot proyek | `src/assets/images/work/<slug>/` |
| Tampilan satu halaman | `src/pages/<Nama>Page.vue` |
| Hero di Home | `src/components/sections/home/HeroSection.vue` |
| Smooth scroll (Lenis) | `src/composables/useLenis.js` |
| Navbar / footer | `src/components/layout/` |
| Warna dan font | `src/styles/main.css` (blok `@theme`) |

## Deploy ke Vercel

Di Vercel: Settings > General > Root Directory isi `raven-web`, Framework Preset `Vite`.
Build command `npm run build`, output `dist`.
