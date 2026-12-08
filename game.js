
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

// WORLD LOCK POSITION CONTROL
const lockPositions = {
  village:   { x: "17%",   y: "27%" },
  city:      { x: "57%",   y: "41%" },
  forest:    { x: "16%",   y: "57%" },
  mountains: { x: "57%",   y: "72%" }
};
// Apply Lock Positions

const root = document.documentElement;

root.style.setProperty("--village-x", lockPositions.village.x);
root.style.setProperty("--village-y", lockPositions.village.y);

root.style.setProperty("--city-x", lockPositions.city.x);
root.style.setProperty("--city-y", lockPositions.city.y);

root.style.setProperty("--forest-x", lockPositions.forest.x);
root.style.setProperty("--forest-y", lockPositions.forest.y);

root.style.setProperty("--mountains-x", lockPositions.mountains.x);
root.style.setProperty("--mountains-y", lockPositions.mountains.y);
