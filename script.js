// ✅ Week 02 – DOM Element Selection
const gameBoard = document.getElementById("game-board");
const moveCounter = document.getElementById("moveCounter");
const bestScoreDisplay = document.getElementById("bestScore");
const resetBtn = document.getElementById("resetBtn");
const winModal = document.getElementById("winModal");
const finalScore = document.getElementById("finalScore");
const playAgainBtn = document.getElementById("playAgainBtn");
const quoteText = document.getElementById("quoteText");

// ✅ Week 07 – Arrays
const symbols = ["🍎", "🍌", "🚗", "🎲", "🎨", "🐶"];
let cards = [...symbols, ...symbols]; // duplicate for 12 total

// ✅ Week 03 – Variables
let firstCard = null;
let isBoardLocked = false;
let moves = 0;
let matchedPairs = 0;

// ✅ Week 08 – Shuffle with sorting
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// ✅ Week 09 – localStorage + DOM Manipulation
function loadBestScore() {
  const best = localStorage.getItem("bestScore");
  bestScoreDisplay.textContent = best ? best : "–";
}

// ✅ Week 04 – DOM Creation + Initialization
function startGame() {
  gameBoard.innerHTML = "";
  moves = 0;
  matchedPairs = 0;
  firstCard = null;
  isBoardLocked = false;
  moveCounter.textContent = "0";
  quoteText.textContent = "";
  winModal.classList.remove("active");

  loadBestScore();

  const shuffled = shuffle([...cards]);

  // ✅ Week 04 – Create and insert cards into DOM
  shuffled.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol; // ✅ Week 09 – dataset usage
    card.textContent = "";

    // ✅ Week 05 – Event Listener
    card.addEventListener("click", () => handleCardClick(card));
    gameBoard.appendChild(card);
  });
}

// ✅ Week 06 – Conditional Logic and State Control
function handleCardClick(card) {
  if (
    isBoardLocked ||
    card.classList.contains("flip") ||
    card === firstCard
  ) return;

  card.classList.add("flip");
  card.textContent = card.dataset.symbol;

  if (!firstCard) {
    firstCard = card;
    return;
  }

  isBoardLocked = true;
  moves++;
  moveCounter.textContent = moves;

  if (firstCard.dataset.symbol === card.dataset.symbol) {
    matchedPairs++;

    // ✅ Week 05 – Event Removal
    firstCard.removeEventListener("click", handleCardClick);
    card.removeEventListener("click", handleCardClick);

    firstCard = null;
    isBoardLocked = false;

    if (matchedPairs === symbols.length) {
      setTimeout(() => {
        finalScore.textContent = `Moves: ${moves}`;
        winModal.classList.add("active");

        checkBestScore(moves); // ✅ Week 09 – localStorage update
        getRandomQuote();      // ✅ Week 10 – Fetch API with fallback
      }, 400);
    }
  } else {
    setTimeout(() => {
      card.classList.remove("flip");
      card.textContent = "";

      firstCard.classList.remove("flip");
      firstCard.textContent = "";

      firstCard = null;
      isBoardLocked = false;
    }, 900);
  }
}

// ✅ Week 09 – Save & compare best score
function checkBestScore(currentScore) {
  const best = localStorage.getItem("bestScore");
  if (!best || currentScore < parseInt(best)) {
    localStorage.setItem("bestScore", currentScore);
    bestScoreDisplay.textContent = currentScore;
  }
}

// ✅ Week 10 – Fetch API with random fallback quotes
function getRandomQuote() {
  fetch("https://type.fit/api/quotes")
    .then(res => res.json())
    .then(data => {
      const random = data[Math.floor(Math.random() * data.length)];
      quoteText.textContent = `"${random.text}" — ${random.author || "Unknown"}`;
    })
    .catch(() => {
      // ✅ Random motivational fallback quotes
      const fallbackQuotes = [
        "You did a great job!",
        "You're amazing. Keep going!",
        "Success! You are learning fast.",
        "Great memory! Keep it sharp.",
        "Your brain is on fire today 🔥",
        "Well done! Another win for you.",
        "Smart move. You're improving!"
      ];
      const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      quoteText.textContent = random;
    });
}

// ✅ Week 05 – Event Listeners
resetBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
window.addEventListener("load", startGame); // ✅ Week 04 – Init on load
