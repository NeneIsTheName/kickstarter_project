<template>
<main class="main">
    <section class="login">
        <h1 class="title">Login</h1>
        <div class="form">
            <div class="form__input-box">
                <label for="name">E-mail:</label>
                <input class="form__input" type="text" v-model="login.email">
            </div>
            <div class="form__input-box">
                <label for="name">Password:</label>
                <input class="form__input" type="password" v-model="login.password">
            </div>
            <div class="form__button-box">
                <button @click="login_auth">Login</button>
            </div>
        </div>
    </section>
</main>
</template>

<script>
import { supabase } from '@/database/supabaseClient';

export default {
    data(){
        return {
            login: {email: "", password: ""}            
        }
    },
    methods: {
        async login_auth(){
            const { data, error } = await supabase.auth.signInWithPassword({
                email: this.login.email,
                password: this.login.password,
            });

            if(error){
                alert("Inloggen mislukt: " + error.message);
            }
            else {
                await this.$auth.fetchUser(); 
                this.$router.push('/home');
            }
        }
    }
}
</script>