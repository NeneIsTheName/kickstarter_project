import { createRouter, createWebHistory } from 'vue-router'

import loginView from "../pages/auth/login.vue"
import registerView from "../pages/auth/register.vue"

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: loginView },
    { path: '/register', component: registerView },
  ],
})

export default router
