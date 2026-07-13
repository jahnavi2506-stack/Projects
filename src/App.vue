<template>
  <div class="app">
    <h1>Pomodoro Timer</h1>
    <PomodoroTimer />
  </div>
</template>

<script>
import PomodoroTimer from './components/PomodoroTimer.vue'

export default {
  name: 'App',
  components: {
    PomodoroTimer
  }
}
</script>

<style>
.app {
  text-align: center;
  font-family: Arial, sans-serif;
  margin-top: 50px;
}
</style>
