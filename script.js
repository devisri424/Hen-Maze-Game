const size = 10;
let mazeData = [];
let henPos = { x: 0, y: 0 };

function showScreen(id) {
    document.querySelectorAll(".screen")
        .forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function startGame() {
    showScreen("game");
    generateMaze();
    drawMaze();
}

function generateMaze() {
    mazeData = [];

   
    for (let i = 0; i < size; i++) {
        let row = [];
        for (let j = 0; j < size; j++) {
            row.push(Math.random() < 0.25 ? 1 : 0);
        }
        mazeData.push(row);
    }

    mazeData[0][0] = 0;
    mazeData[size - 1][size - 1] = 0;


    let cx, cy;
    do {
        cx = Math.floor(Math.random() * size);
        cy = Math.floor(Math.random() * size);
    } while (
        (cx === 0 && cy === 0) ||
        (cx === size - 1 && cy === size - 1) ||
        mazeData[cy][cx] === 1
    );
    mazeData[cy][cx] = 2;

    henPos = { x: 0, y: 0 };
   


}

function drawMaze() {
    const maze = document.getElementById("maze");
    maze.innerHTML = "";

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            if (x === henPos.x && y === henPos.y) {
                const img = document.createElement("img");
                img.src = "images/hen.png";
                cell.appendChild(img);
            }
            else if (x === size - 1 && y === size - 1) {
                const img = document.createElement("img");
                img.src = "images/farm.png";
                cell.appendChild(img);
            }
           
            
            else if (mazeData[y][x] === 1) {
                cell.classList.add("wall");
            }

            maze.appendChild(cell);
        }
    }
}


document.addEventListener("keydown", function (e) {


    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
    }

    let dx = 0, dy = 0;

    if (e.key === "ArrowUp") dy = -1;
    if (e.key === "ArrowDown") dy = 1;
    if (e.key === "ArrowLeft") dx = -1;
    if (e.key === "ArrowRight") dx = 1;

    const nx = henPos.x + dx;
    const ny = henPos.y + dy;

    if (
        nx >= 0 && ny >= 0 &&
        nx < size && ny < size &&
        mazeData[ny][nx] !== 1
    ) {
        henPos = { x: nx, y: ny };
        drawMaze();

        if (nx === size - 1 && ny === size - 1) {
            showScreen("win");
        }
    }
});

function playAgain() {
    showScreen("game");
    generateMaze();
    drawMaze();
}
