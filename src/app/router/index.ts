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
    {
      path: '/topics/:slug',
      name: 'topic',
      component: () => import('@/pages/TopicPage.vue'),
      props: true,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
    },
  ],
})

export default router
