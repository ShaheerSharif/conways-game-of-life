/**
 * Game of Life rules
 * 1. Any live cell with fewer than two live neighbours dies, as if by underpopulation.
 * 2. Any live cell with two or three live neighbours lives on to the next generation.
 * 3. Any live cell with more than three live neighbours dies, as if by overpopulation.
 * 4. Any dead cell with exactly three live neighbours becomes a live cell, as if by reproduction.
 */

const COLS = 40;
const ROWS = 20;
const GAPS = 1; // in px
const INTERVAL = 100; // simulation delay in ms

let intervalId = null;

function initGrid() {
  const gridContainer = document.getElementById("grid-container");

  if (!gridContainer) return;

  gridContainer.style.gridTemplateColumns = `repeat(${ROWS}, 1fr)`;
  gridContainer.style.gap = `${GAPS}px`;

  const gridFragment = document.createDocumentFragment();

  for (let i = 0; i < ROWS * COLS; i++) {
    const gridItem = document.createElement("div");
    gridItem.className = "grid-item";

    gridItem.addEventListener("click", () => {
      // only allow grid to be toggled on click if simulation is not started
      if (intervalId === null) {
        gridItem.classList.toggle("active");
      }
    });

    gridFragment.appendChild(gridItem);
  }

  gridContainer.appendChild(gridFragment);
}

function initClearBtn() {
  const clearBtn = document.getElementById("clear-btn");
  const simBtn = document.getElementById("sim-btn");

  if (!clearBtn || !simBtn) return;

  clearBtn.addEventListener("click", () => {
    // stop simulation and clear
    simBtn.classList.remove("started");
    simBtn.textContent = "START";
    simBtn.disabled = true;
    stopSimulation();
    simBtn.disabled = false;

    const gridItems = document.getElementsByClassName("grid-item");
    for (let i = 0; i < gridItems.length; i++) {
      gridItems[i].classList.remove("active");
    }
  });
}

function initSimBtn() {
  const simBtn = document.getElementById("sim-btn");

  if (!simBtn) return;

  simBtn.addEventListener("click", () => {
    // If already started then stop
    if (simBtn.classList.contains("started")) {
      simBtn.classList.remove("started");
      simBtn.textContent = "START";
      simBtn.disabled = true;
      stopSimulation();
      simBtn.disabled = false;
    }

    // If already stopped then start
    else {
      simBtn.classList.add("started");
      simBtn.textContent = "STOP";
      simBtn.disabled = true;
      startSimulation();
      simBtn.disabled = false;
    }
  });
}

function startSimulation() {
  if (intervalId === null) {
    intervalId = setInterval(simulate, INTERVAL);
  }
}

function stopSimulation() {
  clearInterval(intervalId);
  intervalId = null;
}

function simulate() {
  const gridItems = document.getElementsByClassName("grid-item");

  if (gridItems.length === 0) return;

  const aliveStatusArr = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      let neighbours = 0;

      // handle corner cells

      // upper left cell
      if (r == 0 && c == 0) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c + 1)],
        );
      }
      // upper right cell
      else if (r == 0 && c == COLS - 1) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c - 1)],
        );
      }
      // lower left cell
      else if (r == ROWS - 1 && c == 0) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c + 1)],
        );
      }
      // lower right cell
      else if (r == ROWS - 1 && c == COLS - 1) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c - 1)],
        );
      }

      // handle edge cells

      // upper edge
      else if (r == 0) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c + 1)],
        );
      }
      // lower edge
      else if (r == ROWS - 1) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c + 1)],
        );
      }
      // left edge
      else if (c == 0) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c + 1)],
        );
      }
      // right edge
      else if (c == COLS - 1) {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c - 1)],
        );
      }

      // handle other cells
      else {
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r - 1, c + 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c - 1)],
        );
        neighbours += isGridItemActive(
          gridItems[mapCoordsToSingleArr(r + 1, c + 1)],
        );
      }

      const idx = mapCoordsToSingleArr(r, c);
      const isAlive = isGridItemActive(gridItems[idx]);

      if (isAlive) {
        // dies if there's underpopulation or overpopulation
        if (neighbours < 2 || neighbours > 3) {
          aliveStatusArr.push("dead");
        }
        // survives otherwise
        else {
          aliveStatusArr.push("unchanged");
        }
      }
      // handle reproduction
      else if (neighbours === 3) {
        aliveStatusArr.push("alive");
      }
      // stays dead
      else {
        aliveStatusArr.push("unchanged");
      }
    }
  }

  // implement new generation
  for (let i = 0; i < gridItems.length; i++) {
    if (aliveStatusArr[i] === "dead") {
      gridItems[i].classList.remove("active");
    } else if (aliveStatusArr[i] === "alive") {
      gridItems[i].classList.add("active");
    }
  }
}

function isGridItemActive(gridItem) {
  return gridItem.classList.contains("active");
}

function mapCoordsToSingleArr(r, c) {
  return ROWS * r + c;
}

function initApp() {
  initGrid();
  initSimBtn();
  initClearBtn();
}

initApp();
