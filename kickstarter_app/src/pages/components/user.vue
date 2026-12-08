<template>
<main class="main">
    <section class="hero">
        <p class="hero__title">{{ title }}</p>
    </section>
    <slot></slot>
</main>
</template>

<script>
export default {
    props: ["title"]
}
</script>