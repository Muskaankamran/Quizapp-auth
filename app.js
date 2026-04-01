function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}

function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

// Store user data
function signup() {
    var user = document.getElementById("signupUser").value;
    var email = document.getElementById("signupEmail").value;
    var pass = document.getElementById("signupPass").value;

    localStorage.setItem("username", user);
    localStorage.setItem("Signupemail", email);
    localStorage.setItem("password", pass);

    Swal.fire({
        title: "Signup successfully!",
        icon: "success",
        draggable: true
    });
    window.location.href = "quiz.html"
}


function login() {
    var email = document.getElementById("loginEmail").value;
    var pass = document.getElementById("loginPass").value;

    var storedEmail = localStorage.getItem("Signupemail");
    var storedPass = localStorage.getItem("password");

    if (email === storedEmail && pass === storedPass) {
        Swal.fire({
            title: "login successfully!",
            icon: "success",
            draggable: true
        });
        window.location.href = "quiz.html"
    } else {

        Swal.fire("Invalid credentials!");
        return;
    }
}