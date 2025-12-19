const TriviaGame = require("./game");

// Initialize and start the trivia game
async function main() {
  const game = new TriviaGame();
  await game.startGame();
}

// Run the application
main().catch(error => {
  console.error("An error occurred:", error);
  process.exit(1);
});
