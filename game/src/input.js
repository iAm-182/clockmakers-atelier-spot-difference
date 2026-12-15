// Input: mouse clicks on either panel, a magnifier lens, and a keyboard reticle.

import { PANEL_W, PANEL_H } from "./scene-data.js";

export function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachPanelClick(canvas, onMark) {
  canvas.addEventListener("click", (event) => {
    const p = panelPoint(event, canvas);
    onMark(p.x, p.y);
  });
}

export function attachLens(canvas, lensCanvas, stageEl) {
  const lensCtx = lensCanvas.getContext("2d");
  canvas.addEventListener("mousemove", (event) => {
    const p = panelPoint(event, canvas);
    const zoom = 2.2;
    const view = 150 / zoom;
    lensCtx.imageSmoothingEnabled = false;
    lensCtx.clearRect(0, 0, 150, 150);
    lensCtx.drawImage(canvas, p.x - view / 2, p.y - view / 2, view, view, 0, 0, 150, 150);
    const stageRect = stageEl.getBoundingClientRect();
    lensCanvas.style.left = `${event.clientX - stageRect.left + 18}px`;
    lensCanvas.style.top = `${event.clientY - stageRect.top - 170}px`;
    lensCanvas.hidden = false;
  });
  canvas.addEventListener("mouseleave", () => { lensCanvas.hidden = true; });
}

export function createReticle() {
  return { panel: "a", x: PANEL_W / 2, y: PANEL_H / 2, visible: false };
}

export function moveReticle(reticle, dx, dy) {
  reticle.x = Math.min(PANEL_W - 4, Math.max(4, reticle.x + dx));
  reticle.y = Math.min(PANEL_H - 4, Math.max(4, reticle.y + dy));
  reticle.visible = true;
}

export function renderReticle(reticle) {
  for (const side of ["a", "b"]) {
    const node = document.getElementById(`reticle-${side}`);
    const show = reticle.visible && reticle.panel === side;
    node.hidden = !show;
    if (show) {
      node.style.left = `${reticle.x}px`;
      node.style.top = `${reticle.y}px`;
    }
  }
}
