const container = document.getElementById("container");

for (let i = 0; i < 256; i++) {
  const square = document.createElement("div");
  square.classList.add("gridSquare");
  container.appendChild(square);
  square.addEventListener("mouseenter", (event) => {
    square.style.backgroundColor = "red";
  });
}
