// Footer year
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------
   Home banner: particles in potential flow past a cylinder,
   computed live in the browser (u = U(1 - R²(x²-y²)/r⁴), v = -2UR²xy/r⁴)
   ------------------------------------------------------------ */
const canvas = document.getElementById("flow");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let W, H, R, cx, cy, parts = [];
  const dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--surface").trim() || "#f5f7fa";

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = H * 0.22; cx = W * 0.62; cy = H * 0.5;
    parts = Array.from({ length: Math.round(W / 3) }, spawn);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  }
  function spawn(_, i) {
    return { x: i === undefined ? -5 : Math.random() * W, y: Math.random() * H, age: 0 };
  }
  function vel(x, y) {
    const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, r4 = r2 * r2, R2 = R * R;
    return [1 - (R2 * (dx * dx - dy * dy)) / r4, (-2 * R2 * dx * dy) / r4];
  }
  function step() {
    ctx.fillStyle = dark ? "rgba(21,28,38,0.08)" : "rgba(245,247,250,0.08)";
    ctx.fillRect(0, 0, W, H);
    for (const p of parts) {
      const [u, v] = vel(p.x, p.y);
      const speed = Math.hypot(u, v);
      const nx = p.x + u * 1.6, ny = p.y + v * 1.6;
      const hue = 215 - Math.min(speed, 2) * 60; // blue (slow) -> gold (fast)
      ctx.strokeStyle = `hsla(${hue}, 80%, ${dark ? 65 : 45}%, 0.8)`;
      ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
      p.x = nx; p.y = ny; p.age++;
      if (p.x > W + 5 || p.age > 600 || Math.hypot(p.x - cx, p.y - cy) < R) Object.assign(p, spawn(), { x: Math.random() * W * 0.3 });
    }
    ctx.fillStyle = dark ? "#243041" : "#c9d3df";
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    if (!reduceMotion) requestAnimationFrame(step);
  }
  resize();
  window.addEventListener("resize", resize);
  if (reduceMotion) { for (let i = 0; i < 200; i++) step(); } else step();
}

/* ------------------------------------------------------------
   Short research clips: play muted on hover, like a GIF.
   Tapping (phones) opens the video on YouTube.
   ------------------------------------------------------------ */
document.querySelectorAll(".motion .video[data-yt]").forEach((a) => {
  const id = a.dataset.yt;
  let frame;
  a.addEventListener("mouseenter", () => {
    if (reduceMotion || frame) return;
    frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&playsinline=1&rel=0`;
    frame.allow = "autoplay; encrypted-media";
    frame.title = a.getAttribute("aria-label") || "Video preview";
    frame.tabIndex = -1;
    a.appendChild(frame);
  });
  a.addEventListener("mouseleave", () => { if (frame) { frame.remove(); frame = null; } });
});

/* ------------------------------------------------------------
   Publication filters
   ------------------------------------------------------------ */
const filterBar = document.querySelector(".filters");
if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    filterBar.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    const f = b.dataset.filter;
    document.querySelectorAll(".pub").forEach((p) => {
      p.hidden = !(f === "all" || p.dataset.type === f || (f === "first" && p.dataset.first === "1"));
    });
    document.querySelectorAll(".pub-group").forEach((g) => {
      g.hidden = !g.querySelector(".pub:not([hidden])");
    });
  });
}
