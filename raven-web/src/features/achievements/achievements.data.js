// Pencapaian agency. Isi hanya fakta yang bisa dibuktikan.
import { L } from '@/shared/composables/useLang.js'
import award from '@/features/work/images/pharvia-award.jpg'
import amanin from '@/features/work/images/amanin-rise-presentation.png'

export const achievements = [
  {
    place: L('1st Place', '1st Place'),
    title: 'Business Model Canvas Competition',
    event: 'USK Pharmacy Fair 2026',
    organizer: 'HIMAFAR, FMIPA Universitas Syiah Kuala',
    date: L('Oktober 2026', 'October 2026'),
    project: 'PHARVIA',
    text: L('Platform take-back dan traceability obat digital yang menghubungkan konsumen, apotek, industri farmasi, dan pengelola limbah berlisensi.', 'A digital medicine take-back and traceability platform connecting consumers, pharmacies, the pharmaceutical industry, and licensed waste handlers.'),
    image: award,
  },
  {
    place: L('2nd Place', '2nd Place'),
    title: 'Business Proposal Competition',
    event: 'RISE 2026, Raising Innovation & Student Entrepreneurship',
    organizer: 'UKM HIPMI PT UPN Veteran Jawa Timur',
    date: '2026',
    project: 'AMANIN',
    text: L('Asisten keputusan anti-penipuan berbasis AI yang dinilai dari kelayakan strategi, finansial, dan visi kewirausahaan.', 'An AI based anti-scam decision assistant, judged on strategic and financial feasibility and entrepreneurial vision.'),
    image: amanin,
  },
]

export const highlights = [
  { value: '1st', label: L('Juara 1 Business Model Canvas, USK Pharmacy Fair 2026', '1st place Business Model Canvas, USK Pharmacy Fair 2026') },
  { value: '2nd', label: L('Juara 2 Business Proposal, RISE 2026', '2nd place Business Proposal, RISE 2026') },
  { value: '4', label: L('Spesialis dalam tim', 'Specialists on the team') },
  { value: '6', label: L('Layanan inti', 'Core services') },
]
