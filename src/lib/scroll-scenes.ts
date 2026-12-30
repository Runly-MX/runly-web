// Scroll progress for storytelling pages. Every scene gets --p (0 to 1); a scene marked "pin" advances while it is stuck.
// Progress eases toward the scroll position so parallax stays smooth with a stepped mouse wheel; the scroll itself is native.
// On touch there is no easing (the page must stay glued to the finger); with `native` CSS scroll timelines move everything and --p is not written.
// With reduced motion nothing is set: the CSS default (--p: 1 or a still layout) shows everything.
interface Options { root: HTMLElement; attr: string; live: string; ease?: number; native?: boolean; onFrame?: (progress: Map<HTMLElement, number>) => void }

export function startScenes({ root, attr, live, ease = 1, native = false, onFrame }: Options) {
  const touch = window.matchMedia("(pointer: coarse)").matches;
  if (touch) ease = 1;
  // The browser bar of a phone hides while scrolling: only a change of width is a new screen there, or the scenes would jump.
  let vw = window.innerWidth, vh = window.innerHeight;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scenes = Array.from(root.querySelectorAll<HTMLElement>(`[${attr}]`));
  const shown = new Map<HTMLElement, number>();
  let raf = 0;
  const paint = () => {
    raf = 0;
    if (!touch || window.innerWidth !== vw) { vw = window.innerWidth; vh = window.innerHeight; }
    if (native) { onFrame?.(shown); return; }
    // Read every position first, then write: no layout thrashing.
    const targets = scenes.map((el) => {
      const r = el.getBoundingClientRect();
      const p = el.getAttribute(attr) === "pin" && r.height > vh * 1.4 ? -r.top / (r.height - vh) : (vh - r.top) / (vh + r.height);
      return { el, near: r.bottom > -vh && r.top < vh * 2, v: Math.min(1, Math.max(0, p)) };
    });
    let moving = false;
    for (const { el, near, v } of targets) {
      const from = shown.get(el);
      let next = v;
      if (near && from !== undefined && ease < 1 && Math.abs(v - from) > 0.0004) { next = from + (v - from) * ease; moving = true; }
      if (from === next) continue;
      shown.set(el, next);
      if (near || from === undefined) el.style.setProperty("--p", next.toFixed(4));
      const steps = Number(el.dataset.steps ?? 0);
      if (steps) el.dataset.step = String(Math.min(steps, Math.floor(next * steps) + 1));
    }
    onFrame?.(shown);
    if (moving) queue();
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
  const apply = () => {
    root.classList.toggle(live, !calm.matches);
    if (calm.matches) {
      cancelAnimationFrame(raf); raf = 0; shown.clear();
      scenes.forEach((el) => { el.style.removeProperty("--p"); delete el.dataset.step; });
      window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue);
    } else {
      window.addEventListener("scroll", queue, { passive: true }); window.addEventListener("resize", queue); queue();
    }
  };
  calm.addEventListener("change", apply);
  apply();
}
