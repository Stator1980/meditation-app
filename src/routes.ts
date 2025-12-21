import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from './stores/auth.store';

export const router = createRouter({
  routes: [
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue'),
    },
    {
      path: '/',
      component: () => import('@/views/WelcomePage.vue'),
    },
    {
      path: '/register',
      component: () => import('./views/RegisterPage.vue'),
      name: 'register',
    },
    {
      path: '/login',
      component: () => import('@/views/AuthPage.vue'),
      name: 'login',
    },
    {
      path: '/main',
      component: () => import('@/views/MainView.vue'),
      name: 'main',
    },
    {
      path: '/meditetion',
      component: () => import('@/views/MeditetionPage.vue'),
      name: 'meditetion',
    },
    {
      path: '/stat',
      component: () => import('@/views/MeditionStat.vue'),
    },
  ],
  history: createWebHistory(),
});

router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (!authStore.getToken && to.name != 'login' && to.name != 'register') {
    return { name: 'login' };
  }
});
