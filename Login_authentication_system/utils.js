// ================================
// SHA-256 Password Hashing
// ================================

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);

    const hashBuffer = await crypto.subtle.digest("SHA-256", data);

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// ================================
// Local Storage Helpers
// ================================

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// ================================
// Session Helpers
// ================================

function setCurrentUser(user) {
    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );
}

function getCurrentUser() {
    return JSON.parse(
        localStorage.getItem("currentUser")
    );
}

function logoutUser() {
    localStorage.removeItem("currentUser");
}

// ================================
// Alert Box
// ================================

function showAlert(message, type) {

    const alertBox = document.getElementById("alertBox");

    if (!alertBox) return;

    alertBox.innerText = message;

    alertBox.className = "";

    if (type === "success") {
        alertBox.classList.add("alert-success");
    } else {
        alertBox.classList.add("alert-error");
    }

    alertBox.style.display = "block";

    setTimeout(() => {
        alertBox.style.display = "none";
    }, 3000);

}

// ================================
// Password Validation
// ================================

function validatePassword(password) {

    const regex = /^(?=.*\d).{8,}$/;

    return regex.test(password);

}

// ================================
// Password Strength Meter
// ================================

function updateStrength(password) {

    const bar = document.getElementById("strengthBar");
    const text = document.getElementById("strengthText");

    if (!bar || !text) return;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    switch (score) {

        case 0:
        case 1:
            bar.style.width = "20%";
            bar.style.background = "#ef4444";
            text.innerText = "Weak";
            break;

        case 2:
        case 3:
            bar.style.width = "60%";
            bar.style.background = "#f59e0b";
            text.innerText = "Medium";
            break;

        case 4:
        case 5:
            bar.style.width = "100%";
            bar.style.background = "#22c55e";
            text.innerText = "Strong";
            break;

    }

}

// ================================
// Show / Hide Password
// ================================

document.addEventListener("click", function (e) {

    if (!e.target.classList.contains("togglePassword")) return;

    const input =
        document.getElementById(
            e.target.dataset.target
        );

    if (!input) return;

    if (input.type === "password") {

        input.type = "text";

        e.target.classList.remove("fa-eye");
        e.target.classList.add("fa-eye-slash");

    } else {

        input.type = "password";

        e.target.classList.remove("fa-eye-slash");
        e.target.classList.add("fa-eye");

    }

});

// ================================
// Loading Button Animation
// ================================

function startLoading(button) {

    button.disabled = true;

    button.dataset.original = button.innerHTML;

    button.classList.add("loading");

    button.innerHTML = "";

}

function stopLoading(button) {

    button.disabled = false;

    button.classList.remove("loading");

    button.innerHTML = button.dataset.original;

}