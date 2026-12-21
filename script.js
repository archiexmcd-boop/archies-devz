(() => {
  const $ = id => document.getElementById(id);
  const audio = $("audio");
  const bg = $("bg");
  const intro = $("intro");
  const play = $("play");
  const seek = $("seek");
  const volume = $("volume");
  const mute = $("mute");
  const current = $("current-time");
  const duration = $("duration");
  const views = $("views");
  const fmt = value => Number.isFinite(value) ? `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, "0")}` : "0:00";

  // The page still works when the optional Cloudflare KV counter is not configured.
  (async () => {
    try {
      const counted = localStorage.getItem("archie-counted") === "1";
      const response = await fetch("/api/views", { method: counted ? "GET" : "POST", cache: "no-store" });
      if (!response.ok) throw new Error("Counter unavailable");
      const data = await response.json();
      if (Number.isFinite(Number(data.views))) views.textContent = Number(data.views).toLocaleString();
      if (!counted) localStorage.setItem("archie-counted", "1");
    } catch {
      views.textContent = "—";
    }
  })();

  function updatePlayButton() {
    play.innerHTML = `<i class="fa-solid fa-${audio.paused ? "play" : "pause"}"></i>`;
    play.setAttribute("aria-label", audio.paused ? "Play" : "Pause");
  }
  play.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  audio.addEventListener("play", updatePlayButton);
  audio.addEventListener("pause", updatePlayButton);
  audio.addEventListener("loadedmetadata", () => duration.textContent = fmt(audio.duration));
  audio.addEventListener("timeupdate", () => {
    current.textContent = fmt(audio.currentTime);
    if (Number.isFinite(audio.duration) && audio.duration > 0) seek.value = String(audio.currentTime / audio.duration * 1000);
  });
  seek.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) audio.currentTime = Number(seek.value) / 1000 * audio.duration;
  });

  let lastVolume = 0.6;
  function setVolume(value) {
    const v = Math.max(0, Math.min(1, value));
    audio.volume = v;
    audio.muted = v === 0;
    volume.value = String(Math.round(v * 100));
    mute.innerHTML = `<i class="fa-solid fa-${v === 0 ? "volume-xmark" : v < .5 ? "volume-low" : "volume-high"}"></i>`;
    mute.setAttribute("aria-label", v === 0 ? "Unmute" : "Mute");
    if (v > 0) lastVolume = v;
    try { localStorage.setItem("archie-volume", String(v)); } catch {}
  }
  let saved = 0.6;
  try {
    const parsed = Number(localStorage.getItem("archie-volume"));
    if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 1) saved = parsed;
  } catch {}
  setVolume(saved);
  volume.addEventListener("input", () => setVolume(Number(volume.value) / 100));
  mute.addEventListener("click", () => setVolume(audio.volume > 0 ? 0 : lastVolume));

  function enterSite() {
    if (intro.classList.contains("hide")) return;
    intro.classList.add("hide");
    bg.play().catch(() => {});
    audio.play().catch(() => {});
  }
  intro.addEventListener("click", enterSite);
  intro.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      enterSite();
    }
  });

  // If the background video is unavailable, the CSS background remains attractive.
  bg.addEventListener("error", () => { bg.style.display = "none"; });
  updatePlayButton();
})();
