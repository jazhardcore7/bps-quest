// Floor plan data for Biro Perencanaan dan Kerja Sama (biro-perencanaan-kerja-sama)
// Calibrated at 0.80 world units per sketch pixel from the architectural sketch (5850 cm footprint).

export const BIRO_PERENCANAAN_PLAN = {
  unitId: 'biro-perencanaan-kerja-sama',
  title: 'Lantai kantor',
  bounds: { x: 30, y: 70, w: 1340, h: 370 },
  spawn: { x: 1042, y: 227 },
  board: {
    x: 908,
    y: 70,
    w: 46,
    h: 118,
    radius: 18,
    label: 'Papan Informasi'
  },
  boardRadius: 80,
  rooms: [
    // Exterior corner cutouts (solid collision obstacles, drawn as stage background)
    { id: 'void-barat-laut', name: '', x: 30, y: 70, w: 78, h: 192, kind: 'void' },
    { id: 'void-tenggara', name: '', x: 1296, y: 270, w: 74, h: 170, kind: 'void' },

    // Top wing (y: 70..192)
    { id: 'arsip', name: 'ARSIP', x: 108, y: 70, w: 116, h: 118, kind: 'carpet' },
    { id: 'lift-kiri', name: 'LIFT', x: 954, y: 70, w: 56, h: 122, kind: 'tile' },
    // Open walkable LOBBY LIFT corridor: x 1010..1074 (w=64 >= 60)
    { id: 'lift-kanan', name: 'LIFT', x: 1074, y: 70, w: 56, h: 122, kind: 'tile' },
    { id: 'toilet-wanita', name: 'TOILET WANITA', x: 1130, y: 70, w: 86, h: 122, kind: 'tile' },
    { id: 'toilet-pria', name: 'TOILET PRIA', x: 1216, y: 70, w: 80, h: 122, kind: 'tile' },
    { id: 'tangga-darurat-2', name: 'TANGGA DARURAT', x: 1296, y: 70, w: 74, h: 200, kind: 'tile' },

    // Bottom-left service, prayer, and leadership support wing (y: 262..440)
    { id: 'tangga-darurat-1', name: 'TANGGA DARURAT', x: 30, y: 262, w: 78, h: 178, kind: 'tile' },
    { id: 'me', name: 'ME', x: 108, y: 262, w: 68, h: 76, kind: 'tile' },
    { id: 'ahu', name: 'AHU', x: 176, y: 262, w: 96, h: 92, kind: 'tile' },
    { id: 'lift-barang', name: 'LIFT BARANG', x: 108, y: 338, w: 68, h: 102, kind: 'tile' },
    { id: 'pantry', name: 'PANTRY', x: 176, y: 354, w: 96, h: 86, kind: 'wood' },
    { id: 'wudhu', name: 'WUDHU', x: 272, y: 262, w: 78, h: 62, kind: 'tile' },
    { id: 'sholat', name: 'SHOLAT', x: 272, y: 324, w: 78, h: 116, kind: 'green' },
    {
      id: 'kabag-manrisk',
      name: 'KEPALA BAGIAN MANRISK DAN DUKUNGAN STRATEGIS PIMPINAN',
      x: 350,
      y: 262,
      w: 94,
      h: 118,
      kind: 'carpet'
    },
    { id: 'r-laktasi', name: 'R. LAKTASI', x: 350, y: 380, w: 94, h: 60, kind: 'green' },

    // Bottom-right leadership & meeting wing (y: 262..440)
    { id: 'sekretaris', name: 'SEKRETARIS', x: 954, y: 262, w: 214, h: 76, kind: 'wood' },
    { id: 'r-rapat', name: 'R. RAPAT', x: 954, y: 338, w: 214, h: 102, kind: 'carpet' },
    {
      id: 'kepala-biro',
      name: 'KEPALA BIRO PERENCANAAN DAN KERJASAMA',
      x: 1168,
      y: 262,
      w: 128,
      h: 178,
      kind: 'carpet'
    }
  ],
  labels: [
    {
      text: 'BIRO PERENCANAAN DAN KERJASAMA',
      x: 528,
      y: 160,
      size: 19,
      align: 'center',
      maxWidth: 460
    },
    {
      text: 'BIRO PERENCANAAN DAN KERJASAMA',
      x: 695,
      y: 352,
      size: 20,
      align: 'center',
      maxWidth: 460
    },
    {
      text: 'LOBBY LIFT',
      x: 1042,
      y: 130,
      size: 13,
      align: 'center',
      maxWidth: 54
    }
  ],
  decor: [
    // Open-plan employee workstations (north & south bays, clear of main corridor & labels)
    { type: 'desk', x: 256, y: 80 },
    { type: 'desk', x: 328, y: 80 },
    { type: 'desk', x: 400, y: 80 },
    { type: 'desk', x: 472, y: 80 },
    { type: 'desk', x: 544, y: 80 },
    { type: 'desk', x: 616, y: 80 },
    { type: 'desk', x: 688, y: 80 },
    { type: 'desk', x: 760, y: 80 },

    { type: 'desk', x: 480, y: 278 },
    { type: 'desk', x: 552, y: 278 },
    { type: 'desk', x: 624, y: 278 },
    { type: 'desk', x: 696, y: 278 },
    { type: 'desk', x: 768, y: 278 },
    { type: 'desk', x: 840, y: 278 },
    { type: 'desk', x: 480, y: 386 },
    { type: 'desk', x: 552, y: 386 },
    { type: 'desk', x: 624, y: 386 },
    { type: 'desk', x: 696, y: 386 },
    { type: 'desk', x: 768, y: 386 },
    { type: 'desk', x: 840, y: 386 },

    // Two freestanding structural columns in the central open workspace (decorative only)
    { type: 'pillar', x: 608, y: 248, w: 16, h: 22 },
    { type: 'pillar', x: 780, y: 248, w: 16, h: 22 },
    // Bay 5 vertical partition cue (warm wood divider in Biro SDM style)
    { type: 'box', x: 858, y: 74, w: 6, h: 116, fill: 'wood', r: 2, lw: 2, layer: 'floor' },

    // Corridor & corner plants (matching Biro SDM mood)
    { type: 'plant', x: 126, y: 212 },
    { type: 'plant', x: 886, y: 88 },
    { type: 'plant', x: 460, y: 278 },
    { type: 'plant', x: 932, y: 278 },
    { type: 'plant', x: 1264, y: 214 },

    // Doors along corridor walls matching the sketch
    { type: 'door', roomId: 'arsip', side: 'bottom', t: 0.55 },
    { type: 'door', roomId: 'toilet-wanita', side: 'bottom', t: 0.28 },
    { type: 'door', roomId: 'toilet-pria', side: 'bottom', t: 0.25 },
    { type: 'door', roomId: 'tangga-darurat-2', side: 'left', t: 0.85 },
    { type: 'door', roomId: 'ahu', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'wudhu', side: 'top', t: 0.65 },
    { type: 'door', roomId: 'kabag-manrisk', side: 'right', t: 0.28 },
    { type: 'door', roomId: 'r-laktasi', side: 'right', t: 0.5 },
    { type: 'door', roomId: 'sekretaris', side: 'top', t: 0.88 },

    // Room interiors (below top label plate when h >= 120, edge-tucked when h < 120)
    // ARSIP (storage shelves flanking centered label)
    { type: 'box', x: 116, y: 78, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 116, y: 94, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 194, y: 78, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 194, y: 94, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    // LIFT (left & right shafts)
    { type: 'box', x: 962, y: 118, w: 40, h: 28, fill: 'wood', r: 3, lw: 2 },
    { type: 'box', x: 962, y: 154, w: 40, h: 28, fill: 'wood', r: 3, lw: 2 },
    { type: 'box', x: 1082, y: 118, w: 40, h: 28, fill: 'wood', r: 3, lw: 2 },
    { type: 'box', x: 1082, y: 154, w: 40, h: 28, fill: 'wood', r: 3, lw: 2 },
    // TOILET WANITA
    { type: 'toilet', x: 1156, y: 158 },
    { type: 'toilet', x: 1190, y: 158 },
    // TOILET PRIA
    { type: 'toilet', x: 1240, y: 158 },
    { type: 'toilet', x: 1272, y: 158 },
    // TANGGA DARURAT (east)
    { type: 'box', x: 1306, y: 138, w: 54, h: 112, fill: 'tile', r: 2, lw: 2 },
    { type: 'stairLines', x0: 1306, x1: 1360, y0: 148, y1: 246, step: 10 },
    // TANGGA DARURAT (west)
    { type: 'box', x: 40, y: 326, w: 58, h: 98, fill: 'tile', r: 2, lw: 2 },
    { type: 'stairLines', x0: 40, x1: 98, y0: 336, y1: 420, step: 10 },
    // ME & AHU
    { type: 'box', x: 114, y: 317, w: 56, h: 14, fill: 'tile', r: 2, lw: 2 },
    { type: 'box', x: 186, y: 329, w: 76, h: 16, fill: 'tile', r: 2, lw: 2 },
    // LIFT BARANG
    { type: 'box', x: 116, y: 417, w: 52, h: 14, fill: 'wood', r: 2, lw: 2 },
    // PANTRY
    { type: 'box', x: 184, y: 361, w: 80, h: 12, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 192, y: 363, w: 16, h: 8, fill: 'glass', r: 2, lw: 1.5 },
    { type: 'disc', x: 246, y: 421, r: 9, fill: 'wood', lw: 2 },
    { type: 'plant', x: 194, y: 427, layer: 'room' },
    // WUDHU
    { type: 'box', x: 280, y: 309, w: 62, h: 8, fill: 'glass', r: 2, lw: 1.5 },
    // SHOLAT (prayer rugs framing centered label)
    { type: 'prayerRug', x: 278, y: 332 },
    { type: 'prayerRug', x: 314, y: 332 },
    { type: 'prayerRug', x: 278, y: 410 },
    { type: 'prayerRug', x: 314, y: 410 },
    // SEKRETARIS
    { type: 'sofa', x: 964, y: 273, w: 18, h: 54 },
    { type: 'disc', x: 996, y: 300, r: 8, fill: 'wood', lw: 2 },
    { type: 'plant', x: 1152, y: 322, layer: 'room' },
    // R. RAPAT
    { type: 'chairsAlong', x: 992, y0: 366, y1: 410, count: 3 },
    { type: 'chairsAlong', x: 1130, y0: 366, y1: 410, count: 3 },
    { type: 'box', x: 1004, y: 354, w: 114, h: 68, fill: 'wood', r: 6 },
    { type: 'plant', x: 968, y: 424, layer: 'room' },
    // KEPALA BIRO PERENCANAAN DAN KERJASAMA
    // (furniture starts at y 378: the wrapped label plate reaches down to y 370)
    { type: 'box', x: 1196, y: 388, w: 68, h: 42, fill: 'rug', r: 4, lw: 2 },
    { type: 'desk', x: 1205, y: 380, layer: 'room' },
    { type: 'sofa', x: 1272, y: 378, w: 16, h: 52 },
    { type: 'plant', x: 1182, y: 422, layer: 'room' }
  ]
};

export default BIRO_PERENCANAAN_PLAN;
