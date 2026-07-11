import { defineStore } from 'pinia'

export const useBookStore = defineStore('bookStore', {
    state: () => ({
        books: JSON.parse(localStorage.getItem('books') || '[]')
    }),
    actions: {
        addBook(book) {
            this.books.push(book)
            this.saveToLocal()
        },
        deleteBook(index) {
            this.books.splice(index,1)
            this.saveToLocal()
        },
        toggleRead(index) {
            this.books[index].read = !this.books[index].read
            this.saveToLocal()
        },
        saveToLocal() {
            localStorage.setItem('books',JSON.stringify(this.books))
        }
    }
})