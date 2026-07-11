<template>
  <div class="min-h-screen bg-green-950 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-lg w-80">
      <h1 class="text-xl font-bold mb-6 text-center">Jaunt</h1>
      <input
        v-model="email"
        type="email"
        placeholder="Enter email"
        class="w-full mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="w-full mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button
        @click="login"
        class="w-full bg-black text-white py-2 rounded-md flex items-center justify-center mb-2"
      >
        🚀 Login
      </button>
      <button
        @click="createAccount"
        class="w-full border border-gray-300 py-2 rounded-md"
      >
        Create account
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const email = ref("");
const password = ref("");

function login() {
  alert(`Logging in with ${email.value}`);
}

function createAccount() {
  alert("Redirect to create account page");
}
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
</style>
