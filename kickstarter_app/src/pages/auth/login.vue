<template>
<authComponent>
<section class="authentication">
    <h1 class="authentication__title">Login</h1>
    <div class="authentication__form">
        <div class="authentication__input-box">
            <label class="authentication__label" for="email">E-mail:</label>
            <input class="authentication__input" type="email" id="email" v-model="login.email">
        </div>
        <div class="authentication__input-box">
            <label class="authentication__label" for="password">Password:</label>
            <input class="authentication__input" type="password" id="password" v-model="login.password">
        </div>
        <p v-if="flashMessage" :class="`authentication__${flashMessage.type}Message`">{{ flashMessage.message }}</p>
        <div class="authentication__button-box">
            <button class="authentication__button" @click="loginAuth">Inloggen</button>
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
            login: { email: "", password: "" },
            flashMessage: flashMessageStore().consumeFlash(),
        }
    },
    methods: {
        async loginAuth(){
            const { data, error } = await supabase.auth.signInWithPassword({
                email: this.login.email,
                password: this.login.password,
            });

            if(error){
                this.flashMessage = { message: "Inloggen mislukt: " + error.message, type: "error" };
            }
            else{
                await this.$auth.fetchUser(); 
                this.$router.push('/home');
            }
        }
    }
}
</script>