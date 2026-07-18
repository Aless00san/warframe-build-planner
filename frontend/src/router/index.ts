import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from '@/views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/builds',
      name: 'builds',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildFeedView.vue'),
    },
    {
      path: '/builds/new',
      name: 'build-create',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildCreateView.vue'),
    },
    {
      path: '/builds/:id',
      name: 'build-detail',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildDetailView.vue'),
    },
    {
      path: '/users/:username',
      name: 'profile',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/ProfileView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/RegisterView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/NotFoundView.vue'),
    },
  ],
});

export default router;
