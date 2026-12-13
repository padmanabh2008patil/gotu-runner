
const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const worldScreen = document.getElementById("worldScreen");

const params = new URLSearchParams(window.location.search);

if (params.get("skipLoading") === "1") {

  loadingScreen.style.display = "none";
  worldScreen.style.display = "block";

} else {


const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const worldScreen = document.getElementById("worldScreen");

const preloadImages = [
  "village-levels.png",
  "city-levels.png",
  "forest-levels.png",
  "mountains-levels.png"
];

let loadedCount = 0;

loadingFill.style.width = "0%";

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();

    img.onload = () => resolve(true);

    img.onerror = () => {
      console.error("Image failed:", src);
      resolve(false);
    };

    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      resolve(true);
    }
  });
}

async function startPreloading() {
  for (const src of preloadImages) {
    await preloadImage(src);

    loadedCount++;

    loadingFill.style.width =
      (loadedCount * 0.79) + "%";
  }

  loadingScreen.style.display = "none";
  worldScreen.style.display = "block";

  console.log("Preloading Complete!");
}

startPreloading();
  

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
