<template>
<authComponent>
<section class="authentication">
    <h1 class="authentication__title">Registreren</h1>
    <div class="authentication__form">
        <div class="authentication__input-box">
            <label class="authentication__label" for="username">Username:</label>
            <input class="authentication__input" type="text" id="username" v-model="register.name">
        </div>
        <div class="authentication__input-box">
            <label class="authentication__label" for="email">E-mail:</label>
            <input class="authentication__input" type="email" id="email" v-model="register.email">
        </div>
        <div class="authentication__input-box">
            <label class="authentication__label" for="password">Password:</label>
            <input class="authentication__input" type="password" id="password" v-model="register.password">
        </div>
        <p v-if="flashMessage" :class="`authentication__${flashMessage.type}Message`">{{ flashMessage.message }}</p>
        <div class="authentication__button-box">
            <button class="authentication__button" @click="registerAuth">Registreren</button>
        </div>
    </div>
</section>
</authComponent>
</template>

<script>
import { supabase } from '@/database/supabaseClient'
import { flashMessageStore } from '@/stores/flash'
import authComponent from '@/pages/components/auth.vue'

export default {
    components: {
        authComponent
    },
    data(){
        return {
            register: { name: "", email: "", password: "" },
            flashMessage: null,
        }
    },
    methods: {
        async registerAuth(){
            if(!this.register.name || !this.register.email || !this.register.password){
                this.flashMessage = { message: "Vul alle velden in.", type: "error" };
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

            if(error){
                console.error("Fout bij registreren:", error.message);
                this.flashMessage = { message: error.message, type: "error" };
            }
            else{
                const flashStore = flashMessageStore();
                flashStore.setFlash('Registratie voltooid! Controleer je e-mail en klik op de link om te bevestigen.', 'success');
                this.$router.push('/login');
            }
        }
    }
}
</script>