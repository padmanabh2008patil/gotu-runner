
const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const worldScreen = document.getElementById("worldScreen");

let progress = 0;

const loadingTimer = setInterval(() => {

  progress++;

  loadingFill.style.width = (progress * 0.79) + "%";

  if (progress >= 100) {
    clearInterval(loadingTimer);

    loadingScreen.style.display = "none";
    worldScreen.style.display = "block";

    console.log("Loading Complete!");
  }

}, 40);
