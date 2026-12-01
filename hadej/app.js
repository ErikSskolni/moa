// Tajné číslo se vygeneruje při spuštění hry.
let secretNumber = generateSecretNumber();

// Počet všech zadaných odhadů, včetně správného.
let attempts = 0;
let gameFinished = false;

// Získání prvků stránky, se kterými bude JavaScript pracovat.
const form = document.querySelector("#guess-form");
const guessInput = document.querySelector("#guess");
const guessButton = document.querySelector("#guess-button");
const message = document.querySelector("#message");
const attemptsText = document.querySelector("#attempts");
const restartButton = document.querySelector("#restart-button");

// Náhodné celé číslo v rozsahu 1 až 50 včetně.
function generateSecretNumber() {
    return Math.floor(Math.random() * 50) + 1;
}

// Tato funkce se zavolá při odeslání formuláře (kliknutí na Hádat).
form.addEventListener("submit", function (event) {
    // Zabráníme obnovení stránky po odeslání formuláře.
    event.preventDefault();

    if (gameFinished) return;

    const guess = Number(guessInput.value);

    // Kontrola, zda uživatel zadal celé číslo od 1 do 50.
    if (!Number.isInteger(guess) || guess < 1 || guess > 50) {
        message.textContent = "Zadej celé číslo od 1 do 50.";
        guessInput.focus();
        return;
    }

    // Každý platný odhad se počítá jako jeden pokus.
    attempts++;

    if (guess === secretNumber) {
        message.textContent = "Správně! Uhodl/a jsi moje číslo.";
        attemptsText.textContent = `Počet pokusů: ${attempts}`;
        gameFinished = true;

        // Po výhře už nejde dál hádat.
        guessInput.disabled = true;
        guessButton.disabled = true;
        restartButton.classList.remove("hidden");
    } else if (guess < secretNumber) {
        message.textContent = "Neuhodl/a jsi. Myslím si větší číslo.";
        attemptsText.textContent = `Počet pokusů: ${attempts}`;
    } else {
        message.textContent = "Neuhodl/a jsi. Myslím si menší číslo.";
        attemptsText.textContent = `Počet pokusů: ${attempts}`;
    }

    // Připravíme pole na další odhad.
    guessInput.value = "";
    if (!gameFinished) guessInput.focus();
});

// Restart vytvoří nové tajné číslo a vynuluje počítadlo.
restartButton.addEventListener("click", function () {
    secretNumber = generateSecretNumber();
    attempts = 0;
    gameFinished = false;

    guessInput.disabled = false;
    guessButton.disabled = false;
    guessInput.value = "";
    message.textContent = "Zadej svůj odhad (1 - 50)";
    attemptsText.textContent = "";
    restartButton.classList.add("hidden");
    guessInput.focus();
});

// Registrace service workeru umožní aplikaci fungovat i offline.
if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./service-worker.js")
            .catch(function (error) {
                console.log("Service worker se nepodařilo zaregistrovat:", error);
            });
    });
}
