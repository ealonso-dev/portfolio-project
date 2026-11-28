//  1. Toggle extra goal details without page reload
const toggleGoalsBtn = document.querySelector("#toggle-goals-btn");
const extraGoalsInfo = document.querySelector("#extra-goals-info");

if (toggleGoalsBtn && extraGoalsInfo) {
toggleGoalsBtn.addEventListener("click", () => {
const willShow = extraGoalsInfo.hasAttribute("hidden");
if (willShow) {
extraGoalsInfo.removeAttribute("hidden");
toggleGoalsBtn.setAttribute("aria-expanded", "true");
toggleGoalsBtn.textContent = "Hide Extra Goal Notes";
} else {
extraGoalsInfo.setAttribute("hidden", "");
toggleGoalsBtn.setAttribute("aria-expanded", "false");
toggleGoalsBtn.textContent = "Show Extra Goal Notes";
}
});
}

// 2. Contact Form Validation: DOM error messages + auto-clear on input
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#visitor-name");
const emailInput = document.querySelector("#visitor-email");
const messageInput = document.querySelector("#visitor-message");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formStatus = document.querySelector("#form-status");

function setError(input, errorEl, message) {
if (errorEl) {
errorEl.textContent = message;
}
if (input) {
input.setAttribute("aria-invalid", message ? "true" : "false");
}
}

if (contactForm) {
if (nameInput) {
nameInput.addEventListener("input", () => {
if (nameInput.value.trim() !== "") {
setError(nameInput, nameError, "");
}
});
}

if (emailInput) {
emailInput.addEventListener("input", () => {
if (emailInput.value.trim() !== "") {
setError(emailInput, emailError, "");
}
});
}

if (messageInput) {
messageInput.addEventListener("input", () => {
if (messageInput.value.trim() !== "") {
setError(messageInput, messageError, "");
}
});
}

contactForm.addEventListener("submit", (event) => {
let isValid = true;

if (nameInput && nameInput.value.trim() === "") {
setError(nameInput, nameError, "Please enter your name.");
isValid = false;
} else {
setError(nameInput, nameError, "");
}

if (emailInput && emailInput.value.trim() === "") {
setError(emailInput, emailError, "Please enter your email address.");
isValid = false;
} else {
setError(emailInput, emailError, "");
}

if (messageInput && messageInput.value.trim() === "") {
setError(messageInput, messageError, "Please enter a message.");
isValid = false;
} else {
setError(messageInput, messageError, "");
}

if (!isValid) {
event.preventDefault();
if (formStatus) {
formStatus.textContent = "Please fill out all required fields before submitting.";
}
} else if (formStatus) {
formStatus.textContent = "";
}
});
}
