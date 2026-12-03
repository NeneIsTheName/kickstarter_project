import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { supabase } from '@/database/supabaseClient'

export const userAuthStore = defineStore('user_auth', () => {
  const user = ref(null)
  const displayName = ref('')
  const isLoggedIn = ref(false)

  async function fetchUser(){
    const { data: { session } } = await supabase.auth.getSession()
    
    if(session && session.user){
      user.value = session.user
      displayName.value = session.user.user_metadata?.display_name || 'Gebruiker'
      isLoggedIn.value = true
    } else {
      user.value = null
      displayName.value = ''
      isLoggedIn.value = false
    }
  }

  async function logout(){
    const { error } = await supabase.auth.signOut()
    if (!error) {
      user.value = null
      displayName.value = ''
      isLoggedIn.value = false
    }
  }

  return { user, displayName, isLoggedIn, fetchUser, logout }
})
