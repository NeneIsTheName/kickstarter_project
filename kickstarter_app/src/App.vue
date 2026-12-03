<template>
  <header_app/>
  <router-view/>
  <footer_app/>
</template>

<script>
import header_app from "./pages/components/header.vue"
import footer_app from "./pages/components/footer.vue"

export default {
  components: {
    header_app,
    footer_app
  },
}
</script>
