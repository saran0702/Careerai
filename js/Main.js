function login() {
  alert("Login successful!");
  window.location.href = "dashboard.html";
}

function signup() {
  alert("Account created!");
  window.location.href = "personal-details.html";
}

function chat() {
  const input = document.getElementById("userInput").value;
  document.getElementById("response").innerText =
    "AI Coach: Based on your skills, Software Development is a great choice!";
}
