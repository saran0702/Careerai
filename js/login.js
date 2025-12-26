function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (email === "" || password === "") {
    alert("Please fill all login fields");
    return;
  }

  redirectWithAnimation("personal-details.html");
}
