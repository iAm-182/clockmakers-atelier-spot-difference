// HUD rendering: counter, clock, score, pips, markers and toasts.

import { currentLevel, remainingCount } from "./game-state.js";

const el = (id) => document.getElementById(id);

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function renderHud(state) {
  const level = currentLevel(state);
  el("counter").textContent = String(remainingCount(state));
  el("counter-sub").textContent = `${state.found.size} of ${level.differences.length} found`;
  el("clock").textContent = formatClock(state.timeLeft);
  const fill = el("timebar-fill");
  fill.style.width = `${(state.timeLeft / level.timeLimit) * 100}%`;
  fill.classList.toggle("low", state.timeLeft < 30);
  el("score").textContent = String(state.score);
  el("combo").textContent = state.combo >= 2 ? `combo x${state.combo}` : "";
  el("misses").textContent = String(state.misses);
  el("hints-left").textContent = `(${state.hintsLeft})`;
  el("btn-hint").disabled = state.hintsLeft <= 0 || state.finished;
  el("level-name").textContent = level.name;
  el("btn-pause").innerHTML = state.paused ? "Resume <kbd>P</kbd>" : "Pause <kbd>P</kbd>";
}

export function renderPips(state) {
  const pips = el("pips");
  pips.innerHTML = "";
  for (const diff of currentLevel(state).differences) {
    const pip = document.createElement("span");
    pip.className = "pip" + (state.found.has(diff.id) ? " found" : "");
    pips.appendChild(pip);
  }
}

export function addMarker(containerId, diff, index) {
  const marker = document.createElement("div");
  marker.className = "marker";
  marker.style.left = `${diff.x}px`;
  marker.style.top = `${diff.y}px`;
  marker.style.width = `${diff.r * 2}px`;
  marker.style.height = `${diff.r * 2}px`;
  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = String(index);
  marker.appendChild(tag);
  el(containerId).appendChild(marker);
}

export function clearMarkers() {
  el("markers-a").innerHTML = "";
  el("markers-b").innerHTML = "";
}

export function showHintRing(diff) {
  for (const id of ["markers-a", "markers-b"]) {
    const ring = document.createElement("div");
    ring.className = "hint-ring";
    ring.style.left = `${diff.x}px`;
    ring.style.top = `${diff.y}px`;
    ring.style.width = `${diff.r * 3.2}px`;
    ring.style.height = `${diff.r * 3.2}px`;
    el(id).appendChild(ring);
    setTimeout(() => ring.remove(), 2600);
  }
}

let toastTimer = null;
export function showToast(text, ms) {
  const toast = el("toast");
  toast.textContent = text;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, ms || 2200);
}

export function shakePanel(panelId) {
  const frame = document.querySelector(`#${panelId} .panel-frame`);
  frame.classList.remove("shake");
  void frame.offsetWidth;
  frame.classList.add("shake");
}

export function markLevelButtons(state) {
  document.querySelectorAll(".lvl-btn").forEach((btn) => {
    const idx = Number(btn.dataset.level);
    btn.classList.toggle("active", idx === state.levelIndex);
    btn.classList.toggle("done", state.completedLevels.has(idx));
  });
}
