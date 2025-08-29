const btn = document.getElementById("colorBtn");
const BtnReset = document.getElementById("resetBtn");
const autoBtn = document.getElementById("autoBtn");
const gradientBtn = document.getElementById("gradientBtn");

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let m = 0; m < 6; m++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function getResetBackground() {
  document.body.style.backgroundColor = "white";
}

function changeBackground() {
  document.body.style.backgroundColor = getRandomColor();
}

setInterval(changeBackground, 5000);

function setRandomGradient() {
  const color1 = getRandomColor();
  const color2 = getRandomColor();
  const angle = Math.floor(Math.random() * 360);

  document.body.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
}

// setRandomGradient();
// setInterval(setRandomGradient, 5000);

btn.addEventListener("click", function () {
  document.body.style.backgroundColor = getRandomColor();
});

BtnReset.addEventListener("click", function () {
  document.body.style.background = "white";
});

autoBtn.addEventListener("click", function () {
  document.body.style.backgroundColor = getRandomColor();
});
