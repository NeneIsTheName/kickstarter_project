<template>
    <header class="header">
        <div class="searchBar">
            <p v-for="link in searchbar">
                {{ link.name }}
            </p>
        </div>
    </header>
</template>

<script>
export default {
    data(){
        return {
            searchbar: [
                { name: "Login", link: "link" },
                { name: "Registreren", link: "link" },
                { name: "Logout", link: "link" },
            ]
        }
    }
}
</script>