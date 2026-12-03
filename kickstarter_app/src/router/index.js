import { createRouter, createWebHistory } from 'vue-router'

import registerView from "@/pages/auth/register.vue"
import emailConfirmedView from "@/pages/auth/email_confirmed.vue"
import loginView from "@/pages/auth/login.vue"
import dashboardView from "@/pages/user/dashboard.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/register', component: registerView },
    { path: '/email-confirmed', component: emailConfirmedView},
    { path: '/login', component: loginView },
    { path: '/dashboard', component: dashboardView },
  ],
})

export default router
