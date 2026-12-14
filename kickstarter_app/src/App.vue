<template>
  <router-view/>
</template>

<script>
import { userAuthStore } from '@/stores/auth'

export default {
  mounted(){
    const auth = userAuthStore(); 
    auth.fetchUser(); 
  }
}
</script>