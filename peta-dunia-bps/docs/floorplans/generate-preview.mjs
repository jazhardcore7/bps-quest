// Generates floor plan preview SVGs.
// Default (no args): regenerates docs/floorplans/sistem-informasi-preview.svg (unchanged).
// With arg "perencanaan-kerja-sama": generates docs/floorplans/perencanaan-kerja-sama-preview.svg.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIR_SISTEM_INFORMASI_PLAN } from '../../src/data/floorplans/dir-sistem-informasi.js';
import { BIRO_PERENCANAAN_PLAN } from '../../src/data/floorplans/biro-perencanaan-kerja-sama.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const FILLS = {
  carpet: '#CFE3F7',
  tile: '#DDE3EC',
  green: '#D5ECD0',
  wood: '#F2DDB4'
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function pointInRect(x, y, r) {
  return x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h;
}

function boundarySegments(rects, includeCell) {
  const xs = Array.from(new Set(rects.flatMap((r) => [r.x, r.x + r.w]))).sort((a, b) => a - b);
  const ys = Array.from(new Set(rects.flatMap((r) => [r.y, r.y + r.h]))).sort((a, b) => a - b);
  const nx = xs.length - 1;
  const ny = ys.length - 1;
  const grid = Array.from({ length: nx }, (_, i) =>
    Array.from({ length: ny }, (_, j) => includeCell((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2))
  );
  const segs = [];
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      if (!grid[i][j]) continue;
      if (j === 0 || !grid[i][j - 1]) segs.push([xs[i], ys[j], xs[i + 1], ys[j]]);
      if (j === ny - 1 || !grid[i][j + 1]) segs.push([xs[i], ys[j + 1], xs[i + 1], ys[j + 1]]);
      if (i === 0 || !grid[i - 1][j]) segs.push([xs[i], ys[j], xs[i], ys[j + 1]]);
      if (i === nx - 1 || !grid[i + 1][j]) segs.push([xs[i + 1], ys[j], xs[i + 1], ys[j + 1]]);
    }
  }
  return segs;
}

function wrapChars(text, maxChars) {
  const words = text.split(/\s+/);
  const out = [];
  let line = words[0] || '';
  for (let i = 1; i < words.length; i++) {
    if ((line + ' ' + words[i]).length <= maxChars) line += ' ' + words[i];
    else { out.push(line); line = words[i]; }
  }
  if (line) out.push(line);
  return out;
}

