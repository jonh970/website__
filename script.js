function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function createStars(container, count) {
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "star";
    s.style.left = rand(8, 92) + "%";
    s.style.top = rand(10, 85) + "%";
    s.style.animationDelay = rand(0, 1.5) + "s";
    s.style.transform = `scale(${rand(0.75, 1.2)})`;
    container.appendChild(s);
  }
}

function flashLightning() {
  const bolt = document.getElementById("lightning");
  if (!bolt) return;

  bolt.animate(
    [
      { opacity: 0 },
      { opacity: 0.85, offset: 0.25 },
      { opacity: 0.15, offset: 0.5 },
      { opacity: 0.95, offset: 0.75 },
      { opacity: 0 }
    ],
    { duration: 420, easing: "steps(2, end)" }
  );
}

function toggleEscapeMode(on) {
  document.body.classList.toggle("escape-mode", on);
}

function setupSplash() {
  const stage = document.getElementById("stage");
  const stars = document.getElementById("stars");

  if (!stage || !stars) return;

  createStars(stars, 12);

  let escaped = false;

  const autoSequence = setTimeout(() => {
    flashLightning();
    toggleEscapeMode(true);
    escaped = true;
  }, 2600);

  stage.addEventListener("mouseenter", () => {
    flashLightning();
    toggleEscapeMode(true);
    escaped = true;
  });

  stage.addEventListener("mouseleave", () => {
    if (!escaped) return;
    toggleEscapeMode(false);
  });

  stage.addEventListener("click", () => {
    flashLightning();
    toggleEscapeMode(true);
    escaped = true;
    clearTimeout(autoSequence);
    createStars(stars, 18);
  });

  // Small “chase” effect based on mouse position
  stage.addEventListener("mousemove", (e) => {
    const cloud = document.getElementById("cloud");
    const thunder = document.getElementById("thunder");
    if (!cloud || !thunder) return;

    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;   // 0..1
    const y = (e.clientY - rect.top) / rect.height;   // 0..1

    const cx = 18 + x * 26; // %
    const cy = 30 + y * 40; // %

    cloud.style.left = cx + "%";
    cloud.style.top = cy + "%";

    // Thunder follows but lags
    const tx = Math.min(88, cx + 24);
    const ty = Math.min(85, cy + 8);

    thunder.style.left = tx + "%";
    thunder.style.top = ty + "%";
  });
}

setupSplash();