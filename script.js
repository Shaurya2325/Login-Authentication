function register() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        showMessage("Please enter both fields.");
        return;
    }

    if (localStorage.getItem(username)) {
        showMessage("Username already exists.");
    } else {
        localStorage.setItem(username, password);
        showMessage("Registered successfully! You can now log in.");
    }
}

function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        showMessage("Please enter both fields.");
        return;
    }

    const storedPassword = localStorage.getItem(username);
    if (storedPassword === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "dashboard.html";
    } else {
        showMessage("Invalid credentials.");
    }
}

function showMessage(msg) {
    document.getElementById("message").textContent = msg;
}
