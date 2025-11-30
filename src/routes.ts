import { createRouter, createWebHistory } from 'vue-router';

export const router = createRouter({
  routes: [
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue'),
    },
    {
      path: '/',
      component: () => import('@/views/MainView.vue'),
    },
    {
      path: '/stat',
      component: () => import('@/views/MeditionStat.vue'),
    },
  ],
  history: createWebHistory(),
});
