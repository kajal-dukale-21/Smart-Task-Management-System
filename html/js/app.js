// ===========================================
// app.js
// Smart Task Management System
// ===========================================

// ------------------------------
// Check Login
// ------------------------------
const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
}

// ------------------------------
// Welcome User
// ------------------------------
const welcomeUser = document.getElementById("welcomeUser");

const username = localStorage.getItem("username") || "User";

if (welcomeUser) {
    welcomeUser.textContent = `Welcome, ${username}`;
}

// ------------------------------
// Logout
// ------------------------------
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm("Are you sure you want to logout?");

        if (!confirmLogout) return;

        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("username");

        alert("Logged out successfully.");

        window.location.href = "login.html";

    });

}

// ------------------------------
// Dark Mode
// ------------------------------
const darkModeBtn = document.getElementById("darkModeBtn");

// Apply saved theme
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    if (darkModeBtn) {
        darkModeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';
    }

}

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");

            darkModeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "light");

            darkModeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

        }

    });

}

// ------------------------------
// Dashboard Initialization
// ------------------------------
document.addEventListener("DOMContentLoaded", function () {

    // Load tasks
    if (typeof displayTasks === "function") {
        displayTasks();
    }

    // Update cards & progress
    if (typeof updateDashboard === "function") {
        updateDashboard();
    }

});

// ------------------------------
// Keyboard Shortcut
// Ctrl + L = Logout
// ------------------------------
document.addEventListener("keydown", function (e) {

    if (e.ctrlKey && e.key.toLowerCase() === "l") {

        e.preventDefault();

        if (confirm("Logout from Task Manager?")) {

            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("username");

            window.location.href = "login.html";
        }

    }

});

// ------------------------------
// Prevent Back Button
// ------------------------------
window.history.pushState(null, "", window.location.href);

window.onpopstate = function () {
    window.history.pushState(null, "", window.location.href);
};

// ------------------------------
// Console Message
// ------------------------------
console.log("✅ Smart Task Management System Loaded Successfully");