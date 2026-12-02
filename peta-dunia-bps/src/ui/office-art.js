// Canvas drawing for data-driven office floor plans (#/office/<unitId>). Visuals only.
// Colors and fonts come from tokens.css, read once at mount (readOfficeTheme).
// Static pieces (floor, rooms, doors, furniture, board, labels) are drawn once
// into an offscreen layer; dynamic pieces (glow, avatar, bubble) every frame
// without allocating.

/* ---------------- theme ---------------- */

export function readOfficeTheme() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name) => cs.getPropertyValue(name).trim() || 'black';
  const T = {
    ink: v('--ink'),
    inkSoft: v('--ink-soft'),
    inkShadow: v('--ink-shadow'),
    paper: v('--paper'),
    white: v('--white'),
    gold: v('--gold'),
    goldShade: v('--gold-shade'),
    glass: v('--glass'),
    wood: v('--wood'),
    tree: v('--tree'),
    danger: v('--danger'),
    ocean: v('--ocean-3'),
    floor: v('--office-floor'),
    floorLine: v('--office-floor-line'),
    wallTop: v('--office-wall-top'),
    carpet: v('--room-carpet'),
    carpetDot: v('--room-carpet-dot'),
    tile: v('--room-tile'),
    tileLine: v('--room-tile-line'),
    green: v('--room-green'),
    greenLine: v('--room-green-line'),
    woodFloor: v('--room-wood'),
    woodLine: v('--room-wood-line'),
    sofa: v('--sofa'),
    rug: v('--rug'),
    skin: v('--skin'),
    hair: v('--hair'),
    shirt: v('--unit-sestama-tint'),
    boardGlow: v('--board-glow')
  };
  const display = v('--font-display');
  const body = v('--font-body');
  T.fonts = {
    display,
    body,
    floorLabel: '600 26px ' + display,
    nameTag: '700 13px ' + body,
    bubble: '800 14px ' + body,
    keycap: '600 15px ' + display
  };
  return T;
}

/* ---------------- primitives ---------------- */

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function box(ctx, T, x, y, w, h, fill, r = 3, lw = 2.5) {
  roundRectPath(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
}

function disc(ctx, T, x, y, r, fill, lw = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
}

/* ---------------- rectilinear boundary helper ---------------- */

/**
 * Computes the outer perimeter segments of a union of axis-aligned rectangles
 * (or of a predicate over grid cells formed by all rect coordinates).
 */
function gridBoundarySegments(rects, includeCell) {
  const xSet = new Set();
  const ySet = new Set();
  for (let i = 0; i < rects.length; i++) {
    const r = rects[i];
    xSet.add(r.x);
    xSet.add(r.x + r.w);
    ySet.add(r.y);
    ySet.add(r.y + r.h);
  }
  const xs = Array.from(xSet).sort((a, b) => a - b);
  const ys = Array.from(ySet).sort((a, b) => a - b);
  const nx = xs.length - 1;
  const ny = ys.length - 1;
  if (nx <= 0 || ny <= 0) return [];

  const grid = Array.from({ length: nx }, () => new Array(ny).fill(false));
  for (let i = 0; i < nx; i++) {
    const cx = (xs[i] + xs[i + 1]) / 2;
    for (let j = 0; j < ny; j++) {
      const cy = (ys[j] + ys[j + 1]) / 2;
      grid[i][j] = includeCell(cx, cy);
    }
  }

  const horiz = new Map(); // key: `${y}|${side}` -> array of [x1, x2]
  const vert = new Map();  // key: `${x}|${side}` -> array of [y1, y2]
  const pushSeg = (map, key, a, b) => {
    let arr = map.get(key);
    if (!arr) { arr = []; map.set(key, arr); }
    arr.push([a, b]);
  };

  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      if (!grid[i][j]) continue;
      if (j === 0 || !grid[i][j - 1]) pushSeg(horiz, `${ys[j]}|T`, xs[i], xs[i + 1]);
      if (j === ny - 1 || !grid[i][j + 1]) pushSeg(horiz, `${ys[j + 1]}|B`, xs[i], xs[i + 1]);
      if (i === 0 || !grid[i - 1][j]) pushSeg(vert, `${xs[i]}|L`, ys[j], ys[j + 1]);
      if (i === nx - 1 || !grid[i + 1][j]) pushSeg(vert, `${xs[i + 1]}|R`, ys[j], ys[j + 1]);
    }
  }

  const segs = [];
  for (const [key, intervals] of horiz.entries()) {
    const y = Number(key.split('|')[0]);
    intervals.sort((a, b) => a[0] - b[0]);
    let [s, e] = intervals[0];
    for (let k = 1; k < intervals.length; k++) {
      if (intervals[k][0] === e) e = intervals[k][1];
      else { segs.push({ x1: s, y1: y, x2: e, y2: y }); [s, e] = intervals[k]; }
    }
    segs.push({ x1: s, y1: y, x2: e, y2: y });
  }
  for (const [key, intervals] of vert.entries()) {
    const x = Number(key.split('|')[0]);
    intervals.sort((a, b) => a[0] - b[0]);
    let [s, e] = intervals[0];
    for (let k = 1; k < intervals.length; k++) {
      if (intervals[k][0] === e) e = intervals[k][1];
      else { segs.push({ x1: x, y1: s, x2: x, y2: e }); [s, e] = intervals[k]; }
    }
    segs.push({ x1: x, y1: s, x2: x, y2: e });
  }
  return segs;
}

