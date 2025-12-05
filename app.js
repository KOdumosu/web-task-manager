// Load tasks on startup
document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("taskTitle");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);

function addTask() {
    let title = taskInput.value.trim();
    if (title === "") return alert("Enter a task");

    let task = {
        id: Date.now(),
        title: title,
        completed: false
    };

    let tasks = getTasks();
    tasks.push(task);
    saveTasks(tasks);

    renderTask(task);
    taskInput.value = "";
}

function loadTasks() {
    let tasks = getTasks();
    tasks.forEach(task => renderTask(task));
}

function renderTask(task) {
    let li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
        <span>${task.title}</span>
        <div class="task-actions">
            <button class="complete-btn">✔</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    // Complete button
    li.querySelector(".complete-btn").addEventListener("click", () => {
        task.completed = !task.completed;
        saveUpdatedTask(task);
        li.classList.toggle("completed");
    });

    // Delete button
    li.querySelector(".delete-btn").addEventListener("click", () => {
        deleteTask(task.id);
        li.remove();
    });

    taskList.appendChild(li);
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveUpdatedTask(updatedTask) {
    let tasks = getTasks().map(task =>
        task.id === updatedTask.id ? updatedTask : task
    );
    saveTasks(tasks);
}

function deleteTask(id) {
    let tasks = getTasks().filter(task => task.id !== id);
    saveTasks(tasks);
}