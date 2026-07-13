<template>
  <div class="timer">
    <h2>{{ minutes }}:{{ seconds.toString().padStart(2, "0") }}</h2>
    <div class="controls">
      <button @click="startTimer" :disabled="isRunning">Start</button>
      <button @click="pauseTimer" :disabled="!isRunning">Pause</button>
      <button @click="resetTimer">Reset</button>
    </div>
  </div>
</template>

<script>
import { ref, computed, onUnmounted } from "vue";

export default {
  setup() {
    const totalTime = ref(300); // 5 minutes default
    const timeLeft = ref(totalTime.value);
    const isRunning = ref(false);
    let interval = null;

    const minutes = computed(() => Math.floor(timeLeft.value / 60));
    const seconds = computed(() => timeLeft.value % 60);

    const startTimer = () => {
      if (!isRunning.value) {
        isRunning.value = true;
        interval = setInterval(() => {
          if (timeLeft.value > 0) {
            timeLeft.value--;
          } else {
            clearInterval(interval);
            isRunning.value = false;
            alert("Time’s up!");
          }
        }, 1000);
      }
    };

    const pauseTimer = () => {
      isRunning.value = false;
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };

    const resetTimer = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
      isRunning.value = false;
      timeLeft.value = totalTime.value;
    };

    onUnmounted(() => {
      if (interval) clearInterval(interval);
    });

    return {
      minutes,
      seconds,
      isRunning,
      startTimer,
      pauseTimer,
      resetTimer
    };
  }
};
</script>

<style>
.timer {
  margin-top: 20px;
}
.controls {
  margin-top: 10px;
}
button {
  margin: 5px;
  padding: 8px 16px;
  font-size: 14px;
}
</style>
