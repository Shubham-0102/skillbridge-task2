document.getElementById("applyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;

  // Reset all errors
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  document.getElementById("successMsg").style.display = "none";

  // Name validation
  const name = document.getElementById("name").value.trim();
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required.";
    valid = false;
  }

  // Email validation
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }

  // Phone validation
  const phone = document.getElementById("phone").value.trim();
  if (!/^\d{10}$/.test(phone)) {
    document.getElementById("phoneError").textContent = "Phone must be 10 digits.";
    valid = false;
  }

  // Password validation
  const password = document.getElementById("password").value;
  if (password.length < 6) {
    document.getElementById("passwordError").textContent = "Password must be at least 6 characters.";
    valid = false;
  }

  // Final success
  if (valid) {
    document.getElementById("successMsg").style.display = "block";
    document.getElementById("applyForm").reset();
    document.getElementById("strength").textContent = "";
  }
});

// Password strength indicator
document.getElementById("password").addEventListener("input", function () {
  const strengthText = document.getElementById("strength");
  const val = this.value;

  if (val.length === 0) {
    strengthText.textContent = "";
  } else if (val.length < 6) {
    strengthText.textContent = "Weak";
    strengthText.style.color = "red";
  } else if (val.length < 10) {
    strengthText.textContent = "Medium";
    strengthText.style.color = "orange";
  } else {
    strengthText.textContent = "Strong";
    strengthText.style.color = "green";
  }
});
