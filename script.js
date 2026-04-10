const btn = document.getElementById("pwrbtn");
const overlay = document.querySelector(".overlay");
const tank = document.querySelector(".tank");
const anims = document.querySelectorAll(".ani");

btn.addEventListener("click", (e) => {
  overlay.classList.toggle("overlay-off");
  tank.classList.toggle("tank-off");

  if (btn.dataset.on === "true") {
    anims.forEach((el) => (el.style.animationPlayState = "paused"));
    btn.dataset.on = "false";
  } else {
    anims.forEach((el) => (el.style.animationPlayState = "running"));
    btn.dataset.on = "true";
  }
});