<template>
<main class="main">
    <section class="login">
        <h1 class="title">Registreren</h1>
        <div class="form">
            <div class="form__input-box">
                <label for="name">Username:</label>
                <input class="form__input" type="text" v-model="register.name">
            </div>
            <div class="form__input-box">
                <label for="name">E-mail:</label>
                <input class="form__input" type="text" v-model="register.email">
            </div>
            <div class="form__input-box">
                <label for="name">Password:</label>
                <input class="form__input" type="password" v-model="register.password">
            </div>
            <div class="form__button-box">
                <button @click="register_auth">Registreren</button>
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
            register: {name: "", email: "", password: ""}            
        }
    },
    methods: {
        async register_auth() {
            if (!this.register.name || !this.register.email || !this.register.password) {
                alert("Vul alle velden in");
                return;
            }

            const { data, error } = await supabase.auth.signUp({
                email: this.register.email,
                password: this.register.password,
                options: {
                    data: {
                        display_name: this.register.name,
                    },
                    emailRedirectTo: 'http://localhost:4000/email-confirmed'
                },
            });

            if (error) {
                console.error("Fout bij registreren:", error.message);
                alert(error.message);
            } else {
                alert("Registratie voltooid! Controleer je e-mail en klik op de link om te bevestigen.");
                this.$router.push('/login');
            }
        }
    }
}
</script>