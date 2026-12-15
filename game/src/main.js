// Boot and game flow: wires state, painting, input, HUD and the clock together.

import { LEVELS } from "./scene-data.js";
import { paintScene } from "./scene-painter.js";
import {
  createState, startLevel, currentLevel, hitTest, registerFind, registerMiss,
  useHint, tickClock, levelCleared, timeExpired, finishLevel,
} from "./game-state.js";
import {
  renderHud, renderPips, addMarker, clearMarkers, showHintRing, showToast,
  shakePanel, markLevelButtons, formatClock,
} from "./hud.js";
import { attachPanelClick, attachLens, createReticle, moveReticle, renderReticle } from "./input.js";
import { playFind, playMiss, playHint, playWin, playLose } from "./sound.js";
import { applyShotParams } from "./shots.js";

const state = createState();
const reticle = createReticle();
const canvasA = document.getElementById("canvas-a");
const canvasB = document.getElementById("canvas-b");
const lens = document.getElementById("lens");
const stage = document.getElementById("stage");
let findOrder = 0;

function paintBoth() {
  paintScene(canvasA.getContext("2d"), currentLevel(state).id, "A");
  paintScene(canvasB.getContext("2d"), currentLevel(state).id, "B");
}

function refresh() {
  renderHud(state);
  renderPips(state);
  markLevelButtons(state);
  renderReticle(reticle);
}

function markFound(diff) {
  findOrder += 1;
  addMarker("markers-a", diff, findOrder);
  addMarker("markers-b", diff, findOrder);
}

function beginLevel(index) {
  startLevel(state, index);
  findOrder = 0;
  clearMarkers();
  paintBoth();
  refresh();
  document.getElementById("overlay").hidden = true;
  showToast(`${currentLevel(state).name} — find ${currentLevel(state).differences.length} differences!`);
}

function endLevel(won) {
  finishLevel(state);
  refresh();
  const overlay = document.getElementById("overlay");
  const title = document.getElementById("overlay-title");
  const body = document.getElementById("overlay-body");
  const nextBtn = document.getElementById("btn-next");
  if (won) {
    playWin();
    title.textContent = "Room cleared!";
    body.textContent = `Every difference found with ${formatClock(state.timeLeft)} to spare. ` +
      `Score ${state.score} (time bonus included), ${state.misses} misses. ` +
      (state.levelIndex < LEVELS.length - 1 ? "The next room hides more, and subtler, changes." : "That was the last room — sharp eyes!");
    nextBtn.textContent = state.levelIndex < LEVELS.length - 1 ? "Next room" : "Back to room 1";
  } else {
    playLose();
    title.textContent = "Time's up!";
    body.textContent = `${state.found.size} of ${currentLevel(state).differences.length} differences found. ` +
      `The unfound ones are still hiding in the twin picture — try again with the lens.`;
    nextBtn.textContent = "Try again";
  }
  overlay.hidden = false;
}

function attemptMark(x, y, panelSide) {
  if (!state.running || state.paused || state.finished) return;
  const diff = hitTest(state, x, y);
  if (diff) {
    const points = registerFind(state, diff);
    markFound(diff);
    playFind(state.combo);
    showToast(`Found: ${diff.label} (+${points})`);
    refresh();
    if (levelCleared(state)) endLevel(true);
  } else {
    registerMiss(state);
    playMiss();
    shakePanel(panelSide === "b" ? "panel-b" : "panel-a");
    showToast("Not a difference — 10 seconds lost.");
    refresh();
    if (timeExpired(state)) endLevel(false);
  }
}

function requestHint() {
  if (!state.running || state.paused || state.finished) return;
  const diff = useHint(state);
  if (!diff) { showToast("No hints left in this room."); return; }
  playHint();
  showHintRing(diff);
  showToast("Hint: look inside the golden ring. (−50)");
  refresh();
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  showToast(state.paused ? "Paused. Press P to resume." : "Back to the hunt!");
  refresh();
}

attachPanelClick(canvasA, (x, y) => attemptMark(x, y, "a"));
attachPanelClick(canvasB, (x, y) => attemptMark(x, y, "b"));
attachLens(canvasA, lens, stage);
attachLens(canvasB, lens, stage);

document.getElementById("btn-hint").addEventListener("click", requestHint);
document.getElementById("btn-pause").addEventListener("click", togglePause);
document.getElementById("btn-restart").addEventListener("click", () => beginLevel(state.levelIndex));
document.getElementById("btn-replay").addEventListener("click", () => beginLevel(state.levelIndex));
document.getElementById("btn-next").addEventListener("click", () => {
  if (levelCleared(state)) beginLevel((state.levelIndex + 1) % LEVELS.length);
  else beginLevel(state.levelIndex);
});
document.querySelectorAll(".lvl-btn").forEach((btn) => {
  btn.addEventListener("click", () => beginLevel(Number(btn.dataset.level)));
});

document.addEventListener("keydown", (event) => {
  const step = event.shiftKey ? 4 : 14;
  if (event.key === "ArrowLeft") { moveReticle(reticle, -step, 0); refresh(); event.preventDefault(); }
  else if (event.key === "ArrowRight") { moveReticle(reticle, step, 0); refresh(); event.preventDefault(); }
  else if (event.key === "ArrowUp") { moveReticle(reticle, 0, -step); refresh(); event.preventDefault(); }
  else if (event.key === "ArrowDown") { moveReticle(reticle, 0, step); refresh(); event.preventDefault(); }
  else if (event.key === "Tab") { reticle.panel = reticle.panel === "a" ? "b" : "a"; reticle.visible = true; refresh(); event.preventDefault(); }
  else if (event.key === "Enter" || event.key === " ") { attemptMark(reticle.x, reticle.y, reticle.panel); event.preventDefault(); }
  else if (event.key === "h" || event.key === "H") requestHint();
  else if (event.key === "p" || event.key === "P") togglePause();
  else if (event.key === "r" || event.key === "R") beginLevel(state.levelIndex);
});

let lastStamp = performance.now();
function loop(stamp) {
  const delta = (stamp - lastStamp) / 1000;
  lastStamp = stamp;
  if (state.running && !state.finished) {
    tickClock(state, delta);
    renderHud(state);
    if (timeExpired(state)) endLevel(false);
  }
  requestAnimationFrame(loop);
}

const staged = applyShotParams(state, () => { paintBoth(); refresh(); }, (diff, n) => {
  findOrder = n;
  addMarker("markers-a", diff, n);
  addMarker("markers-b", diff, n);
});
if (!staged) beginLevel(0);
else { paintBoth(); refresh(); }
requestAnimationFrame(loop);
