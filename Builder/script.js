document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value;

  if(name === "" || phone === "" || email === "") {
    alert("Please fill all required fields!");
    return;
  }

  document.getElementById("successMsg").innerText = 
    "Thank you! Your message has been sent successfully.";

  document.getElementById("contactForm").reset();
});
