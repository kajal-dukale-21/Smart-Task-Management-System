// ===========================================
// validation.js
// Smart Task Management System
// ===========================================

// ------------------------------
// Remove Extra Spaces
// ------------------------------
function sanitizeInput(value) {
    return value.trim().replace(/\s+/g, " ");
}

// ------------------------------
// Validate Task Title
// ------------------------------
function validateTitle(title) {

    title = sanitizeInput(title);

    if (title === "") {
        alert("Task title cannot be empty.");
        return false;
    }

    if (title.length < 3) {
        alert("Task title must contain at least 3 characters.");
        return false;
    }

    if (title.length > 50) {
        alert("Task title cannot exceed 50 characters.");
        return false;
    }

    return true;
}

// ------------------------------
// Validate Description
// ------------------------------
function validateDescription(description) {

    description = sanitizeInput(description);

    if (description.length > 250) {
        alert("Description cannot exceed 250 characters.");
        return false;
    }

    return true;
}

// ------------------------------
// Validate Due Date
// ------------------------------
function validateDueDate(date) {

    if (date === "") {
        alert("Please select a due date.");
        return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(date);

    if (selectedDate < today) {
        alert("Due date cannot be in the past.");
        return false;
    }

    return true;
}

// ------------------------------
// Validate Priority
// ------------------------------
function validatePriority(priority) {

    const allowed = ["High", "Medium", "Low"];

    if (!allowed.includes(priority)) {
        alert("Please select a valid priority.");
        return false;
    }

    return true;
}

// ------------------------------
// Validate Complete Task Form
// ------------------------------
function validateTaskForm(title, description, priority, dueDate) {

    if (!validateTitle(title)) {
        return false;
    }

    if (!validateDescription(description)) {
        return false;
    }

    if (!validatePriority(priority)) {
        return false;
    }

    if (!validateDueDate(dueDate)) {
        return false;
    }

    return true;
}

// ------------------------------
// Highlight Empty Fields
// ------------------------------
function highlightField(element) {

    element.style.border = "2px solid red";

    setTimeout(() => {
        element.style.border = "";
    }, 2000);

}

// ------------------------------
// Validate Login
// ------------------------------
function validateLogin(username, password) {

    username = sanitizeInput(username);
    password = sanitizeInput(password);

    if (username === "") {
        alert("Username is required.");
        return false;
    }

    if (password === "") {
        alert("Password is required.");
        return false;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }

    return true;
}

// ------------------------------
// Validate Search
// ------------------------------
function validateSearch(keyword) {

    return sanitizeInput(keyword).toLowerCase();

}

// ------------------------------
// Export Functions (Optional)
// ------------------------------
window.validateTaskForm = validateTaskForm;
window.validateLogin = validateLogin;
window.validateSearch = validateSearch;
window.sanitizeInput = sanitizeInput;