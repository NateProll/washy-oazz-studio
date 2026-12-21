// Washy Oazz live preview: render a moving sample before export.
(() => {
  function preview() {
    const canvas = document.getElementById("videoCanvas");
    if (!canvas || typeof window.drawHorrorFrame !== "function") return;
    if (document.getElementById("renderVideoBtn")?.disabled) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const title = document.getElementById("episodeTitle")?.value || "WASHY OAZZ";
    const text = document.getElementById("story")?.value?.trim().split(/\n\s*\n/)[0] || "Signál byl obnoven. Zůstaňte na příjmu.";
    const seconds = Number(document.getElementById("sceneSeconds")?.value) || 4;
    const scene = { text, visual: "Ukázkový animovaný záběr" };
    canvas.width = 360;
    canvas.height = 640;
    window.drawHorrorFrame(ctx, 360, 640, scene, 0, 1, (performance.now() / 1000) % seconds, seconds);
    const label = document.getElementById("previewLabel");
    if (label) label.textContent = title;
  }
  window.addEventListener("load", () => {
    preview();
    document.getElementById("buildScenesBtn")?.addEventListener("click", () => setTimeout(preview, 0));
    document.getElementById("episodeTitle")?.addEventListener("input", preview);
    document.getElementById("story")?.addEventListener("input", preview);
    document.getElementById("videoRatio")?.addEventListener("change", preview);
    setInterval(preview, 180);
  }, { once: true });
})();