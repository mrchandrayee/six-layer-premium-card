const card = document.getElementById("bankCard");
const stage = document.getElementById("cardStage");
const status = document.getElementById("tiltStatus");
const rows = [...document.querySelectorAll(".layer-row")];

function setTilt(clientX, clientY) {
  const rect = card.getBoundingClientRect();
  const x = (clientX - rect.left) / rect.width;
  const y = (clientY - rect.top) / rect.height;
  const rotateY = (x - 0.5) * 16;
  const rotateX = (0.5 - y) * 12;
  card.style.setProperty("--card-x", `${rotateX}deg`);
  card.style.setProperty("--card-y", `${rotateY}deg`);
  card.style.setProperty("--glare-x", `${(x - 0.5) * -55}%`);
  card.style.setProperty("--glare-y", `${(y - 0.5) * -35}%`);
  status.textContent = `TILT ${Math.round(rotateX)}° / ${Math.round(rotateY)}°`;
}

stage.addEventListener("pointermove", event => {
  if (event.pointerType === "touch") return;
  setTilt(event.clientX, event.clientY);
});
stage.addEventListener("pointerleave", () => {
  card.style.setProperty("--card-x", "0deg");
  card.style.setProperty("--card-y", "0deg");
  card.style.setProperty("--glare-x", "0%");
  card.style.setProperty("--glare-y", "0%");
  status.textContent = "MOVE POINTER TO TILT";
});

const layerClasses = {
  base: "no-base",
  pattern: "no-pattern",
  content: "no-content",
  rim: "no-rim",
  glare: "no-glare",
  shadow: "no-shadow"
};

rows.forEach(row => {
  const button = row.querySelector(".layer-toggle");
  button.addEventListener("click", () => {
    const enabled = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(enabled));
    row.classList.toggle("active", enabled);
    const key = row.dataset.layer;
    if (key === "shadow") {
      stage.classList.toggle(layerClasses[key], !enabled);
    } else {
      card.classList.toggle(layerClasses[key], !enabled);
    }
  });
});
