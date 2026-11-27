var link = document.getElementById("suv-enquiry");

if (link) {
    link.onclick = function() {
        window.location.href = "enquiry.html";
    };
}

document.addEventListener("DOMContentLoaded", function () {
  const form =
    document.getElementById("enquiry-form") ||
    document.querySelector("form.enquiry-form") ||
    document.querySelector("main form");

  if (!form) {
    return;
  }

  let statusEl =
    document.getElementById("enquiry-status") ||
    document.getElementById("form-status") ||
    form.querySelector(".form-status");

  if (!statusEl) {
    statusEl = document.createElement("p");
    statusEl.id = "form-status";
    statusEl.className = "form-status";
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    form.insertAdjacentElement("afterend", statusEl);
  } else {
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
  }

  // Pre-select vehicle if ?vehicle=... is in the URL
  const params = new URLSearchParams(window.location.search);
  const requestedVehicle = params.get("vehicle");
  if (requestedVehicle) {
    const selectEl = form.querySelector("select");
    if (selectEl) {
      const match = Array.from(selectEl.options).find(
        (opt) =>
          opt.value.toLowerCase() === requestedVehicle.toLowerCase() ||
          opt.textContent.toLowerCase().includes(requestedVehicle.toLowerCase())
      );
      if (match) {
        selectEl.value = match.value;
      }
    }
  }

  function showStatus(message, isError) {
    statusEl.textContent = message;
    statusEl.style.display = message ? "block" : "none";
    statusEl.style.color = isError ? "#FCA5A5" : "";
    statusEl.style.borderLeftColor = isError ? "#FCA5A5" : "";
    statusEl.style.backgroundColor = isError ? "rgba(252, 165, 165, 0.12)" : "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = form.querySelector('[name="name"], #name, input[type="text"]');
    const emailInput = form.querySelector('[name="email"], #email, input[type="email"]');
    const phoneInput = form.querySelector('[name="phone"], #phone, input[type="tel"]');
    const vehicleInput = form.querySelector('[name="vehicle"], select');
    const contactRadio = form.querySelector('input[type="radio"]:checked');

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const vehicle = vehicleInput ? vehicleInput.value.trim() : "";
    const contactPref = contactRadio ? contactRadio.value.trim() : "";

    if (!name) {
      showStatus("Please enter your name before submitting your enquiry.", true);
      if (nameInput) nameInput.focus();
      return;
    }

    if (!email && !phone) {
      showStatus("Please enter an email address or phone number so we can reply.", true);
      if (emailInput) emailInput.focus();
      return;
    }

    const vehicleText = vehicle ? ` regarding the ${vehicle}` : "";
    const methodText = contactPref ? ` Preferred contact method: ${contactPref}.` : "";

    showStatus(
      `Thank you, ${name}. Your enquiry${vehicleText} has been noted and we aim to respond within two working days.${methodText}`,
      false
    );
  });
});