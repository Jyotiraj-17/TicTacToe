document.addEventListener("DOMContentLoaded", () => {
  let boxes = document.querySelectorAll(".box");
  let boxtexts = document.querySelectorAll(".boxtext");
  let statusText = document.querySelector(".info"); // fixed: using class="info"
  let resetBtn = document.getElementById("reset");
  let line = document.querySelector(".line");
  let winGif = document.querySelector(".imagebox img"); // fixed: select gif in .imagebox

  let currentPlayer = "X";
  let gameActive = true;
  let gameState = ["", "", "", "", "", "", "", "", ""];

  // Sounds
  let ting = new Audio("ting.mp3");
  let gameOverSound = new Audio("gameover.mp3");
  let bgMusic = new Audio("music.mp3");

  bgMusic.loop = true;
  bgMusic.volume = 0.4;
  bgMusic.play();

  // Winning combinations
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // Handle box click
  function handleBoxClick(index) {
    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer;
    boxtexts[index].textContent = currentPlayer;

    ting.play(); // play move sound
    checkWinner();
  }

  // Check winner
  function checkWinner() {
    for (let combo of winningCombinations) {
      let [a, b, c] = combo;
      if (
        gameState[a] &&
        gameState[a] === gameState[b] &&
        gameState[a] === gameState[c]
      ) {
        statusText.textContent = `${currentPlayer} Won!`;
        gameActive = false;
        drawLine(a, c);
        gameOverSound.play();

        // Show winning gif
        winGif.style.width = "200px"; // animate to visible
        return;
      }
    }

    if (!gameState.includes("")) {
      statusText.textContent = "It's a Draw!";
      gameActive = false;
      return;
    }

    // Switch turn
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Turn for ${currentPlayer}`;
  }

  // Draw the line
  function drawLine(start, end) {
    let rect1 = boxes[start].getBoundingClientRect();
    let rect2 = boxes[end].getBoundingClientRect();
    let boardRect = document.querySelector(".container").getBoundingClientRect();

    let x1 = rect1.left + rect1.width / 2 - boardRect.left;
    let y1 = rect1.top + rect1.height / 2 - boardRect.top;
    let x2 = rect2.left + rect2.width / 2 - boardRect.left;
    let y2 = rect2.top + rect2.height / 2 - boardRect.top;

    let length = Math.hypot(x2 - x1, y2 - y1) + 40;
    let angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

    let offsetX = Math.cos(Math.atan2(y2 - y1, x2 - x1)) * 20;
    let offsetY = Math.sin(Math.atan2(y2 - y1, x2 - x1)) * 20;

    line.style.width = length + "px";
    line.style.transform = `translate(${x1 - offsetX}px, ${y1 - offsetY}px) rotate(${angle}deg)`;
    line.style.display = "block";
  }

  // Reset game
  function resetGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    boxtexts.forEach(bt => (bt.textContent = ""));
    statusText.textContent = `Turn for ${currentPlayer}`;
    line.style.display = "none";

    // Hide gif
    winGif.style.width = "0";
  }

  // Event listeners
  boxes.forEach((box, index) => {
    box.addEventListener("click", () => handleBoxClick(index));
  });
  resetBtn.addEventListener("click", resetGame);

  // Initial message
  statusText.textContent = `Turn for ${currentPlayer}`;
});
