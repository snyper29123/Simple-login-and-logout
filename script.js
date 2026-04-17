

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("message").innerText = "";
}

function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("message").innerText = "";
}

function register() {
  let username = document.getElementById("regUsername").value;
  let password = document.getElementById("regPassword").value;

  if (username === "" || password === "") {
    document.getElementById("message").innerText = "Please fill all fields!";
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  let message = document.getElementById("message");
  message.style.color = "green";
  message.innerText = "Registered successfully! Redirecting to login...";

  // Delay bago lumipat
  setTimeout(() => {
    showLogin();
  }, 1500);
}
/*  unang JS sa login form
function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    document.getElementById("message").style.color = "green";
    document.getElementById("message").innerText = "Login successful!";
  } else {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").innerText = "Invalid credentials!";
  }

  
}*/

function login() {
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let storedUser = localStorage.getItem("username");
  let storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    document.getElementById("message").style.color = "green";
    document.getElementById("message").innerText = "Login successful!";

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").innerText = "Invalid credentials!";
  }
}