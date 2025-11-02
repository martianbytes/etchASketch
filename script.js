

const container = document.querySelector(".container");
const resetBtn = document.querySelector('#resetBtn');

const TOTAL_SIZE = 900;


// // creating 16 X 16 squares
// for (let i = 0; i < 256; i++) {
//     const square = document.createElement("div");
//     square.classList.add('square');
    
//     // event listener for the hover effect to changer color
//     square.addEventListener('mouseenter', () => {
//         square.style.backgroundColor = 'black';
//     })

//     container.appendChild(square);
// }


// function to create grid
function createGrid(squaresPerSide) {
    // remove existing squares
    while(container.firstChild) {
        container.removeChild(container.firstChild);
    }

    const squareSize = TOTAL_SIZE / squaresPerSide;
    container.style.width = TOTAL_SIZE + 'px';
    container.style.width = TOTAL_SIZE + 'px';

    for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        // now set the size
        square.style.width = squareSize + 'px';
        square.style.height = squareSize + 'px';

        // hover effect
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = 'black';
        });

        container.appendChild(square);
    }

}

// initial grid
createGrid(16);

// reset btn
resetBtn.addEventListener('click', () => {
    let newSize = prompt("Enter number of squares per side (max: 100): ");
    newSize = Number(newSize);
    if(newSize > 100) newSize = 100;
    if(newSize < 1 || isNaN(newSize)) newSize = 16; //fallback
    createGrid(newSize);
})