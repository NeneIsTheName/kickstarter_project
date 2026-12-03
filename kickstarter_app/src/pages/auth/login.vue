<template>
    <section class="login">
        <h1 class="title">Login</h1>
        <div class="form">
            <div class="form__box">
                <label for="name">E-mail:</label>
                <input class="form__input" type="text" v-model="login.email">
            </div>
            <div class="form__box">
                <label for="name">Password:</label>
                <input class="form__input" type="text" v-model="login.password">
            </div>
        </div>
    </section>
</template>

<script>
export default{
    data(){
        return {
            login: {email: "", password: ""}            
        }
    },
    methods: {
        login_auth(){
            
        }
    }
}
</script>