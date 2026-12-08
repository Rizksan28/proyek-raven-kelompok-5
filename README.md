<div align="center">

<img src="docs/readme/hero.svg" width="100%" alt="raven. Agency digital untuk perusahaan" />

<br/>

<a href="https://raven-incorporate.vercel.app"><img src="https://img.shields.io/badge/LIVE-raven--incorporate.vercel.app-0a2fd0?style=for-the-badge&labelColor=0a0a0f" alt="Situs live" /></a>
<a href="https://vassellenhaatthayya.atlassian.net/jira/software/projects/RVN/boards/3/backlog"><img src="https://img.shields.io/badge/BOARD-JIRA_RVN-0a0a0f?style=for-the-badge&logo=jira&logoColor=8fa3ff" alt="Jira board RVN" /></a>
<img src="https://img.shields.io/badge/PERIODE-5_NOV_sampai_16_DES_2026-0a0a0f?style=for-the-badge" alt="Periode 5 November sampai 16 Desember 2026" />

<br/>

**[Tentang](#tentang)** &nbsp;·&nbsp; **[Karya](#karya)** &nbsp;·&nbsp; **[Jalankan](#jalankan)** &nbsp;·&nbsp; **[Brief](#brief)** &nbsp;·&nbsp; **[Requirements](#requirements)** &nbsp;·&nbsp; **[Tim](#tim)** &nbsp;·&nbsp; **[Sprint](#sprint)** &nbsp;·&nbsp; **[Alur kerja](#alur-kerja)**

</div>

<br/>

## Tentang

**Raven** adalah agency digital buatan Kelompok 5 untuk Tugas Besar Pengembangan UI (MK UI Lanjut). Raven melayani perusahaan yang butuh website, platform, atau produk digital. Raven adalah vendornya, bukan Kelompok 5 sebagai perorangan.

Project ini berawal dari website portofolio kelompok, lalu diarahkan ulang menjadi website agency berdasarkan revisi dosen. Situs lengkapnya ada di folder [`raven-web/`](raven-web/) dan sudah online di **[raven-incorporate.vercel.app](https://raven-incorporate.vercel.app)** dalam dua bahasa (Indonesia dan Inggris).

| Anggota | Jabatan | Peran di agency |
|---|---|---|
| Rizky | CEO | IT Business Analyst |
| Evan | CTO | Project Manager dan Backend Developer |
| Vassell | COO | Cloud Engineer dan UI/UX Designer |
| Raka | CFO | Quality Assurance dan Front-end Developer |

## Karya

Setiap karya punya halaman detail di situs, lengkap dengan pembagian peran anggota.

| Proyek | Bidang | Ringkas |
|---|---|---|
| PHARVIA | HealthTech | Pengembalian dan penelusuran obat tak terpakai. Juara 1 Business Model Canvas Competition, USK Pharmacy Fair 2026 |
| AMANIN | AI dan keamanan digital | Asisten pengecek penipuan digital. Juara 2 Business Proposal Competition, RISE 2026 |
| BRREAD! | Food and Retail | Toko es krim sandwich dengan builder 3D dan portal staf |
| CATCH & CLASH | Gaming | Game mancing Roblox dengan minigame yang dihitung server |
| AETHER | Wellness Tech | Aplikasi pendamping perhiasan pintar berbasis aroma terapi |
| PASARAKAR | AgriTech | Order kolektif, prediksi harga, dan akses kredit untuk petani |
| RAVEN WEBSITE | Company Website | Situs agency ini sendiri |

## Jalankan

Situs dibangun dengan **Vue 3, Vite, dan Tailwind CSS v4**. Gambar disimpan dengan **Git LFS**, jadi pasang `git lfs` sebelum clone.

```bash
git clone https://github.com/Rizksan28/proyek-raven-kelompok-5.git
cd proyek-raven-kelompok-5
git lfs install
git lfs pull

cd raven-web
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di raven-web/dist
```

Untuk menyambungkan Supabase, salin `raven-web/.env.example` menjadi `raven-web/.env.local` lalu isi URL dan publishable key project. Tanpa env itu web tetap jalan dengan data bawaan.

Kalau gambar tampil kosong atau rusak, jalankan `git lfs pull` sekali lagi. Peta folder dan cara menemukan fitur ada di [`raven-web/README.md`](raven-web/README.md). Tombol "Mode Belajar" di navbar menampilkan tooltip konsep UI Lanjut di setiap komponen. Halaman `/admin` (link kecil di footer, wajib login) dipakai untuk menambah, mengubah, menghapus, dan mengurutkan karya, anggota tim, dan isi About tanpa menyentuh kode, serta membaca pesan dari form Contact. Data disimpan di Supabase. Deploy dilakukan dari folder `raven-web` dengan `npx vercel --prod`.

### Aturan branch

| Lakukan | Jangan |
|---|---|
| Buat branch kerja dari `Fitur-Project`, satu branch per issue (contoh: `fitur/about-us`) | Coding atau commit langsung ke `main` |
| Buka pull request dengan base `Fitur-Project` | Commit langsung ke `Fitur-Project` |
| Minta review anggota lain sebelum merge | Mengubah branch milik anggota lain |
| `git fetch --all` dan `git pull` sebelum mulai dan sebelum push | `push --force` atau `reset --hard` di branch bersama |

### Design tokens

| Token | Nilai | Pemakaian |
|---|---|---|
| `paper` | `#faf8f5` | Latar halaman |
| `ink` | `#0a0a0f` | Teks utama dan tombol gelap |
| `muted` | `#55555e` | Teks sekunder |
| `line` / `soft` | `#e5e1d9` / `#f2efe9` | Garis tipis / panel lembut |
| `brand` | `#0a2fd0` | Satu-satunya aksen: tombol, tautan, penanda aktif |
| `navy` | `#07124a` | Latar gelap (roda karya, footer) |
| Font | Plus Jakarta Sans ExtraBold | Judul dan teks isi |

Semua token ada di `raven-web/src/styles/main.css`.

---

## Brief

Hasil diskusi tim tentang goal, users, kebutuhan, luaran, indikator, dan scope pada tahap awal project.

| | |
|---|---|
| **Goal** | Membantu perusahaan mengenali Raven sebagai agency digital beserta layanan, karya, dan timnya melalui website. |
| **Users** | Perusahaan yang butuh website, platform, atau desain UI/UX, serta dosen yang menilai hasil tugas. |
| **Kebutuhan** | Memahami layanan Raven, melihat bukti karya beserta kontribusi tiap anggota, dan mengenal peran anggota di agency. |
| **Luaran** | Website agency dua bahasa (Home, Work, Services, Team, About, Contact), responsif, konsisten secara visual, dan diuji dengan kuesioner kelayakan fitur web. |
| **Indikator** | Semua anggota punya profil, setiap project menjelaskan kontribusi, semua halaman dapat dinavigasi, dan hasil kuesioner kelayakan mencapai target NFR-03. |
| **Dikerjakan** | Desain UI, prototype, migrasi ke Vue, uji kelayakan, dan perbaikan. |
| **Tidak dikerjakan** | Transaksi atau fitur di luar halaman utama agency. |

## Requirements

Setiap requirement punya kriteria penerimaan yang bisa diperiksa saat review.

**Functional**

| ID | Requirement | Kriteria penerimaan |
|---|---|---|
| FR-01 | Pengunjung dapat melihat ringkasan tim dan berpindah ke halaman lain dari Homepage. | Ringkasan tim tampil, navigasi ke Work, Services, Team, About, dan Contact berfungsi. |
| FR-02 | Pengunjung dapat melihat daftar project dan membukanya. | Tiap project memuat judul, deskripsi, dan kontribusi, klik project membuka detail yang benar. |
| FR-03 | Pengunjung dapat melihat profil setiap anggota. | Setiap anggota punya nama, kompetensi, dan ringkasan profil. |
| FR-04 | Pengunjung dapat melihat layanan Raven dan menghubungi tim. | Layanan tampil lengkap dan form kontak berfungsi. |
| FR-05 | Pengunjung dapat memahami latar belakang dan tujuan tim di About. | Halaman memuat profil perusahaan dan prinsip kerja. |
| FR-06 | Admin dapat mengelola karya, anggota tim, dan isi About lewat halaman `/admin`. | Hanya admin yang login bisa mengubah data. Tambah, ubah, hapus, dan urutkan tersimpan di Supabase, langsung tampil di Work, detail karya, Team, dan About untuk semua pengunjung, serta bisa di-export, di-import, dan di-reset. |
| FR-07 | Pengunjung dapat mengirim pesan lewat form Contact dan admin dapat membacanya. | Pesan tersimpan di tabel `messages`, tampil di tab Pesan pada `/admin`, dan bisa dihapus admin. Kalau gagal, form menawarkan kirim lewat email. |

**Non-functional**

| ID | Requirement | Kriteria penerimaan |
|---|---|---|
| NFR-01 | Layout tetap dapat digunakan pada layar kecil dan besar. | Konten utama tidak terpotong dan tidak ada horizontal overflow. |
| NFR-02 | Tampilan konsisten antarhalaman. | Warna, tipografi, dan komponen mengikuti style dasar yang sama. |
| NFR-03 | Website mudah digunakan. | Hasil kuesioner kelayakan memenuhi target dari 20 responden. |

## Tim

Satu orang boleh memegang beberapa tanggung jawab, dan semua anggota tetap berkontribusi pada produk.

| Anggota | Peran | Tanggung jawab |
|---|---|---|
| **Evan** (Evan Octavianus Haryo Handoko) | Project Manager | Arah produk dan prioritas, koordinasi dan tindak lanjut hambatan, GitHub Project, README, meeting dan notulen, status update, rekap SUS, laporan, menguji 5 responden |
| **Rizky** (Rizky Sandi Pratama) | PIC UI dan prototype | Homepage, Projects dan Project Detail, UI, prototype, dan perbaikan, menjaga konsistensi UI dan konten |
| **Vassell** (Vassell Enha Atthayya) | PIC UI dan prototype | Team dan Member Profile, UI, prototype, dan perbaikan, integrasi dan pemeriksaan pull request |
| **Raka** (Raka Rahmatullah Firdaus) | PIC UI dan prototype | About Us, UI, prototype, dan perbaikan |

## Sprint

Periode pengerjaan 5 November sampai 16 Desember 2026, empat sprint.

| Sprint | Tanggal | Sprint goal | Milestone |
|---|---|---|---|
| 1 | 5-12 Nov | Desain UI seluruh halaman selesai dan tervalidasi. | M1: struktur utama dan alur halaman tervalidasi (due 12 Nov) |
| 2 | 13-18 Nov | Prototype seluruh halaman dapat dinavigasi dan telah diuji SUS oleh 20 responden. | M2: fitur dan konten utama terintegrasi (due 18 Nov) |
| 3 | 19-26 Nov | Migrasi ke Vue + Tailwind, temuan SUS diperbaiki, dan siap dipresentasikan. | M3: migrasi, evaluasi, dan persiapan presentasi (due 26 Nov) |
| 4 | 9-16 Des | Data dan konten web agency rapi, modul admin selesai, evaluasi dan dokumentasi akhir siap. | M4: modul admin, kuesioner kelayakan, dan laporan akhir (due 16 Des) |

Review dilakukan di weekly meeting tiap sprint (Kamis 12, 19, dan 26 November), lalu retrospective dan planning sprint berikutnya.

**Jadwal koordinasi**

| Kegiatan | Kapan | Isi |
|---|---|---|
| Check-in singkat via chat | Minimal 2 kali seminggu | Progress, rencana terdekat, dan hambatan |
| Weekly meeting | Kamis 12, 19, 26 Nov | Validasi hasil, review, dan tindak lanjut, 60 sampai 90 menit dengan calendar event |
| Review, retrospective, planning | Akhir tiap sprint | Periksa hasil, evaluasi cara kerja, rencanakan sprint berikutnya |
| Status update | Mingguan (#1 18 Nov, #2 25 Nov) | Tanggal dan anggota hadir, progress, planning, problem, keputusan dan target waktunya |

## Alur kerja

`Issue` → `Branch` → `Pull Request` → `Review dan merge`

1. **Issue.** Catat pekerjaan sebagai issue lengkap dengan assignee, priority, size, iteration, dan status.
2. **Branch.** Buat branch dari issue, lalu kerjakan perubahan.
3. **Pull request.** Tulis apa yang berubah, issue terkait, dan cara memeriksanya.
4. **Review dan merge.** Anggota lain melakukan review, lalu merge. Membuka pull request belum berarti task selesai.

| Status | Arti |
|---|---|
| Todo | Direncanakan, belum dikerjakan |
| In Progress | Sedang dikerjakan |
| In Review | Hasil tersedia dan menunggu pemeriksaan |
| Done | Kriteria penerimaan terpenuhi dan hasil telah diperiksa, perubahan kode terintegrasi jika relevan |

Field di board Jira RVN: Status, Assignees, Priority (High, Medium, Low), Size (S, M, L), Story Points (Fibonacci), dan Iteration (Sprint 1 sampai 3). View: Backlog (table) dan Current Sprint (board).
