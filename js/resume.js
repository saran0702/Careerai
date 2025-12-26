function saveDetails() {
  const age = document.getElementById("age").value.trim();
  const education = document.getElementById("education").value.trim();
  const interest = document.getElementById("interest").value.trim();
  const skills = document.getElementById("skills").value.trim();
  const resume = document.getElementById("resume").files.length;

  if (age === "" || education === "" || interest === "" || resume === 0) {
    alert("Please fill all details and upload resume");
    return;
  }

  // Simulated resume text
  const resumeText = `
    Skilled in Python, Machine Learning, SQL, HTML, CSS, JavaScript, Data Analysis
  `;

  const skillsDB = [
    "Python", "Machine Learning", "SQL", "HTML",
    "CSS", "JavaScript", "Data Analysis", "React"
  ];

  const extractedSkills = skillsDB.filter(skill =>
    resumeText.toLowerCase().includes(skill.toLowerCase())
  );

  localStorage.setItem("userSkills", JSON.stringify(extractedSkills));

  // ONLY redirect if everything is filled
  window.location.href = "skill-analysis.html";
}