function pointInRect(x, y, r) {
  return x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;
}

/* ---------------- room floor textures ---------------- */

function fillRoomPattern(ctx, T, bounds, kind) {
  if (kind === 'carpet') {
    ctx.fillStyle = T.carpet;
    ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
    ctx.fillStyle = T.carpetDot;
    for (let yy = bounds.y + 8; yy < bounds.y + bounds.h; yy += 16) {
      for (let xx = bounds.x + 8 + ((yy - bounds.y) % 32 === 8 ? 0 : 8); xx < bounds.x + bounds.w; xx += 16) {
        ctx.beginPath();
        ctx.arc(xx, yy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (kind === 'tile') {
    ctx.fillStyle = T.tile;
    ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
    ctx.strokeStyle = T.tileLine;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let xx = bounds.x + 20; xx < bounds.x + bounds.w; xx += 20) {
      ctx.moveTo(xx, bounds.y); ctx.lineTo(xx, bounds.y + bounds.h);
    }
    for (let yy = bounds.y + 20; yy < bounds.y + bounds.h; yy += 20) {
      ctx.moveTo(bounds.x, yy); ctx.lineTo(bounds.x + bounds.w, yy);
    }
    ctx.stroke();
  } else if (kind === 'green') {
    ctx.fillStyle = T.green;
    ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
    ctx.strokeStyle = T.greenLine;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let d = -bounds.h; d < bounds.w; d += 16) {
      ctx.moveTo(bounds.x + d, bounds.y + bounds.h);
      ctx.lineTo(bounds.x + d + bounds.h, bounds.y);
    }
    ctx.stroke();
  } else {
    ctx.fillStyle = T.woodFloor;
    ctx.fillRect(bounds.x, bounds.y, bounds.w, bounds.h);
    ctx.strokeStyle = T.woodLine;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let row = 0;
    for (let yy = bounds.y + 14; yy < bounds.y + bounds.h + 14; yy += 14, row++) {
      ctx.moveTo(bounds.x, yy); ctx.lineTo(bounds.x + bounds.w, yy);
      for (let xx = bounds.x + (row % 2 ? 22 : 48); xx < bounds.x + bounds.w; xx += 56) {
        ctx.moveTo(xx, yy - 14); ctx.lineTo(xx, yy);
      }
    }
    ctx.stroke();
  }
}

function drawRoomFloor(ctx, T, r) {
  if (r.kind === 'void') return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(r.x, r.y, r.w, r.h);
  ctx.clip();
  fillRoomPattern(ctx, T, r, r.kind || 'tile');
  ctx.restore();
}

function drawGroupedRoomFloor(ctx, T, groupRects) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < groupRects.length; i++) {
    const r = groupRects[i];
    if (r.x < minX) minX = r.x;
    if (r.y < minY) minY = r.y;
    if (r.x + r.w > maxX) maxX = r.x + r.w;
    if (r.y + r.h > maxY) maxY = r.y + r.h;
  }
  const kind = groupRects[0].kind || 'tile';
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < groupRects.length; i++) {
    const r = groupRects[i];
    ctx.rect(r.x, r.y, r.w, r.h);
  }
  ctx.clip();
  fillRoomPattern(ctx, T, { x: minX, y: minY, w: maxX - minX, h: maxY - minY }, kind);
  ctx.restore();
}

