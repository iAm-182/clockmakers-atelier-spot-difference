// Procedural scene painting: every room is drawn from shapes, twice —
// once as the original, once with the level's differences applied.

import { PANEL_W, PANEL_H } from "./scene-data.js";

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}
function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width || 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function star(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}
function gear(ctx, x, y, r, teeth, fill) {
  ctx.fillStyle = fill;
  for (let i = 0; i < teeth; i++) {
    const a = (Math.PI * 2 * i) / teeth;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillRect(r - 4, -4, 9, 8);
    ctx.restore();
  }
  circle(ctx, x, y, r, fill);
  circle(ctx, x, y, r * 0.38, "#3a2a18");
}
function drawCat(ctx, x, y, opts) {
  const body = opts.body || "#e8933a";
  ellipse(ctx, x, y, 34, 20, body);
  circle(ctx, x - 30, y - 12, 15, body);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(x - 42, y - 22); ctx.lineTo(x - 38, y - 34); ctx.lineTo(x - 30, y - 24);
  ctx.moveTo(x - 24, y - 24); ctx.lineTo(x - 18, y - 34); ctx.lineTo(x - 16, y - 22);
  ctx.fill();
  if (opts.eyesClosed) {
    line(ctx, x - 38, y - 13, x - 32, y - 13, "#2b2118", 2);
    line(ctx, x - 28, y - 13, x - 22, y - 13, "#2b2118", 2);
  } else {
    circle(ctx, x - 35, y - 13, 2.4, "#2b2118");
    circle(ctx, x - 25, y - 13, 2.4, "#2b2118");
  }
  ctx.strokeStyle = body;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 30, y - 4);
  ctx.quadraticCurveTo(x + 52, y - 26, x + 44, y - 40);
  ctx.stroke();
  ctx.strokeStyle = "#b96a1e";
  ctx.lineWidth = 4;
  const stripes = opts.tailStripes ?? 3;
  for (let i = 0; i < stripes; i++) {
    const t = 0.25 + i * 0.22;
    const sx = x + 30 + 20 * t;
    const sy = y - 4 - 30 * t;
    line(ctx, sx - 4, sy, sx + 4, sy - 3, "#b96a1e", 4);
  }
  if (opts.bell) circle(ctx, x - 30, y + 2, 4, "#e8b84b");
}

