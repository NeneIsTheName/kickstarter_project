<template>
<main class="main">
    <router-link to="/login">Je email is bevestigd klik hier voor het login scherm</router-link>
</main>
</template>

<script>
import { userAuthStore } from '@/stores/auth';

export default {
    async mounted() {
        await userAuthStore().logout();
    }
}
</script>