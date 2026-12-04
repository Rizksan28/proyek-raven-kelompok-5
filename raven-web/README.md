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
   ├─ composables/            useLenis.js (smooth scroll ala lenis.dev), useReveal.js (animasi muncul), useParallax.js (efek geser), useLang.js (bahasa ID/EN)
   ├─ data/                   ISI KONTEN: ubah teks di sini, bukan di komponen
   │  ├─ site.js              nama, tagline, email, menu
   │  ├─ team.js              anggota tim, role, specialties, dan link (LinkedIn, portfolio)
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
   │  ├─ ui/                  BaseButton, BaseWordmark (logo teks), Eyebrow (label bergaris), PageHero, LangSwitch (tombol ID/EN), SocialLink (link berikon)
   │  └─ sections/
   │     ├─ home/             bagian khusus Home (Hero, StatsRow, ServicesWorks, ProjectsArc = roda karya melingkar (tarik atau geser kiri kanan untuk memutar), WhyRaven, TeamTeaser)
   │     └─ shared/           dipakai banyak halaman (CtaBand, ProcessSteps)
   └─ assets/images/          team, work, home (ilustrasi gedung hero)
```

## Cara menemukan sesuatu

| Yang dicari | Buka |
|---|---|
| Teks / konten | `src/data/*.js` |
| Pembagian peran anggota per proyek ("Siapa mengerjakan apa") | `src/data/projects.js` (array `contributions`) |
| Role, specialties, LinkedIn, dan link portfolio anggota | `src/data/team.js` (array `links`) |
| Terjemahan teks (ID/EN) | Di data: `L('indonesia', 'english')`. Di template: `$t('indonesia', 'english')` |
| Screenshot proyek | `src/assets/images/work/<slug>/` |
| Tautan kode GitHub proyek (tombol "Lihat kode di GitHub") | `src/data/projects.js` (field `repoUrl`; `liveUrl` boleh kosong, tombol demo otomatis hilang) |
| Scrollbar khusus (warna thumb dan jalur) | `src/styles/main.css` (blok `::-webkit-scrollbar`) |
| Daftar karya saat ini | PHARVIA, AMANIN, BRREAD!, CATCH & CLASH, AETHER, PASARAKAR, RAVEN WEBSITE |
| Tampilan satu halaman | `src/pages/<Nama>Page.vue` |
| Hero di Home | `src/components/sections/home/HeroSection.vue` |
| Smooth scroll (Lenis) | `src/composables/useLenis.js` |
| Navbar / footer | `src/components/layout/` |
| Warna dan font | `src/styles/main.css` (blok `@theme`) |

## Bahasa (ID/EN)

Pilihan bahasa disimpan di browser dan dipasang ke `<html lang>`. Teks yang punya dua bahasa ditulis `L('indonesia', 'english')` di file `src/data/*.js`, atau `$t('indonesia', 'english')` langsung di template. Di versi Indonesia, istilah teknis yang umum dipakai dalam bahasa Inggris (misalnya sprint, deployment, prototype, backend) sengaja tidak diterjemahkan.

## Deploy ke Vercel

Di Vercel: Settings > General > Root Directory isi `raven-web`, Framework Preset `Vite`.
Build command `npm run build`, output `dist`.
