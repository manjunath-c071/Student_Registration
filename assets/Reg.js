document.addEventListener("DOMContentLoaded", function () {
  // ---------- FORM VALIDATION ----------
  const form = document.getElementById("studentForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop form submit

    let isValid = true;

    // Get all fields
    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const street = document.getElementById("street");
    const zip = document.getElementById("zip");
    const place = document.getElementById("place");
    const country = document.getElementById("country");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const terms = document.getElementById("terms");

    // Helper to show error
    function showError(input, msg) {
      input.style.border = "2px solid red";
      alert(msg);
      isValid = false;
    }

    // Helper to clear border
    function clearError(input) {
      input.style.border = "2px solid #ccc";
    }

    // ---------- VALIDATIONS ----------
    if (firstName.value.trim() === "")
      showError(firstName, "First Name is required");
    else clearError(firstName);

    if (lastName.value.trim() === "")
      showError(lastName, "Last Name is required");
    else clearError(lastName);

    if (street.value.trim() === "")
      showError(street, "Street is required");
    else clearError(street);

    if (zip.value.trim() === "" || isNaN(zip.value))
      showError(zip, "Enter a valid Zip Code");
    else clearError(zip);

    if (place.value.trim() === "")
      showError(place, "Place is required");
    else clearError(place);

    if (country.value.trim() === "")
      showError(country, "Country is required");
    else clearError(country);

    if (phone.value.trim() === "" || phone.value.length < 10)
      showError(phone, "Enter a valid Phone Number");
    else clearError(phone);

    // Email validation pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value))
      showError(email, "Enter a valid Email");
    else clearError(email);

    if (!terms.checked)
      showError(terms, "You must accept Terms & Conditions");

    // ---------- FINAL SUBMIT ----------
    if (isValid) {
      alert("Form Submitted Successfully!");
      form.reset();
    }
  });
});
