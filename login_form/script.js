//selector
const form = document.querySelector("#loginform");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const submit = document.querySelector("#submit");
const passwordvisible = document.querySelector("i");
const err = document.querySelector("#error");

//pattern for email and pass:
const epat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ppat = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

//adding event listner for email
email.addEventListener("focus", () => {
  email.classList.remove("error");
});
email.addEventListener("blur", () => {
  const val = email.value;

  if (val.trim() == "" || !epat.test(val)) {
    email.classList.add("error");
  }
  else {
    email.classList.remove("error");
  }
});
//adding event listner for password
password.addEventListener("focus", () => {
  password.classList.remove("error");
});
password.addEventListener("blur", () => {
  const val = password.value;
  if (!ppat.test(val) || val == "") {
    password.classList.add("error");
  }
  else {
    password.classList.remove("error");
  }
});

//adding event listener for pass visibility

passwordvisible.addEventListener("click", () => {
  password.type = password.type === "password" ? "text" : "password";
  passwordvisible.classList.toggle("fa-eye-slash");
  passwordvisible.classList.toggle("fa-eye");
});

//adding event listener for submit

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if ((!epat.test(email.value.trim())) && (!ppat.test(password.value.trim()))) {
    err.textContent = "Invalid email and Invalid password";
    err.style.color = "red";
  }

  else if (!epat.test(email.value.trim())) {
    err.textContent = "Invalid email";
    err.style.color = "red";
  }
  else if (!ppat.test(password.value.trim())) {
    err.textContent = "Invalid password";
    err.style.color = "red";
  }

  else {
    err.textContent = "Form submitted successfully";
    err.style.color = "green";
    email.value = "";
    password.value = "";
  }
  setInterval(() => {
    err.textContent = "";
  }, 5000)
});