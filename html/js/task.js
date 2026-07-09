// =======================================
// task.js
// Part 1 - Variables & Add Task
// =======================================

// Get Elements
const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const searchTask = document.getElementById("searchTask");
const filterTask = document.getElementById("filterTask");

// Store Tasks
let tasks = getTasks();

// Initial Load
displayTasks();
updateDashboard();

// ===========================
// Add Task
// ===========================
taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();

    const description = document
        .getElementById("taskDescription")
        .value.trim();

    const priority = document.getElementById("priority").value;

    const dueDate = document.getElementById("dueDate").value;

    if (title === "") {
        alert("Task title is required.");
        return;
    }

    const task = {

        id: Date.now(),

        title: title,

        description: description,

        priority: priority,

        dueDate: dueDate,

        status: "Pending"

    };

    tasks.push(task);

    saveTasks(tasks);

    taskForm.reset();

    displayTasks();

    updateDashboard();

});

// ===========================
// Display Tasks
// ===========================
function displayTasks(list = tasks) {

    taskContainer.innerHTML = "";

    if (list.length === 0) {

        taskContainer.innerHTML =
            `<h3 style="text-align:center;">
                No Tasks Found
             </h3>`;

        return;
    }

    list.forEach(task => {

        const card = document.createElement("div");

        card.className = "task-card";

        card.innerHTML = ` <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>
                <strong>Priority :</strong>
                <span class="priority ${task.priority.toLowerCase()}">
                    ${task.priority}
                </span>
            </p>

            <p>
                <strong>Due Date :</strong>
                ${task.dueDate}
            </p>

            <p>
                <strong>Status :</strong>

                <span class="status">
                    ${task.status}
                </span>
            </p>

            <div class="task-buttons">

                <button
                    class="complete-btn"
                    onclick="markComplete(${task.id})">

                    <i class="fa-solid fa-check"></i>

                    Complete

                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})">

                    <i class="fa-solid fa-pen"></i>

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="removeTask(${task.id})">

                    <i class="fa-solid fa-trash"></i>

                    Delete

                </button>

            </div>

        `;

        taskContainer.appendChild(card);

    });

}

// ===========================
// Delete Task
// ===========================
function removeTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks(tasks);

        displayTasks();

        updateDashboard();

    }

}

// ===========================
// Mark Complete
// ===========================
function markComplete(id) {

    tasks.forEach(task => {

        if (task.id === id) {

            task.status = "Completed";

        }

    });

    saveTasks(tasks);

    displayTasks();

    updateDashboard();

}
// ===========================
// Edit Task
// ===========================
function editTask(id) {

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return;
    }

    // Fill form with existing values
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDescription").value = task.description;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value = task.dueDate;

    // Remove old task
    tasks = tasks.filter(t => t.id !== id);

    saveTasks(tasks);

    displayTasks();

    updateDashboard();

    // Scroll to form
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ===========================
// Search Task
// ===========================
searchTask.addEventListener("keyup", function () {

    const keyword = this.value.toLowerCase();

    const filteredTasks = tasks.filter(task =>

        task.title.toLowerCase().includes(keyword) ||

        task.description.toLowerCase().includes(keyword)

    );

    displayTasks(filteredTasks);

});

// ===========================
// Filter Tasks
// ===========================
filterTask.addEventListener("change", function () {

    const value = this.value;

    if (value === "All") {

        displayTasks(tasks);

        return;

    }

    const filteredTasks = tasks.filter(task =>

        task.status === value

    );

    displayTasks(filteredTasks);

});

// ===========================
// Refresh Task List
// ===========================
function refreshTasks() {

    tasks = getTasks();

    displayTasks();

    updateDashboard();

}
// ===========================
// Update Dashboard Statistics
// ===========================
function updateDashboard() {

    // Reload latest tasks
    tasks = getTasks();

    const total = tasks.length;

    const completed = tasks.filter(task =>
        task.status === "Completed"
    ).length;

    const pending = total - completed;

    // Update Dashboard Cards
    if (totalTasks) {
        totalTasks.textContent = total;
    }

    if (completedTasks) {
        completedTasks.textContent = completed;
    }

    if (pendingTasks) {
        pendingTasks.textContent = pending;
    }

    // Progress Percentage
    let percentage = 0;

    if (total > 0) {
        percentage = Math.round((completed / total) * 100);
    }

    // Update Progress Bar
    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

    if (progressText) {
        progressText.textContent = percentage + "% Completed";
    }

}

// ===========================
// Sort Tasks by Due Date
// ===========================
function sortTasksByDate() {

    tasks.sort((a, b) => {

        return new Date(a.dueDate) - new Date(b.dueDate);

    });

    displayTasks(tasks);

}

// ===========================
// Clear Completed Tasks
// ===========================
function clearCompletedTasks() {

    const confirmDelete = confirm(
        "Delete all completed tasks?"
    );

    if (!confirmDelete) return;

    tasks = tasks.filter(task =>

        task.status !== "Completed"

    );

    saveTasks(tasks);

    displayTasks();

    updateDashboard();

}

// ===========================
// Auto Save (Optional)
// ===========================
window.addEventListener("beforeunload", () => {

    saveTasks(tasks);

});

// ===========================
// Initialize Dashboard
// ===========================
document.addEventListener("DOMContentLoaded", () => {

    tasks = getTasks();

    displayTasks();

    updateDashboard();

});

// ===========================
// Expose Functions Globally
// (Needed for onclick buttons)
// ===========================
window.editTask = editTask;
window.removeTask = removeTask;
window.markComplete = markComplete;
window.sortTasksByDate = sortTasksByDate;
window.clearCompletedTasks = clearCompletedTasks;