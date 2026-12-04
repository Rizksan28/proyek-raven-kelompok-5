// Info umum agency: nama, tagline, navigasi, kontak.
import { L } from '@/shared/composables/useLang.js'

export const site = {
  name: 'Raven',
  descriptor: 'Digital Agency',
  tagline: L(
    'Website, platform, dan desain UI/UX untuk perusahaan. Dikerjakan satu tim dari analisis sampai rilis.',
    'Websites, platforms, and UI/UX design for companies. Built by one team, from analysis to launch.',
  ),
  location: 'Jakarta, Indonesia',
  email: 'hello@raven.example', // TODO: ganti dengan email resmi agency
  github: 'https://github.com/Rizksan28/proyek-raven-kelompok-5',
}

// Navigasi utama (navbar dan footer).
export const navLinks = [
  { label: L('Home', 'Home'), to: '/' },
  { label: L('Work', 'Work'), to: '/work' },
  { label: L('Services', 'Services'), to: '/services' },
  { label: L('Team', 'Team'), to: '/team' },
  { label: L('About', 'About'), to: '/about' },
]
