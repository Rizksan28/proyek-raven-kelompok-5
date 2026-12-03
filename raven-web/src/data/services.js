// Layanan agency.
export const services = [
  {
    id: 'discovery',
    title: 'Business Analysis',
    summary: 'Kami memetakan masalah dan kebutuhan bisnis Anda sebelum satu baris kode ditulis.',
    points: ['Analisis kebutuhan', 'Requirement dan user story', 'Roadmap produk'],
    owner: 'Rizky',
  },
  {
    id: 'design',
    title: 'UI/UX Design',
    summary: 'Antarmuka yang jelas, konsisten, dan sudah diuji ke pengguna sungguhan.',
    points: ['Riset pengguna', 'Wireframe dan prototype', 'Design system'],
    owner: 'Vassell',
  },
  {
    id: 'frontend',
    title: 'Web Development',
    summary: 'Website dan aplikasi web yang cepat, responsif, dan mudah dirawat.',
    points: ['Company profile dan landing page', 'Aplikasi web', 'Integrasi API'],
    owner: 'Raka',
  },
  {
    id: 'backend',
    title: 'Platform Development',
    summary: 'Sistem backend, database, dan API yang menopang produk Anda.',
    points: ['REST API', 'Desain database', 'Autentikasi dan keamanan dasar'],
    owner: 'Evan',
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    summary: 'Produk Anda tayang, stabil, dan bisa diperbarui tanpa drama.',
    points: ['Setup hosting dan domain', 'CI/CD', 'Monitoring dasar'],
    owner: 'Vassell',
  },
  {
    id: 'qa',
    title: 'Quality Assurance',
    summary: 'Setiap rilis diuji supaya masalah ketahuan sebelum sampai ke pengguna Anda.',
    points: ['Pengujian fungsional', 'Uji usability (SUS)', 'Pengecekan lintas perangkat'],
    owner: 'Raka',
  },
]

export const process = [
  { step: '01', title: 'Discover', text: 'Kami mendengar masalah Anda dan merumuskan scope yang realistis.' },
  { step: '02', title: 'Design', text: 'Wireframe dan prototype yang bisa Anda coba sebelum dibangun.' },
  { step: '03', title: 'Build', text: 'Pengembangan dalam sprint singkat dengan demo di tiap akhir sprint.' },
  { step: '04', title: 'Launch', text: 'Pengujian, deployment, dan serah terima beserta dokumentasi.' },
]

export const audiences = [
  { title: 'Perusahaan yang butuh website', text: 'Company profile, landing page, dan katalog layanan yang terlihat profesional.' },
  { title: 'Tim yang punya ide platform', text: 'Dari konsep sampai MVP yang bisa langsung dicoba pengguna.' },
  { title: 'Bisnis yang ingin digitalisasi', text: 'Mengubah proses manual menjadi sistem web yang rapi dan terukur.' },
]
