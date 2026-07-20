import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
  type NavigationGuardNext,
} from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import { useAuthStore } from '@/stores/authStore';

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
      meta: { requiresAuth: true },
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildCreateView.vue'),
    },
    {
      path: '/builds/:id',
      name: 'build-detail',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildDetailView.vue'),
    },
    {
      path: '/builds/:id/edit',
      name: 'build-edit',
      meta: { requiresAuth: true },
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/BuildEditView.vue'),
    },
    {
      path: '/users/:username',
      name: 'profile',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/ProfileView.vue'),
    },
    {
      path: '/manage-builds',
      name: 'manage-builds',
      meta: { requiresAuth: true },
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/ManageBuildsView.vue'),
    },
    {
      path: '/login',
      name: 'login',
      meta: { guestOnly: true },
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/LoginView.vue'),
    },
    {
      path: '/register',
      name: 'register',
      meta: { guestOnly: true },
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/RegisterView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: (): Promise<RouteRecordRaw['component']> => import('@/views/NotFoundView.vue'),
    },
  ],
});

router.beforeEach((to, _from, next: NavigationGuardNext) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next({ name: 'login', query: { redirect: to.fullPath } });
    return;
  }

  if (to.meta.guestOnly && auth.isAuthenticated) {
    next({ name: 'home' });
    return;
  }

  next();
});

export default router;
