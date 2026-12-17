// x%, y%, रुंदी% — सर्व स्टंप्स एकाच आकाराचे
const stumpData = [
  [33.8, 36.5, 26], [68.3, 36.5, 26],
  [33.6, 46.9, 26], [69.3, 46.9, 26],
  [32.9, 57.7, 26], [70.7, 57.7, 26],
  [32.1, 69.7, 26], [71.7, 69.7, 26],
  [31.6, 82.2, 26], [72.9, 82.2, 26]
];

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
