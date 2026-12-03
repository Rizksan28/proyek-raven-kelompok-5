// Karya terpilih. Gambar ada di src/assets/images/work.
import pharviaCover from '../assets/images/work/pharvia-cover.webp'
import pharviaPhone from '../assets/images/work/pharvia-mobile-showcase.webp'
import amanin from '../assets/images/work/amanin-rise-presentation.png'

export const projects = [
  {
    id: 'pharvia',
    name: 'PHARVIA',
    type: 'Product concept',
    sector: 'HealthTech',
    summary: 'Ekosistem digital untuk pengembalian dan penelusuran obat tak terpakai, menghubungkan konsumen, apotek, industri farmasi, dan pengelola limbah berlisensi.',
    capabilities: ['Business model', 'UI/UX', 'Prototype'],
    result: 'Juara 1 Business Model Canvas Competition, USK Pharmacy Fair 2026',
    image: pharviaCover,
    secondaryImage: pharviaPhone,
  },
  {
    id: 'amanin',
    name: 'AMANIN',
    type: 'Product concept',
    sector: 'AI & Keamanan Digital',
    summary: 'Asisten keputusan berbasis AI yang membantu pengguna mengenali potensi penipuan digital dan mengambil keputusan yang lebih aman.',
    capabilities: ['Business proposal', 'AI concept', 'Product strategy'],
    result: 'Juara 2 Business Proposal Competition, RISE 2026',
    image: amanin,
  },
]
