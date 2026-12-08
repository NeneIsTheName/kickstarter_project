<template>
<userComponent title="Activity">
    <section class="activity-choose">
        <button class="activity-choose__button activity-choose__button--active">All</button>
        <button class="activity-choose__button">Home</button>
        <button class="activity-choose__button">Milo</button>
    </section>
    <section class="activities">
        <div class="card-activity">
            <p class="card-activity__text">Just now</p>
            <p class="card-activity__text">Mail collected</p>
        </div>
        <div class="card-activity">
            <p class="card-activity__text">8:30 AM</p>
            <p class="card-activity__text">Breakfast for Milo</p>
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