document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("message").textContent = "Form submitted successfully!";
});
