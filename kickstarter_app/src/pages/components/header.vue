<template>
    <header class="header">
        <div class="searchBar">
            <router-link v-for="link in searchbar" :to="link.link" >
                {{ link.name }}
            </router-link>
            <p @click="logout" class="logout-btn">Logout</p>
        </div>
    </header>
</template>

<script>
export default {
    data(){
        return {
            searchbar: [
                { name: "Login", link: "/login" },
                { name: "Registreren", link: "/register" },
                { name: "Dashboard", link: "/dashboard" },
            ]
        }
    },
    methods: {
        async logout() {
            await this.$auth.logout();
            this.$router.push('/login')
        }
    }
}
</script>