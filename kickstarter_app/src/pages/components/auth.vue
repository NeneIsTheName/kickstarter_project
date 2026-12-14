<template>
<headerAuth/>
<main class="main">
    <slot></slot>
</main>
<footerAuth/>
</template>

<script>
import headerAuth from "@/pages/components/header/auth.vue"
import footerAuth from "@/pages/components/footer/auth.vue"

export default {
    components: {
        headerAuth,
        footerAuth
    }
}
</script>