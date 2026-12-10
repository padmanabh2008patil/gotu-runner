
const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const worldScreen = document.getElementById("worldScreen");

const params = new URLSearchParams(window.location.search);

if (params.get("skipLoading") === "1") {

  loadingScreen.style.display = "none";
  worldScreen.style.display = "block";

} else {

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

}

// WORLD LOCK POSITION CONTROL
const lockPositions = {
  village:   { x: "17%", y: "27%" },
  city:      { x: "53%", y: "40%" },
  forest:    { x: "15%", y: "58%" },
  mountains: { x: "55%", y: "75%" }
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
function openWorld(world) {
  window.location.href = "levels.html?world=" + world;
}