function paintAtelier(ctx, alt) {
  rect(ctx, 0, 0, PANEL_W, 300, "#e8d5ae");
  rect(ctx, 0, 300, PANEL_W, 120, "#8a5f36");
  for (let i = 0; i < 8; i++) line(ctx, i * 72, 300, i * 72 - 30, 420, "#75502c", 3);
  // window with night sky
  rect(ctx, 40, 30, 130, 130, "#5b3c22");
  rect(ctx, 48, 38, 114, 114, "#1d2a4a");
  circle(ctx, 132, 66, 16, "#f4e9c8");
  star(ctx, 72, 58, 6, "#ffe9a3");
  star(ctx, 96, 96, 5, "#ffe9a3");
  if (!alt("window-star")) star(ctx, 96, 74, 7, "#fff3b0");
  star(ctx, 66, 122, 5, "#ffe9a3");
  star(ctx, 140, 118, 5, "#ffe9a3");
  line(ctx, 105, 38, 105, 152, "#5b3c22", 5);
  line(ctx, 48, 95, 162, 95, "#5b3c22", 5);
  rect(ctx, 34, 160, 142, 8, "#7a5230");
  // hanging lamp
  line(ctx, 280, 0, 280, 34, "#3a2a18", 3);
  ctx.fillStyle = "#2f6f6a";
  ctx.beginPath(); ctx.moveTo(252, 62); ctx.lineTo(308, 62); ctx.lineTo(292, 34); ctx.lineTo(268, 34); ctx.closePath(); ctx.fill();
  circle(ctx, 280, 66, 8, "#ffe9a3");
  // shelves with jars and books
  rect(ctx, 190, 132, 200, 8, "#7a5230");
  rect(ctx, 190, 182, 200, 8, "#7a5230");
  const jarCols = ["#c0392b", "#2f6f6a", "#e8b84b"];
  for (let i = 0; i < 3; i++) {
    const jx = 206 + i * 34;
    const col = i === 0 && alt("jar-color") ? "#7d4fa6" : jarCols[i];
    rect(ctx, jx, 106, 20, 26, col);
    rect(ctx, jx + 3, 100, 14, 7, "#5b3c22");
  }
  for (let i = 0; i < 4; i++) {
    const bx = 300 + i * 20;
    if (i === 1 && alt("missing-book")) continue;
    rect(ctx, bx, 140, 15, 42, ["#8e44ad", "#2471a3", "#b03a2e", "#1e8449"][i]);
    rect(ctx, bx + 3, 146, 9, 4, "#f4e9c8");
  }
  rect(ctx, 196, 196, 26, 34, "#a67c52");
  circle(ctx, 209, 206, 6, "#e8b84b");
  // wall clock
  circle(ctx, 452, 96, 40, "#5b3c22");
  circle(ctx, 452, 96, 33, "#fdf6e0");
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    line(ctx, 452 + Math.cos(a) * 27, 96 + Math.sin(a) * 27, 452 + Math.cos(a) * 31, 96 + Math.sin(a) * 31, "#5b3c22", 2);
  }
  const hourA = alt("clock-hands") ? -0.4 : -2.2;
  const minA = alt("clock-hands") ? 2.6 : 0.6;
  line(ctx, 452, 96, 452 + Math.cos(hourA) * 17, 96 + Math.sin(hourA) * 17, "#2b2118", 4);
  line(ctx, 452, 96, 452 + Math.cos(minA) * 25, 96 + Math.sin(minA) * 25, "#2b2118", 3);
  circle(ctx, 452, 96, 3.5, "#c0392b");
  // wall gears
  gear(ctx, 492, 206, alt("gear-size") ? 30 : 20, 9, "#c9973f");
  gear(ctx, 452, 238, 14, 8, "#a67c52");
  gear(ctx, 518, 262, 12, 8, "#8a6d45");
  // workbench
  rect(ctx, 170, 282, 300, 14, "#7a5230");
  rect(ctx, 186, 296, 14, 60, "#5b3c22");
  rect(ctx, 440, 296, 14, 60, "#5b3c22");
  rect(ctx, 200, 262, 70, 20, "#3a2a18");
  circle(ctx, 216, 272, 7, "#c9973f");
  circle(ctx, 238, 272, 5, "#e8b84b");
  rect(ctx, 252, 268, 14, 8, "#b03a2e");
  const mugCol = alt("mug-color") ? "#2471a3" : "#c0392b";
  rect(ctx, 260, 254, 17, 22, mugCol);
  ctx.strokeStyle = mugCol; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(281, 265, 6, -1.2, 1.2); ctx.stroke();
  // candles
  for (let i = 0; i < 3; i++) {
    const cx = 372 + i * 15;
    rect(ctx, cx, 254, 9, 28, "#f4e9c8");
    if (!(i === 1 && alt("candle-flame"))) ellipse(ctx, cx + 4.5, 246, 4, 8, "#ffb347");
  }
  // rug + cat
  ellipse(ctx, 120, 378, 95, 26, "#a63d40");
  ellipse(ctx, 120, 378, 70, 18, "#c85a5e");
  drawCat(ctx, 100, 362, { tailStripes: alt("cat-tail") ? 2 : 3 });
  // plant + frames
  rect(ctx, 500, 330, 30, 26, "#b03a2e");
  for (let i = 0; i < 5; i++) line(ctx, 515, 330, 496 + i * 10, 306 - (i % 2) * 8, "#1e8449", 4);
  rect(ctx, 40, 196, 54, 66, "#5b3c22");
  rect(ctx, 46, 202, 42, 54, "#fdf6e0");
  circle(ctx, 67, 224, 11, "#e8b84b");
  line(ctx, 46, 256, 67, 236, "#2f6f6a", 3);
  line(ctx, 67, 236, 88, 256, "#2f6f6a", 3);
}

