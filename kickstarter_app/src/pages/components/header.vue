<template>
    <header class="header">
        <div class="logo">
            <p class="logo__text">Noted.</p>
            <p class="logo__text">A little closer to home.</p>
        </div>
        <div v-if="!$auth.isLoggedIn" class="searchbar">
            <router-link v-for="link in searchbarLogin" :to="link.link" class="searchbar__link">
                {{ link.name }}
            </router-link>
        </div>
        <div v-else class="searchbar">
            <router-link v-for="link in searchbarHome" :to="link.link" class="searchbar__link">
                {{ link.name }}
            </router-link>
            <p @click="logout" class="searchbar__link">Logout</p>
        </div>
    </header>
</template>

<script>
import { userAuthStore } from '@/stores/auth';

export default {
    data(){
        return {
            searchbarLogin: [
                { name: "Login", link: "/login" },
                { name: "Registreren", link: "/register" },
            ],
            searchbarHome: [
                { name: "Home", link: "/home" },
                { name: "Activity", link: "/activity"},
                { name: "Settings", link: "/settings"}
            ]
        }
    },
    methods: {
        async logout() {
            await userAuthStore().logout();
            this.$router.push('/login')
        }
    }
}
</script>