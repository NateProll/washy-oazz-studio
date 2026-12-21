// Washy Oazz live preview: stable canvas, smooth time-based animation.
(() => {
  let lastFrame = 0;
  let raf = 0;
  function preview(now = performance.now()) {
    const canvas = document.getElementById("videoCanvas");
    if (!canvas || typeof window.drawHorrorFrame !== "function") {
      raf = requestAnimationFrame(preview);
      return;
    }
    if (document.getElementById("renderVideoBtn")?.disabled) {
      raf = requestAnimationFrame(preview);
      return;
    }
    // Render at up to 30 fps. Do not reset canvas dimensions every frame:
    // assigning width/height clears the canvas and causes visible flicker.
    if (now - lastFrame >= 1000 / 30) {
      lastFrame = now;
      const wide = document.getElementById("videoRatio")?.value === "wide";
      const w = wide ? 480 : 360;
      const h = wide ? 270 : 640;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const title = document.getElementById("episodeTitle")?.value || "WASHY OAZZ";
        const text = document.getElementById("story")?.value?.trim().split(/\n\s*\n/)[0] || "Signál byl obnoven. Zůstaňte na příjmu.";
        const seconds = Number(document.getElementById("sceneSeconds")?.value) || 4;
        const scene = { text, visual: "Ukázkový animovaný záběr" };
        const elapsed = (now / 1000) % seconds;
        window.drawHorrorFrame(ctx, w, h, scene, 0, 1, elapsed, seconds);
        const label = document.getElementById("previewLabel");
        if (label) label.textContent = title;
      }
    }
    raf = requestAnimationFrame(preview);
  }
  window.addEventListener("load", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(preview);
  }, { once: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { lastFrame = 0; raf = requestAnimationFrame(preview); }
  });
})();