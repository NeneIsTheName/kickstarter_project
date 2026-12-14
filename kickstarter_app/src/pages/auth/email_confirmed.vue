<template>
<header></header>
<main class="main">
    <router-link to="/login">Je email is bevestigd klik hier voor het login scherm</router-link>
</main>
<footer></footer>
</template>

<script>
export default {
    async mounted(){
        await this.$auth.logout();
    }
}
</script>