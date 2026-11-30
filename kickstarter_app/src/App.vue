<template>
<button @click="counter++">+</button>
<p>{{ counter }}</p>
<button @click="counter--">-</button>
</template>

<script>
export default {
  data(){
    return {
        counter: 0
      }
    }
  }
</script>
