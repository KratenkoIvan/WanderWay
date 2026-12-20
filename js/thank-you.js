/* ==========================================================
   Poďakovanie - osobné oslovenie menom z formulára
   ========================================================== */
const thanksTitle = document.querySelector("#thanks-title");
// Meno ukladá js/contact.js; ak stránku niekto otvorí priamo, je tu null
const contactName = sessionStorage.getItem("contactName");

if (contactName) {
    thanksTitle.textContent = `Thank you, ${contactName}!`;
}