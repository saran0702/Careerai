function saveDetails() {
  const age = document.getElementById("age").value.trim();
  const education = document.getElementById("education").value.trim();
  const interest = document.getElementById("interest").value.trim();
  const resume = document.getElementById("resume").files.length;

  if (age === "" || education === "" || interest === "" || resume === 0) {
    alert("❌ Please fill all fields and upload resume");
    return;
  }

  redirectWithAnimation("skill-analysis.html");
}
