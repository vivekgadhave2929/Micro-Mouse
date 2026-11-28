const mazeEl = document.getElementById("maze");
const mazeSelect = document.getElementById("mazeSelect");
const solveBtn = document.getElementById("solveBtn");
const resetBtn = document.getElementById("resetBtn");
const statusText = document.getElementById("statusText");
const pathLengthEl = document.getElementById("pathLength");
const visitedCountEl = document.getElementById("visitedCount");
const simHint = document.getElementById("simHint");
const speedRange = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");

const mazes = {
  classic: [
    "S...#.....",
    "##..#.###.",
    "...##...#.",
    ".#....#...",
    ".#.##.#.##",
    ".#....#...",
    ".####.##..",
    "......#.#.",
    "###.#...#.",
    "....#....G"
  ],
  open: [
    "S.........",
    ".###......",
    "...#..###.",
    "...#......",
    ".####.##...",
    "......#...",
    "##...##...",
    "...#......",
    "...#..###.",
    ".........G"
  ],
  challenge: [
    "S#........",
    ".#.######.",
    ".#......#.",
    ".######.#.",
    "........#.",
    ".########.",
    "..........",
    "#########.",
    "..........",
    "########.G"
  ]
};

let grid = [];
let currentPath = [];
let visitedCells = [];
let animationTimer = null;
let running = false;

function findPoint(char) {
  for (let r = 0; r < grid.length; r++) {
    const c = grid[r].indexOf(char);
    if (c !== -1) return [r, c];
  }
  return null;
}

function loadMaze() {
  stopAnimation();
  grid = mazes[mazeSelect.value].map(row => row.split(""));
  currentPath = [];
  visitedCells = [];
  running = false;
  solveBtn.disabled = false;
  solveBtn.textContent = "▶ Solve maze";
  pathLengthEl.textContent = "—";
  visitedCountEl.textContent = "0";
  statusText.textContent = "READY TO RUN";
  simHint.textContent = "Press “Solve maze” to start the BFS algorithm.";
  renderMaze();
}

function renderMaze(mousePosition = null) {
  mazeEl.innerHTML = "";
  const start = findPoint("S");
  const goal = findPoint("G");
  const pathSet = new Set(currentPath.map(([r,c]) => `${r},${c}`));
  const visitedSet = new Set(visitedCells.map(([r,c]) => `${r},${c}`));

  grid.forEach((row, r) => row.forEach((value, c) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    const key = `${r},${c}`;
    if (value === "#") cell.classList.add("wall");
    if (value === "S") { cell.classList.add("start"); cell.textContent = "S"; }
    if (value === "G") { cell.classList.add("goal"); cell.textContent = "G"; }
    if (visitedSet.has(key) && value !== "S" && value !== "G") cell.classList.add("explored");
    if (pathSet.has(key) && value !== "S" && value !== "G") cell.classList.add("path");
    if (mousePosition && mousePosition[0] === r && mousePosition[1] === c) cell.classList.add("mouse");
    mazeEl.appendChild(cell);
  }));
}

function bfs() {
  const start = findPoint("S");
  const goal = findPoint("G");
  if (!start || !goal) return null;

  const queue = [start];
  const startKey = start.join(",");
  const parent = new Map([[startKey, null]]);
  const visited = [];
  const directions = [[-1,0],[1,0],[0,-1],[0,1]];

  while (queue.length) {
    const [r,c] = queue.shift();
    visited.push([r,c]);
    if (r === goal[0] && c === goal[1]) break;

    for (const [dr,dc] of directions) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= grid.length || nc < 0 || nc >= grid[0].length) continue;
      if (grid[nr][nc] === "#") continue;
      const key = `${nr},${nc}`;
      if (parent.has(key)) continue;
      parent.set(key, `${r},${c}`);
      queue.push([nr,nc]);
    }
  }

  const goalKey = goal.join(",");
  if (!parent.has(goalKey)) return { path: [], visited };
  const path = [];
  let key = goalKey;
  while (key !== null) {
    path.unshift(key.split(",").map(Number));
    key = parent.get(key);
  }
  return { path, visited };
}

function stopAnimation() {
  if (animationTimer) clearInterval(animationTimer);
  animationTimer = null;
}

function solveMaze() {
  if (running) return;
  const result = bfs();
  if (!result) return;
  currentPath = result.path;
  visitedCells = [];
  pathLengthEl.textContent = result.path.length ? String(result.path.length - 1) : "0";
  visitedCountEl.textContent = String(result.visited.length);
  if (!result.path.length) {
    statusText.textContent = "NO ROUTE FOUND";
    simHint.textContent = "There is no open route from start to goal in this maze.";
    renderMaze();
    return;
  }

  running = true;
  solveBtn.disabled = true;
  solveBtn.textContent = "Solving…";
  statusText.textContent = "SEARCHING MAZE";
  simHint.textContent = "BFS is exploring reachable cells and tracing the shortest route.";
  currentPath = [];
  let index = 0;
  const speed = [420, 230, 90][Number(speedRange.value) - 1];
  animationTimer = setInterval(() => {
    if (index < result.visited.length) {
      visitedCells.push(result.visited[index]);
      index++;
      renderMaze();
    } else {
      stopAnimation();
      currentPath = result.path;
      renderMaze(result.path[0]);
      running = false;
      solveBtn.disabled = false;
      solveBtn.textContent = "▶ Solve again";
      statusText.textContent = "DESTINATION REACHED";
      simHint.textContent = "Success! The highlighted route is a shortest path found by BFS.";
    }
  }, speed);
}

mazeSelect.addEventListener("change", loadMaze);
solveBtn.addEventListener("click", solveMaze);
resetBtn.addEventListener("click", loadMaze);
speedRange.addEventListener("input", () => {
  speedValue.textContent = ["Slow", "Normal", "Fast"][Number(speedRange.value) - 1];
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

loadMaze();
