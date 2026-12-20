/* ==========================================================
   Hlavná stránka (index.html)
   ========================================================== */

/* kreatívny bod: náhodný cestovný tip v alerte pri každom načítaní stránky */

const tips = [
    "Tap water is safe to drink in most of Europe – bring a reusable bottle.",
    "In Italy, state museums are free on the first Sunday of the month.",
    "In Prague, Vienna and Budapest, remember to validate your public transport ticket.",
    "One Interrail Pass lets you travel by train across 33 European countries.",
    "In Germany and Austria, most shops are closed on Sundays – plan your shopping ahead.",
    "The Louvre in Paris is closed on Tuesdays.",
    "Not all EU countries use the euro – Czechia, Hungary and Poland have their own currencies.",
    "Cards are accepted almost everywhere, but keep some cash for small cafés and markets.",
    "112 is the emergency number in every EU country.",
    "Thanks to “Roam like at home”, you can use your mobile data in the EU at home prices.",
    "Night trains can save you a hotel night – they connect many big European cities.",
    "EU citizens should carry the European Health Insurance Card (EHIC) when travelling."
];

function getRandomElement(arr) {
    if (!arr.length) return undefined;
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

// Vložíme náhodný tip do alertu - meníme iba text za "Travel tip:", tučný nadpis ostáva
const tipElement = document.querySelector("#tip-text");

if (tipElement) {
    tipElement.textContent = getRandomElement(tips);
}