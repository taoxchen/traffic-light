const lights = document.querySelectorAll(".light");
let current = 0;
let intervalId = null;

function changeLight() {
  lights.forEach(light => light.classList.remove("on"));
  lights[current].classList.add("on");
  current = (current + 1) % lights.length;
}

document.getElementById("start").addEventListener("click", () => {
  if (!intervalId) {
    changeLight();
    intervalId = setInterval(changeLight, 2000);
  }
});

document.getElementById("stop").addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});

document.getElementById("next").addEventListener("click", () => {
  changeLight();
});
