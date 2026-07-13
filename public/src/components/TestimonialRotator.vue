<template>
    <div class = "w-[500px] h-[300px] flex flex-col items-center justify-center bg-white rounded-lg shadow-lg p-6">
        <div class="flex flex-col items-center text-center">
            <img
            :src="testimonials[activeIndex].photo"
            :alt="testimonials[activeIndex].name"
            class="w-20 h-20 rounded-full mb-4 object-cover"
            />
            <p class="text-lg italic mb2">"
                {{ testimonials[activeIndex].quote }}"
            </p>
            <span class="font-semibold">{{  testimonials[activeIndex].name }}</span>
        </div>
        <div class="flex items-center justify-center mt-6 space-x-2">
            <div
            v-for="(t,i) in testimonials"
            :key="i"
            @click="activeIndex = i"
            :class = "i === activeIndex ? 'bg-blue-600' : 'bg-gray-400'"
            class="w-[10px] h-[10px] rounded-full cursor-pointer"
            />
        </div>
    </div>
</template>  

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"

const testimonials = [
    { 
        name: "Alice Johnson",
       quote: "This app really helped me stay productive!",
       photo: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
    name: "Mark Smith",
    quote: "The design is clean and easy to use. I love it.",
    photo: "https://randomuser.me/api/portraits/men/2.jpg",
  },
    {
         name: "Sophie Brown",
        quote: "I use this every day. Highly recommend!",
        photo: "https://randomuser.me/api/portraits/women/3.jpg",
    },
]

const activeIndex = ref(0)
let intervalId: ReturnType<typeof setInterval> | undefined


onMounted(() => {
    intervalId =  setInterval(() => {
        activeIndex.value = (activeIndex.value + 1) % testimonials.length
     },5000)
    })
    
    onMounted(() => 
    {
        clearInterval(intervalId)
    })
</script>