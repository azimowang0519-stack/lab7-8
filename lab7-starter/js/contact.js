// PART E: CONTACT FORM VALIDATION (contact.html)

const form = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

// A clear "missing" message for each field
const missingMessages = {
  firstName: "Please enter your first name.",
  email: "Please enter your email address.",
  message: "Please write a message for us.",
  consent: "Please tick this box so we can contact you."
};

// Show an error under one field
function showError(input, message) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = message;
}

// Remove the error from one field
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Check one field and return true if it is fine
function checkField(input) {
  clearError(input);
  const isEmpty = input.type === "checkbox" ? !input.checked : input.value.trim() === "";
  if (isEmpty) {
    showError(input, missingMessages[input.id]);
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address, like name@mail.utoronto.ca.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Please write at least ${input.minLength} characters (you have ${input.value.length}).`);
    return false;
  }
  return true;
}

// On submit: check every required field
form.addEventListener("submit", event => {
  event.preventDefault();
  confirmBox.classList.add("d-none");

  let allGood = true;
  form.querySelectorAll("[required]").forEach(field => {
    if (!checkField(field)) allGood = false;
  });

  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const firstName = document.querySelector("#firstName");
  confirmBox.textContent = `Thanks, ${firstName.value.trim()}! We will reply soon. See you at Berry Corner.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// Clear an error as soon as the visitor fixes the field
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});