/* ---------------- walls & doors ---------------- */

const DOOR_W = 30;

function strokeWall(ctx, T, x, y, w, h, lw) {
  ctx.lineWidth = lw;
  ctx.strokeStyle = T.ink;
  ctx.strokeRect(x, y, w, h);
  // lighter top edge for a hint of wall thickness
  ctx.lineWidth = 2;
  ctx.strokeStyle = T.wallTop;
  ctx.strokeRect(x, y - lw * 0.3, w, h);
}

function strokeBoundarySegments(ctx, T, segs, lw) {
  if (segs.length === 0) return;
  ctx.lineCap = 'square';
  ctx.lineWidth = lw;
  ctx.strokeStyle = T.ink;
  ctx.beginPath();
  for (let i = 0; i < segs.length; i++) {
    ctx.moveTo(segs[i].x1, segs[i].y1);
    ctx.lineTo(segs[i].x2, segs[i].y2);
  }
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.strokeStyle = T.wallTop;
  ctx.beginPath();
  for (let i = 0; i < segs.length; i++) {
    ctx.moveTo(segs[i].x1, segs[i].y1 - lw * 0.3);
    ctx.lineTo(segs[i].x2, segs[i].y2 - lw * 0.3);
  }
  ctx.stroke();
  ctx.lineCap = 'butt';
}

