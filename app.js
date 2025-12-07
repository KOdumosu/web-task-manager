const API_URL = "http://127.0.0.1:5000/tasks";

// Load tasks when page loads
document.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
    fetch(API_URL)
        .then(res => res.json())
        .then(tasks => {
            const taskList = document.getElementById("taskList");
            taskList.innerHTML = "";
            tasks.forEach(task => renderTask(task));
        })
        .catch(err => console.error("Error loading tasks:", err));
}

// Add Task
document.getElementById("addTaskBtn").addEventListener("click", async () => {
    const titleInput = document.getElementById("taskTitle");
    const title = titleInput.value.trim();
    if (!title) return alert("Please enter a task");

    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
    });

    const newTask = await res.json();
    renderTask(newTask);
    titleInput.value = "";
});

// Render Task
function renderTask(task) {
    const taskList = document.getElementById("taskList");

    const li = document.createElement("li");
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
    li.querySelector(".complete-btn").addEventListener("click", async () => {
        const res = await fetch(`${API_URL}/${task.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed: !task.completed })
        });
        const updatedTask = await res.json();
        task.completed = updatedTask.completed;
        li.classList.toggle("completed");
    });

    // Delete button
    li.querySelector(".delete-btn").addEventListener("click", async () => {
        await fetch(`${API_URL}/${task.id}`, { method: "DELETE" });
        li.remove();
    });

    taskList.appendChild(li);
}