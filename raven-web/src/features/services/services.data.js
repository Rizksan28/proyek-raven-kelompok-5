// Layanan agency.
import { L } from '@/shared/composables/useLang.js'

export const services = [
  {
    id: 'discovery',
    title: L('Business Analysis', 'Business Analysis'),
    summary: L('Kami memetakan masalah dan kebutuhan bisnis Anda sebelum satu baris kode ditulis.', 'We map your business problems and needs before a single line of code is written.'),
    points: [L('Analisis kebutuhan', 'Needs analysis'), L('Requirement dan user story', 'Requirements and user stories'), L('Roadmap produk', 'Product roadmap')],
    owner: 'Rizky',
  },
  {
    id: 'design',
    title: L('UI/UX Design', 'UI/UX Design'),
    summary: L('Antarmuka yang jelas, konsisten, dan sudah diuji ke pengguna sungguhan.', 'Clear, consistent interfaces, tested with real users.'),
    points: [L('Riset pengguna', 'User research'), L('Wireframe dan prototype', 'Wireframes and prototypes'), L('Design system', 'Design system')],
    owner: 'Vassell',
  },
  {
    id: 'frontend',
    title: L('Web Development', 'Web Development'),
    summary: L('Website dan aplikasi web yang cepat, responsif, dan mudah dirawat.', 'Fast, responsive websites and web apps that are easy to maintain.'),
    points: [L('Company profile dan landing page', 'Company profile and landing pages'), L('Aplikasi web', 'Web applications'), L('Integrasi API', 'API integration')],
    owner: 'Raka',
  },
  {
    id: 'backend',
    title: L('Platform Development', 'Platform Development'),
    summary: L('Sistem backend, database, dan API yang menopang produk Anda.', 'The backend systems, databases, and APIs that carry your product.'),
    points: [L('REST API', 'REST API'), L('Desain database', 'Database design'), L('Autentikasi dan keamanan dasar', 'Authentication and basic security')],
    owner: 'Evan',
  },
  {
    id: 'cloud',
    title: L('Cloud & Deployment', 'Cloud & Deployment'),
    summary: L('Produk Anda tayang, stabil, dan bisa diperbarui tanpa drama.', 'Your product goes live, stays stable, and updates without drama.'),
    points: [L('Setup hosting dan domain', 'Hosting and domain setup'), L('CI/CD', 'CI/CD'), L('Monitoring dasar', 'Basic monitoring')],
    owner: 'Vassell',
  },
  {
    id: 'qa',
    title: L('Quality Assurance', 'Quality Assurance'),
    summary: L('Setiap rilis diuji supaya masalah ketahuan sebelum sampai ke pengguna Anda.', 'Every release is tested so problems surface before they reach your users.'),
    points: [L('Functional testing', 'Functional testing'), L('Uji usability (SUS)', 'Usability testing (SUS)'), L('Pengecekan lintas perangkat', 'Cross-device checks')],
    owner: 'Raka',
  },
]

export const process = [
  { step: '01', title: 'Discover', text: L('Kami mendengar masalah Anda dan merumuskan scope yang realistis.', 'We listen to your problem and define a realistic scope.') },
  { step: '02', title: 'Design', text: L('Wireframe dan prototype yang bisa Anda coba sebelum dibangun.', 'Wireframes and prototypes you can try before anything is built.') },
  { step: '03', title: 'Build', text: L('Development dalam sprint singkat dengan demo di tiap akhir sprint.', 'Development in short sprints, with a demo at the end of each one.') },
  { step: '04', title: 'Launch', text: L('Testing, deployment, dan serah terima beserta dokumentasi.', 'Testing, deployment, and handover with documentation.') },
]

export const audiences = [
  { title: L('Perusahaan yang butuh website', 'Companies that need a website'), text: L('Company profile, landing page, dan katalog layanan yang terlihat profesional.', 'Company profiles, landing pages, and service catalogs that look professional.') },
  { title: L('Tim yang punya ide platform', 'Teams with a platform idea'), text: L('Dari konsep sampai MVP yang bisa langsung dicoba pengguna.', 'From concept to an MVP users can try right away.') },
  { title: L('Bisnis yang ingin digitalisasi', 'Businesses going digital'), text: L('Mengubah proses manual menjadi sistem web yang rapi dan terukur.', 'Turning manual processes into a tidy, measurable web system.') },
]
