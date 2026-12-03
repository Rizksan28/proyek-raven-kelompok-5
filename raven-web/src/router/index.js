import { createRouter, createWebHistory } from 'vue-router'
import { findProject } from '../data/projects'
import { scrollTopNow } from '../composables/useLenis'

// Satu baris = satu halaman. Komponen halaman ada di src/pages.
const routes = [
  { path: '/', name: 'home', component: () => import('../pages/HomePage.vue'), meta: { title: 'Digital Agency' } },
  { path: '/services', name: 'services', component: () => import('../pages/ServicesPage.vue'), meta: { title: 'Services' } },
  { path: '/work', name: 'work', component: () => import('../pages/WorkPage.vue'), meta: { title: 'Work' } },
  {
    path: '/work/:slug',
    name: 'project',
    component: () => import('../pages/ProjectDetailPage.vue'),
    meta: { title: 'Project' },
    beforeEnter: (to) => (findProject(to.params.slug) ? true : '/work'),
  },
  { path: '/team', name: 'team', component: () => import('../pages/TeamPage.vue'), meta: { title: 'Team' } },
  { path: '/about', name: 'about', component: () => import('../pages/AboutPage.vue'), meta: { title: 'About' } },
  { path: '/achievements', name: 'achievements', component: () => import('../pages/AchievementsPage.vue'), meta: { title: 'Achievements' } },
  { path: '/contact', name: 'contact', component: () => import('../pages/ContactPage.vue'), meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Raven`
  scrollTopNow()
})

export default router