function paintMarket(ctx, alt) {
  rect(ctx, 0, 0, PANEL_W, 300, "#232a4d");
  rect(ctx, 0, 300, PANEL_W, 120, "#4a3a5e");
  star(ctx, 60, 40, 5, "#ffe9a3"); star(ctx, 160, 26, 4, "#ffe9a3"); star(ctx, 330, 36, 5, "#ffe9a3");
  // moon
  if (alt("moon-phase")) {
    circle(ctx, 500, 54, 20, "#f4e9c8");
    circle(ctx, 512, 48, 17, "#232a4d");
  } else {
    circle(ctx, 500, 54, 20, "#f4e9c8");
    circle(ctx, 492, 48, 4, "#ddd0a8"); circle(ctx, 506, 62, 3, "#ddd0a8");
  }
  // awning
  const stripes = alt("awning-stripe") ? 6 : 7;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 ? "#c0392b" : "#f4e9c8";
    ctx.beginPath();
    ctx.moveTo(170 + i * 38, 44); ctx.lineTo(208 + i * 38, 44); ctx.lineTo(216 + i * 38, 88); ctx.lineTo(178 + i * 38, 88);
    ctx.closePath(); ctx.fill();
  }
  // bunting
  line(ctx, 30, 96, 250, 130, "#f4e9c8", 2);
  const flagCols = ["#e8b84b", "#2f6f6a", "#c0392b", "#8e44ad", "#2471a3"];
  for (let i = 0; i < 5; i++) {
    const fx = 60 + i * 40, fy = 104 + i * 5;
    const col = i === 3 && alt("flag-color") ? "#e67e22" : flagCols[i];
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 22, fy + 3); ctx.lineTo(fx + 11, fy + 20); ctx.closePath(); ctx.fill();
  }
  // lanterns
  for (let i = 0; i < 3; i++) {
    const lx = 84 + i * 30;
    line(ctx, lx, 40, lx, 76, "#f4e9c8", 2);
    const lit = !(i === 0 && alt("lantern-glow"));
    ellipse(ctx, lx, 92, 13, 16, lit ? "#ffb347" : "#6e5a4a");
    rect(ctx, lx - 8, 74, 16, 5, "#c0392b");
    rect(ctx, lx - 8, 106, 16, 5, "#c0392b");
  }
  // sign
  rect(ctx, 404, 118, 96, 44, "#5b3c22");
  rect(ctx, 410, 124, 84, 32, "#f4e9c8");
  ctx.fillStyle = "#2b2118"; ctx.font = "bold 15px Georgia"; ctx.textAlign = "center";
  ctx.fillText(alt("sign-letter") ? "TEA & PIE" : "TEA & PIES", 452, 147);
  // stall counter
  rect(ctx, 120, 262, 330, 14, "#7a5230");
  rect(ctx, 140, 276, 16, 60, "#5b3c22");
  rect(ctx, 414, 276, 16, 60, "#5b3c22");
  // apple crate
  rect(ctx, 116, 232, 68, 30, "#a67c52");
  const apples = alt("apple-count") ? 4 : 5;
  for (let i = 0; i < apples; i++) {
    circle(ctx, 128 + (i % 3) * 20, 228 - Math.floor(i / 3) * 13, 8, "#c0392b");
    line(ctx, 128 + (i % 3) * 20, 220 - Math.floor(i / 3) * 13, 130 + (i % 3) * 20, 214 - Math.floor(i / 3) * 13, "#1e8449", 2);
  }
  // bottles
  for (let i = 0; i < 3; i++) {
    const bx = 330 + i * 30;
    rect(ctx, bx, 222, 16, 40, "#1e6f5c");
    rect(ctx, bx + 5, 210, 6, 14, "#1e6f5c");
    rect(ctx, bx + 2, 234, 12, 14, i === 1 && alt("bottle-label") ? "#8e44ad" : "#e8b84b");
  }
  // fish tray
  rect(ctx, 56, 316, 84, 16, "#8a6d45");
  const fish = alt("fish-count") ? 2 : 3;
  for (let i = 0; i < fish; i++) {
    const fx = 72 + i * 26;
    ellipse(ctx, fx, 316, 12, 5, "#7fb3d5");
    ctx.fillStyle = "#7fb3d5";
    ctx.beginPath(); ctx.moveTo(fx + 10, 316); ctx.lineTo(fx + 19, 310); ctx.lineTo(fx + 19, 322); ctx.closePath(); ctx.fill();
    circle(ctx, fx - 6, 315, 1.6, "#1d2a4a");
  }
  // stool
  ellipse(ctx, 232, 316, 24, 7, "#a67c52");
  line(ctx, 216, 322, 212, 352, "#7a5230", 5);
  if (!alt("stool-legs")) line(ctx, 232, 323, 232, 354, "#7a5230", 5);
  line(ctx, 248, 322, 252, 352, "#7a5230", 5);
  drawCat(ctx, 470, 338, { body: "#5d6d7e", eyesClosed: alt("cat-eyes") });
  rect(ctx, 250, 330, 60, 40, "#6e4a2f");
  rect(ctx, 258, 338, 44, 8, "#e8b84b");
}

