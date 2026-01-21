document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let valid = true;

  // Email Validation
  if (!email.includes("@")) {
    document.getElementById("emailError").innerText = "Enter a valid email!";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  // Password Validation
  if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Password must be at least 6 characters!";
    valid = false;
  } else {
    document.getElementById("passwordError").innerText = "";
  }

  if (valid) {
    document.getElementById("successMsg").innerText = "Login Successful!";
    document.getElementById("loginForm").reset();
  }
});
