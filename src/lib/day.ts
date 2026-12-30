// src/lib/day.ts - the home page's day: scroll scenes, the clock that follows them and the module descriptions.
import { startScenes } from "./scroll-scenes";

const day = document.querySelector<HTMLElement>("[data-day]");
if (day) {
  const clock = day.querySelector<HTMLElement>("[data-clock]");
  const timed = Array.from(day.querySelectorAll<HTMLElement>("[data-time]"));
  let last = "";
  startScenes({
    root: day, attr: "data-scene", live: "is-live", ease: 0.16,
    // Same condition as the scroll timelines in day.css.
    native: window.matchMedia("(pointer: coarse)").matches && CSS.supports("animation-timeline: view()"),
    onFrame: () => {
      if (!clock) return;
      // The time on the clock is interpolated between the scenes around the middle of the screen.
      const mid = window.innerHeight * 0.55;
      let now = Number(timed[0].dataset.time);
      for (let i = 0; i < timed.length; i++) {
        const r = timed[i].getBoundingClientRect();
        if (r.top > mid) break;
        const from = Number(timed[i].dataset.time), to = Number(timed[i].dataset.until ?? timed[i + 1]?.dataset.time ?? from);
        now = from + (to - from) * Math.min(1, (mid - r.top) / r.height);
      }
      const m = Math.round(now), text = `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")}`;
      if (text !== last) { clock.textContent = text; last = text; }
    },
  });

  // Once the page is open, fetch the rest of the captures: waiting until each one shows up is too late for a quick swipe.
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const fetchAhead = () => day.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
  if (!connection?.saveData) {
    if (document.readyState === "complete") fetchAhead(); else window.addEventListener("load", fetchAhead, { once: true });
  }

  const about = day.querySelector<HTMLElement>("[data-module-about]");
  if (about) {
    const show = (e: Event) => { const a = (e.target as HTMLElement).closest<HTMLElement>("[data-about]"); if (a) about.textContent = a.dataset.about ?? ""; };
    day.addEventListener("pointerover", show);
    day.addEventListener("focusin", show);
  }
}
