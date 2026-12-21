const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const formMessage = document.getElementById("formMessage");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {
  const showing = password.type === "text";
  password.type = showing ? "password" : "text";
  togglePassword.textContent = showing ? "Show" : "Hide";
  togglePassword.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  emailError.textContent = "";
  passwordError.textContent = "";
  formMessage.textContent = "";

  const emailValue = email.value.trim();
  const passwordValue = password.value;
  let valid = true;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (passwordValue.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    valid = false;
  }
  if (valid) {
    formMessage.textContent = "Demo UI: your details passed the form checks.";
  }
});

document.getElementById("forgotLink").addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Password reset flow is a demo and is not connected to a server.";
});
document.getElementById("signupLink").addEventListener("click", (event) => {
  event.preventDefault();
  formMessage.textContent = "Sign-up page is not included in this UI demo.";
});
document.getElementById("googleButton").addEventListener("click", () => {
  formMessage.textContent = "Google sign-in is a visual demo and is not connected.";
});
