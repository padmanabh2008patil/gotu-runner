
const loadingFill = document.getElementById("loadingFill");

let progress = 0;

const loadingTimer = setInterval(() => {

  progress++;
loadingFill.style.width = (progress * 0.79) + "%";

  if (progress >= 100) {
    clearInterval(loadingTimer);

    console.log("Loading Complete!");
  }

}, 40);
