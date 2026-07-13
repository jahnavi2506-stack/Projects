const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded",loadTasks);
addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();
    if(task !== "") {
        addTask(task);
        saveTask(task);
        taskInput.value = "";
    }
});

function addTask(taskText, completed = false) {
    const li = document.createElement("li");
    li.textContent = taskText;
    
    if (completed) li.classList.add("completed");
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateTasksInStorage(); 
});

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "X";
deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    updateTasksInStorage();
});

li.appendChild(deleteBtn);
taskList.appendChild(li);
}

function saveTask(task) {
    const tasks = getTasksFromStorage();
    tasks.push({ text: task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasksFromStorage() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function loadTasks() {
    const tasks = getTasksFromStorage();
    tasks.forEach(t => addTask(t.text, t.completed));
}

function updateTasksInStorage() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.childNodes[0].nodeValue.trim(),
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks",JSON.stringify(tasks));
}
