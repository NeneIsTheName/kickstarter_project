<template>
    <header class="header">
        <div class="logo">
            <p class="logo__text">Noted.</p>
            <p class="logo__text">A little closer to home.</p>
        </div>
        <div class="searchbar">
            <router-link v-for="link in searchbar" :to="link.link" class="searchbar__link">
                {{ link.name }}
            </router-link>
            <p @click="logout" class="searchbar__link">Logout</p>
        </div>
    </header>
</template>

<script>
export default {
    data(){
        return {
            searchbar: [
                { name: "Home", link: "/home" },
                { name: "Activity", link: "/activity"},
                { name: "Settings", link: "/settings"}
            ]
        }
    },
    methods: {
        async logout(){
            await this.$auth.logout();
            this.$router.push('/login')
        }
    }
}
</script>