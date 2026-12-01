// auth.js - validation and messages for login.html and register.html

// ---- Easy-to-change settings (messages and redirects) ----
// NAME is replaced with what the user typed.
var REDIRECT_AFTER_LOGIN = "products.html";
var REDIRECT_AFTER_REGISTER = "login.html";
var LOGIN_SUCCESS_MESSAGE =
  "Welcome back, NAME!\n\nLogin successful. You will now be taken to our Products page.";
var REGISTER_SUCCESS_MESSAGE =
  "Thank you for registering, NAME!\n\nYour account has been created. Please log in to view our products and services.";

// ---- Helpers ----
function isEmpty(value) {
  return value.trim() === "";
}

function setInvalid(field, message) {
  field.classList.add("is-invalid");
  var feedback = field.parentNode.querySelector(".invalid-feedback");
  if (feedback) {
    feedback.textContent = message;
  }
}

function clearInvalid(form) {
  var fields = form.querySelectorAll(".form-control");
  for (var i = 0; i < fields.length; i++) {
    fields[i].classList.remove("is-invalid");
  }
  var box = document.getElementById("formMsg");
  if (box) {
    box.innerHTML = "";
  }
}

function showError(problems) {
  var box = document.getElementById("formMsg");
  if (!box) return;
  var html = '<div class="alert alert-danger mt-3 mb-0" role="alert">' +
    '<i class="bi bi-exclamation-triangle"></i> Please fix the following:<ul class="mb-0 mt-2">';
  for (var i = 0; i < problems.length; i++) {
    html += "<li>" + problems[i] + "</li>";
  }
  html += "</ul></div>";
  box.innerHTML = html;
}

function showSuccess(text) {
  var box = document.getElementById("formMsg");
  if (!box) return;
  box.innerHTML = '<div class="alert alert-success mt-3 mb-0" role="alert">' +
    '<i class="bi bi-check-circle"></i> <span id="okText"></span></div>';
  document.getElementById("okText").textContent = text;
}

document.addEventListener("DOMContentLoaded", function () {
  // Show / hide password buttons
  var toggles = document.querySelectorAll("[data-toggle-pass]");
  for (var t = 0; t < toggles.length; t++) {
    toggles[t].addEventListener("click", function () {
      var input = document.getElementById(this.getAttribute("data-toggle-pass"));
      var showing = input.type === "text";
      input.type = showing ? "password" : "text";
      this.textContent = showing ? "Show" : "Hide";
    });
  }

  // Remove the red outline as soon as the user starts typing again
  var inputs = document.querySelectorAll(".form-control");
  for (var n = 0; n < inputs.length; n++) {
    inputs[n].addEventListener("input", function () {
      this.classList.remove("is-invalid");
    });
  }

  // ---------- LOGIN ----------
  var loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearInvalid(loginForm);

      var username = loginForm.elements["username"];
      var password = loginForm.elements["password"];
      var problems = [];

      if (isEmpty(username.value)) {
        setInvalid(username, "Please enter your username.");
        problems.push("Username is empty.");
      }
      if (isEmpty(password.value)) {
        setInvalid(password, "Please enter your password.");
        problems.push("Password is empty.");
      }

      if (problems.length > 0) {
        showError(problems);
        loginForm.querySelector(".is-invalid").focus();
        return;
      }

      alert(LOGIN_SUCCESS_MESSAGE.replace("NAME", username.value.trim()));
      window.location.href = REDIRECT_AFTER_LOGIN;
    });
  }

  // ---------- REGISTER ----------
  var registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      clearInvalid(registerForm);

      var fullname = registerForm.elements["fullname"];
      var email = registerForm.elements["email"];
      var username = registerForm.elements["username"];
      var password = registerForm.elements["password"];
      var confirm = registerForm.elements["confirm"];
      var problems = [];

      function flag(field, inlineMessage, listMessage) {
        setInvalid(field, inlineMessage);
        problems.push(listMessage);
      }

      // Validation 1: no empty fields
      if (isEmpty(fullname.value)) flag(fullname, "Please enter your full name.", "Full name is empty.");
      if (isEmpty(email.value)) flag(email, "Please enter your email.", "Email is empty.");
      if (isEmpty(username.value)) flag(username, "Please choose a username.", "Username is empty.");
      if (isEmpty(password.value)) flag(password, "Please choose a password.", "Password is empty.");
      if (isEmpty(confirm.value)) flag(confirm, "Please retype your password.", "Retyped password is empty.");

      // Validation 2: email format (only checked if filled in)
      if (!isEmpty(email.value)) {
        var at = email.value.indexOf("@");
        var dot = email.value.lastIndexOf(".");
        if (at < 1 || dot < at + 2 || dot === email.value.length - 1) {
          flag(email, "Email must look like name@example.com.", "Email format is not valid.");
        }
      }

      // Validation 3: password length and match
      if (!isEmpty(password.value) && password.value.length < 6) {
        flag(password, "Use at least 6 characters.", "Password must be at least 6 characters.");
      }
      if (!isEmpty(password.value) && !isEmpty(confirm.value) &&
          password.value !== confirm.value) {
        flag(confirm, "Passwords do not match.", "Passwords do not match.");
      }

      if (problems.length > 0) {
        showError(problems);
        registerForm.querySelector(".is-invalid").focus();
        return;
      }

      var message = REGISTER_SUCCESS_MESSAGE.replace("NAME", fullname.value.trim());
      alert(message);
      showSuccess(message.split("\n\n")[1]);
      registerForm.reset();
      window.location.href = REDIRECT_AFTER_REGISTER;
    });
  }
});