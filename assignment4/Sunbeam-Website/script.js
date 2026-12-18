document.querySelectorAll(".site-form").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    var password = form.querySelector("#regPassword");
    var confirmPassword = form.querySelector("#confirmPassword");
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("Passwords do not match.");
      confirmPassword.reportValidity();
      return;
    }
    if (confirmPassword) {
      confirmPassword.setCustomValidity("");
    }

    var existingMessage = form.querySelector(".form-success");
    if (existingMessage) {
      existingMessage.remove();
    }

    var message = document.createElement("div");
    message.className = "form-success";
    message.setAttribute("role", "status");
    message.textContent = "Thank you! Your details have been received.";
    form.appendChild(message);
    form.reset();
  });
});
