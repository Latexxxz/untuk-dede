document.addEventListener("DOMContentLoaded", () => {
  const sparklesContainer = document.getElementById("sparkles");
  const characterWrap = document.getElementById("characterWrap");

  const colors = ["#ff8ec7", "#7cc6fe", "#ffd166", "#b8f2e6", "#cdb4db"];
  const dotCount = 16;

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-item";
    const size = 8 + ((i * 5) % 12);
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${(i * 19 + 7) % 94}%`;
    dot.style.top = `${(i * 23 + 11) % 88}%`;
    dot.style.backgroundColor = colors[i % colors.length];
    dot.style.setProperty("--dur", `${3.6 + (i % 4) * 0.8}s`);
    dot.style.setProperty("--delay", `${(i % 5) * 0.45}s`);
    sparklesContainer.appendChild(dot);
  }

  if (characterWrap) {
    characterWrap.addEventListener("click", () => {
      characterWrap.classList.remove("excited");
      void characterWrap.offsetWidth;
      characterWrap.classList.add("excited");
    });
  }
});
