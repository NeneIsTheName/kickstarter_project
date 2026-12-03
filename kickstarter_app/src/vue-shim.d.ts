import { userAuthStore } from '@/stores/auth'

declare module 'vue' {
  interface ComponentCustomProperties {
    $auth: ReturnType<typeof userAuthStore>
  }
}

export {}