<template>
<userComponent title="Home">
    <section class="home-check">
        <p class="home-check__text">Your home's little updates, all in one place.</p>
        <p class="home-check__update">Everything taken care of. Enjoy a little peace of mind.</p>
    </section>
    <section class="tasks">
        <div class="card-task card-task__done">
            <p class="card-task__title">Milo's day</p>
            <p class="card-task__text">Happy dog, happy home</p>
            <p class="card-task__check">Fed & walked</p>
            <p class="card-task__update">Food bowl and leash docking stations</p>
        </div>
        <div class="card-task card-task__todo">
            <p class="card-task__title">Mailbox</p>
            <p class="card-task__text">A little something for you</p>
            <p class="card-task__check">Not all collected</p>
            <p class="card-task__update">Post is waiting outside</p>
        </div>
        <div class="card-task card-task__todo">
            <p class="card-task__title">Trash containers</p>
            <p class="card-task__text">A fresh start outside</p>
            <p class="card-task__check">Emptied yesterday</p>
            <p class="card-task__update">Next collection is in 6 days</p>
        </div>
        <div class="card-task card-task__done">
            <p class="card-task__title">Bottle crate</p>
            <p class="card-task__text">Happy dog, happy home</p>
            <p class="card-task__check">plenty of space</p>
            <p class="card-task__update">Crate is empty</p>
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