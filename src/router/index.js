import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../views/ServicesView.vue'),
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
  },
  { path: '/products', component: () => import('../views/CatalogView.vue'), meta: { catalog: 'products' } },
  { path: '/solutions', component: () => import('../views/CatalogView.vue'), meta: { catalog: 'solutions' } },
  { path: '/cases', component: () => import('../views/CatalogView.vue'), meta: { catalog: 'cases' } },
  { path: '/insights', component: () => import('../views/CatalogView.vue'), meta: { catalog: 'insights' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
