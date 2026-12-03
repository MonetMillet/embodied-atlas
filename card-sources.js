// Full-length H.264 copies of the authors' HLS demos and a camera view from each Rerun recording.
const cardVideoIds = new Set([
  "dreamgen-iron", "dreamgen-laptop", "dreamzero-tidy", "dreamzero-fruit", "dreamzero-shirt",
  "cn-spirit15-faucet", "cn-spirit15-flowers"
]);

window.cardFilmSource = function cardFilmSource(film) {
  if (cardVideoIds.has(film.id)) {
    return {kind: "video", url: `assets/card-films/${film.id}.mp4`};
  }

  const url = new URL(film.src, document.baseURI);
  if (url.hostname === "www.youtube.com" && url.pathname === "/watch") {
    const id = url.searchParams.get("v");
    if (/^[\w-]{11}$/.test(id ?? "")) {
      return {kind: "embed", url: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&mute=1&rel=0`};
    }
  }
  if (url.hostname === "player.mux.com") {
    url.searchParams.set("autoplay", "true");
    url.searchParams.set("muted", "true");
    return {kind: "embed", url: url.href};
  }
  return {kind: "external", url: film.src};
};
