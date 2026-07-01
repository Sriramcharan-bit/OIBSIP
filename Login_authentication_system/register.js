// ==========================
// Register Page
// ==========================

const registerForm = document.getElementById("registerForm");
const passwordInput = document.getElementById("password");

// ==========================
// Password Strength
// ==========================

passwordInput.addEventListener("input", () => {
    updateStrength(passwordInput.value);
});

// ==========================
// Register User
// ==========================

registerForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const registerBtn = document.getElementById("registerBtn");

    startLoading(registerBtn);

    // --------------------------

    const username = document
        .getElementById("username")
        .value
        .trim();

    const email = document
        .getElementById("email")
        .value
        .trim()
        .toLowerCase();

    const password = document
        .getElementById("password")
        .value;

    const confirmPassword = document
        .getElementById("confirmPassword")
        .value;

    // --------------------------
    // Empty Validation
    // --------------------------

    if (
        username === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ) {

        stopLoading(registerBtn);

        showAlert(
            "Please fill in all fields.",
            "error"
        );

        return;
    }

    // --------------------------
    // Email Validation
    // --------------------------

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        stopLoading(registerBtn);

        showAlert(
            "Please enter a valid email.",
            "error"
        );

        return;
    }

    // --------------------------
    // Password Rules
    // --------------------------

    if (!validatePassword(password)) {

        stopLoading(registerBtn);

        showAlert(
            "Password must be at least 8 characters and contain at least one number.",
            "error"
        );

        return;
    }

    // --------------------------
    // Password Match
    // --------------------------

    if (password !== confirmPassword) {

        stopLoading(registerBtn);

        showAlert(
            "Passwords do not match.",
            "error"
        );

        return;
    }

    // --------------------------
    // Duplicate User Check
    // --------------------------

    const users = getUsers();

    const exists = users.some(user =>

        user.username.toLowerCase() === username.toLowerCase() ||

        user.email.toLowerCase() === email

    );

    if (exists) {

        stopLoading(registerBtn);

        showAlert(
            "Username or email already exists.",
            "error"
        );

        return;
    }

    // --------------------------
    // Hash Password
    // --------------------------

    const hashedPassword =
        await hashPassword(password);

    // --------------------------
    // Create User
    // --------------------------

    const newUser = {

        username,

        email,

        password: hashedPassword

    };

    users.push(newUser);

    saveUsers(users);

    stopLoading(registerBtn);

    showAlert(
        "Registration successful! Redirecting...",
        "success"
    );

    registerForm.reset();

    updateStrength("");

    setTimeout(() => {

        window.location.href = "login.html";

    }, 1500);

});