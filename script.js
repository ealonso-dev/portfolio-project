// 1. Toggle extra goal details without page reload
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

// 2. Contact Form Validation: DOM error messages + clear status feedback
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
if (formStatus) {
formStatus.textContent = "";
}
});
}

if (emailInput) {
emailInput.addEventListener("input", () => {
const val = emailInput.value.trim();
if (val !== "" && val.includes("@")) {
setError(emailInput, emailError, "");
}
if (formStatus) {
formStatus.textContent = "";
}
});
}

if (messageInput) {
messageInput.addEventListener("input", () => {
if (messageInput.value.trim() !== "") {
setError(messageInput, messageError, "");
}
if (formStatus) {
formStatus.textContent = "";
}
});
}

contactForm.addEventListener("submit", (event) => {
event.preventDefault();
let isValid = true;

if (nameInput && nameInput.value.trim() === "") {
setError(nameInput, nameError, "Please enter your name.");
isValid = false;
} else {
setError(nameInput, nameError, "");
}

if (emailInput) {
const emailVal = emailInput.value.trim();
if (emailVal === "") {
setError(emailInput, emailError, "Please enter your email address.");
isValid = false;
} else if (!emailVal.includes("@")) {
setError(emailInput, emailError, "Please enter a valid email address.");
isValid = false;
} else {
setError(emailInput, emailError, "");
}
}

if (messageInput && messageInput.value.trim() === "") {
setError(messageInput, messageError, "Please enter a message.");
isValid = false;
} else {
setError(messageInput, messageError, "");
}

if (!isValid) {
if (formStatus) {
formStatus.textContent = "Please fix the highlighted fields above.";
}
return;
}

if (formStatus) {
formStatus.textContent = "Message ready / validated! (No backend email service connected yet.)";
}
contactForm.reset();
});
}

// 3. Fetch live GitHub profile data with error handling
const loadGithubBtn = document.querySelector("#load-github-btn");
const githubStatus = document.querySelector("#github-profile-status");
const githubCard = document.querySelector("#github-profile-card");
const githubName = document.querySelector("#github-name");
const githubBio = document.querySelector("#github-bio");
const githubRepos = document.querySelector("#github-repos");

if (loadGithubBtn && githubStatus && githubCard) {
loadGithubBtn.addEventListener("click", async () => {
githubStatus.textContent = "Loading GitHub profile...";

try {
const response = await fetch("https://api.github.com/users/ealonso-dev");
if (!response.ok) {
throw new Error("Could not load GitHub profile.");
}

const data = await response.json();

if (githubName) {
githubName.textContent = `Name / Handle: ${data.name || data.login}`;
}
if (githubBio) {
githubBio.textContent = `Bio: ${data.bio || "No bio set yet."}`;
}
if (githubRepos) {
githubRepos.textContent = `Public Repositories: ${data.public_repos}`;
}

githubCard.removeAttribute("hidden");
githubStatus.textContent = "GitHub profile loaded.";
} catch (error) {
githubCard.setAttribute("hidden", "");
githubStatus.textContent = "Unable to load GitHub data right now.";
console.error(error);
}
});
}