// Karya Raven (data bawaan). Satu objek = satu kartu di /work dan satu halaman detail di /work/<slug>.
// Saat aplikasi jalan, data dibaca lewat useContent.js supaya bisa diubah dari /admin.
// Gambar ada di src/features/work/images/<slug>.
import { L } from '@/shared/composables/useLang.js'
import pharviaCover from '@/features/work/images/pharvia/cover.jpg'
import pharviaHome from '@/features/work/images/pharvia/home.jpg'
import pharviaMap from '@/features/work/images/pharvia/map.jpg'
import pharviaActivity from '@/features/work/images/pharvia/activity.jpg'
import amaninCover from '@/features/work/images/amanin/cover.jpg'
import amaninLanding from '@/features/work/images/amanin/landing.jpg'
import amaninScan from '@/features/work/images/amanin/scan.jpg'
import amaninDashboard from '@/features/work/images/amanin/dashboard.jpg'
import amaninHistory from '@/features/work/images/amanin/history.jpg'
import amaninNews from '@/features/work/images/amanin/news.jpg'
import amaninLogin from '@/features/work/images/amanin/login.jpg'
import ravenCover from '@/features/work/images/raven/cover.jpg'
import ravenHome from '@/features/work/images/raven/home.jpg'
import ravenServices from '@/features/work/images/raven/services.jpg'
import ravenTeam from '@/features/work/images/raven/team.jpg'
import brreadCover from '@/features/work/images/brread/cover.jpg'
import brreadBuilder from '@/features/work/images/brread/builder.jpg'
import brreadMenu from '@/features/work/images/brread/menu.jpg'
import catchCover from '@/features/work/images/catchclash/cover.jpg'
import catchReel from '@/features/work/images/catchclash/reel.jpg'
import catchPond from '@/features/work/images/catchclash/pond.jpg'
import aetherCover from '@/features/work/images/aether/cover.jpg'
import aetherHome from '@/features/work/images/aether/home.jpg'
import aetherScent from '@/features/work/images/aether/scent.jpg'
import aetherDiscovery from '@/features/work/images/aether/discovery.jpg'
import aetherCircle from '@/features/work/images/aether/circle.jpg'
import pasarHome from '@/features/work/images/pasarakar/home.jpg'
import pasarHarga from '@/features/work/images/pasarakar/harga.jpg'
import pasarOrder from '@/features/work/images/pasarakar/order.jpg'
import pasarKredit from '@/features/work/images/pasarakar/kredit.jpg'
import pasarCover from '@/features/work/images/pasarakar/cover.jpg'
import pharviaAward from '@/features/work/images/pharvia-award.jpg'
import amaninRise from '@/features/work/images/amanin-rise-presentation.png'

