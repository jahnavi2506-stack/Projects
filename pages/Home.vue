<template>
  <div class="home">
    <h1>📚 Welcome to Book Tracker</h1>
    <p>This is your personal book management app.</p>

    <BookForm />
    <BookList />
  </div>
</template>

<script setup>
import BookForm from '@/components/BookForm.vue'
import BookList from '@/components/BookItem.vue'
</script>

<style scoped>
.home {
  max-width: 600px;
  margin: auto;
  padding: 2rem;
  font-family: Arial, sans-serif;
}
</style>