function paintGlasshouse(ctx, alt) {
  rect(ctx, 0, 0, PANEL_W, 300, "#bfe3d0");
  rect(ctx, 0, 300, PANEL_W, 120, "#7a9e6e");
  // glass roof panes
  for (let i = 0; i < 4; i++) {
    const px = 60 + i * 120;
    rect(ctx, px, 30, 110, 90, i === 2 && alt("glass-pane") ? "#a9cce3" : "#dff3ea");
    ctx.strokeStyle = "#4a7a5e"; ctx.lineWidth = 3; ctx.strokeRect(px, 30, 110, 90);
  }
  // sun shining through the last pane
  circle(ctx, 500, 60, 22, "#f7dc6f");
  const rays = alt("sun-ray") ? 7 : 8;
  for (let i = 0; i < rays; i++) {
    const a = (Math.PI * 2 * i) / 8;
    line(ctx, 500 + Math.cos(a) * 27, 60 + Math.sin(a) * 27, 500 + Math.cos(a) * 38, 60 + Math.sin(a) * 38, "#f0b429", 4);
  }
  // branch + bird
  line(ctx, 110, 110, 260, 88, "#6e4a2f", 7);
  if (!alt("bird")) {
    ellipse(ctx, 180, 92, 14, 9, "#2471a3");
    circle(ctx, 192, 84, 7, "#2471a3");
    ctx.fillStyle = "#e8b84b";
    ctx.beginPath(); ctx.moveTo(199, 84); ctx.lineTo(207, 87); ctx.lineTo(199, 90); ctx.closePath(); ctx.fill();
    ellipse(ctx, 176, 92, 8, 5, "#1a5276");
  }
  // vine with flowers
  ctx.strokeStyle = "#1e8449"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(50, 260); ctx.quadraticCurveTo(40, 180, 62, 120); ctx.stroke();
  circle(ctx, 52, 210, 6, "#e84393");
  if (!alt("vine-flower")) circle(ctx, 60, 150, 7, "#e84393");
  circle(ctx, 56, 176, 5, "#fd79a8");
  // butterfly
  if (!alt("butterfly")) {
    ellipse(ctx, 422, 114, 10, 7, "#8e44ad");
    ellipse(ctx, 440, 114, 10, 7, "#8e44ad");
    ellipse(ctx, 422, 126, 8, 6, "#a569bd");
    ellipse(ctx, 440, 126, 8, 6, "#a569bd");
    line(ctx, 431, 108, 431, 130, "#2b2118", 3);
  }
  // fern
  const fronds = alt("leaf-count") ? 5 : 6;
  for (let i = 0; i < fronds; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.35;
    line(ctx, 330, 260, 330 + Math.cos(a) * 58, 260 + Math.sin(a) * 58, "#1e8449", 5);
    circle(ctx, 330 + Math.cos(a) * 58, 260 + Math.sin(a) * 58, 5, "#27ae60");
  }
  rect(ctx, 312, 260, 36, 30, "#b03a2e");
  // flower bed
  for (let i = 0; i < 4; i++) {
    const fx = 92 + i * 20;
    line(ctx, fx, 330, fx, 306, "#1e8449", 3);
    const col = i === 1 && alt("flower-color") ? "#2471a3" : "#e84393";
    for (let p = 0; p < 5; p++) {
      const a = (Math.PI * 2 * p) / 5;
      circle(ctx, fx + Math.cos(a) * 6, 300 + Math.sin(a) * 6, 5, col);
    }
    circle(ctx, fx, 300, 4, "#f7dc6f");
  }
  // cracked pot
  rect(ctx, 232, 316, 38, 30, "#ca6f1e");
  rect(ctx, 228, 310, 46, 9, "#a85a14");
  line(ctx, 251, 310, 251, 292, "#1e8449", 4);
  circle(ctx, 251, 288, 7, "#27ae60");
  if (alt("pot-crack")) {
    line(ctx, 244, 322, 252, 332, "#5b3c22", 2);
    line(ctx, 252, 332, 246, 342, "#5b3c22", 2);
  }
  // seedling
  rect(ctx, 176, 268, 30, 22, "#7a5230");
  line(ctx, 191, 268, 191, 252, "#1e8449", 3);
  ellipse(ctx, 184, 250, 7, 4, "#27ae60");
  ellipse(ctx, 198, 250, 7, 4, "#27ae60");
  if (alt("seedling")) ellipse(ctx, 191, 242, 6, 4, "#2ecc71");
  // mushroom
  const mh = alt("mushroom") ? 34 : 22;
  rect(ctx, 66, 380 - mh, 9, mh, "#f4e9c8");
  ctx.fillStyle = "#c0392b";
  ctx.beginPath(); ctx.arc(70, 380 - mh, 15, Math.PI, 0); ctx.fill();
  circle(ctx, 64, 374 - mh, 3, "#fff"); circle(ctx, 76, 370 - mh, 2.4, "#fff");
  // watering can
  const flip = alt("watering-can");
  ctx.save();
  ctx.translate(470, 322);
  if (flip) ctx.scale(-1, 1);
  rect(ctx, -18, -8, 36, 26, "#2f6f6a");
  line(ctx, -18, 2, -34, -8, "#2f6f6a", 6);
  circle(ctx, -36, -9, 5, "#245550");
  ctx.strokeStyle = "#2f6f6a"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(20, 4, 9, -1.2, 1.2); ctx.stroke();
  ctx.restore();
  // snail on path
  const snailX = alt("snail") ? 408 : 390;
  ellipse(ctx, snailX, 362, 16, 7, "#f0c987");
  circle(ctx, snailX - 6, 354, 9, "#ca6f1e");
  circle(ctx, snailX - 6, 354, 4.5, "#e8b84b");
  line(ctx, snailX + 12, 358, snailX + 18, 348, "#f0c987", 3);
  // stone path
  ellipse(ctx, 300, 386, 34, 10, "#bdc3c7");
  ellipse(ctx, 360, 398, 40, 11, "#aab3b8");
  ellipse(ctx, 440, 390, 34, 10, "#bdc3c7");
}

