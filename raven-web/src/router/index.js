import { createRouter, createWebHistory } from 'vue-router'
import { findProject, ready } from '@/shared/composables/useContent.js'
import { watch } from 'vue'
import { scrollTopNow } from '@/shared/composables/useLenis.js'
import { lang, t, L } from '@/shared/composables/useLang.js'

// Satu baris = satu halaman. Komponen halaman ada di src/features.
const routes = [
  { path: '/', name: 'home', component: () => import('@/features/home/HomePage.vue'), meta: { title: L('Digital Agency', 'Digital Agency') } },
  { path: '/services', name: 'services', component: () => import('@/features/services/ServicesPage.vue'), meta: { title: 'Services' } },
  { path: '/work', name: 'work', component: () => import('@/features/work/WorkPage.vue'), meta: { title: 'Work' } },
  {
    path: '/work/:slug',
    name: 'project',
    component: () => import('@/features/work/ProjectDetailPage.vue'),
    meta: { title: 'Project' },
    beforeEnter: (to) => (findProject(to.params.slug) ? true : '/work'),
  },
  { path: '/team', name: 'team', component: () => import('@/features/team/TeamPage.vue'), meta: { title: 'Team' } },
  { path: '/about', name: 'about', component: () => import('@/features/about/AboutPage.vue'), meta: { title: 'About' } },
  { path: '/contact', name: 'contact', component: () => import('@/features/contact/ContactPage.vue'), meta: { title: 'Contact' } },
  // Tidak ada di navbar. Dibuka lewat link kecil di footer atau langsung dari URL.
  { path: '/admin', name: 'admin', component: () => import('@/features/admin/AdminPage.vue'), meta: { title: 'Admin' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

// Tunggu konten dari Supabase (kalau aktif) sebelum halaman pertama tampil,
// supaya karya baru dari admin bisa dibuka langsung lewat /work/<slug>.
router.beforeEach(async () => { await ready })

const setTitle = (route) => {
  // Halaman detail proyek mengatur judulnya sendiri.
  if (route.name !== 'project') document.title = `${t(route.meta.title)} | Raven`
}
router.afterEach((to) => {
  setTitle(to)
  scrollTopNow()
})
watch(lang, () => setTitle(router.currentRoute.value))

// Setelah deploy baru, file halaman versi lama sudah tidak ada di server. Tab yang masih terbuka
// gagal memuat halaman berikutnya, jadi muat ulang sekali ke URL tujuan supaya memakai versi terbaru.
const RELOAD_KEY = 'raven-chunk-reload'
router.onError((error, to) => {
  const stale = /dynamically imported module|Importing a module script failed|module script/i.test(error?.message ?? '')
  let tried = false
  try { tried = sessionStorage.getItem(RELOAD_KEY) === to.fullPath } catch { /* abaikan */ }
  if (!stale || tried) return
  try { sessionStorage.setItem(RELOAD_KEY, to.fullPath) } catch { /* abaikan */ }
  window.location.assign(to.fullPath)
})
router.afterEach(() => { try { sessionStorage.removeItem(RELOAD_KEY) } catch { /* abaikan */ } })

export default router
