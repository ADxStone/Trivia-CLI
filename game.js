const {
  rl,
  printColored,
  delay,
  getUserInput,
  displayQuestion,
  isValidAnswer,
  displayFeedback
} = require("./utils");
const questions = require("./questions");

class TriviaGame {
  constructor() {
    this.score = 0;
    this.totalQuestions = 0;
    this.answers = [];
    this.startTime = null;
    this.endTime = null;
  }

  // Display welcome screen
  async displayWelcome() {
    console.clear();
    printColored("\n╔════════════════════════════════╗", "cyan");
    printColored("║   WELCOME TO TRIVIA QUIZ GAME  ║", "cyan");
    printColored("╚════════════════════════════════╝\n", "cyan");
    
    console.log("Test your knowledge with our exciting trivia questions!");
    console.log("You will be presented with multiple choice questions.");
    console.log("Try to answer as many as you can correctly.\n");
    
    await delay(1500);
  }

  // Get number of questions from user
  async selectNumberOfQuestions() {
    let validInput = false;
    let numQuestions = 0;

    while (!validInput) {
      const input = await getUserInput(
        `\nHow many questions would you like to answer? (1-${questions.length}): `
      );
      numQuestions = parseInt(input);

      if (!isNaN(numQuestions) && numQuestions > 0 && numQuestions <= questions.length) {
        validInput = true;
      } else {
        printColored(`Please enter a number between 1 and ${questions.length}`, "red");
      }
    }

    return numQuestions;
  }

  // Select random questions using array methods
  selectRandomQuestions(num) {
    // Using array methods: sort and slice (array iteration)
    // This shuffles the questions array and selects the first 'num' questions
    return questions
      .map(q => ({ ...q, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .slice(0, num)
      .map(q => {
        const { sort, ...question } = q;
        return question;
      });
  }

  // Process a single question
  async processQuestion(questionObj, questionNumber, totalQuestions) {
    displayQuestion(questionObj, questionNumber, totalQuestions);

    let answerValid = false;
    let userAnswer = -1;

    // Get valid answer from user
    while (!answerValid) {
      const input = await getUserInput("\nEnter the number of your answer (0-3): ");
      if (isValidAnswer(input, questionObj.options.length)) {
        userAnswer = parseInt(input);
        answerValid = true;
      } else {
        printColored("Invalid input! Please enter 0, 1, 2, or 3.", "red");
      }
    }

    // Check answer
    const isCorrect = userAnswer === questionObj.correctAnswer;
    if (isCorrect) {
      this.score++;
    }

    // Record answer
    this.answers.push({
      questionId: questionObj.id,
      question: questionObj.question,
      userAnswer: questionObj.options[userAnswer],
      correctAnswer: questionObj.options[questionObj.correctAnswer],
      isCorrect
    });

    // Display feedback with async delay
    await displayFeedback(
      isCorrect,
      questionObj.options[questionObj.correctAnswer],
      questionObj.options[userAnswer]
    );
  }

  // Calculate game statistics using array methods
  calculateStatistics() {
    // Using reduce to calculate additional stats
    const stats = this.answers.reduce(
      (acc, answer) => ({
        total: acc.total + 1,
        correct: acc.correct + (answer.isCorrect ? 1 : 0),
        incorrect: acc.incorrect + (answer.isCorrect ? 0 : 1)
      }),
      { total: 0, correct: 0, incorrect: 0 }
    );

    const percentage = ((stats.correct / stats.total) * 100).toFixed(2);
    return { ...stats, percentage };
  }

  // Display end game results
  async displayResults() {
    console.clear();
    printColored("\n╔════════════════════════════════╗", "cyan");
    printColored("║      GAME OVER - RESULTS       ║", "cyan");
    printColored("╚════════════════════════════════╝\n", "cyan");

    const stats = this.calculateStatistics();
    const timeTaken = Math.round((this.endTime - this.startTime) / 1000);

    printColored(`Your Score: ${this.score}/${this.totalQuestions}`, "bright");
    printColored(`Percentage: ${stats.percentage}%`, "bright");
    printColored(`Time Taken: ${timeTaken} seconds\n`, "bright");

    // Display performance message
    if (stats.percentage >= 80) {
      printColored("★★★ Outstanding Performance! ★★★", "green");
    } else if (stats.percentage >= 60) {
      printColored("★★ Good Job! ★★", "yellow");
    } else {
      printColored("★ Keep practicing! ★", "yellow");
    }

    console.log("\n--- Detailed Results ---\n");
    
    // Using map and filter to display results
    this.answers
      .map((answer, index) => ({ ...answer, number: index + 1 }))
      .forEach(answer => {
        const status = answer.isCorrect ? "✓" : "✗";
        const color = answer.isCorrect ? "green" : "red";
        console.log(
          `${answer.number}. ${answer.question}`
        );
        console.log(
          `   Your Answer: ${answer.userAnswer} ${status}`
        );
        if (!answer.isCorrect) {
          console.log(`   Correct Answer: ${answer.correctAnswer}`);
        }
        console.log();
      });

    await delay(1000);
  }

  // Main game loop function
  async startGame() {
    await this.displayWelcome();
    this.totalQuestions = await this.selectNumberOfQuestions();

    // Select random questions from the pool
    const selectedQuestions = this.selectRandomQuestions(this.totalQuestions);

    // Start timer
    this.startTime = Date.now();

    // Main loop: iterate through each question
    for (let i = 0; i < selectedQuestions.length; i++) {
      await this.processQuestion(selectedQuestions[i], i + 1, selectedQuestions.length);
    }

    // End timer
    this.endTime = Date.now();

    // Display results
    await this.displayResults();

    // Ask to play again
    await this.askPlayAgain();
  }

  // Ask if user wants to play again
  async askPlayAgain() {
    const answer = await getUserInput(
      "\nWould you like to play again? (yes/no): "
    );

    if (answer.toLowerCase() === "yes" || answer.toLowerCase() === "y") {
      // Reset game state
      this.score = 0;
      this.answers = [];
      this.startTime = null;
      this.endTime = null;
      await this.startGame();
    } else {
      await this.exitGame();
    }
  }

  // Exit game
  async exitGame() {
    console.clear();
    printColored("\n╔════════════════════════════════╗", "cyan");
    printColored("║  Thanks for playing! Goodbye!  ║", "cyan");
    printColored("╚════════════════════════════════╝\n", "cyan");
    
    rl.close();
  }
}

module.exports = TriviaGame;
