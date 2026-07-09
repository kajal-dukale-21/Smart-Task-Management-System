// ===============================
// storage.js
// User-wise Local Storage
// ===============================

// Get current logged-in username
function getStorageKey() {

    const username = localStorage.getItem("username") || "guest";

    return `taskManagerTasks_${username}`;

}

// Get all tasks
function getTasks() {

    const STORAGE_KEY = getStorageKey();

    const tasks = localStorage.getItem(STORAGE_KEY);

    if (tasks) {
        return JSON.parse(tasks);
    }

    return [];

}

// Save all tasks
function saveTasks(tasks) {

    const STORAGE_KEY = getStorageKey();

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

}

// Add task
function addTask(task) {

    const tasks = getTasks();

    tasks.push(task);

    saveTasks(tasks);

}

// Delete task
function deleteTask(id) {

    let tasks = getTasks();

    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);

}

// Update task
function updateTask(updatedTask) {

    const tasks = getTasks();

    const index = tasks.findIndex(task => task.id === updatedTask.id);

    if (index !== -1) {

        tasks[index] = updatedTask;

    }

    saveTasks(tasks);

}

// Get task by ID
function getTaskById(id) {

    const tasks = getTasks();

    return tasks.find(task => task.id === id);

}

// Complete task
function completeTask(id) {

    const tasks = getTasks();

    const task = tasks.find(t => t.id === id);

    if (task) {

        task.status = "Completed";

    }

    saveTasks(tasks);

}

// Clear all tasks of current user
function clearTasks() {

    const STORAGE_KEY = getStorageKey();

    localStorage.removeItem(STORAGE_KEY);

}