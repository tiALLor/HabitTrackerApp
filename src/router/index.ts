import { createRouter, createWebHistory } from 'vue-router';
import { dateToString } from '@/utils/dateUtils';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: () => `/day/${dateToString(new Date())}`,
    },

    {
      path: '/day/:day',
      name: 'habitTracker',
      component: () => import('../views/TrackerView.vue'),
    },
    {
      path: '/habits',
      name: 'habits',
      component: () => import('../views/HabitsView.vue'),
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
});

export default router;
