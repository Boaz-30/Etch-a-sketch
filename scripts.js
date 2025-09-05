
const sketchContainer = document.getElementById("sketch-container")
const resetButton = document.getElementById("reset-button")
const newGridButton = document.getElementById("new-grid")


const gridBoxes = document.createElement("div")
gridBoxes.classList.add("grid-boxes")
sketchContainer.appendChild(gridBoxes)

// Function to create grid size
function createGridSize(){
    for(let i=0; i<256; i++){
        const gridBox = document.createElement("div")
        gridBox.classList.add("grid-box")
        gridBoxes.appendChild(gridBox)
    }
}
createGridSize()


// Function to generate random colour
const randomcolour = () => {
    const randomColour = Math.floor(Math.random()*16777215).toString(16)
    return `#${randomColour}`;
}

// Hover effect functionality
const gridBox = document.querySelectorAll(".grid-box")
gridBox.forEach(box =>{
    box.addEventListener("mouseover",() =>
    box.style.backgroundColor = randomcolour())
});


// New grid button functionality
newGridButton.addEventListener("click", () =>{
    const gridSize = prompt("Enter a number between 1 and 100");
    if (gridSize >= 1 && gridSize <= 100) {
        gridBoxes.innerHTML = "";
        createGridSize(gridSize);
    } else {
        alert("Invalid input. Please enter a number between 1 and 100.");
    }

    const size = gridSize;
const totalWidth = 960
    const cellSize = totalWidth / size

    // style grid container
    gridBoxes.style.display = "grid"
    gridBoxes.style.width = totalWidth + "px"
    gridBoxes.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`
     gridBoxes.style.gridAutoRows = `${cellSize}px`

    // create cells
    for (let i = 0; i < size * size; i++) {
        const cell = document.createElement("div");
        cell.classList.add("grid-box");
        cell.addEventListener("mouseover", () => {
            cell.style.backgroundColor = randomcolour();
        });
        gridBoxes.appendChild(cell);
    }

});

// Reset button functionality
resetButton.addEventListener("mousedown", () =>{
    gridBox.forEach(box =>{
        box.style.backgroundColor = "white"
    });
});

// Reset button hover effect
resetButton.addEventListener("mouseover", () =>{
    resetButton.style.backgroundColor = "red"
});
resetButton.addEventListener("mouseout", () =>{
    resetButton.style.backgroundColor = ""
});