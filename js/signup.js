function signupUser() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (name === "" || email === "" || password === "") {
    alert("All signup fields are required");
    return;
  }

  redirectWithAnimation("personal-details.html");
}
