// src/lib/pos-scenes.ts - scroll scenes of /runly-pos.
import { startScenes } from "./scroll-scenes";

const pos = document.querySelector<HTMLElement>("[data-pos]");
if (pos) startScenes({ root: pos, attr: "data-pos-scene", live: "pos-live" });