export const defaultProjects = [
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
    stack: ['HTML', 'Tailwind CSS', 'JavaScript', 'Leaflet', 'Vercel'],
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
    slug: 'brread',
    name: 'BRREAD!',
    type: L('Proyek mata kuliah', 'Course project'),
    sector: 'Food and Retail',
    year: '2026',
    summary: L('Toko es krim sandwich dengan builder 3D langsung, keranjang, dan portal staf untuk stok, shift, akuntansi, dan penjualan dalam satu aplikasi.', 'An ice cream sandwich shop with a live 3D builder, cart and checkout, and a staff portal for stock, shifts, accounting, and sales in one app.'),
    capabilities: ['Web app', 'UI/UX', 'Back office'],
    result: '',
    cover: brreadCover,
    status: L('Aplikasi web lengkap, siap dijalankan dengan Docker', 'Complete web app, ready to run with Docker'),
    team: L('Proyek kewirausahaan Kelompok 6', 'Entrepreneurship project, Group 6'),
    liveUrl: '',
    repoUrl: 'https://github.com/vassellenha/KWU-BRREAD',
    overview: L('Pelanggan merancang sandwich mereka sendiri di builder lalu memesannya dari etalase. Aplikasi yang sama memuat back office: setiap pesanan masuk ke stok bahan (MRP), shift karyawan, arus kas, dan penjualan.', 'Customers design their own sandwich in a live builder and order it from the storefront. The same app holds the back office: every order feeds ingredient stock (MRP), staff shifts, cash flow, and sales.'),
    challenges: [
      L('Pelanggan perlu melihat hasil pilihan roti, es krim, dan topping sebelum membayar.', 'Customers need to see their choice of bread, ice cream, and toppings before they pay.'),
      L('Usaha kecil butuh stok, jadwal, dan pembukuan tanpa banyak aplikasi terpisah.', 'A small business needs stock, scheduling, and bookkeeping without many separate apps.'),
      L('Harga dan resep harus konsisten antara etalase dan hitungan HPP.', 'Prices and recipes have to stay consistent between the storefront and the cost sheet.'),
    ],
    features: [
      { title: 'Brread! Studio', text: L('Builder 3D yang bisa diputar 360 derajat, dengan tampilan terurai per lapisan dan kombinasi andalan satu klik.', 'A 3D builder you can turn a full 360 degrees, with an exploded layer view and one-click signature combos.') },
      { title: L('Keranjang dan checkout', 'Cart and checkout'), text: L('Keranjang bertahan saat halaman dimuat ulang, dan server selalu menagih harga terkini.', 'The cart survives a refresh, and the server always charges current prices.') },
      { title: L('Portal staf', 'Staff portal'), text: L('Stok bahan (MRP), shift karyawan, akuntansi, dan penjualan, semuanya terhubung ke pesanan.', 'Ingredient stock (MRP), staff shifts, accounting, and sales, all connected to orders.') },
      { title: L('Menu yang dinamis', 'Dynamic menu'), text: L('Halaman Home dan About mengikuti menu di database, jadi perubahan rasa atau topping langsung tampil.', 'Home and About follow the menu in the database, so flavor or topping changes show up right away.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Kebutuhan fitur dan model bisnis', 'Feature needs and business model'), text: L('Menyusun kebutuhan fitur dari model bisnis Brread: alur pesan sandwich custom, peran pelanggan dan staf, serta batasan data harga.', 'Defined feature needs from the Brread business model: the custom sandwich ordering flow, customer and staff roles, and limits on pricing data.') },
      { member: 'Evan', short: L('Perencanaan dan struktur data', 'Planning and data structure'), text: L('Mengatur rencana kerja dan merancang struktur data menu, topping, pesanan, dan akun staf.', 'Planned the work and designed the data structure for menu, toppings, orders, and staff accounts.') },
      { member: 'Vassell', short: L('Pengembangan aplikasi web', 'Web app development'), text: L('Membangun aplikasi Laravel: etalase, builder 3D, keranjang, dan portal staf, serta menyiapkan Docker.', 'Built the Laravel app: storefront, 3D builder, cart, and staff portal, and set up Docker.') },
      { member: 'Raka', short: L('Pengujian alur pemesanan', 'Ordering flow testing'), text: L('Menguji alur dari builder sampai keranjang dan tampilan etalase di berbagai ukuran layar.', 'Tested the flow from the builder to the cart, and the storefront layout across screen sizes.') },
    ],
    stack: ['Laravel 13', 'PHP 8.3', 'Tailwind CSS 4', 'Alpine.js', 'SQLite', 'Docker'],
    layout: 'wide',
    screens: [],
    wideScreens: [
      { image: brreadBuilder, caption: L('Dari lapisan ke sandwich', 'From layers to sandwich') },
      { image: brreadMenu, caption: L('Menu dan rasa', 'Menu and flavors') },
    ],
    proof: null,
    note: L('Data harga mengikuti simulasi HPP tugas kewirausahaan. Belum ada penjualan nyata.', 'Prices follow the cost simulation from the entrepreneurship assignment. There are no real sales yet.'),
  },
  {
    slug: 'catch-and-clash',
    name: 'CATCH & CLASH',
    type: L('Proyek game', 'Game project'),
    sector: 'Gaming',
    year: '2026',
    summary: L('Game mancing di Roblox: lempar kail, tunggu gigitan, lalu adu refleks di minigame reel yang seluruh hitungannya dijalankan server.', 'A fishing game on Roblox: cast, wait for a bite, then race your reflexes in a reel minigame that the server fully calculates.'),
    capabilities: ['Game design', 'Gameplay scripting', 'Server logic'],
    result: '',
    cover: catchCover,
    status: L('Proyek Roblox yang bisa dijalankan lewat Rojo', 'Roblox project you can run through Rojo'),
    team: L('Proyek individu', 'Solo project'),
    liveUrl: '',
    repoUrl: 'https://github.com/vassellenha/CatchAndClash_Roblox_Project',
    overview: L('Ikan yang berhasil ditarik menjadi uang, uang tercatat di leaderstats, dan progres pemain tersimpan di DataStore. Visualnya dibangun prosedural: joran, ikan hias, gelembung, sampai terrain kolam, tanpa aset eksternal.', 'Fish you reel in turn into cash, cash lands in leaderstats, and player progress is saved in DataStore. The visuals are built procedurally: rod, fish, bubbles, and even the pond terrain, with no external assets.'),
    challenges: [
      L('Minigame berbasis refleks mudah dicurangi jika hitungannya ada di client.', 'A reflex minigame is easy to cheat if the logic lives on the client.'),
      L('Drop rate perlu terasa adil tetapi tetap membuat ikan langka berharga.', 'Drop rates have to feel fair while keeping rare fish valuable.'),
      L('Visual yang banyak tidak boleh membebani server.', 'Heavy visuals must not burden the server.'),
    ],
    features: [
      { title: L('Minigame reel', 'Reel minigame'), text: L('Jaga indikator di dalam zona ikan yang bergeser acak sampai progress penuh.', 'Keep the indicator inside a fish zone that drifts randomly until progress fills.') },
      { title: L('5 tier rarity', '5 rarity tiers'), text: L('Common sampai Mythical. Makin langka, zona makin sempit dan gerak makin liar.', 'Common to Mythical. The rarer the fish, the narrower the zone and the wilder the movement.') },
      { title: 'Anti-cheat', text: L('Client hanya melaporkan tombol sedang ditahan. Progress, zona, dan hasil dihitung di server.', 'The client only reports that the button is held. Progress, zone, and result are computed on the server.') },
      { title: L('Kolam yang hidup', 'A living pond'), text: L('Ikan hias dan gelembung dirender di sisi client, jadi server tetap ringan.', 'Ambient fish and bubbles render on the client, keeping the server light.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Konsep dan target progres', 'Concept and progression targets'), text: L('Menyusun konsep loop permainan dan kebutuhan progres pemain, termasuk target peluang drop tiap tingkat kelangkaan.', 'Defined the game loop concept and player progression needs, including drop chance targets for each rarity tier.') },
      { member: 'Evan', short: L('Perencanaan dan struktur proyek', 'Planning and project structure'), text: L('Mengatur rencana kerja, struktur proyek Rojo, dan rancangan data progres yang disimpan ke DataStore.', 'Planned the work, set up the Rojo project structure, and shaped the progress data saved to DataStore.') },
      { member: 'Vassell', short: L('Desain dan scripting game', 'Game design and scripting'), text: L('Merancang dan membuat seluruh game: minigame reel, tabel drop rate, joran prosedural, dan penyimpanan progres.', 'Designed and built the whole game: the reel minigame, drop rate table, procedural rod, and progress saving.') },
      { member: 'Raka', short: L('Playtest dan pencatatan bug', 'Playtesting and bug logging'), text: L('Memainkan dan menguji minigame reel, drop rate, serta penyimpanan progres, lalu mencatat bug dan masukan balance.', 'Played and tested the reel minigame, drop rates, and progress saving, then logged bugs and balance feedback.') },
    ],
    stack: ['Roblox Studio', 'Luau', 'Rojo', 'DataStore'],
    layout: 'wide',
    screens: [],
    wideScreens: [
      { image: catchReel, caption: L('Telemetri minigame reel', 'Reel minigame telemetry') },
      { image: catchPond, caption: L('Rancangan kolam', 'Pond layout') },
    ],
    proof: null,
    note: '',
  },
  {
    slug: 'aether',
    name: 'AETHER',
    type: L('Product concept', 'Product concept'),
    sector: 'Wellness Tech',
    year: '2026',
    summary: L('Aplikasi pendamping perhiasan pintar yang membaca biometrik dan merespons dengan aroma terapi untuk membantu menurunkan stres.', 'A companion app for smart jewelry that reads biometrics and responds with therapeutic scents to help ease stress.'),
    capabilities: ['UI/UX', 'Mobile web', 'Data visualization'],
    result: '',
    cover: aetherCover,
    status: L('Prototype mobile web', 'Mobile web prototype'),
    team: L('Repository Rizky', 'Rizky\'s repository'),
    liveUrl: '',
    repoUrl: 'https://github.com/Rizksan28/AETHER-APP',
    overview: L('AETHER memadukan neurosains dan perhiasan. Aplikasi menampilkan status perangkat, kontrol aroma dan intensitas kartrid, grafik tren stres mingguan, serta program loyalitas.', 'AETHER blends neuroscience and fine jewelry. The app shows device status, scent and intensity controls for the cartridges, weekly stress trend charts, and a loyalty program.'),
    challenges: [
      L('Data biometrik perlu terbaca sekilas, bukan seperti dashboard medis.', 'Biometric data has to read at a glance, not like a medical dashboard.'),
      L('Kontrol perangkat harus sederhana saat pengguna sedang stres.', 'Device controls must stay simple when the user is stressed.'),
    ],
    features: [
      { title: L('Status perangkat', 'Device status'), text: L('Baterai, aroma aktif, dan mode biometrik, dengan tombol Spray Now.', 'Battery, active scent, and biometric mode, with a Spray Now button.') },
      { title: L('Kontrol aroma', 'Scent control'), text: L('Pilih kartrid dan atur intensitas aroma.', 'Pick a cartridge and set the scent intensity.') },
      { title: 'Discovery', text: L('Grafik penurunan stres mingguan, wawasan Emotion AI, dan artikel.', 'A weekly stress reduction chart, Emotion AI insights, and articles.') },
      { title: 'Circle', text: L('Profil anggota, poin loyalitas yang bisa ditukar, dan riwayat pesanan.', 'Member profile, redeemable loyalty points, and order history.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Pengembangan prototype', 'Prototype development'), text: L('Membangun prototype aplikasi: alur onboarding, daftar dan masuk, serta empat halaman utama.', 'Built the app prototype: onboarding, sign up and sign in, and the four main pages.') },
      { member: 'Evan', short: L('Perencanaan dan alur data', 'Planning and data flow'), text: L('Mengatur rencana kerja dan merancang alur data status perangkat, pengaturan aroma, dan data grafik.', 'Planned the work and shaped the data flow for device status, scent settings, and chart data.') },
      { member: 'Vassell', short: L('UI/UX dan identitas visual', 'UI/UX and visual identity'), text: L('Merancang UI/UX aplikasi: alur onboarding, empat halaman utama, dan gaya visualnya.', 'Designed the app UI/UX: the onboarding flow, the four main pages, and their visual style.') },
      { member: 'Raka', short: L('Pengujian tampilan dan interaksi', 'Interface and interaction testing'), text: L('Menguji onboarding, daftar dan masuk, serta interaksi di empat halaman utama pada ukuran layar ponsel.', 'Tested onboarding, sign up and sign in, and interactions across the four main pages at phone screen sizes.') },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
    layout: 'phones',
    screens: [
      { image: aetherHome, caption: L('Beranda dan status perangkat', 'Home and device status') },
      { image: aetherScent, caption: L('Kontrol aroma', 'Scent control') },
      { image: aetherDiscovery, caption: 'Discovery' },
      { image: aetherCircle, caption: 'Circle' },
    ],
    wideScreens: [],
    proof: null,
    note: L('Data pada layar adalah data contoh untuk prototype. Perangkat dan pengguna nyata belum ada.', 'The data on screen is sample data for the prototype. There is no real device or user yet.'),
  },
  {
    slug: 'pasarakar',
    name: 'PASARAKAR',
    type: L('Product concept', 'Product concept'),
    sector: 'AgriTech',
    year: '2026',
    summary: L('Aplikasi dari desa untuk Indonesia: petani memantau harga, menjual panen bersama, dan melihat akses kredit, bahkan saat sinyal hilang.', 'An app from villages for Indonesia: farmers track prices, sell harvests together, and see credit access, even when the signal drops.'),
    capabilities: ['UI/UX', 'Front-end', 'Offline-first'],
    result: '',
    cover: pasarCover,
    status: L('Prototype web dengan front-end React dan backend Go', 'Web prototype with a React front-end and Go backend'),
    team: L('Repository Rizky', 'Rizky\'s repository'),
    liveUrl: '',
    repoUrl: 'https://github.com/Rizksan28/PasarAkar-APP',
    overview: L('Petani mendaftarkan stok, bergabung ke pesanan kolektif untuk mencapai target volume, dan melihat prediksi harga serta profil kelayakan kredit. Stok yang dicatat tanpa sinyal tersimpan lokal lalu disinkronkan.', 'Farmers register stock, join collective orders to reach volume targets, and see price predictions and a credit eligibility profile. Stock logged without signal is saved locally and synced later.'),
    challenges: [
      L('Petani menjual sendiri-sendiri sehingga harga jual rendah.', 'Farmers sell individually, which keeps selling prices low.'),
      L('Sinyal di desa sering tidak stabil.', 'Village connectivity is often unstable.'),
      L('Akses kredit sulit tanpa riwayat dan dokumen yang rapi.', 'Credit is hard to reach without tidy records and documents.'),
    ],
    features: [
      { title: L('Prediksi harga', 'Price prediction'), text: L('Grafik harga 7 dan 30 hari per komoditas, disertai rekomendasi kapan menjual.', '7 and 30 day price charts per commodity, with a recommendation on when to sell.') },
      { title: L('Order kolektif', 'Collective orders'), text: L('Kontribusi panen petani digabung sampai target minimum, lalu ditawarkan ke pembeli.', 'Farmers\' harvest contributions are pooled up to a minimum target, then offered to buyers.') },
      { title: L('Profil kredit', 'Credit profile'), text: L('Kelengkapan dokumen, estimasi limit, dan pilihan bank mitra.', 'Document checklist, estimated limit, and partner bank options.') },
      { title: L('Mode offline', 'Offline mode'), text: L('Antrean data tersimpan lokal dan bisa disinkronkan saat koneksi tersedia.', 'A queue of data is stored locally and can sync when a connection is available.') },
    ],
    contributions: [
      { member: 'Rizky', short: L('Pengembangan prototype', 'Prototype development'), text: L('Membangun prototype: front-end React, alur order kolektif dan kredit, serta backend Go di Vercel.', 'Built the prototype: React front-end, the collective order and credit flows, and a Go backend on Vercel.') },
      { member: 'Evan', short: L('Perencanaan dan rancangan API', 'Planning and API design'), text: L('Mengatur rencana kerja dan merancang kontrak API untuk prediksi harga, order kolektif, dan profil kredit.', 'Planned the work and designed the API contract for price prediction, collective orders, and the credit profile.') },
      { member: 'Vassell', short: L('UI/UX layar utama', 'Main screen UI/UX'), text: L('Merancang UI/UX empat layar utama (beranda, prediksi harga, order kolektif, profil kredit) dan tampilan mode offline.', 'Designed the UI/UX for the four main screens (home, price prediction, collective orders, credit profile) and the offline mode display.') },
      { member: 'Raka', short: L('Pengujian alur dan mode offline', 'Flow and offline mode testing'), text: L('Menguji alur order kolektif, profil kredit, dan mode offline, termasuk sinkronisasi saat koneksi kembali.', 'Tested the collective order and credit flows and offline mode, including sync once a connection returns.') },
    ],
    stack: ['React', 'Vite', 'Go', 'Vercel'],
    layout: 'phones',
    screens: [
      { image: pasarHome, caption: L('Beranda', 'Home') },
      { image: pasarHarga, caption: L('Prediksi harga', 'Price prediction') },
      { image: pasarOrder, caption: L('Order kolektif', 'Collective orders') },
      { image: pasarKredit, caption: L('Profil kredit', 'Credit profile') },
    ],
    wideScreens: [],
    proof: null,
    note: L('Data pada layar adalah data contoh untuk prototype. Belum ada pengguna atau mitra bank nyata.', 'The data on screen is sample data for the prototype. There are no real users or partner banks yet.'),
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
