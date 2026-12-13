const loadingScreen = document.getElementById("loadingScreen");
const loadingFill = document.getElementById("loadingFill");
const worldScreen = document.getElementById("worldScreen");

const params = new URLSearchParams(window.location.search);

// ---- इमेज लिस्ट ----
// आत्ता लगेच लागणाऱ्या इमेजेस (Four Worlds स्क्रीन)
const NOW_IMAGES = [
  "worlds.png"
];

// पुढच्या स्क्रीनच्या इमेजेस (levels.html ची नावे कळल्यावर इथे टाका)
const LATER_IMAGES = [
  // "village.png",
  // "city.png"
];

function preload(list, onProgress) {
  let done = 0;
  if (list.length === 0) {
    if (onProgress) onProgress(1);
    return Promise.resolve();
  }
  return Promise.all(list.map(src => new Promise(resolve => {
    const img = new Image();
    const finish = () => {
      done++;
      if (onProgress) onProgress(done / list.length);
      resolve();
    };
    img.onload = () => (img.decode ? img.decode().catch(() => {}).then(finish) : finish());
    img.onerror = finish;
    img.src = src;
  })));
}

function showWorlds() {
  loadingScreen.style.display = "none";
  worldScreen.style.display = "block";
  preload(LATER_IMAGES); // पुढच्या स्क्रीनच्या इमेजेस बॅकग्राउंडमध्ये लोड करा
}

if (params.get("skipLoading") === "1") {

  showWorlds();

} else {

  const started = Date.now();

  preload(NOW_IMAGES, p => {
    loadingFill.style.width = (p * 79) + "%";
  }).then(() => {
    loadingFill.style.width = "79%";
    // बार कमीत कमी 1 सेकंद दिसावा
    const wait = Math.max(0, 1000 - (Date.now() - started));
    setTimeout(showWorlds, wait);
  });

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
