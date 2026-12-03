import { createRouter, createWebHistory } from 'vue-router'
import { userAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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
      path: '/dashboard',
      component: () => import('@/pages/user/dashboard.vue'),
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

  if (requiresAuth && !authStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router