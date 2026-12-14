<template>
<headerUser/>
<main class="main">
    <section class="hero">
        <p class="hero__title">{{ title }}</p>
    </section>
    <slot></slot>
</main>
<footerUser/>
</template>

<script>
import headerUser from "@/pages/components/header/user.vue"
import footerUser from "@/pages/components/footer/user.vue"

export default {
    components: {
        headerUser,
        footerUser
    },
    props: ["title"]
}
</script>