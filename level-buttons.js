const levelButtonPositions = {

  village: [
    [49.8, 31.6], [62.7, 35.9],
    [46.5, 41.4], [64.2, 45.6],
    [44.0, 50.5], [67.7, 55.3],
    [46.3, 61.5], [68.0, 67.1],
    [44.2, 76.0], [59.0, 86.1]
  ],

  city: [
    [45.3, 39.3], [61.7, 42.2],
    [45.1, 46.4], [63.4, 50.5],
    [42.9, 55.2], [67.9, 60.4],
    [42.8, 67.1], [68.1, 73.0],
    [44.2, 79.3], [59.4, 87.4]
  ],

  forest: [
  [50.3, 33.0],
  [61.9, 37.0],
  [48.6, 41.2],
  [63.4, 45.0],
  [51.3, 50.5],
  [67.1, 55.0],
  [53.4, 60.0],
  [68.4, 66.0],
  [54.6, 76.0],
  [66.0, 86.0]
],

mountains: [
  [47.0, 20.8],  // Level 1
  [60.9, 24.9],  // Level 2
  [47.9, 29.8],  // Level 3
  [65.9, 35.2],  // Level 4
  [49.8, 40.8],  // Level 5
  [69.2, 46.3],  // Level 6
  [51.6, 51.4],  // Level 7
  [70.7, 57.5],  // Level 8
  [53.5, 63.2],  // Level 9
  [72.3, 70.4]   // Level 10
]

};

const currentWorld = new URLSearchParams(
  window.location.search
).get("world");

const levelContainer =
  document.getElementById("levelScreen");

if (levelButtonPositions[currentWorld] && levelContainer) {

  levelButtonPositions[currentWorld].forEach((position, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "level-hit";

    button.style.left = position[0] + "%";
    button.style.top = position[1] + "%";
    if (
  (currentWorld === "forest" || currentWorld === "mountains") &&
  index < 4
) {
  button.style.width = "17%";
  button.style.height = "4.5%";
} else {
  button.style.width = "25%";
  button.style.height = "8%";
    }

    button.style.position = "absolute";
    button.style.transform = "translate(-50%, -50%)";

    button.style.setProperty("background", "transparent", "important");
    button.style.setProperty("background-color", "transparent", "important");
    button.style.setProperty("border", "0", "important");
    button.style.setProperty("box-shadow", "none", "important");
    button.style.setProperty("outline", "none", "important");

    button.style.appearance = "none";
    button.style.webkitAppearance = "none";

    button.style.borderRadius = "50%";
    button.style.zIndex = "20";
button.style.pointerEvents = "auto";
    button.style.cursor = "pointer";
    button.style.padding = "0";

    button.setAttribute("aria-label", "Level " + (index + 1));

    button.onclick = function() {

  alert(
    currentWorld.toUpperCase() +
    " Level " + (index + 1)
  );

  window.location.href =
    "play.html?world=" + currentWorld +
    "&level=" + (index + 1);
};

    levelContainer.appendChild(button);

  });

}
