// Karya Raven. Satu objek = satu kartu di /work dan satu halaman detail di /work/<slug>.
// Gambar ada di src/assets/images/work/<slug>.
import { L } from '../composables/useLang'
import pharviaCover from '../assets/images/work/pharvia/cover.jpg'
import pharviaHome from '../assets/images/work/pharvia/home.jpg'
import pharviaMap from '../assets/images/work/pharvia/map.jpg'
import pharviaActivity from '../assets/images/work/pharvia/activity.jpg'
import amaninCover from '../assets/images/work/amanin/cover.jpg'
import amaninLanding from '../assets/images/work/amanin/landing.jpg'
import amaninScan from '../assets/images/work/amanin/scan.jpg'
import amaninDashboard from '../assets/images/work/amanin/dashboard.jpg'
import amaninHistory from '../assets/images/work/amanin/history.jpg'
import amaninNews from '../assets/images/work/amanin/news.jpg'
import amaninLogin from '../assets/images/work/amanin/login.jpg'
import ravenCover from '../assets/images/work/raven/cover.jpg'
import ravenHome from '../assets/images/work/raven/home.jpg'
import ravenServices from '../assets/images/work/raven/services.jpg'
import ravenTeam from '../assets/images/work/raven/team.jpg'
import pharviaAward from '../assets/images/work/pharvia-award.jpg'
import amaninRise from '../assets/images/work/amanin-rise-presentation.png'

