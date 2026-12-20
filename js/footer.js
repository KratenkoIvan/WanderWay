/* ==========================================================
   Pätička - štatistiky z localStorage (na všetkých stránkach)
   ========================================================== */

const footerVisited = document.querySelector("#footer-visited");
const footerWishlist = document.querySelector("#footer-wishlist");
const footerRecord = document.querySelector("#footer-record");

// Volá sa aj z js/destinations.js, aby sa čísla zmenili hneď po kliknutí
function updateFooterStats() {
    const visited = JSON.parse(localStorage.getItem("visited")) || [];
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    const quizRecord = JSON.parse(localStorage.getItem("quizRecord")) || 0;

    footerVisited.textContent = visited.length;
    footerWishlist.textContent = wishlist.length;
    footerRecord.textContent = `${quizRecord}/10`;
}

updateFooterStats();