function paintLighthouse(ctx, alt) {
  rect(ctx, 0, 0, 300, 420, "#1d2a4a");
  rect(ctx, 300, 0, 260, 420, "#e8d5ae");
  rect(ctx, 0, 210, 300, 210, "#2471a3");
  // stars over sea
  star(ctx, 40, 40, 5, "#ffe9a3");
  if (!alt("star-count")) star(ctx, 60, 60, 6, "#fff3b0");
  star(ctx, 110, 34, 4, "#ffe9a3"); star(ctx, 200, 50, 5, "#ffe9a3"); star(ctx, 250, 90, 4, "#ffe9a3");
  circle(ctx, 268, 44, 14, "#f4e9c8");
  // gulls
  const gulls = alt("gull-count") ? 2 : 3;
  for (let i = 0; i < gulls; i++) {
    const gx = 340 + i * 34, gy = 54 + (i % 2) * 10;
    ctx.strokeStyle = "#f4e9c8"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx - 8, gy, 8, 3.4, 5.8); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 8, gy, 8, 3.4, 5.8); ctx.stroke();
  }
  // lighthouse lamp + beam (drawn on room side top)
  rect(ctx, 452, 40, 36, 44, "#5b3c22");
  circle(ctx, 470, 62, 13, "#ffe9a3");
  ctx.fillStyle = "rgba(255,233,163,0.35)";
  ctx.beginPath();
  if (alt("lamp-beam")) {
    ctx.moveTo(458, 56); ctx.lineTo(300, 20); ctx.lineTo(300, 96); ctx.lineTo(458, 70);
  } else {
    ctx.moveTo(458, 56); ctx.lineTo(300, 120); ctx.lineTo(300, 190); ctx.lineTo(458, 70);
  }
  ctx.closePath(); ctx.fill();
  // ship
  ctx.fillStyle = "#6e4a2f";
  ctx.beginPath(); ctx.moveTo(84, 178); ctx.lineTo(160, 178); ctx.lineTo(148, 196); ctx.lineTo(96, 196); ctx.closePath(); ctx.fill();
  line(ctx, 122, 178, 122, 116, "#3a2a18", 4);
  ctx.fillStyle = "#f4e9c8";
  ctx.beginPath(); ctx.moveTo(126, 120); ctx.lineTo(126, 152); ctx.lineTo(150, 152); ctx.closePath(); ctx.fill();
  if (!alt("ship-sail")) {
    ctx.beginPath(); ctx.moveTo(118, 124); ctx.lineTo(118, 150); ctx.lineTo(98, 150); ctx.closePath(); ctx.fill();
  }
  // waves
  ctx.strokeStyle = "#aed6f1"; ctx.lineWidth = 3;
  for (let r = 0; r < 3; r++) {
    ctx.beginPath();
    for (let x = 0; x <= 300; x += 10) {
      const crest = alt("wave-crest") && r === 0 ? 5 : 9;
      const y = 240 + r * 40 + Math.sin(x / 18 + r) * crest;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // rope coil
  ctx.strokeStyle = "#c9a35c"; ctx.lineWidth = 5;
  const loops = alt("rope-coil") ? 2 : 3;
  for (let i = 0; i < loops; i++) {
    ctx.beginPath(); ctx.arc(90, 330, 20 - i * 6, 0, Math.PI * 2); ctx.stroke();
  }
  // chart on wall
  rect(ctx, 330, 84, 110, 76, "#fdf6e0");
  ctx.strokeStyle = "#5b3c22"; ctx.lineWidth = 3; ctx.strokeRect(330, 84, 110, 76);
  ellipse(ctx, 360, 110, 14, 9, "#a9cce3");
  if (!alt("map-island")) ellipse(ctx, 404, 132, 11, 8, "#a9cce3");
  // compass
  circle(ctx, 370, 150, 16, "#c9973f");
  circle(ctx, 370, 150, 12, "#fdf6e0");
  const needleA = alt("compass") ? 2.2 : -0.8;
  line(ctx, 370, 150, 370 + Math.cos(needleA) * 10, 150 + Math.sin(needleA) * 10, "#c0392b", 3);
  // porthole
  circle(ctx, 500, 180, 22, "#5b3c22");
  circle(ctx, 500, 180, 16, alt("porthole") ? "#1d2a4a" : "#2471a3");
  if (!alt("porthole")) { star(ctx, 494, 174, 4, "#ffe9a3"); }
  // shelf with books
  rect(ctx, 120, 262, 120, 8, "#7a5230");
  const spineCols = ["#b03a2e", "#2471a3", "#1e8449", "#8e44ad"];
  for (let i = 0; i < 4; i++) {
    const col = i === 1 && alt("book-spine") ? "#e67e22" : spineCols[i];
    rect(ctx, 132 + i * 22, 226, 16, 36, col);
  }
  // table + kettle
  rect(ctx, 300, 282, 150, 12, "#7a5230");
  rect(ctx, 314, 294, 12, 52, "#5b3c22");
  rect(ctx, 424, 294, 12, 52, "#5b3c22");
  ellipse(ctx, 330, 268, 16, 12, "#5d6d7e");
  rect(ctx, 322, 250, 16, 8, "#3a2a18");
  if (!alt("kettle")) {
    ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(330, 246); ctx.quadraticCurveTo(324, 236, 330, 228); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(338, 246); ctx.quadraticCurveTo(344, 236, 338, 228); ctx.stroke();
  }
  // boots
  rect(ctx, 186, 330, 12, 26, "#3a2a18");
  rect(ctx, 186, 348, 22, 8, "#3a2a18");
  rect(ctx, 212, 330, 12, 26, "#3a2a18");
  if (alt("boot-pair")) rect(ctx, 202, 348, 22, 8, "#3a2a18");
  else rect(ctx, 212, 348, 22, 8, "#3a2a18");
  // lantern
  rect(ctx, 418, 290, 24, 30, "#3a2a18");
  rect(ctx, 422, 296, 16, 18, "#ffb347");
  ctx.strokeStyle = "#3a2a18"; ctx.lineWidth = 3;
  ctx.beginPath();
  if (alt("lantern-handle")) ctx.arc(430, 290, 10, Math.PI, 0);
  else ctx.arc(430, 290, 10, 0.4, Math.PI - 0.4);
  ctx.stroke();
  drawCat(ctx, 468, 364, { body: "#34495e", bell: !alt("cat-collar") });
}

const PAINTERS = {
  atelier: paintAtelier,
  market: paintMarket,
  glasshouse: paintGlasshouse,
  lighthouse: paintLighthouse,
};

export function paintScene(ctx, levelId, variant) {
  const alt = (id) => variant === "B";
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  PAINTERS[levelId](ctx, alt);
}
