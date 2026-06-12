const container = document.getElementById("container");
const resetButton = document.getElementById("resetButton");

for (let i = 0; i < 256; i++) {
  const square = document.createElement("div");
  square.classList.add("gridSquare");
  container.appendChild(square);
  square.addEventListener("mouseenter", (event) => {
    square.style.backgroundColor = "red";
  });
}

function resetGrid() {
  resetButton.addEventListener("click", (event) => {
    event.preventDefault();

    let numberOfSquares = prompt(
      "What number of squares per side would you like",
    );
    container.innerHTML = "";

    let totalSquares = numberOfSquares * numberOfSquares;
    let newGridSquare = 100 / numberOfSquares;
    if (numberOfSquares > 100) {
      alert("Please choose a number less than 100");
      return; //stops the function immediately
    }

    for (let i = 0; i < totalSquares; i++) {
      const square = document.createElement("div");
      square.classList.add("gridSquare");

      square.style.width = newGridSquare + "%";
      container.appendChild(square);

      square.addEventListener("mouseenter", (event) => {
        event.target.style.backgroundColor = "red";
      });
    }
  });
}
resetGrid();
