let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");

const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

const search = document.getElementById("search");
const filter = document.getElementById("filter");

const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const themeBtn = document.getElementById("themeBtn");

// Load Tasks
displayTasks();

// Add Task Button
addTaskBtn.addEventListener("click", addTask);

// Search
search.addEventListener("keyup", displayTasks);

// Filter
filter.addEventListener("change", displayTasks);

// Dark Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// Add Task Function
function addTask() {

    if (taskInput.value.trim() === "") {
        alert("Please enter a task.");
        return;
    }

    // Duplicate Validation
    const exists = tasks.some(task =>
        task.text.toLowerCase() === taskInput.value.trim().toLowerCase()
    );

    if (exists) {
        alert("This task already exists!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskInput.value,
        category: category.value || "General",
        priority: priority.value || "Medium",
        dueDate: dueDate.value || "No Due Date",
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    category.value = "";
    priority.value = "";
    dueDate.value = "";

    displayTasks();
}

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    let keyword = search.value.toLowerCase();

    let completed = 0;
    let pending = 0;
    let visibleTasks = 0;

    tasks.forEach(task => {

        if (!task.text.toLowerCase().includes(keyword))
            return;

        if (filter.value === "completed" && !task.completed)
            return;

        if (filter.value === "pending" && task.completed)
            return;

        if (task.completed)
            completed++;
        else
            pending++;

        let div = document.createElement("div");

        div.className = `task ${task.completed ? "completed" : ""}`;
                div.innerHTML = `
            <div class="task-left">

                <input
                    type="checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})">

                <div class="task-info">

                    <h3>${task.text}</h3>

                    <p>📁 Category : ${task.category}</p>

                    <p>🔥 Priority : ${task.priority}</p>

                    <p>📅 Due Date : ${task.dueDate}</p>

                </div>

            </div>

            <div class="actions">

                <button
                    class="edit"
                    onclick="editTask(${task.id})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="delete"
                    onclick="deleteTask(${task.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>
        `;

        taskList.appendChild(div);
        visibleTasks++;

    });

    if (visibleTasks === 0) {

        taskList.innerHTML = `
            <div class="empty">
                <h3>No Tasks Found 😔</h3>
            </div>
        `;
    }

    completedCount.innerText = completed;
    pendingCount.innerText = pending;

}

// Complete / Pending
function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;

    });

    saveTasks();
    displayTasks();

}

// Delete
function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();

    }

}

// Edit
function editTask(id) {

    let task = tasks.find(task => task.id === id);

    let updated = prompt("Edit your task", task.text);

    if (updated === null || updated.trim() === "")
        return;

    task.text = updated;

    saveTasks();
    displayTasks();

}

// Save Local Storage
function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}