<template>
  <div style="padding:20px; font-family:sans-serif;">
    <h1>📊 Progress Tracker</h1>

    <!-- Progress Bar -->
    <div style="border:1px solid #ccc; border-radius:6px; padding:10px; width:300px; margin-bottom:20px;">
      <div style="margin-bottom:10px;">Overall Progress</div>
      <progress :value="progress" max="100" style="width:100%;"></progress>
      <p>{{ progress }}% Completed</p>
    </div>

    <!-- Add Task -->
    <div style="margin-bottom:20px;">
      <input
        v-model="newTask"
        @keyup.enter="addTask"
        placeholder="Enter new task"
        style="padding:6px; width:200px;"
      />
      <button @click="addTask" style="padding:6px 12px; margin-left:8px;">Add</button>
    </div>

    <!-- Task List -->
    <h2>Tasks</h2>
    <ul style="list-style:none; padding:0;">
      <li
        v-for="(task, index) in tasks"
        :key="index"
        style="margin-bottom:10px; display:flex; align-items:center;"
      >
        <label style="flex:1;">
          <input type="checkbox" v-model="task.done" />
          <span :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
            {{ task.name }}
          </span>
        </label>
        <button @click="deleteTask(index)" style="margin-left:10px; padding:4px 8px;">❌</button>
      </li>
    </ul>

    <!-- Reset Button -->
    <button @click="resetTasks" style="margin-top:20px; padding:6px 12px;">
      Reset All
    </button>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// Define tasks
const tasks = ref([
  { name: "Complete Vue setup", done: false },
  { name: "Build progress bar", done: false },
  { name: "Add multiple tasks", done: false },
  { name: "Test project in browser", done: false }
]);

const newTask = ref("");

// Compute overall progress
const progress = computed(() => {
  const completed = tasks.value.filter(t => t.done).length;
  return tasks.value.length > 0
    ? Math.round((completed / tasks.value.length) * 100)
    : 0;
});

// Add new task
function addTask() {
  if (newTask.value.trim() !== "") {
    tasks.value.push({ name: newTask.value, done: false });
    newTask.value = "";
  }
}

// Delete a task
function deleteTask(index) {
  tasks.value.splice(index, 1);
}

// Reset all tasks
function resetTasks() {
  tasks.value.forEach(t => (t.done = false));
}
</script>
