// Karya Raven. Satu objek = satu kartu di /work dan satu halaman detail di /work/<slug>.
// Gambar ada di src/assets/images/work/<slug>.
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
    type: 'Product concept',
    sector: 'HealthTech',
    year: '2026',
    summary: 'Ekosistem digital untuk pengembalian dan penelusuran obat tak terpakai, menghubungkan konsumen, apotek, industri farmasi, dan pengelola limbah berlisensi.',
    capabilities: ['Business model', 'UI/UX', 'Prototype'],
    result: 'Juara 1 Business Model Canvas Competition, USK Pharmacy Fair 2026',
    cover: pharviaCover,
    status: 'Konsep produk dengan prototipe web',
    team: 'Halte Terminal Corruscant: Rizky, Vassell, Evan',
    liveUrl: 'https://pharvia.vercel.app',
    overview: 'PHARVIA dirancang agar pengembalian obat sisa dan kedaluwarsa menjadi lebih aman, mudah, dan transparan, mulai dari pemindaian obat sampai penelusuran ke pengelola limbah berlisensi.',
    challenges: [
      'Obat sisa rumah tangga masih berakhir di tempat sampah biasa.',
      'Residu obat berisiko mencemari tanah dan air.',
      'Titik pengembalian yang mudah dijangkau dan dipercaya masih terbatas.',
      'Perjalanan obat setelah keluar dari apotek sulit ditelusuri.',
    ],
    features: [
      { title: 'Pharvia Scan', text: 'Memindai obat, memeriksa tanggal kedaluwarsa, dan memberi panduan pengembalian.' },
      { title: 'Pharvia Point', text: 'Menunjukkan apotek dan fasilitas kesehatan terdekat yang menjadi titik pengumpulan.' },
      { title: 'EcoPoint', text: 'Poin dan reward untuk pengembalian obat yang bertanggung jawab.' },
      { title: 'Smart Collect dan Traceability', text: 'Setiap pengembalian dicatat, penjemputan dikoordinasikan, dan obat ditelusuri sampai pemusnahan.' },
    ],
    stack: [],
    layout: 'phones',
    screens: [
      { image: pharviaHome, caption: 'Beranda dan setoran aktif' },
      { image: pharviaMap, caption: 'Peta titik pengumpulan' },
      { image: pharviaActivity, caption: 'Aktivitas dan riwayat' },
    ],
    wideScreens: [],
    proof: { image: pharviaAward, caption: 'Juara 1 Business Model Canvas Competition' },
    note: 'Data pada layar adalah data contoh untuk prototipe. Belum ada kemitraan atau pengguna nyata.',
  },
  {
    slug: 'amanin',
    name: 'AMANIN',
    type: 'Product concept',
    sector: 'AI & Keamanan Digital',
    year: '2026',
    summary: 'Asisten keputusan yang membantu pengguna mengenali potensi penipuan digital sebelum mengklik, percaya, atau membayar.',
    capabilities: ['Business proposal', 'Product strategy', 'Web prototype'],
    result: 'Juara 2 Business Proposal Competition, RISE 2026',
    cover: amaninCover,
    status: 'Konsep produk dengan prototipe web',
    team: 'Halte Terminal Rawamangun: Rizky, Evan, Vassell',
    liveUrl: 'https://mobile-webpage-amanin.vercel.app',
    overview: 'Pengguna menempelkan chat, tautan, nomor rekening, atau nominal pembayaran, maupun mengunggah screenshot dan QR. AMANIN menampilkan tingkat risiko beserta alasannya. Tagline produknya: Cek dulu, baru percaya.',
    challenges: [
      'Pesan penipuan sering mendesak korban untuk bertindak cepat.',
      'Tautan, QR, dan nomor rekening palsu sulit dikenali sekilas.',
      'Pengguna butuh alasan yang jelas, bukan hanya label aman atau bahaya.',
    ],
    features: [
      { title: 'Scan chat dan screenshot', text: 'Teks diperiksa dengan aturan pola penipuan. Screenshot dibaca lewat OCR.' },
      { title: 'Cek tautan dan QR', text: 'Memeriksa alamat web serta checksum QRIS.' },
      { title: 'Skor risiko', text: 'Hasil berupa tingkat aman, waspada, atau bahaya disertai alasannya.' },
      { title: 'Riwayat dan edukasi', text: 'Riwayat pemeriksaan tersimpan di perangkat, ditambah panduan modus penipuan.' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'jsQR', 'Tesseract.js'],
    layout: 'phones',
    screens: [
      { image: amaninDashboard, caption: 'Dashboard' },
      { image: amaninHistory, caption: 'Riwayat pemeriksaan' },
      { image: amaninNews, caption: 'Radar scam dan siber' },
      { image: amaninLogin, caption: 'Masuk atau mode tamu' },
    ],
    wideScreens: [
      { image: amaninLanding, caption: 'Landing page' },
      { image: amaninScan, caption: 'Halaman pemeriksaan' },
    ],
    proof: { image: amaninRise, caption: 'Presentasi AMANIN di RISE 2026' },
    note: 'Prototipe saat ini menilai risiko dengan aturan tetap, bukan model machine learning. Skor rendah bukan jaminan aman.',
  },
  {
    slug: 'raven-website',
    name: 'RAVEN WEBSITE',
    type: 'Internal project',
    sector: 'Company Website',
    year: '2026',
    summary: 'Website resmi agency Raven untuk memperkenalkan layanan, karya, dan tim kepada calon klien.',
    capabilities: ['UI/UX', 'Front-end', 'Cloud deployment'],
    result: '',
    cover: ravenCover,
    status: 'Sudah online',
    team: 'Tim Raven: Rizky, Evan, Vassell, Raka',
    liveUrl: 'https://raven-incorporate.vercel.app',
    overview: 'Website ini dirancang ulang dari portofolio kelompok menjadi website agency yang menyasar perusahaan, dengan tampilan terang, tipografi tegas, dan navigasi yang ringkas.',
    challenges: [
      'Versi sebelumnya terasa seperti portofolio pribadi empat orang.',
      'Target pasar belum terlihat jelas.',
      'Konten dan kode perlu mudah dicari serta diubah.',
    ],
    features: [
      { title: 'Arah agency', text: 'Layanan, karya, dan peran tiap anggota disusun dari sudut pandang calon klien.' },
      { title: 'Smooth scroll', text: 'Gerak halus dengan Lenis, reveal, dan parallax ringan.' },
      { title: 'Konten terpisah', text: 'Teks disimpan di folder data sehingga mudah diperbarui.' },
      { title: 'Deploy otomatis', text: 'Dihosting di Vercel.' },
    ],
    stack: ['Vue 3', 'Vite', 'Tailwind CSS v4', 'Lenis', 'Vercel'],
    layout: 'wide',
    screens: [],
    wideScreens: [
      { image: ravenHome, caption: 'Beranda' },
      { image: ravenServices, caption: 'Services' },
      { image: ravenTeam, caption: 'Team' },
    ],
    proof: null,
    note: '',
  },
]

export const findProject = (slug) => projects.find((p) => p.slug === slug)
