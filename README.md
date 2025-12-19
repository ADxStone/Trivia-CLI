# Trivia Game

A CLI-based trivia quiz game built with Node.js. Test your knowledge with multiple-choice questions and track your performance!

## Features

- **Interactive CLI Interface**: User-friendly command-line interface with colored output
- **Multiple Questions**: Choose how many questions you want to answer (up to 8)
- **Randomized Questions**: Questions are randomly shuffled each game
- **Instant Feedback**: Get immediate feedback after each answer
- **Performance Tracking**: Detailed results showing score, percentage, and time taken
- **Play Again**: Option to play multiple rounds without restarting
- **Asynchronous Timers**: Game timing using async/await and setTimeout

## Requirements Met

### JavaScript Features

- ✓ **Loops and Functions**: For loops for iterating through questions, multiple functions for game logic
- ✓ **User-Friendly CLI**: Interactive readline interface with colored output
- ✓ **Asynchronous JavaScript**: Using `async/await` with `setTimeout` for timers and delays
- ✓ **Arrays**: Questions array and answers tracking
- ✓ **Array Iteration Methods**:
  - `map()`: For shuffling questions and displaying results
  - `filter()`: For filtering results
  - `reduce()`: For calculating game statistics
  - `sort()`: For randomizing questions
  - `slice()`: For selecting subset of questions

### User Interactions

- ✓ **Select Answers**: Choose from 0-3 options for each question
- ✓ **Answer Feedback**: Immediate feedback with correct/incorrect indication
- ✓ **Game Over Feedback**: Detailed results with score, percentage, and time
- ✓ **Game Timing**: Track game duration from start to finish
- ✓ **Start Quiz**: Welcome screen and question count selection
- ✓ **Sequential Questions**: View questions one at a time

## Installation

1. Navigate to the project directory:

```bash
cd /home/jst_talel/SD-FT16/Assignment/Trivia_Game
```

2. No external dependencies required - uses only Node.js built-in modules

## Usage

Start the game:

```bash
node index.js
```

Or using npm:

```bash
npm start
```

## How to Play

1. **Start**: Run the game and see the welcome screen
2. **Select Difficulty**: Choose how many questions (1-8)
3. **Answer Questions**: For each question, enter 0-3 corresponding to your choice
4. **Get Feedback**: See if you're correct and the right answer if wrong
5. **View Results**: After all questions, see your final score, percentage, and time taken
6. **Play Again**: Choose to play another round or exit

## Game Structure

- **index.js**: Entry point for the application
- **game.js**: Main TriviaGame class with game logic
- **questions.js**: Question database (8 questions)
- **utils.js**: Utility functions for CLI interaction and formatting

## Example Output

```
╔════════════════════════════════╗
║   WELCOME TO TRIVIA QUIZ GAME  ║
╚════════════════════════════════╝

=== Question 1 of 5 ===

What is the capital of France?

  0. London
  1. Paris
  2. Berlin
  3. Madrid

Enter the number of your answer (0-3): 1

✓ Correct! Great job!

╔════════════════════════════════╗
║      GAME OVER - RESULTS       ║
╚════════════════════════════════╝

Your Score: 5/5
Percentage: 100.00%
Time Taken: 45 seconds

★★★ Outstanding Performance! ★★★
```

## Credits

Created as a CLI-based trivia game assignment using Node.js.
