<template>
    <div class = "container">
        <h1>Book Tracker</h1>
        <BookForm />
        <BookList />
    </div>
</template>

<script setup>
import BookForm from './components/BookForm.vue'
import BookList from './components/BookList.vue'
</script>

<style scoped>
.container {
    max-width: 600px;
    margin: auto;
    padding: 2rem;
    font-family: Arial, Helvetica, sans-serif;
}
</style>