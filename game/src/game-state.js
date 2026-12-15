// Game state: the current room, what has been found, the clock and the score.

import { LEVELS } from "./scene-data.js";

export const MISS_PENALTY_SECONDS = 10;
export const HINTS_PER_LEVEL = 3;

export function createState() {
  return {
    levelIndex: 0,
    found: new Set(),
    misses: 0,
    score: 0,
    combo: 0,
    hintsLeft: HINTS_PER_LEVEL,
    timeLeft: LEVELS[0].timeLimit,
    running: false,
    paused: false,
    finished: false,
    completedLevels: new Set(),
    totalScore: 0,
  };
}

export function currentLevel(state) {
  return LEVELS[state.levelIndex];
}

export function remainingCount(state) {
  return currentLevel(state).differences.length - state.found.size;
}

export function startLevel(state, levelIndex) {
  state.levelIndex = levelIndex;
  state.found = new Set();
  state.misses = 0;
  state.score = 0;
  state.combo = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.timeLeft = currentLevel(state).timeLimit;
  state.running = true;
  state.paused = false;
  state.finished = false;
}

// Returns the difference hit at (x, y), or null for a miss.
export function hitTest(state, x, y) {
  for (const diff of currentLevel(state).differences) {
    if (state.found.has(diff.id)) continue;
    const dx = x - diff.x;
    const dy = y - diff.y;
    if (dx * dx + dy * dy <= diff.r * diff.r) return diff;
  }
  return null;
}

export function registerFind(state, diff) {
  state.found.add(diff.id);
  state.combo += 1;
  const points = 100 + (state.combo - 1) * 25;
  state.score += points;
  return points;
}

export function registerMiss(state) {
  state.misses += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SECONDS);
  state.score = Math.max(0, state.score - 30);
}

export function useHint(state) {
  if (state.hintsLeft <= 0) return null;
  const unfound = currentLevel(state).differences.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return null;
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 50);
  return unfound[Math.floor(Math.random() * unfound.length)];
}

export function tickClock(state, deltaSeconds) {
  if (!state.running || state.paused || state.finished) return;
  state.timeLeft = Math.max(0, state.timeLeft - deltaSeconds);
}

export function levelCleared(state) {
  return remainingCount(state) === 0;
}

export function timeExpired(state) {
  return state.timeLeft <= 0 && !levelCleared(state);
}

export function finishLevel(state) {
  state.finished = true;
  state.running = false;
  if (levelCleared(state)) {
    state.score += Math.round(state.timeLeft) * 5;
    state.completedLevels.add(state.levelIndex);
  }
  state.totalScore += state.score;
}
