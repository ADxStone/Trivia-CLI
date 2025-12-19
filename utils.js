const readline = require("readline");

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Utility function to display colored text
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  green: "\x1b[32m",
  red: "\x1b[31m",
  yellow: "\x1b[33m",
  cyan: "\x1b[36m"
};

function printColored(text, color = "reset") {
  console.log(`${colors[color]}${text}${colors.reset}`);
}

// Utility function to delay execution (async timer)
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Utility function to get user input
function getUserInput(prompt) {
  return new Promise(resolve => {
    rl.question(prompt, resolve);
  });
}

// Utility function to display a question with options
function displayQuestion(questionObj, questionNumber, totalQuestions) {
  console.clear();
  printColored(
    `\n=== Question ${questionNumber} of ${totalQuestions} ===\n`,
    "cyan"
  );
  printColored(`${questionObj.question}\n`, "bright");

  questionObj.options.forEach((option, index) => {
    console.log(`  ${index}. ${option}`);
  });
}

// Validate answer input
function isValidAnswer(input, optionsCount) {
  const num = parseInt(input);
  return !isNaN(num) && num >= 0 && num < optionsCount;
}

// Display feedback for answer
async function displayFeedback(isCorrect, correctOption, userAnswer) {
  await delay(500);
  if (isCorrect) {
    printColored("\n✓ Correct! Great job!\n", "green");
  } else {
    printColored(
      `\n✗ Incorrect! The correct answer was: ${correctOption}\n`,
      "red"
    );
  }
  await delay(1500);
}

module.exports = {
  rl,
  colors,
  printColored,
  delay,
  getUserInput,
  displayQuestion,
  isValidAnswer,
  displayFeedback
};
