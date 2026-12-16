import { createRouter, createWebHashHistory } from 'vue-router'
import { userAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/register',
      component: () => import('@/pages/auth/register.vue'),
    },
    {
      path: '/email-confirmed',
      component: () => import('@/pages/auth/email_confirmed.vue'),
    },
    {
      path: '/login',
      component: () => import('@/pages/auth/login.vue'),
    },
    {
      path: '/home',
      component: () => import('@/pages/user/home.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/activity',
      component: () => import('@/pages/user/activity.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/settings',
      component: () => import('@/pages/user/settings.vue'),
      meta: { requiresAuth: true }
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = userAuthStore()

  if(authStore.isLoggedIn === false && authStore.user === null){
    await authStore.fetchUser()
  }

  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

  if(requiresAuth && !authStore.isLoggedIn){
    next('/login')
  }
  else{
    next()
  }
})

export default router