import { createRouter, createWebHistory } from 'vue-router'
import LuxuryHomes from '@/views/LuxuryHomes.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'LuxuryHomes',
      component: LuxuryHomes,
    },
  ],
})

export default router
