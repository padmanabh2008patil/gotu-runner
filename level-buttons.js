// x%, y%, रुंदी% (खाली मोठे = perspective)
const stumpSets = {
  village: [
    [48.9, 31.9, 14], [60.8, 35.9, 15], [46.5, 41.1, 17], [63.2, 45.8, 18.5],
    [44.2, 50.5, 20], [67.2, 56.0, 22], [46.0, 61.3, 23.5], [69.4, 67.4, 25],
    [44.2, 75.4, 27], [58.9, 85.2, 29]
  ],
  city: [
    [49.9, 45.5, 11],   [57.9, 49.3, 13],   [47.8, 53.5, 15],   [61.6, 58.0, 17.5],
    [45.7, 62.8, 20],   [64.8, 67.9, 22.5], [44.6, 73.6, 25],   [68.0, 79.8, 27.5],
    [42.5, 86.4, 29],   [59.5, 93.3, 30]
  ],
  forest: [
    [52.6, 44.0, 8.5],  [56.9, 48.4, 10],   [56.3, 53.2, 12],   [61.1, 58.3, 14],
    [59.5, 63.4, 16.5], [66.4, 68.8, 19],   [60.6, 74.5, 21],   [70.1, 80.4, 23.5],
    [61.6, 86.7, 26],   [69.1, 93.0, 28]
  ],
  mountains: [
    [49.9, 41.9, 9],    [57.4, 46.4, 10.5], [53.1, 51.1, 12],   [59.5, 56.2, 14],
    [55.3, 61.6, 16.5], [65.9, 67.3, 19],   [57.4, 73.3, 21.5], [69.1, 79.5, 24],
    [66.9, 86.1, 26.5], [74.4, 92.7, 28]
  ]
};

const stumpData = stumpSets[world] || stumpSets.village;

const unlocked = parseInt(localStorage.getItem("unlocked_" + world) || "1", 10);

stumpData.forEach(([x, y, w], i) => {
  const b = document.createElement("button");
  b.className = "stump" + (i + 1 > unlocked ? " locked" : "");
  b.style.left = x + "%";
  b.style.top = y + "%";
  b.style.setProperty("--w", w);
  b.innerHTML = '<div class="side"></div><div class="top">' + (i + 1) + "</div>";
  b.onclick = () => openLevel(i + 1);
  levelScreen.appendChild(b);
});

function openLevel(n) {
  alert("Level " + n); // इथे तुमचा गेम सुरू करणारा कोड टाका
}

// ---- EDIT MODE: URL च्या शेवटी &edit=1 जोडा, स्टंप्स ओढून जागा ठरवा ----
if (params.get("edit") === "1") {
  const box = document.createElement("textarea");
  box.style.cssText = "position:fixed;bottom:0;left:0;right:0;height:90px;z-index:99;font-size:11px";
  document.body.appendChild(box);

  const show = () => {
    box.value = JSON.stringify(
      [...document.querySelectorAll(".stump")].map(s => [
        +parseFloat(s.style.left).toFixed(1),
        +parseFloat(s.style.top).toFixed(1),
        +s.style.getPropertyValue("--w")
      ])
    );
  };
  show();

  document.querySelectorAll(".stump").forEach(s => {
    s.classList.remove("locked");
    s.onclick = null;
    s.style.touchAction = "none";
    s.onpointermove = e => {
      if (e.buttons) {
        s.style.left = (e.clientX / innerWidth * 100) + "%";
        s.style.top = (e.clientY / innerHeight * 100) + "%";
        show();
      }
    };
  });
}
