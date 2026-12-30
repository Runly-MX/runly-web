// The player of /runly-pos/guia: the chapters switch the one video on the page. Without JavaScript they are plain links to the files.
const player = document.querySelector<HTMLElement>("[data-player]");
const video = player?.querySelector("video");
if (player && video) {
  const chapters = [...player.querySelectorAll<HTMLAnchorElement>("a[data-chapter]")];
  let current = 0;
  const select = (n: number, play: boolean) => {
    const a = chapters[n];
    if (!a) return;
    if (n !== current) {
      current = n;
      chapters.forEach((c, i) => (i === n ? c.setAttribute("aria-current", "true") : c.removeAttribute("aria-current")));
      const file = (ext: string) => a.href.replace(".mp4", `.${ext}`); // keeps ?v=
      const captions = video.textTracks[0]?.mode === "showing";
      video.poster = file("webp");
      video.setAttribute("aria-label", a.dataset.title ?? "");
      video.querySelector("source")!.src = file("mp4");
      const old = video.querySelector("track")!, track = old.cloneNode() as HTMLTrackElement;
      track.src = file("vtt"); old.replaceWith(track); video.load();
      if (captions) track.track.mode = "showing";
    }
    if (play) void video.play().catch(() => undefined);
  };
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>("a[data-chapter]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    select(Number(a.dataset.chapter), true);
    if (!player.contains(a) || player.getBoundingClientRect().top < 0) player.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  video.addEventListener("ended", () => select(current + 1, true));
}
export {};
