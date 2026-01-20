document.addEventListener("DOMContentLoaded", function () {

  // Limit date to today
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("birth_date").setAttribute("max", today);

  // Handle form submission
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const fromEmail = document.getElementById("email").value;
    const toEmail = "superkoopasami@gmail.com"; // Replace with your desired email address
    alert(`Form submitted!\nFrom: ${fromEmail}\nTo: ${toEmail}`);
  });
});