// Anggota tim dan perannya di agency. Foto ada di src/assets/images/team.
import raka from '../assets/images/team/raka.webp'
import vassell from '../assets/images/team/vassell.webp'
import evan from '../assets/images/team/evan.webp'
import rizky from '../assets/images/team/rizky.webp'

export const team = [
  {
    name: 'Rizky',
    specialties: ['Requirement analysis','User story dan scope','Pemetaan proses bisnis','Komunikasi stakeholder'],
    position: 'CEO',
    role: 'IT Business Analyst',
    photo: rizky,
    focus: 'Menerjemahkan kebutuhan bisnis klien menjadi requirement yang jelas dan terukur.',
    handles: ['Discovery dan analisis kebutuhan', 'Requirement dan scope', 'Hubungan dengan klien'],
  },
  {
    name: 'Evan',
    specialties: ['Project planning','REST API','Desain database','Arsitektur backend'],
    position: 'CTO',
    role: 'Project Manager & Backend Developer',
    photo: evan,
    focus: 'Memimpin jalannya proyek dan membangun sisi server yang andal.',
    handles: ['Perencanaan dan jadwal proyek', 'API dan database', 'Arsitektur teknis'],
  },
  {
    name: 'Vassell',
    specialties: ['UI/UX design','Prototyping','Deployment cloud','CI/CD'],
    position: 'COO',
    role: 'Cloud Engineer & UI/UX Designer',
    photo: vassell,
    portfolio: 'https://vassellenha.vercel.app',
    focus: 'Merancang pengalaman pengguna dan memastikan produk berjalan stabil di cloud.',
    handles: ['Riset dan desain UI/UX', 'Deployment dan infrastruktur cloud', 'Operasional tim'],
  },
  {
    name: 'Raka',
    specialties: ['Implementasi front-end','Quality assurance','Uji usability (SUS)','Anggaran proyek'],
    position: 'CFO',
    role: 'Quality Assurance & Front-end Developer',
    photo: raka,
    focus: 'Mengubah desain menjadi antarmuka yang rapi dan memastikan semuanya teruji.',
    handles: ['Implementasi antarmuka', 'Pengujian dan QA', 'Keuangan dan anggaran'],
  },
]
