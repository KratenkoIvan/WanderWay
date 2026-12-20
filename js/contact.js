/* ==========================================================
   Kontaktný formulár - validácia a presmerovanie (contact.html)
   ========================================================== */
const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
    // Formulár nikam neodosielame - po kontrole presmerujeme sami
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        // Trieda was-validated zapne Bootstrap zvýraznenie polí a texty invalid-feedback
        contactForm.classList.add("was-validated");
    } else {
        // Meno si prečíta thank-you.html a osloví ním používateľa
        const name = contactForm.elements.name.value.trim();
        sessionStorage.setItem("contactName", name);
        window.location.href = "thank-you.html";
    }
});
