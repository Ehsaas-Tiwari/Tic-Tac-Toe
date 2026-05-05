# ❌⭕ Tic Tac Toe Game

## 📌 Overview

This is a browser-based Tic Tac Toe game built using HTML, CSS, and JavaScript. It allows two players to play alternately, detects winning conditions, and handles draw scenarios with a clean and interactive UI.

---

## 🚀 Features

* Two-player gameplay (Player X vs Player O)
* Automatic turn switching
* Win detection using predefined patterns
* Draw detection when all cells are filled
* Reset Game and New Game functionality
* Disabled cells after selection to prevent overwriting
* Visual feedback with color-coded moves (X in green, O in red)

---

## 🛠️ Tech Stack

* **HTML5** – Structure of the game board
* **CSS3** – Styling and layout (Flexbox)
* **JavaScript** – Game logic and interactivity

---

## 📂 Project Structure

```id="1l7l0x"
tic-tac-toe/
│── index.html
│── style.css
│── app.js
```

---

## ⚙️ How It Works

* The game board consists of 9 clickable boxes
* Players take turns placing **X** and **O**
* Each move updates the board and checks for a winner
* Winning combinations are defined using an array of patterns
* If all boxes are filled without a winner → **Draw**
* Game state is reset using **Reset Game** or **New Game** buttons

---

## 🧠 Game Logic Highlights

* Win patterns are stored as index combinations
* Click count is used to detect draw conditions
* Boxes are disabled after selection to maintain game integrity
* UI updates dynamically based on game state

---

## 📈 Future Improvements

* Add single-player mode (AI opponent)
* Highlight winning combination
* Add sound effects and animations
* Improve UI with themes (dark/light mode)
* Add score tracking system

---

## 🙌 Acknowledgements

This project was developed as part of frontend practice to strengthen JavaScript logic and DOM manipulation skills.
