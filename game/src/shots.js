// Screenshot staging: ?shot=play&level=2&found=5&time=95 puts the game into
// a mid-play state so the maker's screenshots show real gameplay.

import { LEVELS } from "./scene-data.js";
import { startLevel, registerFind } from "./game-state.js";

export function applyShotParams(state, redraw, onFind) {
  const params = new URLSearchParams(location.search);
  if (!params.has("shot")) return false;
  const level = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get("level") || 0)));
  startLevel(state, level);
  const foundCount = Number(params.get("found") || 0);
  const diffs = LEVELS[level].differences;
  for (let i = 0; i < Math.min(foundCount, diffs.length); i++) {
    registerFind(state, diffs[i]);
    onFind(diffs[i], i + 1);
  }
  if (params.has("time")) state.timeLeft = Number(params.get("time"));
  if (params.has("misses")) state.misses = Number(params.get("misses"));
  if (params.get("shot") === "win") {
    state.completedLevels.add(level);
  }
  redraw();
  return true;
}
