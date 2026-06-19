import { createRouter, createWebHistory } from 'vue-router'
import RegionsView from '../views/RegionsView.vue'

const routes = [
  {
    path: '/',
    name: 'regions',
    component: RegionsView
  },
  {
    path: '/statistics',
    name: 'statistics',
    component: () => import('../views/StatisticsView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router