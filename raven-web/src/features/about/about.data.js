// Isi halaman About. Bisa diubah lewat halaman /admin.
import { L } from '@/shared/composables/useLang.js'

export const defaultAbout = {
  intro: L(
    'Raven adalah digital agency yang membangun website, platform, dan desain UI/UX untuk perusahaan.',
    'Raven is a digital agency that builds websites, platforms, and UI/UX design for companies.',
  ),
  heading: L('Apa yang kami kerjakan', 'What we do'),
  paragraphs: [
    L(
      'Website, platform, dan desain UI/UX untuk perusahaan. Dikerjakan satu tim dari analisis sampai rilis.',
      'Websites, platforms, and UI/UX design for companies. Built by one team, from analysis to launch.',
    ),
    L(
      'Kami berbasis di Jakarta, Indonesia dan bekerja dengan perusahaan yang ingin tampil profesional secara online, punya ide platform, atau perlu mengubah proses manual menjadi sistem web.',
      'We are based in Jakarta, Indonesia and work with companies that want to look professional online, have a platform idea, or need to turn manual processes into a web system.',
    ),
    L(
      'Klien berbicara dengan satu tim yang sama dari diskusi awal sampai rilis, tanpa estafet antar vendor.',
      'Clients talk to the same team from the first discussion to launch, with no handoffs between vendors.',
    ),
  ],
  principles: [
    { title: L('Jelas sebelum cepat', 'Clear before fast'), text: L('Scope disepakati dulu supaya tidak ada pekerjaan ulang.', 'Scope is agreed first so there is no rework.') },
    { title: L('Dirancang untuk pengguna', 'Designed for users'), text: L('Keputusan desain diuji ke pengguna, bukan ditebak.', 'Design decisions are tested with users, not guessed.') },
    { title: L('Transparan', 'Transparent'), text: L('Progres dan kendala disampaikan di setiap sprint.', 'Progress and blockers are shared every sprint.') },
    { title: L('Teknologi secukupnya', 'Just enough technology'), text: L('Kami memilih tools yang sesuai kebutuhan, bukan yang paling baru.', 'We pick tools that fit the need, not the newest ones.') },
  ],
}