function drawDoor(ctx, T, room, side, t) {
  const g = DOOR_W / 2;
  let cx;
  let cy;
  let horizontal;
  if (side === 'top' || side === 'bottom') {
    cx = room.x + room.w * t;
    cy = side === 'top' ? room.y : room.y + room.h;
    horizontal = true;
  } else {
    cx = side === 'left' ? room.x : room.x + room.w;
    cy = room.y + room.h * t;
    horizontal = false;
  }

  // gap in the wall
  ctx.fillStyle = T.floor;
  if (horizontal) ctx.fillRect(cx - g, cy - 5, DOOR_W, 10);
  else ctx.fillRect(cx - 5, cy - g, 10, DOOR_W);

  // door posts
  ctx.fillStyle = T.ink;
  if (horizontal) {
    ctx.fillRect(cx - g - 3, cy - 5, 4, 10);
    ctx.fillRect(cx + g - 1, cy - 5, 4, 10);
  } else {
    ctx.fillRect(cx - 5, cy - g - 3, 10, 4);
    ctx.fillRect(cx - 5, cy + g - 1, 10, 4);
  }

  // open door leaf + swing arc, inside the room
  const inward = (side === 'top' || side === 'left') ? 1 : -1;
  ctx.strokeStyle = T.inkSoft;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (horizontal) {
    ctx.moveTo(cx - g, cy);
    ctx.lineTo(cx - g, cy + inward * DOOR_W);
  } else {
    ctx.moveTo(cx, cy - g);
    ctx.lineTo(cx + inward * DOOR_W, cy - g);
  }
  ctx.stroke();
  ctx.setLineDash([3, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (horizontal) {
    const a0 = inward > 0 ? 0 : -Math.PI / 2;
    ctx.arc(cx - g, cy, DOOR_W, a0, a0 + Math.PI / 2);
  } else {
    const a0 = inward > 0 ? 0 : Math.PI / 2;
    ctx.arc(cx, cy - g, DOOR_W, a0, a0 + Math.PI / 2);
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

/* ---------------- furniture ---------------- */

function desk(ctx, T, x, y) {
  disc(ctx, T, x + 25, y + 36, 8, T.inkSoft);            // chair
  box(ctx, T, x, y, 50, 28, T.wood, 3);                   // desk
  ctx.fillStyle = T.ink;                                  // monitor
  ctx.fillRect(x + 15, y + 4, 20, 12);
  ctx.fillStyle = T.glass;
  ctx.fillRect(x + 17, y + 6, 16, 7);
  ctx.fillStyle = T.ink;
  ctx.fillRect(x + 23, y + 16, 4, 4);
}

function plant(ctx, T, x, y) {
  box(ctx, T, x - 7, y, 14, 12, T.rug, 2, 2);
  disc(ctx, T, x - 5, y - 4, 7, T.tree, 2);
  disc(ctx, T, x + 5, y - 5, 7, T.tree, 2);
  disc(ctx, T, x, y - 11, 7, T.tree, 2);
}

function chairsAlong(ctx, T, x, y0, y1, count) {
  const step = (y1 - y0) / (count - 1);
  for (let i = 0; i < count; i++) disc(ctx, T, x, y0 + i * step, 7, T.inkSoft);
}

function roundTable(ctx, T, x, y) {
  disc(ctx, T, x - 22, y, 7, T.inkSoft);
  disc(ctx, T, x + 22, y, 7, T.inkSoft);
  disc(ctx, T, x, y - 22, 7, T.inkSoft);
  disc(ctx, T, x, y + 22, 7, T.inkSoft);
  disc(ctx, T, x, y, 15, T.wood, 2.5);
}

function sofa(ctx, T, x, y, w, h) {
  box(ctx, T, x, y, w, h, T.sofa, 5);
  ctx.strokeStyle = T.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  if (w > h) { ctx.moveTo(x + 4, y + h * 0.4); ctx.lineTo(x + w - 4, y + h * 0.4); }
  else { ctx.moveTo(x + w * 0.4, y + 4); ctx.lineTo(x + w * 0.4, y + h - 4); }
  ctx.stroke();
}

function prayerRug(ctx, T, x, y) {
  box(ctx, T, x, y, 30, 20, T.rug, 2, 2);
  ctx.strokeStyle = T.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 4, y + 4, 22, 12);
}

function toilet(ctx, T, x, y) {
  box(ctx, T, x - 8, y - 18, 16, 7, T.white, 2, 2);
  ctx.beginPath();
  ctx.ellipse(x, y, 8, 10, 0, 0, Math.PI * 2);
  ctx.fillStyle = T.white;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
}

function resolveColor(T, name, fallback) {
  if (!name) return fallback;
  return T[name] || name;
}

function drawDecorItem(ctx, T, item) {
  switch (item.type) {
    case 'desk':
      desk(ctx, T, item.x, item.y);
      break;
    case 'plant':
      plant(ctx, T, item.x, item.y);
      break;
    case 'pillar':
      box(ctx, T, item.x, item.y, item.w, item.h, T.ink, 2, 2);
      break;
    case 'chairsAlong':
      chairsAlong(ctx, T, item.x, item.y0, item.y1, item.count);
      break;
    case 'box':
      box(ctx, T, item.x, item.y, item.w, item.h, resolveColor(T, item.fill, T.wood), item.r ?? 3, item.lw ?? 2.5);
      break;
    case 'disc':
      disc(ctx, T, item.x, item.y, item.r, resolveColor(T, item.fill, T.inkSoft), item.lw ?? 2);
      break;
    case 'sofa':
      sofa(ctx, T, item.x, item.y, item.w, item.h);
      break;
    case 'prayerRug':
      prayerRug(ctx, T, item.x, item.y);
      break;
    case 'toilet':
      toilet(ctx, T, item.x, item.y);
      break;
    case 'roundTable':
      roundTable(ctx, T, item.x, item.y);
      break;
    case 'stairLines':
      ctx.strokeStyle = T.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let yy = item.y0; yy < item.y1; yy += item.step) {
        ctx.moveTo(item.x0, yy);
        ctx.lineTo(item.x1, yy);
      }
      ctx.stroke();
      break;
    default:
      break;
  }
}

/* ---------------- labels ---------------- */

const TALL_ROOM = 120; // rooms at least this tall put the label near the top

function wrapWords(ctx, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length <= 1) return [text];
  const lines = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const next = current + ' ' + words[i];
    if (ctx.measureText(next).width <= maxW) {
      current = next;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function labelLines(ctx, T, r, labelScale = 1) {
  // Preserve exact legacy breaks when unscaled (Biro SDM)
  if (labelScale === 1) {
    if (r.name === 'Ruang Kepala Biro SDM') return { lines: ['Ruang Kepala', 'Biro SDM'], size: 16 };
    if (r.name === 'WC Perempuan') return { lines: ['WC', 'Perempuan'], size: 16 };
  }

  const minSize = Math.ceil(13 * labelScale);
  const maxSize = Math.ceil(17 * labelScale);
  const maxSingleW = r.w - 16;

  for (let size = maxSize; size >= minSize; size--) {
    ctx.font = '600 ' + size + 'px ' + T.fonts.display;
    if (ctx.measureText(r.name).width <= maxSingleW) {
      return { lines: [r.name], size };
    }
  }

  if (labelScale === 1) {
    const cut = r.name.lastIndexOf(' ');
    return { lines: cut > 0 ? [r.name.slice(0, cut), r.name.slice(cut + 1)] : [r.name], size: 14 };
  }

  // Wrapped label: keep at least minSize when possible, shrinking only if a word
  // or line still exceeds the available room width (plate padding = 12, margin = 8).
  const maxWrapW = Math.max(20, r.w - 20);
  for (let size = maxSize; size >= 10; size--) {
    ctx.font = '600 ' + size + 'px ' + T.fonts.display;
    const lines = wrapWords(ctx, r.name, maxWrapW);
    let widest = 0;
    for (let i = 0; i < lines.length; i++) {
      widest = Math.max(widest, ctx.measureText(lines[i]).width);
    }
    const lineH = size + 4;
    const plateH = lines.length * lineH + 6;
    if (widest <= maxWrapW && plateH <= r.h - 10) {
      return { lines, size };
    }
  }

  ctx.font = '600 10px ' + T.fonts.display;
  return { lines: wrapWords(ctx, r.name, maxWrapW), size: 10 };
}

function drawRoomLabel(ctx, T, r, labelScale = 1) {
  if (r.kind === 'void' || !r.name || !r.name.trim()) return;
  const { lines, size } = labelLines(ctx, T, r, labelScale);
  ctx.font = '600 ' + size + 'px ' + T.fonts.display;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const lineH = size + 4;
  let textW = 0;
  for (let i = 0; i < lines.length; i++) textW = Math.max(textW, ctx.measureText(lines[i]).width);
  const plateW = Math.min(textW + 12, r.w - 8);
  const plateH = lines.length * lineH + 6;
  const cx = r.x + r.w / 2;
  const top = r.h >= TALL_ROOM
    ? r.y + 10
    : Math.max(r.y + 4, r.y + (r.h - plateH) / 2 - (r.h < 70 ? 0 : 6));

  box(ctx, T, cx - plateW / 2, top, plateW, plateH, T.paper, 5, 2);
  ctx.fillStyle = T.ink;
  for (let i = 0; i < lines.length; i++) {
    ctx.fillText(lines[i], cx, top + 3 + lineH / 2 + i * lineH + 1);
  }
}

function drawFloorLabels(ctx, T, labels, labelScale = 1) {
  ctx.fillStyle = T.inkSoft;
  ctx.textBaseline = 'middle';
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const baseSize = lb.size || 26;
    const size = labelScale === 1 ? baseSize : Math.ceil(baseSize * labelScale);
    ctx.font = '600 ' + size + 'px ' + T.fonts.display;
    ctx.textAlign = lb.align || 'left';
    if (lb.maxWidth) {
      const lines = wrapWords(ctx, lb.text, lb.maxWidth);
      const lineH = size + 4;
      const startY = lb.y - ((lines.length - 1) * lineH) / 2;
      for (let j = 0; j < lines.length; j++) {
        ctx.fillText(lines[j], lb.x, startY + j * lineH);
      }
    } else {
      ctx.fillText(lb.text, lb.x, lb.y);
    }
  }
}

/* ---------------- board ---------------- */

function drawBoardStatic(ctx, T, board, center) {
  roundRectPath(ctx, board.x, board.y, board.w, board.h, 12);
  ctx.fillStyle = T.gold;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
  // inner bevel
  roundRectPath(ctx, board.x + 6, board.y + 6, board.w - 12, board.h - 12, 8);
  ctx.lineWidth = 2;
  ctx.strokeStyle = T.goldShade;
  ctx.stroke();
  // label runs along the board; shrink until it fits inside the bevel
  const maxLen = board.h - 22;
  let size = 16;
  ctx.font = '600 ' + size + 'px ' + T.fonts.display;
  while (size > 11 && ctx.measureText(board.label).width > maxLen) {
    size -= 1;
    ctx.font = '600 ' + size + 'px ' + T.fonts.display;
  }

  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = T.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(board.label, 0, 0);
  ctx.restore();
}

/* ---------------- static layer ---------------- */

/**
 * Draws everything that never changes, in world coordinates. The caller sets
 * the world transform on ctx.
 */
export function drawStaticWorld(ctx, T, world) {
  const FLOOR = world.bounds || world.FLOOR;
  const ROOMS = world.rooms || world.ROOMS || [];
  const BOARD = world.board || world.BOARD;
  const BOARD_CENTER = world.boardCenter || world.BOARD_CENTER || {
    x: BOARD.x + BOARD.w / 2,
    y: BOARD.y + BOARD.h / 2
  };
  const FLOOR_LABELS = world.labels || world.FLOOR_LABELS || [];
  const DECOR = world.decor || [];
  const labelScale = world.labelScale || 1;

  // floor with tile grid
  ctx.fillStyle = T.floor;
  ctx.fillRect(FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h);
  ctx.strokeStyle = T.floorLine;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let x = FLOOR.x + 40; x < FLOOR.x + FLOOR.w; x += 40) { ctx.moveTo(x, FLOOR.y); ctx.lineTo(x, FLOOR.y + FLOOR.h); }
  for (let y = FLOOR.y + 40; y < FLOOR.y + FLOOR.h; y += 40) { ctx.moveTo(FLOOR.x, y); ctx.lineTo(FLOOR.x + FLOOR.w, y); }
  ctx.stroke();

  // cut out exterior 'void' areas back to transparent stage background
  const voidRooms = [];
  for (let i = 0; i < ROOMS.length; i++) {
    if (ROOMS[i].kind === 'void') {
      const vr = ROOMS[i];
      voidRooms.push(vr);
      ctx.clearRect(vr.x, vr.y, vr.w, vr.h);
    }
  }

  // open-plan floor furniture & pillars (under walls/labels)
  for (let i = 0; i < DECOR.length; i++) {
    const item = DECOR[i];
    const isFloorItem = item.layer === 'floor' ||
      ((item.type === 'desk' || item.type === 'plant' || item.type === 'pillar') && item.layer !== 'room');
    if (isFloorItem) drawDecorItem(ctx, T, item);
  }

  // partition rooms into ungrouped vs grouped (excluding void)
  const ungrouped = [];
  const groups = new Map();
  const roomById = new Map();
  for (let i = 0; i < ROOMS.length; i++) {
    const r = ROOMS[i];
    if (r.id) roomById.set(r.id, r);
    if (r.kind === 'void') continue;
    if (r.group) {
      let list = groups.get(r.group);
      if (!list) { list = []; groups.set(r.group, list); }
      list.push(r);
    } else {
      ungrouped.push(r);
    }
  }

  // room floors
  for (let i = 0; i < ungrouped.length; i++) drawRoomFloor(ctx, T, ungrouped[i]);
  for (const list of groups.values()) drawGroupedRoomFloor(ctx, T, list);

  // room walls (no internal wall between rooms sharing a group)
  for (let i = 0; i < ungrouped.length; i++) {
    const r = ungrouped[i];
    strokeWall(ctx, T, r.x, r.y, r.w, r.h, 6);
  }
  for (const list of groups.values()) {
    const segs = gridBoundarySegments(list, (cx, cy) => list.some((r) => pointInRect(cx, cy, r)));
    strokeBoundarySegments(ctx, T, segs, 6);
  }

  // outer building footprint wall
  if (voidRooms.length === 0) {
    strokeWall(ctx, T, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 9);
  } else {
    const footprintSegs = gridBoundarySegments(
      [FLOOR, ...voidRooms],
      (cx, cy) => pointInRect(cx, cy, FLOOR) && !voidRooms.some((v) => pointInRect(cx, cy, v))
    );
    strokeBoundarySegments(ctx, T, footprintSegs, 9);
  }

  // doors
  for (let i = 0; i < DECOR.length; i++) {
    const item = DECOR[i];
    if (item.type !== 'door') continue;
    const room = item.roomId ? roomById.get(item.roomId) : ROOMS[item.roomIndex];
    if (room) drawDoor(ctx, T, room, item.side, item.t);
  }

  // room interiors
  for (let i = 0; i < DECOR.length; i++) {
    const item = DECOR[i];
    if (item.type === 'door') continue;
    const isFloorItem = item.layer === 'floor' ||
      ((item.type === 'desk' || item.type === 'plant' || item.type === 'pillar') && item.layer !== 'room');
    if (!isFloorItem) drawDecorItem(ctx, T, item);
  }

  // open-area labels
  drawFloorLabels(ctx, T, FLOOR_LABELS, labelScale);

  // room labels (ungrouped + largest part of each group)
  for (let i = 0; i < ungrouped.length; i++) drawRoomLabel(ctx, T, ungrouped[i], labelScale);
  for (const list of groups.values()) {
    let largest = list[0];
    let bestArea = largest.w * largest.h;
    for (let i = 1; i < list.length; i++) {
      const area = list[i].w * list[i].h;
      if (area > bestArea) {
        bestArea = area;
        largest = list[i];
      }
    }
    drawRoomLabel(ctx, T, largest, labelScale);
  }

  drawBoardStatic(ctx, T, BOARD, BOARD_CENTER);
}

/* ---------------- dynamic layer ---------------- */

/** Soft pulsing glow around the board (the only blur in the UI). */
export function drawBoardGlow(ctx, T, board, pulse, blurScale) {
  ctx.save();
  ctx.shadowColor = T.boardGlow;
  ctx.shadowBlur = (10 + 12 * pulse) * blurScale;
  ctx.globalAlpha = 0.55 + 0.45 * pulse;
  roundRectPath(ctx, board.x - 3, board.y - 3, board.w + 6, board.h + 6, 14);
  ctx.lineWidth = 5;
  ctx.strokeStyle = T.gold;
  ctx.stroke();
  ctx.restore();
}

/**
 * Procedural avatar. pose = { bob, step, fx, fy } where step is 0/1 walk frame,
 * fx/fy in -1..1 is the facing hint.
 */
export function drawAvatar(ctx, T, x, y, pose) {
  const bob = pose.bob;
  // contact shadow
  ctx.beginPath();
  ctx.ellipse(x, y + 19, 17, 5.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = T.inkShadow;
  ctx.fill();

  // feet (alternate when walking)
  const lift = pose.step ? 3 : 0;
  ctx.fillStyle = T.ink;
  ctx.beginPath();
  ctx.ellipse(x - 7, y + 15 - lift, 5, 4, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 7, y + 15 - (pose.moving ? 3 - lift : 0), 5, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // body / shirt
  roundRectPath(ctx, x - 14, y - 6 + bob, 28, 22, 9);
  ctx.fillStyle = T.shirt;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = T.ink;
  ctx.stroke();

  // head
  const hy = y - 16 + bob;
  ctx.beginPath();
  ctx.arc(x, hy, 12, 0, Math.PI * 2);
  ctx.fillStyle = pose.fy < 0 ? T.hair : T.skin;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = T.ink;
  ctx.stroke();

  if (pose.fy >= 0) {
    // hair cap, shifted opposite to facing so the face shows the direction
    ctx.beginPath();
    ctx.arc(x - pose.fx * 2, hy - 2, 12, Math.PI * 1.08, Math.PI * 1.92);
    ctx.closePath();
    ctx.fillStyle = T.hair;
    ctx.fill();
    // eyes
    ctx.fillStyle = T.ink;
    ctx.beginPath();
    ctx.arc(x - 4 + pose.fx * 4, hy + 2 + pose.fy * 1.5, 1.8, 0, Math.PI * 2);
    ctx.arc(x + 4 + pose.fx * 4, hy + 2 + pose.fy * 1.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Name tag under the avatar. label/width are cached by the caller. */
export function drawNameTag(ctx, T, x, y, label, textW) {
  const w = textW + 14;
  const h = 19;
  const top = y + 26;
  roundRectPath(ctx, x - w / 2, top + 2, w, h, 9);
  ctx.fillStyle = T.inkShadow;
  ctx.fill();
  roundRectPath(ctx, x - w / 2, top, w, h, 9);
  ctx.fillStyle = T.paper;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
  ctx.font = T.fonts.nameTag;
  ctx.fillStyle = T.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x, top + h / 2 + 1);
}

/** Truncates a name to fit maxW using the name-tag font (call only on change). */
export function fitNameTag(ctx, T, name, maxW) {
  ctx.font = T.fonts.nameTag;
  let text = name;
  if (ctx.measureText(text).width > maxW) {
    while (text.length > 1 && ctx.measureText(text + '…').width > maxW) text = text.slice(0, -1);
    text = text + '…';
  }
  return { text, width: ctx.measureText(text).width };
}

/** "Tekan [E]" speech bubble with a keycap, above the avatar. */
export function drawKeycapBubble(ctx, T, x, y) {
  const w = 96;
  const h = 34;
  const bx = x - w / 2;
  const by = y - 72;

  // hard shadow
  roundRectPath(ctx, bx, by + 3, w, h, 9);
  ctx.fillStyle = T.inkShadow;
  ctx.fill();

  // bubble + tail
  ctx.beginPath();
  ctx.moveTo(bx + 9, by);
  ctx.lineTo(bx + w - 9, by);
  ctx.quadraticCurveTo(bx + w, by, bx + w, by + 9);
  ctx.lineTo(bx + w, by + h - 9);
  ctx.quadraticCurveTo(bx + w, by + h, bx + w - 9, by + h);
  ctx.lineTo(x + 7, by + h);
  ctx.lineTo(x, by + h + 8);
  ctx.lineTo(x - 7, by + h);
  ctx.lineTo(bx + 9, by + h);
  ctx.quadraticCurveTo(bx, by + h, bx, by + h - 9);
  ctx.lineTo(bx, by + 9);
  ctx.quadraticCurveTo(bx, by, bx + 9, by);
  ctx.closePath();
  ctx.fillStyle = T.paper;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = T.ink;
  ctx.stroke();

  ctx.font = T.fonts.bubble;
  ctx.fillStyle = T.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Tekan', bx + 12, by + h / 2 + 1);

  // keycap
  const kx = bx + w - 36;
  const ky = by + 5;
  roundRectPath(ctx, kx, ky + 3, 24, 22, 5);
  ctx.fillStyle = T.goldShade;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = T.ink;
  ctx.stroke();
  roundRectPath(ctx, kx, ky, 24, 21, 5);
  ctx.fillStyle = T.gold;
  ctx.fill();
  ctx.stroke();
  ctx.font = T.fonts.keycap;
  ctx.fillStyle = T.ink;
  ctx.textAlign = 'center';
  ctx.fillText('E', kx + 12, ky + 11);
}
