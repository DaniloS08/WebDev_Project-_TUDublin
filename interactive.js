const form = document.querySelector(".contact-form");
const phoneInput = form.querySelector('input[type="tel"]');
const status = form.querySelector(".form-status");

const validatePhone = () => {
  const digitCount = phoneInput.value.replace(/\D/g, "").length;
  phoneInput.setCustomValidity(
    phoneInput.value === "" || digitCount >= 7
      ? ""
      : "Enter a phone number containing at least 7 digits."
  );
};

phoneInput.addEventListener("input", validatePhone);
phoneInput.addEventListener("change", validatePhone);

form.addEventListener("input", () => {
  status.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Your form is valid. Message delivery is not configured on this page.";
});