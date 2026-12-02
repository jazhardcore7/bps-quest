import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FLOOR_PLANS, hasFloorPlan, getFloorPlan } from '../src/data/floorplans/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STRUCTURE_PATH = path.resolve(__dirname, '../src/data/bps-structure.json');
const structure = JSON.parse(fs.readFileSync(STRUCTURE_PATH, 'utf8'));
const VALID_UNIT_IDS = new Set(structure.units.map((u) => u.id));
const VALID_KINDS = new Set(['carpet', 'tile', 'green', 'wood', 'void']);
const AVATAR_RADIUS = 22;
const GRID_STEP = 10;

function collectStrings(value, pathLabel, out = []) {
  if (typeof value === 'string') {
    out.push({ path: pathLabel, value });
  } else if (Array.isArray(value)) {
    value.forEach((item, idx) => collectStrings(item, `${pathLabel}[${idx}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      collectStrings(v, `${pathLabel}.${k}`, out);
    }
  }
  return out;
}

function isRectInside(inner, outer) {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.w <= outer.x + outer.w &&
    inner.y + inner.h <= outer.y + outer.h
  );
}

function rectsOverlapStrict(a, b) {
  const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return ox > 0 && oy > 0;
}

function pointRectDistSq(px, py, r) {
  const cx = Math.max(r.x, Math.min(px, r.x + r.w));
  const cy = Math.max(r.y, Math.min(py, r.y + r.h));
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy;
}

function isWalkablePoint(x, y, plan, r = AVATAR_RADIUS) {
  const b = plan.bounds;
  if (x < b.x + r || x > b.x + b.w - r || y < b.y + r || y > b.y + b.h - r) {
    return false;
  }
  const rSq = r * r;
  for (const room of plan.rooms) {
    if (pointRectDistSq(x, y, room) < rSq) return false;
  }
  if (pointRectDistSq(x, y, plan.board) < rSq) return false;
  return true;
}

describe('Floor plan registry helpers', () => {
  it('exposes hasFloorPlan and getFloorPlan accurately', () => {
    assert.equal(hasFloorPlan('biro-sdm'), true);
    assert.equal(hasFloorPlan('dir-sistem-informasi'), true);
    assert.equal(hasFloorPlan('biro-perencanaan-kerja-sama'), true);
    assert.equal(hasFloorPlan('biro-umum'), false);
    assert.equal(hasFloorPlan('unknown-unit'), false);
    assert.equal(hasFloorPlan(''), false);
    assert.equal(hasFloorPlan(null), false);

    assert.equal(getFloorPlan('biro-sdm')?.unitId, 'biro-sdm');
    assert.equal(getFloorPlan('dir-sistem-informasi')?.unitId, 'dir-sistem-informasi');
    assert.equal(getFloorPlan('biro-perencanaan-kerja-sama')?.unitId, 'biro-perencanaan-kerja-sama');
    assert.equal(getFloorPlan('biro-umum'), null);
  });
});

describe('Biro SDM regression anchors', () => {
  const sdm = FLOOR_PLANS['biro-sdm'];

  it('preserves exact clamp limits, board, spawn, interaction radius, and 13 rooms', () => {
    assert.ok(sdm, 'biro-sdm plan must exist');
    assert.equal(sdm.bounds.x + AVATAR_RADIUS, 92);
    assert.equal(sdm.bounds.x + sdm.bounds.w - AVATAR_RADIUS, 1263);
    assert.equal(sdm.bounds.y + AVATAR_RADIUS, 92);
    assert.equal(sdm.bounds.y + sdm.bounds.h - AVATAR_RADIUS, 478);

    assert.equal(sdm.board.x, 765);
    assert.equal(sdm.board.y, 95);
    assert.equal(sdm.board.w, 46);
    assert.equal(sdm.board.h, 140);

    assert.deepEqual(sdm.spawn, { x: 700, y: 290 });
    assert.equal(sdm.boardRadius, 80);
    assert.equal(sdm.rooms.length, 13);
  });
});

describe('Direktorat Sistem Informasi Statistik specific anchors', () => {
  const sis = FLOOR_PLANS['dir-sistem-informasi'];

  it('keeps board clearance >= 5 units from R. CAT and omits room codes', () => {
    assert.ok(sis, 'dir-sistem-informasi plan must exist');
    const rCat = sis.rooms.find((r) => r.id === 'r-cat');
    assert.ok(rCat);
    const clearance = rCat.x - (sis.board.x + sis.board.w);
    assert.ok(clearance >= 5, `Expected >= 5u clearance from R. CAT, got ${clearance}`);

    const strings = collectStrings(sis, 'dir-sistem-informasi');
    for (const { value } of strings) {
      assert.ok(!/B120\d/.test(value), `Unexpected room code found: ${value}`);
    }

    const groupedMadya = sis.rooms.filter((r) => r.group === 'r-fungsional-madya');
    assert.equal(groupedMadya.length, 2);
  });
});

describe('Biro Perencanaan dan Kerja Sama specific anchors', () => {
  const renja = FLOOR_PLANS['biro-perencanaan-kerja-sama'];

  it('preserves bounds, board, spawn, void cutouts, 20 rooms, and zero narrow slivers', () => {
    assert.ok(renja, 'biro-perencanaan-kerja-sama plan must exist');
    assert.deepEqual(renja.bounds, { x: 30, y: 70, w: 1340, h: 370 });
    assert.deepEqual(renja.spawn, { x: 1042, y: 227 });
    assert.equal(renja.board.x, 908);
    assert.equal(renja.board.y, 70);
    assert.equal(renja.board.w, 46);
    assert.equal(renja.board.h, 118);
    assert.equal(renja.boardRadius, 80);
    assert.equal(renja.rooms.length, 20);

    const voids = renja.rooms.filter((r) => r.kind === 'void').map((r) => r.id);
    assert.deepEqual(voids, ['void-barat-laut', 'void-tenggara']);

    // Board sits flush against lift-kiri (0 gap) and leaves >= 60u clearance to sekretaris
    const liftKiri = renja.rooms.find((r) => r.id === 'lift-kiri');
    const sekretaris = renja.rooms.find((r) => r.id === 'sekretaris');
    assert.equal(liftKiri.x - (renja.board.x + renja.board.w), 0);
    assert.ok(sekretaris.y - (renja.board.y + renja.board.h) >= 60);

    // Every obstacle pair with overlapping projection on one axis must be flush (0) or >= 50u apart
    const obstacles = [...renja.rooms, renja.board];
    for (let i = 0; i < obstacles.length; i++) {
      for (let j = i + 1; j < obstacles.length; j++) {
        const a = obstacles[i];
        const b = obstacles[j];
        if (a.y < b.y + b.h && a.y + a.h > b.y) {
          const gx = Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w));
          assert.ok(gx <= 0 || gx >= 50, `Narrow X gap (${gx}) between ${a.id || 'board'} and ${b.id || 'board'}`);
        }
        if (a.x < b.x + b.w && a.x + a.w > b.x) {
          const gy = Math.max(a.y - (b.y + b.h), b.y - (a.y + a.h));
          assert.ok(gy <= 0 || gy >= 50, `Narrow Y gap (${gy}) between ${a.id || 'board'} and ${b.id || 'board'}`);
        }
      }
    }
  });
});

describe('All FLOOR_PLANS validation', () => {
  const plans = Object.entries(FLOOR_PLANS);

  it('has at least biro-sdm and dir-sistem-informasi registered', () => {
    assert.ok(plans.length >= 2);
  });

  for (const [key, plan] of plans) {
    describe(`Plan "${key}"`, () => {
      it('references a valid unitId in bps-structure.json and has valid schema', () => {
        assert.equal(plan.unitId, key);
        assert.ok(VALID_UNIT_IDS.has(plan.unitId), `Unknown unitId: ${plan.unitId}`);
        assert.equal(typeof plan.title, 'string');
        assert.ok(plan.title.length > 0);

        for (const box of [plan.bounds, plan.board]) {
          assert.equal(typeof box.x, 'number');
          assert.equal(typeof box.y, 'number');
          assert.equal(typeof box.w, 'number');
          assert.equal(typeof box.h, 'number');
          assert.ok(box.w > 0 && box.h > 0);
        }
        assert.equal(typeof plan.board.label, 'string');
        assert.ok(plan.board.label.length > 0);
        assert.equal(typeof plan.boardRadius, 'number');
        assert.ok(plan.boardRadius > 0);
        assert.equal(typeof plan.spawn?.x, 'number');
        assert.equal(typeof plan.spawn?.y, 'number');
        assert.ok(Array.isArray(plan.rooms) && plan.rooms.length > 0);
        assert.ok(Array.isArray(plan.labels));
        assert.ok(Array.isArray(plan.decor));
      });

      it('has unique room ids, valid kinds, and no "[" or "]" in any text', () => {
        const seenIds = new Set();
        for (const room of plan.rooms) {
          assert.equal(typeof room.id, 'string');
          assert.ok(room.id.length > 0);
          assert.ok(!seenIds.has(room.id), `Duplicate room id: ${room.id}`);
          seenIds.add(room.id);

          assert.equal(typeof room.name, 'string');
          assert.ok(VALID_KINDS.has(room.kind), `Invalid kind "${room.kind}" on room ${room.id}`);
          assert.ok(room.w > 0 && room.h > 0, `Invalid size on room ${room.id}`);
        }

        const strings = collectStrings(plan, key);
        for (const { path: fieldPath, value } of strings) {
          assert.ok(
            !value.includes('[') && !value.includes(']'),
            `Forbidden bracket in ${fieldPath}: ${value}`
          );
        }
      });

      it('places every room (including void) and board inside bounds without overlaps', () => {
        for (const room of plan.rooms) {
          assert.ok(
            isRectInside(room, plan.bounds),
            `Room "${room.id}" lies outside bounds`
          );
        }
        assert.ok(isRectInside(plan.board, plan.bounds), 'Board lies outside bounds');

        for (const room of plan.rooms) {
          assert.ok(
            !rectsOverlapStrict(plan.board, room),
            `Board intersects room "${room.id}"`
          );
        }

        // Exclude void rooms from room-to-room overlap checks (touching inside a group is allowed)
        const nonVoidRooms = plan.rooms.filter((r) => r.kind !== 'void');
        for (let i = 0; i < nonVoidRooms.length; i++) {
          for (let j = i + 1; j < nonVoidRooms.length; j++) {
            const a = nonVoidRooms[i];
            const b = nonVoidRooms[j];
            assert.ok(
              !rectsOverlapStrict(a, b),
              `Rooms "${a.id}" and "${b.id}" overlap`
            );
          }
        }
      });

      it('has walkable spawn, reachable board, and >= 90% walkable area connectivity on 10-unit grid', () => {
        assert.ok(
          isWalkablePoint(plan.spawn.x, plan.spawn.y, plan, AVATAR_RADIUS),
          `Spawn (${plan.spawn.x}, ${plan.spawn.y}) is not walkable`
        );

        const b = plan.bounds;
        const xStart = b.x + AVATAR_RADIUS;
        const xEnd = b.x + b.w - AVATAR_RADIUS;
        const yStart = b.y + AVATAR_RADIUS;
        const yEnd = b.y + b.h - AVATAR_RADIUS;

        // Walkable cells exclude void & all room obstacles + board at radius 22
        const walkable = new Set();
        const coords = [];
        for (let x = xStart; x <= xEnd; x += GRID_STEP) {
          for (let y = yStart; y <= yEnd; y += GRID_STEP) {
            if (isWalkablePoint(x, y, plan, AVATAR_RADIUS)) {
              const cellKey = `${x},${y}`;
              walkable.add(cellKey);
              coords.push([x, y]);
            }
          }
        }
        assert.ok(coords.length > 0, 'No walkable cells on 10-unit grid');

        // Snap spawn to nearest walkable 10-unit grid cell
        let startCell = null;
        let bestDist = Infinity;
        for (const [x, y] of coords) {
          const d = (x - plan.spawn.x) ** 2 + (y - plan.spawn.y) ** 2;
          if (d < bestDist) {
            bestDist = d;
            startCell = [x, y];
          }
        }
        assert.ok(startCell && bestDist <= GRID_STEP * GRID_STEP, 'Spawn is not near any walkable grid cell');

        // BFS 4-connected reachability
        const visited = new Set([`${startCell[0]},${startCell[1]}`]);
        const queue = [startCell];
        const boardCx = plan.board.x + plan.board.w / 2;
        const boardCy = plan.board.y + plan.board.h / 2;
        let boardReachable = false;

        for (let head = 0; head < queue.length; head++) {
          const [cx, cy] = queue[head];
          const distToBoard = Math.hypot(cx - boardCx, cy - boardCy);
          if (distToBoard <= plan.boardRadius) {
            boardReachable = true;
          }
          const neighbors = [
            [cx + GRID_STEP, cy],
            [cx - GRID_STEP, cy],
            [cx, cy + GRID_STEP],
            [cx, cy - GRID_STEP]
          ];
          for (const [nx, ny] of neighbors) {
            const nk = `${nx},${ny}`;
            if (walkable.has(nk) && !visited.has(nk)) {
              visited.add(nk);
              queue.push([nx, ny]);
            }
          }
        }

        assert.ok(boardReachable, 'Board is not reachable within boardRadius from spawn');
        const pct = (visited.size / walkable.size) * 100;
        assert.ok(
          pct >= 90,
          `Reachable region covers only ${pct.toFixed(1)}% of walkable cells (expected >= 90%)`
        );

        if (key === 'dir-sistem-informasi') {
          const isReached = (pred) =>
            [...visited].some((k) => {
              const [x, y] = k.split(',').map(Number);
              return pred(x, y);
            });
          assert.ok(isReached((x, y) => x >= 1010 && x <= 1074 && y < 192), 'LOBBY LIFT corridor must be passable');
          assert.ok(isReached((x, y) => x < 272 && y >= 192 && y <= 257), 'West corridor must be passable');
          assert.ok(isReached((x, y) => x > 1220 && y >= 192 && y <= 257), 'East corridor must be passable');
          assert.ok(isReached((x, y) => x >= 272 && x <= 728 && y < 192), 'North open area must be reachable');
          assert.ok(isReached((x, y) => x >= 272 && x <= 728 && y > 257), 'South open area must be reachable');
        }

        if (key === 'biro-perencanaan-kerja-sama') {
          const isReached = (pred) =>
            [...visited].some((k) => {
              const [x, y] = k.split(',').map(Number);
              return pred(x, y);
            });
          assert.ok(isReached((x, y) => x >= 1010 && x <= 1074 && y < 192), 'LOBBY LIFT corridor must be passable');
          assert.ok(isReached((x, y) => x < 272 && y >= 192 && y <= 262), 'West corridor must be passable');
          assert.ok(isReached((x, y) => x > 1220 && y >= 192 && y <= 262), 'East corridor must be passable');
          assert.ok(isReached((x, y) => x >= 444 && x <= 900 && y < 192), 'North open area must be reachable');
          assert.ok(isReached((x, y) => x >= 444 && x <= 950 && y > 262), 'South open area must be reachable');
        }
      });
    });
  }
});
