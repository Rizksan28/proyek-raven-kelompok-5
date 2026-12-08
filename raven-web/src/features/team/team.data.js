// Anggota tim dan perannya di agency (data bawaan). Foto ada di src/features/team/images.
// Saat aplikasi jalan, data dibaca lewat useContent.js supaya bisa diubah dari /admin.
// links: type 'linkedin' atau 'portfolio'. Tambah objek baru untuk link lain.
import { L } from '@/shared/composables/useLang.js'
import raka from '@/features/team/images/raka.webp'
import vassell from '@/features/team/images/vassell.webp'
import evan from '@/features/team/images/evan.webp'
import rizky from '@/features/team/images/rizky.webp'

export const defaultTeam = [
  {
    name: 'Rizky',
    specialties: [L('Requirement analysis', 'Requirement analysis'), L('User story dan scope', 'User stories and scope'), L('Pemetaan proses bisnis', 'Business process mapping'), L('Komunikasi stakeholder', 'Stakeholder communication')],
    position: 'CEO',
    role: 'IT Business Analyst',
    photo: rizky,
    links: [
      { type: 'linkedin', url: 'https://www.linkedin.com/in/rizksan' },
      { type: 'portfolio', url: 'https://portofolio-rizky-phi.vercel.app/' },
    ],
    focus: L('Menerjemahkan kebutuhan bisnis klien menjadi requirement yang jelas dan terukur.', 'Turning client business needs into clear, measurable requirements.'),
  },
  {
    name: 'Evan',
    specialties: [L('Project planning', 'Project planning'), L('REST API', 'REST API'), L('Desain database', 'Database design'), L('Arsitektur backend', 'Backend architecture')],
    position: 'CTO',
    role: 'Project Manager & Backend Developer',
    photo: evan,
    links: [
      { type: 'linkedin', url: 'https://www.linkedin.com/in/evan-handoko-49670b314/' },
    ],
    focus: L('Memimpin jalannya proyek dan membangun sisi server yang andal.', 'Leading the project and building a reliable server side.'),
  },
  {
    name: 'Vassell',
    specialties: [L('UI/UX design', 'UI/UX design'), L('Prototyping', 'Prototyping'), L('Deployment cloud', 'Cloud deployment'), L('CI/CD', 'CI/CD')],
    position: 'COO',
    role: 'Cloud Engineer & UI/UX Designer',
    photo: vassell,
    links: [
      { type: 'linkedin', url: 'https://www.linkedin.com/in/vassell-enha-atthayya-182661323/' },
      { type: 'portfolio', url: 'https://vassellenha.vercel.app' },
    ],
    focus: L('Merancang pengalaman pengguna dan memastikan produk berjalan stabil di cloud.', 'Designing the user experience and keeping the product stable in the cloud.'),
  },
  {
    name: 'Raka',
    specialties: [L('Implementasi front-end', 'Front-end implementation'), L('Quality assurance', 'Quality assurance'), L('Uji usability (SUS)', 'Usability testing (SUS)'), L('Anggaran proyek', 'Project budgeting')],
    position: 'CFO',
    role: 'Quality Assurance & Front-end Developer',
    photo: raka,
    links: [
      { type: 'linkedin', url: 'https://www.linkedin.com/in/raka-rahmatullah-firdaus-8b48ba385/' },
    ],
    focus: L('Mengubah desain menjadi antarmuka yang rapi dan memastikan semuanya teruji.', 'Turning designs into clean interfaces and making sure everything is tested.'),
  },
]
