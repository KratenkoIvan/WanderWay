/* ==========================================================
   Stránka destinácií - generovanie kariet z poľa destinations (js/data.js)
   ========================================================== */

const destGrid = document.querySelector("#dest-grid");
const resultsCount = document.querySelector("#results-count");
const noResults = document.querySelector("#no-results");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".btn-filter");

const visitedList = document.querySelector("#visited-list");
const wishlistList = document.querySelector("#wishlist-list");
const visitedEmpty = document.querySelector("#visited-empty");
const wishlistEmpty = document.querySelector("#wishlist-empty");
const visitedCount = document.querySelector("#visited-count");
const totalCount = document.querySelector("#total-count");
const visitedBadge = document.querySelector("#visited-badge");
const wishlistBadge = document.querySelector("#wishlist-badge");
const journeyProgress = document.querySelector("#journey-progress");
const progressBar = journeyProgress.querySelector(".progress-bar");
const journeyReset = document.querySelector("#journey-reset");

let currentRegion = "all";
let searchText = "";

// Pri prvej návšteve v localStorage nič nie je → prázdne pole
let visited = JSON.parse(localStorage.getItem("visited")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function renderDestinations(list) {
    destGrid.innerHTML = "";

    for (const dest of list) {
        const isVisited = visited.includes(dest.id);
        const isWishlist = wishlist.includes(dest.id);

        // aria-hidden na symbole - čítačka prečíta iba text tlačidla, nie názov symbolu
        const card = `
            <div class="col-sm-6 col-lg-4 col-xl-3">
                <article class="dest-card" data-id="${dest.id}">
                    <img src="${dest.image}" alt="${dest.city}, ${dest.country}" loading="lazy">
                    <span class="dest-badge">${dest.region}</span>
                    <div class="dest-body">
                        <h3>${dest.city}</h3>
                        <p class="dest-country">${dest.country}</p>
                        <p class="dest-text">${dest.text}</p>
                        <div class="dest-actions">
                            <button type="button" class="button-visited ${isVisited ? "is-active" : ""}" aria-pressed="${isVisited}"><span class="btn-icon" aria-hidden="true">✓</span> Visited</button>
                            <button type="button" class="button-wishlist ${isWishlist ? "is-active" : ""}" aria-pressed="${isWishlist}"><span class="btn-icon" aria-hidden="true">${isWishlist ? "♥" : "♡"}</span> Wishlist</button>
                        </div>
                    </div>
                </article>
            </div>
        `;

        destGrid.insertAdjacentHTML("beforeend", card);
    }

    resultsCount.textContent = `Showing ${list.length} of ${destinations.length} cities`;
    noResults.classList.toggle("d-none", list.length > 0);
}

function applyFilters() {
    const filtered = destinations.filter((dest) => {
        const regionOk = currentRegion === "all" || dest.region === currentRegion;
        const textOk = dest.city.toLowerCase().includes(searchText) ||
                       dest.country.toLowerCase().includes(searchText);
        return regionOk && textOk;
    });
    renderDestinations(filtered);
}

for (const button of filterButtons) {
    button.addEventListener("click", () => {
        for (const btn of filterButtons) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        }
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        currentRegion = button.dataset.region;
        applyFilters();
    });
}

searchInput.addEventListener("input", () => {
    searchText = searchInput.value.trim().toLowerCase();
    applyFilters();
});

// Jeden poslucháč na celej mriežke - karty sa pri filtrovaní vytvárajú nanovo,
// takže poslucháče priamo na tlačidlách by sa stratili
destGrid.addEventListener("click", (event) => {
    const visitedBtn = event.target.closest(".button-visited");
    const wishlistBtn = event.target.closest(".button-wishlist");

    if (visitedBtn) {
        const card = visitedBtn.closest(".dest-card");
        const cityId = card.dataset.id;

        if (!visited.includes(cityId)) {
            visited.push(cityId);
            // Mesto môže byť len v jednom zozname - z druhého ho odstránime
            wishlist = wishlist.filter((id) => id !== cityId);
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
            const otherBtn = card.querySelector(".button-wishlist");
            otherBtn.classList.remove("is-active");
            otherBtn.setAttribute("aria-pressed", "false");
            otherBtn.querySelector(".btn-icon").textContent = "♡";
        } else {
            visited = visited.filter((id) => id !== cityId);
        }

        localStorage.setItem("visited", JSON.stringify(visited));
        visitedBtn.classList.toggle("is-active");
        visitedBtn.setAttribute("aria-pressed", visited.includes(cityId));
    }

    if (wishlistBtn) {
        const card = wishlistBtn.closest(".dest-card");
        const cityId = card.dataset.id;

        if (!wishlist.includes(cityId)) {
            wishlist.push(cityId);
            visited = visited.filter((id) => id !== cityId);
            localStorage.setItem("visited", JSON.stringify(visited));
            const otherBtn = card.querySelector(".button-visited");
            otherBtn.classList.remove("is-active");
            otherBtn.setAttribute("aria-pressed", "false");
        } else {
            wishlist = wishlist.filter((id) => id !== cityId);
        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        wishlistBtn.classList.toggle("is-active");
        wishlistBtn.setAttribute("aria-pressed", wishlist.includes(cityId));
        wishlistBtn.querySelector(".btn-icon").textContent = wishlist.includes(cityId) ? "♥" : "♡";
    }

    renderJourney();
    updateFooterStats();
});

function renderJourney() {
    visitedList.innerHTML = "";
    wishlistList.innerHTML = "";

    // V poli sú iba id - celý objekt mesta (názov, krajinu) dohľadáme cez find()
    for (const id of visited) {
        const dest = destinations.find((item) => item.id === id);
        const li = `<li>${dest.city} <span class="journey-country">· ${dest.country}</span></li>`;
        visitedList.insertAdjacentHTML("beforeend", li);
    }
    for (const id of wishlist) {
        const dest = destinations.find((item) => item.id === id);
        const li = `<li>${dest.city} <span class="journey-country">· ${dest.country}</span></li>`;
        wishlistList.insertAdjacentHTML("beforeend", li);
    }

    visitedCount.textContent = visited.length;
    totalCount.textContent = destinations.length;
    visitedBadge.textContent = `(${visited.length})`;
    wishlistBadge.textContent = `(${wishlist.length})`;

    const progress = visited.length / destinations.length * 100;
    progressBar.style.width = `${progress}%`;
    journeyProgress.setAttribute("aria-valuenow", visited.length);
    journeyProgress.setAttribute("aria-valuemax", destinations.length);

    visitedEmpty.classList.toggle("d-none", visited.length > 0);
    wishlistEmpty.classList.toggle("d-none", wishlist.length > 0);
}

journeyReset.addEventListener("click", () => {
    if (!confirm("Clear all your visited and wishlist cities?")) return;

    visited = [];
    wishlist = [];
    localStorage.removeItem("visited");
    localStorage.removeItem("wishlist");

    // Prekreslíme aj karty, aby zhasli tlačidlá Visited/Wishlist
    applyFilters();
    renderJourney();
    updateFooterStats();
});

applyFilters();
renderJourney();