const colorEl = document.querySelector(".color-box");
const container = document.querySelector(".container");

for (let index = 0; index < 30; index++) {
  let div = document.createElement("div");
  div.classList.add("color-box");
  container.appendChild(div);
}

const colorClss = document.querySelectorAll(".color-box");

colorGenerator();

function colorGenerator() {
  colorClss.forEach((colorclass) => {
    let newColor = randomColor();
    colorclass.style.backgroundColor = "#" + newColor;
    colorclass.innerText = "#" + newColor;
  });
}

function randomColor() {
  const chars = "0123456789abcdef";
  const charsLength = 6;
  let colorCode = "";

  for (let index = 0; index < charsLength; index++) {
    const randomNumber = Math.floor(Math.random() * chars.length);
    colorCode += chars.substring(randomNumber, randomNumber + 1);
  }

  return colorCode;
}
