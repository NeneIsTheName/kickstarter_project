<template>
    <section class="login">
        <h1 class="title">Registreren</h1>
        <div class="form">
            <div class="form__box">
                <label for="name">Name:</label>
                <input class="form__input" type="text" v-model="register.name">
            </div>
            <div class="form__box">
                <label for="name">E-mail:</label>
                <input class="form__input" type="text" v-model="register.email">
            </div>
            <div class="form__box">
                <label for="name">Password:</label>
                <input class="form__input" type="text" v-model="register.password">
            </div>
        </div>
    </section>
</template>

<script>
import { supabase } from '@/database/supabaseClient';

export default {
    data(){
        return {
            register: {name: "", email: "", password: ""}            
        }
    },
    methods: {
        register_auth(){
            
        }
    }
}
</script>