export function renderPreviewSvg(plan, headingOverride) {
  const BOUNDS = plan.bounds;
  const ROOMS = plan.rooms;
  const voidRooms = ROOMS.filter((r) => r.kind === 'void');
  const solidRooms = ROOMS.filter((r) => r.kind !== 'void');
  const footprintSegs = boundarySegments(
    [BOUNDS, ...voidRooms],
    (cx, cy) => pointInRect(cx, cy, BOUNDS) && !voidRooms.some((v) => pointInRect(cx, cy, v))
  );

  const ungrouped = solidRooms.filter((r) => !r.group);
  const groups = new Map();
  for (const r of solidRooms) {
    if (!r.group) continue;
    if (!groups.has(r.group)) groups.set(r.group, []);
    groups.get(r.group).push(r);
  }

  const vbH = 475;
  const heading = headingOverride ||
    `Denah Direktorat Sistem Informasi Statistik (skala 1.32 u/px, bounds ${BOUNDS.w}x${BOUNDS.h})`;

  const lines = [];
  lines.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 30 1400 ${vbH - 30}" width="1400" height="${vbH - 30}" font-family="Nunito, Segoe UI, Arial, sans-serif">`);
  lines.push(`  <rect x="0" y="30" width="1400" height="${vbH - 30}" fill="#10263F"/>`);
  lines.push(`  <text x="30" y="54" fill="#F4ECDA" font-size="15" font-weight="700">${esc(heading)}</text>`);

  lines.push(`  <rect x="${BOUNDS.x}" y="${BOUNDS.y}" width="${BOUNDS.w}" height="${BOUNDS.h}" fill="#F4ECDA"/>`);
  for (const vr of voidRooms) {
    lines.push(`  <rect x="${vr.x}" y="${vr.y}" width="${vr.w}" height="${vr.h}" fill="#10263F"/>`);
  }

  lines.push('  <g opacity="0.7">');
  for (let gx = BOUNDS.x + 40; gx < BOUNDS.x + BOUNDS.w; gx += 40) {
    lines.push(`    <line x1="${gx}" y1="${BOUNDS.y}" x2="${gx}" y2="${BOUNDS.y + BOUNDS.h}" stroke="#E4D8BD" stroke-width="1"/>`);
  }
  for (let gy = BOUNDS.y + 40; gy < BOUNDS.y + BOUNDS.h; gy += 40) {
    lines.push(`    <line x1="${BOUNDS.x}" y1="${gy}" x2="${BOUNDS.x + BOUNDS.w}" y2="${gy}" stroke="#E4D8BD" stroke-width="1"/>`);
  }
  lines.push('  </g>');
  for (const vr of voidRooms) {
    lines.push(`  <rect x="${vr.x}" y="${vr.y}" width="${vr.w}" height="${vr.h}" fill="#10263F"/>`);
    if (plan.proposedBoard) {
      lines.push(`  <rect x="${vr.x}" y="${vr.y}" width="${vr.w}" height="${vr.h}" fill="none" stroke="#64748B" stroke-dasharray="5,4" stroke-width="1.5"/>`);
      lines.push(`  <text x="${vr.x + vr.w / 2}" y="${vr.y + vr.h / 2}" text-anchor="middle" dominant-baseline="middle" font-size="10" fill="#94A3B8">void?</text>`);
    }
  }

  function drawLabelSvg(r) {
    if (!r.name || !r.name.trim()) return;
    const cx = r.x + r.w / 2;
    const words = r.name.split(' ');
    if (plan.unitId === 'dir-sistem-informasi') {
      const cy = r.h >= 120 ? r.y + 24 : r.y + r.h / 2;
      if (words.length >= 2 && r.w < 135) {
        const mid = Math.ceil(words.length / 2);
        const l1 = words.slice(0, mid).join(' ');
        const l2 = words.slice(mid).join(' ');
        lines.push(`  <text x="${cx}" y="${cy - 6}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#10263F">${esc(l1)}</text>`);
        lines.push(`  <text x="${cx}" y="${cy + 8}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#10263F">${esc(l2)}</text>`);
      } else {
        const fs = r.w < 75 ? 10.5 : 12.5;
        lines.push(`  <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="#10263F">${esc(r.name)}</text>`);
      }
      return;
    }
    if (words.length >= 2 && (r.w < 135 || r.name.length > 20)) {
      const maxChars = Math.max(9, Math.floor((r.w - 14) / 6.2));
      const wrapped = wrapChars(r.name, maxChars);
      const fs = wrapped.length >= 4 ? 9 : 11;
      const lineH = fs + 3;
      const cy = r.h >= 120 ? r.y + 16 + ((wrapped.length - 1) * lineH) / 2 : r.y + r.h / 2;
      const startY = cy - ((wrapped.length - 1) * lineH) / 2;
      for (let i = 0; i < wrapped.length; i++) {
        lines.push(`  <text x="${cx}" y="${startY + i * lineH}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="#10263F">${esc(wrapped[i])}</text>`);
      }
    } else {
      const cy = r.h >= 120 ? r.y + 24 : r.y + r.h / 2;
      const fs = r.w < 75 ? 10.5 : 12.5;
      lines.push(`  <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="700" fill="#10263F">${esc(r.name)}</text>`);
    }
  }

  for (const r of ungrouped) {
    lines.push(`  <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${FILLS[r.kind]}" stroke="#10263F" stroke-width="3"/>`);
    drawLabelSvg(r);
  }

  for (const list of groups.values()) {
    const fill = FILLS[list[0].kind];
    for (const r of list) {
      lines.push(`  <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${fill}"/>`);
    }
    const segs = boundarySegments(list, (cx, cy) => list.some((r) => pointInRect(cx, cy, r)));
    for (const [x1, y1, x2, y2] of segs) {
      lines.push(`  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#10263F" stroke-width="3" stroke-linecap="square"/>`);
    }
    const largest = list.reduce((a, b) => (b.w * b.h > a.w * a.h ? b : a));
    drawLabelSvg(largest);
  }

  for (const [x1, y1, x2, y2] of footprintSegs) {
    lines.push(`  <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#10263F" stroke-width="6" stroke-linecap="square"/>`);
  }

  for (const d of plan.decor.filter((item) => item.type === 'pillar')) {
    lines.push(`  <rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" fill="#10263F"/>`);
  }
  for (const d of plan.decor.filter((item) => item.type === 'box' && item.layer === 'floor')) {
    lines.push(`  <rect x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" fill="${esc(d.fill === 'wood' ? '#D6B88D' : (d.fill || '#B8860B'))}" stroke="#10263F" stroke-width="1" stroke-dasharray="4,2"/>`);
  }

  for (const lb of plan.labels) {
    if (lb.text === 'DIREKTORAT SISTEM INFORMASI STATISTIK') {
      lines.push(`  <text x="${lb.x}" y="${lb.y - 12}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">DIREKTORAT SISTEM INFORMASI</text>`);
      lines.push(`  <text x="${lb.x}" y="${lb.y + 14}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">STATISTIK</text>`);
    } else if (lb.text === 'BIRO PERENCANAAN DAN KERJASAMA') {
      lines.push(`  <text x="${lb.x}" y="${lb.y - 12}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">BIRO PERENCANAAN DAN</text>`);
      lines.push(`  <text x="${lb.x}" y="${lb.y + 14}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">KERJASAMA</text>`);
    } else if (lb.text === 'LOBBY LIFT') {
      lines.push(`  <text x="${lb.x}" y="${lb.y - 8}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">LOBBY</text>`);
      lines.push(`  <text x="${lb.x}" y="${lb.y + 8}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">LIFT</text>`);
    } else {
      lines.push(`  <text x="${lb.x}" y="${lb.y}" text-anchor="middle" dominant-baseline="middle" font-size="${lb.size}" font-weight="700" fill="#4C6A90">${esc(lb.text)}</text>`);
    }
  }

  const b = plan.board;
  const boardDash = plan.proposedBoard ? ' stroke-dasharray="5,3"' : '';
  const boardOpacity = plan.proposedBoard ? ' fill-opacity="0.8"' : '';
  const boardText = plan.proposedBoard ? 'Usulan Papan?' : b.label;
  lines.push(`  <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" fill="#FFD24A"${boardOpacity} stroke="#10263F" stroke-width="3.5"${boardDash}/>`);
  lines.push(`  <text x="${b.x + b.w / 2}" y="${b.y + b.h / 2}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 ${b.x + b.w / 2} ${b.y + b.h / 2})" font-size="12" font-weight="700" fill="#10263F">${esc(boardText)}</text>`);

  const spawnDash = plan.proposedSpawn ? ' stroke-dasharray="4,3"' : '';
  const spawnText = plan.proposedSpawn ? 'Spawn?' : 'Spawn';
  lines.push(`  <circle cx="${plan.spawn.x}" cy="${plan.spawn.y}" r="22" fill="#2E6FD6" fill-opacity="0.35" stroke="#10263F" stroke-width="2.5"${spawnDash}/>`);
  lines.push(`  <text x="${plan.spawn.x}" y="${plan.spawn.y}" text-anchor="middle" dominant-baseline="middle" font-size="10" font-weight="700" fill="#10263F">${spawnText}</text>`);

  lines.push('</svg>');
  return lines.join('\n') + '\n';
}

const arg = process.argv[2];
if (arg === 'perencanaan-kerja-sama') {
  const out = path.resolve(__dirname, 'perencanaan-kerja-sama-preview.svg');
  const heading = `Denah Biro Perencanaan dan Kerja Sama (skala 0.80 u/px, bounds ${BIRO_PERENCANAAN_PLAN.bounds.w}x${BIRO_PERENCANAAN_PLAN.bounds.h})`;
  fs.writeFileSync(out, renderPreviewSvg(BIRO_PERENCANAAN_PLAN, heading), 'utf8');
  console.log('Generated:', out);
} else {
  const out = path.resolve(__dirname, 'sistem-informasi-preview.svg');
  fs.writeFileSync(out, renderPreviewSvg(DIR_SISTEM_INFORMASI_PLAN), 'utf8');
  console.log('Regenerated:', out);
}
