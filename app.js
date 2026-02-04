const boardEl = document.getElementById("board");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const newGameBtn = document.getElementById("newGameBtn");
const messageEl = document.getElementById("message");
const statusEl = document.getElementById("status");
const overlay = document.getElementById("successOverlay");

const puzzle = [
  [5,3,0,0,7,0,0,0,0],
  [6,0,0,1,9,5,0,0,0],
  [0,9,8,0,0,0,0,6,0],
  [8,0,0,0,6,0,0,0,3],
  [4,0,0,8,0,3,0,0,1],
  [7,0,0,0,2,0,0,0,6],
  [0,6,0,0,0,0,2,8,0],
  [0,0,0,4,1,9,0,0,5],
  [0,0,0,0,8,0,0,7,9]
];

const solution = [
  [5,3,4,6,7,8,9,1,2],
  [6,7,2,1,9,5,3,4,8],
  [1,9,8,3,4,2,5,6,7],
  [8,5,9,7,6,1,4,2,3],
  [4,2,6,8,5,3,7,9,1],
  [7,1,3,9,2,4,8,5,6],
  [9,6,1,5,3,7,2,8,4],
  [2,8,7,4,1,9,6,3,5],
  [3,4,5,2,8,6,1,7,9]
];

function createBoard() {
  boardEl.innerHTML = "";
  puzzle.forEach((row, r) => {
    row.forEach((val, c) => {
      const cell = document.createElement("input");
      cell.type = "text";
      cell.maxLength = 1;
      cell.className = "cell";
      cell.dataset.row = r;
      cell.dataset.col = c;

      if (val !== 0) {
        cell.value = val;
        cell.disabled = true;
        cell.classList.add("prefilled");
      }

      cell.addEventListener("input", () => {
        cell.value = cell.value.replace(/[^1-9]/g, "");
        validate();
      });

      boardEl.appendChild(cell);
    });
  });
}

function validate() {
  const cells = document.querySelectorAll(".cell");
  cells.forEach(c => c.classList.remove("invalid"));

  const grid = [...Array(9)].map(() => Array(9).fill(0));
  cells.forEach(c => {
    grid[c.dataset.row][c.dataset.col] = Number(c.value) || 0;
  });

  for (let r = 0; r < 9; r++) {
    let seen = {};
    for (let c = 0; c < 9; c++) {
      const v = grid[r][c];
      if (v && seen[v]) {
        document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`)
          .classList.add("invalid");
      }
      seen[v] = true;
    }
  }
}

function checkSolution() {
  const cells = document.querySelectorAll(".cell");
  let i = 0;
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (Number(cells[i++].value) !== solution[r][c]) {
        messageEl.textContent = "Some values are incorrect.";
        return;
      }
    }
  }
  statusEl.textContent = "Solved";
  overlay.classList.add("show");
}

function resetGame() {
  overlay.classList.remove("show");
  messageEl.textContent = "";
  statusEl.textContent = "In progress";
  createBoard();
}

checkBtn.onclick = checkSolution;
resetBtn.onclick = resetGame;
newGameBtn.onclick = resetGame;

createBoard();
