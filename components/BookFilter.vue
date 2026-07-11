<template>
    <div class="filters">
    <button :class="{ active: filter === 'all' }" @click="setFilter('all')">All</button>
    <button :class="{ active: filter === 'read' }" @click="setFilter('read')">Read</button>
    <button :class="{ active: filter === 'unread' }" @click="setFilter('unread')">Unread</button>
    </div>
</template>

<script setup>
import { ref,watchEffect } from 'vue'
import { useBookStore } from '@/store/bookStore'

const filter = ref('all')
const store = useBookStore()

const setFilter = (value) => {
    filter.value = value
    if(value === 'read') {
        store.filteredBooks = store.books.filter((b) => b.read)
    } else if (value === 'unread') {
        store.filteredBooks = store.books.filter((b) => !b.read)
    } else {
        store.filteredBooks = [...store.books]
    }
} 
watchEffect(() => {
    setFilter(filter.value)
})
</script>

<style scoped>
.filters button {
    margin: 0.4rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
}
.filters .active {
    background-color: #007bff;
    color: white;
}
</style>