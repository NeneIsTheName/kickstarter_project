<template>
    <div>
        <p v-if="$auth && $auth.displayName">Hallo {{ $auth.displayName }}</p>
    </div>
</template>