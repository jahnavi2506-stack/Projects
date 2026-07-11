<template>
    <div class = "book-card">
        <h3>{{ BookFilter.title }}</h3>
        <p><strong>Author:</strong> {{  book.author }}</p>
        <p><strong>Author:</strong> {{  book.genre }}</p>
        <p>
            <strong>Status:</strong>
            <span :style="{ color:book.read ? 'green' : 'red' }">
                {{ book.read ? 'Read' : 'Unread' }}
            </span>
        </p>
        <button @click = "toggleRead">Toggle Read</button>
        <button @click = "deleteBooks">Delete</button>
    </div>
</template>

<script setup>
const props = defineProps(['book', 'index'])
import { useBookStore } from '@/store/bookStore'

const toggleRead = () => {
    store.toggleRead(props.index)
}

const toggleRead = () => {
    store.toggleRead(props.index)
}

const deleteBooks = () => {
    store.deleteBooks(props.index)
}
</script>

<style scoped>
.book-card {
    border: 2px olid #ccc;
    padding: 1rem;
    margin-bottom: 1rem;
    border-radius: 8px;
}
button {
    margin-right: 0.5rem;
    padding: 0.4rem 0.8rem; 
}
</style>