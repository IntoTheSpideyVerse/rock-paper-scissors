# Rock Paper Scissors
 
A simple browser game where you play Rock, Paper or Scissors against the computer. Click a choice, and the computer picks its move at random. Your score and the computer's score are shown on the page, and each round's result is shown in a colored message bar.
 
## Features
 
- Play against the computer with a single click
- Live score board for you and the computer
- Reset button to start a new game with both scores set back to zero
- Color-coded results:
  - **Green**: you win
  - **Red**: the computer wins
  - **Yellow**: a tie
- Plain HTML, CSS and JavaScript, with no dependencies and no build step
 
## Project structure
 
```
.
├── index.html    # page layout and the three choices
├── style.css     # colors, layout and sizes
├── app.js        # game logic
├── rock.png      # image for Rock
├── paper.png     # image for Paper
└── scissors.png  # image for Scissors
```
 
## Getting started
 
1. Download or clone this repository.
2. Keep all the files in the same folder.
3. Open `index.html` in your web browser.
 
No server or installation is needed.
 
## How it works
 
- Each choice has an `id` of `Rock`, `Paper` or `Scissors`. Clicking it calls `playGame`.
- `genCompChoice` picks the computer's move with `Math.random`.
- `playGame` compares the two moves. Rock beats Scissors, Scissors beats Paper, and Paper beats Rock. Matching moves are a tie.
- `showWinner` updates the score and message for a win or a loss.
- `drawGame` shows the tie message and changes its text to black so it stays readable on yellow.
- The Reset button (`#reset`) sets both scores to zero and restores the starting message and colors.
 
## Customizing
 
- **Colors and layout:** edit `style.css`.
- **Result messages and colors:** edit `showWinner` and `drawGame` in `app.js`.
- **Images:** replace the PNG files, keeping the same names, or change the `src` values in `index.html`.
