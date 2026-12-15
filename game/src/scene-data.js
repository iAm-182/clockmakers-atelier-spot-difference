// Level definitions: each room, its time limit, and every planted difference
// with the hit zone (centre + radius, in panel pixels) a click must land in.

export const PANEL_W = 560;
export const PANEL_H = 420;

export const LEVELS = [
  {
    id: "atelier",
    name: "Level 1 — The Atelier",
    timeLimit: 180,
    differences: [
      { id: "clock-hands", x: 452, y: 96, r: 30, label: "The wall clock tells a different time" },
      { id: "cat-tail", x: 118, y: 356, r: 28, label: "The cat's tail has one stripe fewer" },
      { id: "jar-color", x: 210, y: 118, r: 22, label: "A shelf jar changed colour" },
      { id: "missing-book", x: 322, y: 168, r: 22, label: "A book vanished from the shelf" },
      { id: "window-star", x: 96, y: 74, r: 24, label: "A star is missing from the window" },
      { id: "candle-flame", x: 386, y: 252, r: 22, label: "One candle lost its flame" },
      { id: "gear-size", x: 492, y: 206, r: 26, label: "A wall gear grew larger" },
      { id: "mug-color", x: 268, y: 262, r: 20, label: "The workbench mug changed colour" },
    ],
  },
  {
    id: "market",
    name: "Level 2 — Night Market",
    timeLimit: 210,
    differences: [
      { id: "lantern-glow", x: 84, y: 92, r: 24, label: "A lantern went dark" },
      { id: "awning-stripe", x: 300, y: 66, r: 26, label: "The awning lost a stripe" },
      { id: "apple-count", x: 150, y: 238, r: 24, label: "One apple is missing from the crate" },
      { id: "sign-letter", x: 452, y: 140, r: 24, label: "The shop sign spells differently" },
      { id: "cat-eyes", x: 478, y: 330, r: 22, label: "The market cat closed its eyes" },
      { id: "bottle-label", x: 372, y: 232, r: 20, label: "A bottle label changed colour" },
      { id: "moon-phase", x: 500, y: 54, r: 24, label: "The moon changed phase" },
      { id: "stool-legs", x: 232, y: 322, r: 22, label: "The stool lost a leg" },
      { id: "fish-count", x: 96, y: 318, r: 24, label: "One fish is missing from the tray" },
      { id: "flag-color", x: 208, y: 118, r: 20, label: "A bunting flag changed colour" },
    ],
  },
  {
    id: "glasshouse",
    name: "Level 3 — The Glasshouse",
    timeLimit: 240,
    differences: [
      { id: "flower-color", x: 120, y: 300, r: 22, label: "A flower changed colour" },
      { id: "butterfly", x: 430, y: 120, r: 22, label: "A butterfly vanished" },
      { id: "pot-crack", x: 250, y: 330, r: 20, label: "A plant pot cracked" },
      { id: "leaf-count", x: 330, y: 210, r: 24, label: "The fern lost a frond" },
      { id: "watering-can", x: 470, y: 322, r: 22, label: "The watering can flipped direction" },
      { id: "bird", x: 180, y: 96, r: 22, label: "A bird left the branch" },
      { id: "sun-ray", x: 500, y: 60, r: 24, label: "The sun lost a ray" },
      { id: "mushroom", x: 70, y: 356, r: 20, label: "A mushroom grew taller" },
      { id: "vine-flower", x: 60, y: 150, r: 20, label: "The vine lost a flower" },
      { id: "snail", x: 390, y: 356, r: 20, label: "The snail moved along the path" },
      { id: "glass-pane", x: 300, y: 80, r: 22, label: "A roof pane changed tint" },
      { id: "seedling", x: 190, y: 262, r: 20, label: "A seedling sprouted an extra leaf" },
    ],
  },
  {
    id: "lighthouse",
    name: "Level 4 — Lighthouse Keeper's Room",
    timeLimit: 270,
    differences: [
      { id: "lamp-beam", x: 470, y: 70, r: 26, label: "The lamp beam points the other way" },
      { id: "ship-sail", x: 120, y: 150, r: 24, label: "The ship lost a sail" },
      { id: "map-island", x: 404, y: 132, r: 22, label: "An island vanished from the chart" },
      { id: "rope-coil", x: 90, y: 330, r: 22, label: "The rope coil lost a loop" },
      { id: "gull-count", x: 408, y: 64, r: 24, label: "One gull is missing" },
      { id: "kettle", x: 330, y: 262, r: 20, label: "The kettle lost its steam" },
      { id: "boot-pair", x: 200, y: 350, r: 22, label: "A boot turned around" },
      { id: "porthole", x: 500, y: 180, r: 20, label: "The porthole shows a different sea" },
      { id: "book-spine", x: 160, y: 240, r: 20, label: "A book spine changed colour" },
      { id: "wave-crest", x: 150, y: 240, r: 26, label: "A wave crest changed shape" },
      { id: "lantern-handle", x: 430, y: 300, r: 20, label: "The lantern handle flipped up" },
      { id: "compass", x: 370, y: 150, r: 20, label: "The compass needle turned" },
      { id: "star-count", x: 60, y: 60, r: 22, label: "A star is missing over the sea" },
      { id: "cat-collar", x: 480, y: 356, r: 20, label: "The keeper's cat lost its bell" },
    ],
  },
];
