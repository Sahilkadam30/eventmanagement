let isLogin = true;

function toggleMode() {
    isLogin = !isLogin;

    document.getElementById("title").innerText =
        isLogin ? "Login" : "Create Account";

    document.querySelector("button").innerText =
        isLogin ? "Login" : "Register";

    document.querySelector(".toggle").innerText =
        isLogin
            ? "New user? Create an account"
            : "Already have an account? Login";

    document.getElementById("msg").innerText = "";
}


function toggleMode() {
    isLogin = !isLogin;

    document.getElementById("title").innerText =
        isLogin ? "Login" : "Create Account";

    document.querySelector("button").innerText =
        isLogin ? "Login" : "Register";

    document.querySelector(".toggle").innerText =
        isLogin
            ? "New user? Create an account"
            : "Already have an account? Login";

    document.getElementById("msg").innerText = "";
}

function handleAction() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("msg");

    if (username === "" || password === "") {
        msg.innerText = "Please fill all fields";
        msg.className = "message";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (isLogin) {
        if (users[username] && users[username] === password) {

            // store logged-in user
            localStorage.setItem("loggedInUser", username);

            msg.innerText = "Login successful! Redirecting...";
            msg.className = "message success";

            // redirect after 1 second
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } else {
            msg.innerText = "Invalid username or password";
            msg.className = "message";
        }
    } else {
        if (users[username]) {
            msg.innerText = "User already exists!";
            msg.className = "message";
        } else {
            users[username] = password;
            localStorage.setItem("users", JSON.stringify(users));
            msg.innerText = "Account created successfully!";
            msg.className = "message success";
        }
    }
}

