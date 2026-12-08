<template>
<userComponent title="Settings">
    <section class="settings">
        <div class="card-setting">
            <p class="card-setting__text">Language</p>
            <button class="card-setting__button">English</button>
        </div>
        <div class="card-setting">
            <p class="card-setting__text">Apperance</p>
            <button class="card-setting__button">Light mode</button>
        </div>
        <div class="card-setting">
            <p class="card-setting__text">Text size</p>
            <button class="card-setting__button">Standard</button>
        </div>
        <div class="card-setting">
            <p class="card-setting__text">in-app alerts</p>
            <button class="card-setting__button">Enabled</button>
        </div>
    </section>
    <section class="connection">
        <p class="connection__title">Connected dockingstations 4 tap to enable/disable</p>
        <div class="connection__enable-box">
            <button class="connection__enable">Milo ON</button>
            <button class="connection__enable">Mailbox ON</button>
            <button class="connection__enable">Bottles ON</button>
            <button class="connection__enable">Trash ON</button>
        </div>
    </section>
</userComponent>
</template>

<script>
import userComponent from '@/pages/components/user.vue'

export default {
    components: {
        userComponent
    }
}
</script>