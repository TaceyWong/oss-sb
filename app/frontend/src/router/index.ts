import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/buckets',
    name: 'Buckets',
    component: () => import('../views/Buckets.vue')
  },
  {
    path: '/browser',
    name: 'Browser',
    component: () => import('../views/Browser.vue')
  },
  {
    path: '/transfers',
    name: 'Transfers',
    component: () => import('../views/TransferList.vue')
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/Settings.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
