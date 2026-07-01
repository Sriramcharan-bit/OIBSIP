// ==========================
// Login Page
// ==========================

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const loginBtn = document.getElementById("loginBtn");

    startLoading(loginBtn);

    // --------------------------
    // Get Form Values
    // --------------------------

    const loginUser = document
        .getElementById("loginUser")
        .value
        .trim();

    const loginPassword = document
        .getElementById("loginPassword")
        .value;

    // --------------------------
    // Empty Validation
    // --------------------------

    if (loginUser === "" || loginPassword === "") {

        stopLoading(loginBtn);

        showAlert(
            "Please fill in all fields.",
            "error"
        );

        return;
    }

    // --------------------------
    // Fetch Users
    // --------------------------

    const users = getUsers();

    // --------------------------
    // Hash Entered Password
    // --------------------------

    const hashedPassword =
        await hashPassword(loginPassword);

    // --------------------------
    // Find Matching User
    // --------------------------

    const user = users.find(u => {

        return (

            u.username.toLowerCase() === loginUser.toLowerCase() ||

            u.email.toLowerCase() === loginUser.toLowerCase()

        ) &&

        u.password === hashedPassword;

    });

    // --------------------------
    // Invalid Credentials
    // --------------------------

    if (!user) {

        stopLoading(loginBtn);

        showAlert(
            "Invalid username/email or password.",
            "error"
        );

        return;
    }

    // --------------------------
    // Save Session
    // --------------------------

    setCurrentUser({

        username: user.username,

        email: user.email

    });

    stopLoading(loginBtn);

    showAlert(
        "Login successful! Redirecting...",
        "success"
    );

    // --------------------------
    // Redirect
    // --------------------------

    setTimeout(() => {

        window.location.href = "dashboard.html";

    }, 1200);

});