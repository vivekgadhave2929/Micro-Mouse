# Micro Mouse – Maze Solving Robot Simulation

A responsive, website-based educational project about the **Micro Mouse maze-solving robot**. It includes an interactive maze simulator that uses the **Breadth-First Search (BFS)** algorithm to find a shortest route from the start cell to the goal.

> **Important scope note:** This repository is a browser-based simulation only. It does not include or control a physical robot, sensors, motors, or a microcontroller.

## Live demo

After enabling GitHub Pages, your website will be available at:

`https://YOUR-USERNAME.github.io/Micro-Mouse/`

Replace `YOUR-USERNAME` with your GitHub username.

## Features

- Responsive project website for desktop, tablet, and mobile.
- Project overview and explanation of how a Micro Mouse works.
- Three selectable maze layouts.
- Animated BFS maze-solving simulation.
- Adjustable animation speed.
- Path length and visited-cell counters.
- Reset and solve-again controls.
- No installation or build tools required.

## Project files

```text
Micro-Mouse/
├── index.html       # Website structure and content
├── style.css        # Website theme and responsive styling
├── script.js        # Maze data, BFS algorithm, and simulation
├── README.md        # Project documentation
└── LICENSE          # MIT license
```

## How to run locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` to open it in a modern browser.
4. Scroll to **Let the mouse solve the maze**.
5. Select a maze and click **Solve maze**.

No server, package installation, or internet connection is required for the simulation itself. The optional Google Fonts import in `style.css` needs internet; if offline, the browser uses fallback fonts.

## How the simulation works

The maze is represented as a 10 × 10 grid:

- `S` = start cell
- `G` = goal cell
- `.` = open cell
- `#` = wall

The JavaScript BFS algorithm explores neighboring open cells using a queue. It records each cell's parent so that, after reaching the goal, it can reconstruct the route. Because every move has equal cost, BFS finds a path with the minimum number of grid steps.

## Algorithm outline

1. Add the start cell to a queue.
2. Remove the first cell from the queue.
3. Check its four neighbors: up, down, left, and right.
4. Ignore walls, cells outside the grid, and already visited cells.
5. Add valid neighbors to the queue and record their parent.
6. Continue until the goal is reached or the queue becomes empty.
7. Trace parent links backward from the goal to rebuild the route.

## Educational concepts

A physical Micro Mouse robot commonly uses distance sensors, a microcontroller, drive motors, and a navigation algorithm. This simulation focuses on the maze representation and pathfinding concept; it does not model real sensor readings, motor control, speed calibration, or physical movement.

## Technology used

- HTML5
- CSS3
- Vanilla JavaScript
- Breadth-First Search (BFS)

## Future improvements

- Add editable maze walls.
- Add a maze-generation option.
- Compare BFS with Depth-First Search and Dijkstra's algorithm.
- Add step-by-step algorithm visualization.
- Connect a physical robot in a separate hardware project.

## License

This project is shared under the MIT License. See [LICENSE](LICENSE).
