import { createApp } from 'vue'
import { createPinia } from 'pinia'
import "./style/style.scss"

import App from './App.vue'
import router from './router'
import { userAuthStore } from '@/stores/auth'

const app = createApp(App)

app.use(createPinia())
app.use(router)
const authStore = userAuthStore()
app.config.globalProperties.$auth = authStore
authStore.fetchUser()

app.mount('#app')
