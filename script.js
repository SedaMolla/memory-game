// DOM Element Selection//
// I selected the game board where the cards will appear.
const gameBoard = document.getElementById("game-board");

// These show the current move count and best score.
const moveCounter = document.getElementById("moveCounter");
const bestScoreDisplay = document.getElementById("bestScore");

// These are parts of the win message and restart buttons
const resetBtn = document.getElementById("resetBtn");
const winModal = document.getElementById("winModal");
const finalScore = document.getElementById("finalScore");
const playAgainBtn = document.getElementById("playAgainBtn");
const quoteText = document.getElementById("quoteText");

// Arrays
// I use an array with 6 symbols. I duplicate them to make 12 cards
const symbols = ["🍎", "🍌", "🚗", "🎲", "🎨", "🐶"];
let cards = [...symbols, ...symbols]; // duplicate for 12 total

// Variables
// These variables track the game: selected cards, moves, and matched pairs
let firstCard = null;
let isBoardLocked = false;
let moves = 0;
let matchedPairs = 0;

// Shuffle
//This function mixes the cards in random order.
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Load Best Score from localStorage + DOM Manipulation
//I load the best score from the browser. If there is no score, I show a dash
function loadBestScore() {
  const best = localStorage.getItem("bestScore");
  bestScoreDisplay.textContent = best ? best : "–";
}

// Start Game Setup-DOM Creation + Initialization
//This function starts or restarts the game.It clears the board and sets everything to zero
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
  // I shuffle the cards before adding them
  const shuffled = shuffle([...cards]);

  // For each symbol, I create a new card and put it in the board. 
  shuffled.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol; //dataset usage
    card.textContent = "";

    //Event Listener
    card.addEventListener("click", () => handleCardClick(card));
    gameBoard.appendChild(card);
  });
}

// Card Click Logic – Conditional Logic and State Control
//This function runs when a player clicks a card.It checks if the card can be flipped
function handleCardClick(card) {
  if (
    isBoardLocked ||
    card.classList.contains("flip") ||
    card === firstCard
  ) return;
  // The card flips and shows the emoji
  card.classList.add("flip");
  card.textContent = card.dataset.symbol;
  // If this is the first card, I save it and wait for the second.
  if (!firstCard) {
    firstCard = card;
    return;
  }
  isBoardLocked = true;
  moves++;
  moveCounter.textContent = moves;
  //If both cards match, I count it as a pair
  if (firstCard.dataset.symbol === card.dataset.symbol) {
    matchedPairs++; //If all pairs are found, the player wins!

    // Remove Click After Match-Event Removal-I remove the click function so matched cards can’t be clicked again.
    firstCard.removeEventListener("click", handleCardClick);
    card.removeEventListener("click", handleCardClick);

    firstCard = null;
    isBoardLocked = false;

    if (matchedPairs === symbols.length) {
      setTimeout(() => {
        finalScore.textContent = `Moves: ${moves}`;
        winModal.classList.add("active");

        checkBestScore(moves); // localStorage update
        getRandomQuote();      // Fetch API with fallback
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

// Save New Best Score-This checks if the new score is better than the best score. If yes, it saves it.
function checkBestScore(currentScore) {
  const best = localStorage.getItem("bestScore");
  if (!best || currentScore < parseInt(best)) {
    localStorage.setItem("bestScore", currentScore);
    bestScoreDisplay.textContent = currentScore;
  }
}

// Motivational quote-This gets a random motivational quote from the internet
function getRandomQuote() {
  fetch("https://type.fit/api/quotes")
    .then(res => res.json())
    .then(data => {
      const random = data[Math.floor(Math.random() * data.length)];
      quoteText.textContent = `"${random.text}" — ${random.author || "Unknown"}`;
    })
    .catch(() => {
      // If the internet does not work, I use local backup messages.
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

// Event Listeners
// These run the game when the page loads or when buttons are clicked
resetBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);
window.addEventListener("load", startGame); // Init on load

//So this JavaScript file controls the logic of the game: flipping cards, counting moves, saving best score, and showing quotes.