document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent page reload

  let valid = true;

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  // Clear old errors
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";

  // Name validation
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required";
    valid = false;
  }

  // Email validation
  if (!email.includes("@")) {
    document.getElementById("emailError").textContent = "Enter valid email";
    valid = false;
  }

  // Password validation
  if (password.length < 6) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters";
    valid = false;
  }

  // Final check
  if (valid) {
    alert("Form submitted successfully ✅");
  }
});
document.getElementById("clearBtn").addEventListener("click", function () {
  // Clear input fields
  document.getElementById("regForm").reset();

  // Clear error messages
  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("passwordError").textContent = "";
});
