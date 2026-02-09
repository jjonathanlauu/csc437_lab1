function isValidEmail(stringToTest) {
  const emailRegex =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_'+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;
  return emailRegex.test(stringToTest);
}

const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const checkboxes = document.querySelectorAll('input[name="role"]');

form.addEventListener("submit", (event) => {
  let isValid = true;

  document.querySelectorAll(".error-message").forEach((el) => el.remove());

  emailInput.removeAttribute("aria-invalid");
  emailInput.removeAttribute("aria-describedby");

  checkboxes.forEach((cb) => {
    cb.removeAttribute("aria-invalid");
    cb.removeAttribute("aria-describedby");
  });

  if (!isValidEmail(emailInput.value)) {
    isValid = false;

    const error = document.createElement("div");
    error.className = "error-message";
    error.id = "email-error";
    error.innerText = "Please enter a valid email address.";

    emailInput.after(error);
    emailInput.setAttribute("aria-invalid", "true");
    emailInput.setAttribute("aria-describedby", "email-error");
    emailInput.focus();
  }

  let oneChecked = false;
  for (const checkbox of checkboxes) {
    if (checkbox.checked) {
      oneChecked = true;
      break;
    }
  }

  if (!oneChecked) {
    isValid = false;

    const error = document.createElement("div");
    error.className = "error-message";
    error.id = "checkbox-error";
    error.innerText = "Please select at least one option.";

    checkboxes[0].closest("fieldset").append(error);

    checkboxes.forEach((cb) => {
      cb.setAttribute("aria-invalid", "true");
      cb.setAttribute("aria-describedby", "checkbox-error");
    });

    checkboxes[0].focus();
  }

  if (!isValid) {
    event.preventDefault();
  }
});
