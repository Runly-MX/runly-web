// src/lib/pos-scenes.ts - scroll progress for /runly-pos. Each [data-pos-scene] gets --p (0 to 1) and, with data-steps, data-step.
// Without JS or with reduced motion every scene is a plain, complete section (--p: 1, nothing pinned).
const root = document.querySelector<HTMLElement>("[data-pos]");

if (root) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-pos-scene]"));
  let queued = false;
  const paint = () => {
    queued = false;
    const vh = window.innerHeight;
    for (const el of scenes) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      // Pinned scenes advance while they are stuck; the others while they cross the screen.
      const p = el.dataset.posScene === "pin" && r.height > vh * 1.4 ? -r.top / (r.height - vh) : (vh - r.top) / (vh + r.height);
      const v = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v.toFixed(4));
      const steps = Number(el.dataset.steps ?? 0);
      if (steps) el.dataset.step = String(Math.min(steps, Math.floor(v * steps) + 1));
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  const apply = () => {
    root.classList.toggle("pos-live", !calm.matches);
    if (calm.matches) { scenes.forEach((el) => { el.style.removeProperty("--p"); delete el.dataset.step; }); window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); } else { window.addEventListener("scroll", queue, { passive: true }); window.addEventListener("resize", queue); queue(); }
  };
  calm.addEventListener("change", apply);
  apply();
}

export {};
