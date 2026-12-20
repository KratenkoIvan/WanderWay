/* ==========================================================
   Kvíz vlajok - logika hry (stránka quiz.html)
   ========================================================== */

// Kód krajiny = názov súboru vlajky v img/flags (napr. "sk" → sk.svg)
const countries = [
    // Stredná Európa
    { code: "at", name: "Austria" },
    { code: "cz", name: "Czech Republic" },
    { code: "de", name: "Germany" },
    { code: "hu", name: "Hungary" },
    { code: "li", name: "Liechtenstein" },
    { code: "pl", name: "Poland" },
    { code: "sk", name: "Slovakia" },
    { code: "ch", name: "Switzerland" },

    // Západná Európa
    { code: "be", name: "Belgium" },
    { code: "fr", name: "France" },
    { code: "ie", name: "Ireland" },
    { code: "lu", name: "Luxembourg" },
    { code: "mc", name: "Monaco" },
    { code: "nl", name: "Netherlands" },
    { code: "gb", name: "United Kingdom" },

    // Južná Európa
    { code: "al", name: "Albania" },
    { code: "ad", name: "Andorra" },
    { code: "ba", name: "Bosnia and Herzegovina" },
    { code: "hr", name: "Croatia" },
    { code: "cy", name: "Cyprus" },
    { code: "gr", name: "Greece" },
    { code: "it", name: "Italy" },
    { code: "mt", name: "Malta" },
    { code: "me", name: "Montenegro" },
    { code: "mk", name: "North Macedonia" },
    { code: "pt", name: "Portugal" },
    { code: "sm", name: "San Marino" },
    { code: "es", name: "Spain" },
    { code: "va", name: "Vatican City" },

    // Severná Európa
    { code: "dk", name: "Denmark" },
    { code: "fi", name: "Finland" },
    { code: "is", name: "Iceland" },
    { code: "no", name: "Norway" },
    { code: "se", name: "Sweden" },

    // Východná Európa
    { code: "by", name: "Belarus" },
    { code: "bg", name: "Bulgaria" },
    { code: "ee", name: "Estonia" },
    { code: "lv", name: "Latvia" },
    { code: "lt", name: "Lithuania" },
    { code: "md", name: "Moldova" },
    { code: "ro", name: "Romania" },
    { code: "ru", name: "Russia" },
    { code: "rs", name: "Serbia" },
    { code: "si", name: "Slovenia" },
    { code: "ua", name: "Ukraine" }
];

const quizFlag = document.querySelector("#quiz-flag");
const quizOptions = document.querySelector("#quiz-options");
const quizFeedback = document.querySelector("#quiz-feedback");
const quizNext = document.querySelector("#quiz-next");
const questionNumber = document.querySelector("#question-number");
const quizScore = document.querySelector("#quiz-score");
const quizProgress = document.querySelector("#quiz-progress");
const progressBar = quizProgress.querySelector(".progress-bar");

const quizGame = document.querySelector("#quiz-game");
const quizResult = document.querySelector("#quiz-result");
const resultScore = document.querySelector("#result-score");
const resultText = document.querySelector("#result-text");
const recordAlert = document.querySelector("#record-alert");
const quizRestart = document.querySelector("#quiz-restart");
const bestScore = document.querySelector("#best-score");

let questions = [];
let currentIndex = 0;
let score = 0;
let record = JSON.parse(localStorage.getItem("quizRecord")) || 0;

// Fisher-Yates: každé poradie je rovnako pravdepodobné, pôvodné pole sa nemení
function shuffle(array) {
    const result = [...array];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function startQuiz() {
    currentIndex = 0;
    score = 0;
    questions = shuffle(countries).slice(0, 10);
    quizGame.classList.remove("d-none");
    quizResult.classList.add("d-none");
    quizScore.textContent = score;
    showQuestion();
}

function showQuestion() {
    const country = questions[currentIndex];
    // Názov krajiny do alt nedávame - inak by bola odpoveď viditeľná
    quizFlag.src = `img/flags/${country.code}.svg`;
    quizFlag.alt = "Flag of a European country";

    let variants = countries.filter((item) => item.code !== country.code);
    variants = shuffle(variants).slice(0, 3);
    variants.push(country);
    variants = shuffle(variants);

    quizOptions.innerHTML = "";

    for (const variant of variants) {
        quizOptions.insertAdjacentHTML("beforeend", `<button type="button" class="quiz-option" data-code="${variant.code}">${variant.name}</button>`);
    }

    // Číslo otázky aj progress bar začínajú od 1 - na poslednej otázke je bar plný
    const questionNo = currentIndex + 1;
    questionNumber.textContent = questionNo;
    progressBar.style.width = `${questionNo / questions.length * 100}%`;
    quizProgress.setAttribute("aria-valuenow", questionNo);

    quizFeedback.textContent = "";
    quizNext.disabled = true;
    quizNext.textContent = currentIndex === questions.length - 1 ? "See results" : "Next question";
}

// Delegovanie - tlačidlá možností sa pri každej otázke vytvárajú nanovo
quizOptions.addEventListener("click", (event) => {
    const button = event.target.closest(".quiz-option");
    if (!button) return;

    const country = questions[currentIndex];
    if (button.dataset.code === country.code) {
        score++;
        quizScore.textContent = score;
        button.classList.add("is-correct");
        quizFeedback.textContent = "Correct!";
    } else {
        button.classList.add("is-wrong");
        const correctBtn = quizOptions.querySelector(`[data-code="${country.code}"]`);
        correctBtn.classList.add("is-correct");
        quizFeedback.textContent = `Wrong – it's ${country.name}.`;
    }

    const optionButtons = quizOptions.querySelectorAll(".quiz-option");
    for (const option of optionButtons) {
        option.disabled = true;
    }

    quizNext.disabled = false;
});

quizNext.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizGame.classList.add("d-none");
    quizResult.classList.remove("d-none");
    resultScore.textContent = score;

    if (score === 10) {
        resultText.textContent = "Perfect! You know every flag.";
    } else if (score >= 7) {
        resultText.textContent = "Great job!";
    } else if (score >= 4) {
        resultText.textContent = "Not bad – keep practising.";
    } else {
        resultText.textContent = "Nice try! Play again to learn more flags.";
    }

    if (score > record) {
        record = score;
        localStorage.setItem("quizRecord", record);
        bestScore.textContent = record;
        recordAlert.classList.remove("d-none");
        updateFooterStats();
    }
}

quizRestart.addEventListener("click", () => {
    // Hláška o rekorde patrí len k práve skončenej hre
    recordAlert.classList.add("d-none");
    startQuiz();
});

bestScore.textContent = record;
startQuiz();