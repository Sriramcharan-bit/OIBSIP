// =====================================
// dashboard.js
// =====================================

// Get the logged-in user
const currentUser = getCurrentUser();

// -------------------------------------
// Protect Dashboard
// -------------------------------------

if (!currentUser) {
    window.location.href = "login.html";
}

// -------------------------------------
// Display User Information
// -------------------------------------

const welcomeText = document.getElementById("welcomeText");
const usernameText = document.getElementById("displayUsername");
const emailText = document.getElementById("displayEmail");

welcomeText.textContent = `Welcome, ${currentUser.username}!`;
usernameText.textContent = currentUser.username;
emailText.textContent = currentUser.email;

// -------------------------------------
// Logout
// -------------------------------------

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {

    if (confirm("Are you sure you want to logout?")) {

        logoutUser();

        window.location.href = "login.html";

    }

});