export const projects = [
  {
    slug: 'pharvia',
    name: 'PHARVIA',
    type: L('Product concept', 'Product concept'),
    sector: 'HealthTech',
    year: '2026',
    summary: L('Ekosistem digital untuk pengembalian dan penelusuran obat tak terpakai, menghubungkan konsumen, apotek, industri farmasi, dan pengelola limbah berlisensi.', 'A digital ecosystem for returning and tracing unused medicines, connecting consumers, pharmacies, the pharmaceutical industry, and licensed waste handlers.'),
    capabilities: ['Business model', 'UI/UX', 'Prototype'],
    result: L('Juara 1 Business Model Canvas Competition, USK Pharmacy Fair 2026', '1st place, Business Model Canvas Competition, USK Pharmacy Fair 2026'),
    cover: pharviaCover,
    status: L('Konsep produk dengan prototype web', 'Product concept with a web prototype'),
    team: L('Halte Terminal Corruscant: Rizky, Vassell, Evan, Raka (QA)', 'Halte Terminal Corruscant: Rizky, Vassell, Evan, Raka (QA)'),
    liveUrl: 'https://pharvia.vercel.app',
    overview: L('PHARVIA dirancang agar pengembalian obat sisa dan kedaluwarsa menjadi lebih aman, mudah, dan transparan, mulai dari pemindaian obat sampai penelusuran ke pengelola limbah berlisensi.', 'PHARVIA is designed to make returning leftover and expired medicine safer, easier, and more transparent, from scanning the medicine to tracing it to a licensed waste handler.'),
    challenges: [
      L('Obat sisa rumah tangga masih berakhir di tempat sampah biasa.', 'Leftover household medicine still ends up in regular trash.'),
      L('Residu obat berisiko mencemari tanah dan air.', 'Medicine residue can contaminate soil and water.'),
      L('Titik pengembalian yang mudah dijangkau dan dipercaya masih terbatas.', 'Return points that are easy to reach and trustworthy are still limited.'),
      L('Perjalanan obat setelah keluar dari apotek sulit ditelusuri.', 'The path of medicine after it leaves the pharmacy is hard to trace.'),
    ],
    features: [
      { title: 'Pharvia Scan', text: L('Memindai obat, memeriksa tanggal kedaluwarsa, dan memberi panduan pengembalian.', 'Scans medicine, checks the expiry date, and gives return guidance.') },
      { title: 'Pharvia Point', text: L('Menunjukkan apotek dan fasilitas kesehatan terdekat yang menjadi titik pengumpulan.', 'Shows the nearest pharmacies and health facilities that act as collection points.') },
      { title: 'EcoPoint', text: L('Poin dan reward untuk pengembalian obat yang bertanggung jawab.', 'Points and rewards for returning medicine responsibly.') },
      { title: L('Smart Collect dan Traceability', 'Smart Collect and Traceability'), text: L('Setiap pengembalian dicatat, pickup dikoordinasikan, dan obat ditelusuri sampai pemusnahan.', 'Every return is logged, pickups are coordinated, and the medicine is traced through to destruction.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Business model dan analisis stakeholder', 'Business model and stakeholder analysis'), text: L('Memimpin analisis masalah, pemetaan stakeholder (konsumen, apotek, industri farmasi, pengelola limbah), dan penyusunan Business Model Canvas yang dinilai juri.', 'Led the problem analysis, stakeholder mapping (consumers, pharmacies, pharmaceutical industry, waste handlers), and the Business Model Canvas the judges scored.') },
      { member: 'Evan', short: L('Alur Smart Collect dan Traceability', 'Smart Collect and Traceability flow'), text: L('Menyusun rencana kerja dan alur Smart Collect serta Traceability, dari pencatatan pengembalian sampai pemusnahan.', 'Planned the work and shaped the Smart Collect and Traceability flow, from logging a return through to destruction.') },
      { member: 'Vassell', short: L('UI/UX prototype dan deployment', 'Prototype UI/UX and deployment'), text: L('Merancang UI/UX prototype (Scan, Point, EcoPoint) dan men-deploy prototype web ke cloud.', 'Designed the prototype UI/UX (Scan, Point, EcoPoint) and deployed the web prototype to the cloud.') },
      { member: 'Raka', short: L('Pengujian prototype dan usability', 'Prototype and usability testing'), text: L('Menguji prototype: fungsi layar utama, kesesuaian alur pengembalian, dan kejelasan tampilan di berbagai ukuran layar.', 'Tested the prototype: core screen behaviour, the return flow, and layout clarity across screen sizes.') },
    ],
    stack: [],
    layout: 'phones',
    screens: [
      { image: pharviaHome, caption: L('Beranda dan setoran aktif', 'Home and active drop-offs') },
      { image: pharviaMap, caption: L('Peta titik pengumpulan', 'Collection point map') },
      { image: pharviaActivity, caption: L('Aktivitas dan riwayat', 'Activity and history') },
    ],
    wideScreens: [],
    proof: { image: pharviaAward, caption: L('Juara 1 Business Model Canvas Competition', '1st place, Business Model Canvas Competition') },
    note: L('Data pada layar adalah data contoh untuk prototype. Belum ada kemitraan atau pengguna nyata.', 'The data on screen is sample data for the prototype. There are no partnerships or real users yet.'),
  },
  {
    slug: 'amanin',
    name: 'AMANIN',
    type: L('Product concept', 'Product concept'),
    sector: L('AI & Keamanan Digital', 'AI & Digital Security'),
    year: '2026',
    summary: L('Asisten keputusan yang membantu pengguna mengenali potensi penipuan digital sebelum mengklik, percaya, atau membayar.', 'A decision assistant that helps users spot possible digital scams before they click, trust, or pay.'),
    capabilities: ['Business proposal', 'Product strategy', 'Web prototype'],
    result: L('Juara 2 Business Proposal Competition, RISE 2026', '2nd place, Business Proposal Competition, RISE 2026'),
    cover: amaninCover,
    status: L('Konsep produk dengan prototype web', 'Product concept with a web prototype'),
    team: L('Halte Terminal Rawamangun: Rizky, Evan, Vassell, Raka (QA)', 'Halte Terminal Rawamangun: Rizky, Evan, Vassell, Raka (QA)'),
    liveUrl: 'https://mobile-webpage-amanin.vercel.app',
    overview: L('Pengguna menempelkan chat, tautan, nomor rekening, atau nominal pembayaran, maupun mengunggah screenshot dan QR. AMANIN menampilkan tingkat risiko beserta alasannya. Tagline produknya: Cek dulu, baru percaya.', 'Users paste a chat, link, account number, or payment amount, or upload a screenshot or QR code. AMANIN shows the risk level along with the reasons. The product tagline: Check first, then trust.'),
    challenges: [
      L('Pesan penipuan sering mendesak korban untuk bertindak cepat.', 'Scam messages often pressure victims to act fast.'),
      L('Tautan, QR, dan nomor rekening palsu sulit dikenali sekilas.', 'Fake links, QR codes, and account numbers are hard to spot at a glance.'),
      L('Pengguna butuh alasan yang jelas, bukan hanya label aman atau bahaya.', 'Users need clear reasons, not just a safe or dangerous label.'),
    ],
    features: [
      { title: L('Scan chat dan screenshot', 'Chat and screenshot scan'), text: L('Teks diperiksa dengan aturan pola penipuan. Screenshot dibaca lewat OCR.', 'Text is checked against scam pattern rules. Screenshots are read with OCR.') },
      { title: L('Cek tautan dan QR', 'Link and QR check'), text: L('Memeriksa alamat web serta checksum QRIS.', 'Checks web addresses and the QRIS checksum.') },
      { title: L('Skor risiko', 'Risk score'), text: L('Hasil berupa tingkat aman, waspada, atau bahaya disertai alasannya.', 'Results come as safe, caution, or danger, with the reasons.') },
      { title: L('Riwayat dan edukasi', 'History and education'), text: L('Riwayat pemeriksaan tersimpan di perangkat, ditambah panduan modus penipuan.', 'Check history is stored on the device, along with a guide to common scam tactics.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Business proposal dan requirement', 'Business proposal and requirements'), text: L('Menyusun business proposal: analisis masalah penipuan digital, target pengguna, dan requirement hasil pemeriksaan yang jelas bagi pengguna.', 'Wrote the business proposal: digital scam problem analysis, target users, and requirements for check results users can understand.') },
      { member: 'Evan', short: L('Logika pemeriksaan dan project plan', 'Checking logic and project plan'), text: L('Mengatur jalannya proyek dan merancang logika pemeriksaan: aturan pola penipuan, pengecekan tautan, dan checksum QRIS.', 'Ran the project and designed the checking logic: scam pattern rules, link checks, and the QRIS checksum.') },
      { member: 'Vassell', short: L('UI/UX, prototype, dan deployment', 'UI/UX, prototype, and deployment'), text: L('Merancang UI/UX dan membangun prototype web (dashboard, halaman pemeriksaan, riwayat), lalu men-deploy-nya ke cloud.', 'Designed the UI/UX and built the web prototype (dashboard, check page, history), then deployed it to the cloud.') },
      { member: 'Raka', short: L('Pengujian aturan dan tampilan', 'Rule and interface testing'), text: L('Menguji hasil pemeriksaan terhadap contoh pesan, tautan, dan QR, serta merapikan temuan tampilan sebelum presentasi.', 'Tested check results against sample messages, links, and QR codes, and logged interface issues before the presentation.') },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'jsQR', 'Tesseract.js'],
    layout: 'phones',
    screens: [
      { image: amaninDashboard, caption: 'Dashboard' },
      { image: amaninHistory, caption: L('Riwayat pemeriksaan', 'Check history') },
      { image: amaninNews, caption: L('Radar scam dan siber', 'Scam and cyber radar') },
      { image: amaninLogin, caption: L('Masuk atau mode tamu', 'Sign in or guest mode') },
    ],
    wideScreens: [
      { image: amaninLanding, caption: 'Landing page' },
      { image: amaninScan, caption: L('Halaman pemeriksaan', 'Check page') },
    ],
    proof: { image: amaninRise, caption: L('Presentasi AMANIN di RISE 2026', 'AMANIN presentation at RISE 2026') },
    note: L('Prototype saat ini menilai risiko dengan aturan tetap, bukan model machine learning. Skor rendah bukan jaminan aman.', 'The prototype currently scores risk with fixed rules, not a machine learning model. A low score is not a guarantee of safety.'),
  },
  {
    slug: 'raven-website',
    name: 'RAVEN WEBSITE',
    type: L('Internal project', 'Internal project'),
    sector: 'Company Website',
    year: '2026',
    summary: L('Website resmi agency Raven untuk memperkenalkan layanan, karya, dan tim kepada calon klien.', 'The official Raven agency website, introducing our services, work, and team to prospective clients.'),
    capabilities: ['UI/UX', 'Front-end', 'Cloud deployment'],
    result: '',
    cover: ravenCover,
    status: L('Sudah online', 'Live'),
    team: L('Tim Raven: Rizky, Evan, Vassell, Raka', 'Raven team: Rizky, Evan, Vassell, Raka'),
    liveUrl: 'https://raven-incorporate.vercel.app',
    overview: L('Website ini dirancang ulang dari portfolio kelompok menjadi website agency yang menyasar perusahaan, dengan tampilan terang, tipografi tegas, dan navigasi yang ringkas.', 'This website was redesigned from a group portfolio into an agency site aimed at companies, with a light look, bold typography, and compact navigation.'),
    challenges: [
      L('Versi sebelumnya terasa seperti portfolio pribadi empat orang.', 'The previous version felt like four personal portfolios.'),
      L('Target pasar belum terlihat jelas.', 'The target market was not clear.'),
      L('Konten dan kode perlu mudah dicari serta diubah.', 'Content and code had to be easy to find and change.'),
    ],
    features: [
      { title: L('Arah agency', 'Agency direction'), text: L('Layanan, karya, dan peran tiap anggota disusun dari sudut pandang calon klien.', 'Services, work, and each member\'s role are organised from a prospective client\'s point of view.') },
      { title: 'Smooth scroll', text: L('Gerak halus dengan Lenis, reveal, dan parallax ringan.', 'Smooth motion with Lenis, reveal animations, and light parallax.') },
      { title: L('Konten terpisah', 'Separated content'), text: L('Teks disimpan di folder data sehingga mudah diperbarui.', 'Copy lives in the data folder, so it is easy to update.') },
      { title: L('Deploy otomatis', 'Automatic deploys'), text: L('Dihosting di Vercel.', 'Hosted on Vercel.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Arah agency dan konten', 'Agency direction and content'), text: L('Menentukan arah agency dan target pasar perusahaan, serta menyusun kebutuhan konten halaman.', 'Set the agency direction and company target market, and defined the content each page needs.') },
      { member: 'Evan', short: L('Planning dan struktur repository', 'Planning and repository structure'), text: L('Memimpin perencanaan proyek dan merapikan struktur repository serta folder data.', 'Led project planning and organised the repository and data folder structure.') },
      { member: 'Vassell', short: L('UI/UX dan deployment', 'UI/UX and deployment'), text: L('Merancang UI/UX dan identitas visual, lalu men-deploy website ke Vercel.', 'Designed the UI/UX and visual identity, then deployed the website to Vercel.') },
      { member: 'Raka', short: L('Front-end dan testing', 'Front-end and testing'), text: L('Mengimplementasikan front-end serta menguji tampilan dan fungsi di berbagai perangkat.', 'Implemented the front-end and tested layout and behaviour across devices.') },
    ],
    stack: ['Vue 3', 'Vite', 'Tailwind CSS v4', 'Lenis', 'Vercel'],
    layout: 'wide',
    screens: [],
    wideScreens: [
      { image: ravenHome, caption: L('Beranda', 'Home') },
      { image: ravenServices, caption: 'Services' },
      { image: ravenTeam, caption: 'Team' },
    ],
    proof: null,
    note: '',
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
