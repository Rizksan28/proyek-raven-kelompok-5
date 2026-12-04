import { createRouter, createWebHistory } from 'vue-router'
import { findProject } from '@/features/work/projects.data.js'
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
  { path: '/achievements', name: 'achievements', component: () => import('@/features/achievements/AchievementsPage.vue'), meta: { title: 'Achievements' } },
  { path: '/contact', name: 'contact', component: () => import('@/features/contact/ContactPage.vue'), meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

const setTitle = (route) => {
  // Halaman detail proyek mengatur judulnya sendiri.
  if (route.name !== 'project') document.title = `${t(route.meta.title)} | Raven`
}
router.afterEach((to) => {
  setTitle(to)
  scrollTopNow()
})
watch(lang, () => setTitle(router.currentRoute.value))

export default router
