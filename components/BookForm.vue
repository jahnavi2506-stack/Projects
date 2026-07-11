<template>
    <form @submit.prevent = "submitForm">
        <input v-model = "title" palaceholder = "Book Title" required />
        <input v-model = "author" palaceholder = "Author" required />
        <input v-model = "gener" placeholder="Genre" required />
        <button type="submit">Add Book</button>
    </form>
</template>

<script setup>
import { ref } from 'vue'
import { useBookStore } from '@/store/bookStore'

const title = ref('')
const author = ref('')
const genre = ref('')

const store = useBookStore()

const submitForm = () => {
    store.addBook({
        title: title.value,
        author: author.value,
        genre: genre.value,
        read: false
    })
    title.value = ''
    author.value = ''
    genre.value = ''
}
</script>

<style scoped>
form {
    margin-bottom: 1rem;
}
input {
    margin: 0.3rem;
    padding: 0.5rem;
}
button {
    padding: 0.5rem 1rem;
    margin-left: 0.5rem;
}
</style>