// ===================================
// login.js
// Login for Any User
// ===================================

// DOM Elements
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// ----------------------------
// Show / Hide Password
// ----------------------------
togglePassword.addEventListener("click", () => {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.classList.toggle("fa-eye");
    togglePassword.classList.toggle("fa-eye-slash");

});

// ----------------------------
// Login
// ----------------------------
loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Empty Validation
    if (username === "" || password === "") {

        alert("Please enter Username and Password.");

        return;

    }

    // Save Login Information
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("username", username);

    alert("Login Successful!");

    // Redirect
    window.location.href = "dashboard.html";

});

// ----------------------------
// Auto Login
// ----------------------------
if (localStorage.getItem("isLoggedIn") === "true") {

    window.location.href = "dashboard.html";

}