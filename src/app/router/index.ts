import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: { name: 'topics' },
    },
    {
      path: '/topics',
      name: 'topics',
      component: () => import('@/pages/TopicsPage.vue'),
    },
  ],
})

export default router
