// सर्व स्टंप्सचा आकार सारखा (स्क्रीन रुंदीच्या %)
const STUMP_W = 14;

// प्रत्येक वर्ल्डच्या वाटेवर: [x%, y%]
const stumpSets = {
  village: [
    [45.8, 41.2], [59.2, 47.1], [41.9, 53.0], [57.4, 58.8], [39.4, 64.7],
    [54.9, 70.5], [36.9, 76.4], [52.4, 82.3], [34.4, 88.1], [49.9, 94.0]
  ],
  city: [
    [45.1, 41.2], [58.6, 47.1], [45.3, 53.0], [62.8, 58.8], [45.6, 64.7],
    [65.0, 70.5], [46.1, 76.4], [66.1, 82.3], [47.2, 88.1], [67.4, 94.0]
  ],
  forest: [
    [45.8, 41.2], [57.9, 47.1], [52.1, 53.0], [68.1, 58.8], [56.7, 64.7],
    [72.4, 70.5], [57.6, 76.4], [73.2, 82.3], [57.9, 88.1], [72.9, 94.0]
  ],
  mountains: [
    [46.5, 41.2], [62.2, 47.1], [52.1, 53.0], [61.8, 58.8], [46.5, 64.7],
    [63.2, 70.5], [54.2, 76.4], [73.9, 82.3], [65.3, 88.1], [83.6, 94.0]
  ]
};

const stumpData = stumpSets[world] || stumpSets.village;

const unlocked = parseInt(localStorage.getItem("unlocked_" + world) || "1", 10);

stumpData.forEach(([x, y], i) => {
  const b = document.createElement("button");
  b.className = "stump" + (i + 1 > unlocked ? " locked" : "");
  b.style.left = x + "%";
  b.style.top = y + "%";
  b.style.setProperty("--w", STUMP_W);
  b.innerHTML = '<div class="side"></div><div class="top">' + (i + 1) + "</div>";
  b.onclick = () => openLevel(i + 1);
  levelScreen.appendChild(b);
});

function openLevel(n) {
  location.href = "play.html?world=" + world + "&level=" + n + "&t=" + Date.now();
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
        +parseFloat(s.style.top).toFixed(1)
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
