// x%, y%, रुंदी% (खाली मोठे = perspective)
const stumpData = [
  [48.9, 31.9, 14], [60.8, 35.9, 15], [46.5, 41.1, 17], [63.2, 45.8, 18.5],
  [44.2, 50.5, 20], [67.2, 56.0, 22], [46.0, 61.3, 23.5], [69.4, 67.4, 25],
  [44.2, 75.4, 27], [58.9, 85.2, 29]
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
