// Floor plan data for Biro Sumber Daya Manusia (biro-sdm)
// Copied verbatim from the original hardcoded OfficeScreen & office-art values.

export const BIRO_SDM_PLAN = {
  unitId: 'biro-sdm',
  title: 'Lantai kantor',
  bounds: { x: 70, y: 70, w: 1215, h: 430 },
  spawn: { x: 700, y: 290 },
  board: {
    x: 765,
    y: 95,
    w: 46,
    h: 140,
    radius: 18,
    label: 'Papan Informasi'
  },
  boardRadius: 80,
  rooms: [
    { id: 'rapat-2', name: 'Rapat 2', x: 70, y: 70, w: 120, h: 170, kind: 'carpet' },
    { id: 'pintu-keluar', name: 'Pintu Keluar', x: 818, y: 70, w: 180, h: 175, kind: 'tile' },
    { id: 'wc-perempuan', name: 'WC Perempuan', x: 1000, y: 70, w: 140, h: 155, kind: 'tile' },
    { id: 'wc-pria', name: 'WC Pria', x: 1145, y: 70, w: 125, h: 155, kind: 'tile' },
    { id: 'r-sholat', name: 'R. Sholat', x: 125, y: 310, w: 165, h: 85, kind: 'green' },
    { id: 'r-pembinaan', name: 'R. Pembinaan', x: 290, y: 305, w: 100, h: 90, kind: 'carpet' },
    { id: 'r-pantry-1', name: 'R. Pantry', x: 125, y: 395, w: 140, h: 105, kind: 'wood' },
    { id: 'perkap', name: 'Perkap', x: 265, y: 395, w: 125, h: 55, kind: 'carpet' },
    { id: 'r-pantry-2', name: 'R. Pantry', x: 265, y: 450, w: 125, h: 50, kind: 'wood' },
    { id: 'r-kolaborasi', name: 'R. Kolaborasi', x: 440, y: 310, w: 140, h: 180, kind: 'green' },
    { id: 'r-tunggu', name: 'R. Tunggu', x: 873, y: 310, w: 90, h: 185, kind: 'wood' },
    { id: 'rapat-1', name: 'Rapat 1', x: 963, y: 310, w: 140, h: 180, kind: 'carpet' },
    { id: 'kepala-biro-sdm', name: 'Ruang Kepala Biro SDM', x: 1105, y: 305, w: 175, h: 185, kind: 'carpet' }
  ],
  labels: [
    { text: 'Area Meja Pegawai', x: 380, y: 170, size: 26 },
    { text: 'Area Meja Pegawai', x: 620, y: 415, size: 26 }
  ],
  decor: [
    // Open-plan desks ("Area Meja Pegawai")
    { type: 'desk', x: 220, y: 88 },
    { type: 'desk', x: 290, y: 88 },
    { type: 'desk', x: 360, y: 88 },
    { type: 'desk', x: 430, y: 88 },
    { type: 'desk', x: 500, y: 88 },
    { type: 'desk', x: 570, y: 88 },
    { type: 'desk', x: 640, y: 88 },
    { type: 'desk', x: 220, y: 200 },
    { type: 'desk', x: 290, y: 200 },
    { type: 'desk', x: 360, y: 200 },
    { type: 'desk', x: 500, y: 200 },
    { type: 'desk', x: 570, y: 200 },
    { type: 'desk', x: 640, y: 200 },
    { type: 'desk', x: 600, y: 330 },
    { type: 'desk', x: 670, y: 330 },
    { type: 'desk', x: 740, y: 330 },
    { type: 'desk', x: 810, y: 330 },
    { type: 'desk', x: 600, y: 450 },
    { type: 'desk', x: 670, y: 450 },
    { type: 'desk', x: 740, y: 450 },
    { type: 'desk', x: 810, y: 450 },

    // Corridor plants
    { type: 'plant', x: 92, y: 258 },
    { type: 'plant', x: 708, y: 80 },
    { type: 'plant', x: 415, y: 484 },
    { type: 'plant', x: 855, y: 270 },
    { type: 'plant', x: 1262, y: 262 },
    { type: 'plant', x: 1020, y: 270 },

    // Doors (visual cues along room walls)
    { type: 'door', roomId: 'rapat-2', side: 'bottom', t: 0.5 },
    { type: 'door', roomId: 'pintu-keluar', side: 'bottom', t: 0.5 },
    { type: 'door', roomId: 'wc-perempuan', side: 'bottom', t: 0.5 },
    { type: 'door', roomId: 'wc-pria', side: 'bottom', t: 0.5 },
    { type: 'door', roomId: 'r-sholat', side: 'top', t: 0.2 },
    { type: 'door', roomId: 'r-pembinaan', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'r-pantry-1', side: 'left', t: 0.5 },
    { type: 'door', roomId: 'perkap', side: 'right', t: 0.5 },
    { type: 'door', roomId: 'r-pantry-2', side: 'right', t: 0.5 },
    { type: 'door', roomId: 'r-kolaborasi', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'r-tunggu', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'rapat-1', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'kepala-biro-sdm', side: 'top', t: 0.3 },

    // Room interiors
    // Rapat 2
    { type: 'chairsAlong', x: 98, y0: 140, y1: 200, count: 3 },
    { type: 'chairsAlong', x: 162, y0: 140, y1: 200, count: 3 },
    { type: 'box', x: 108, y: 128, w: 44, h: 84, fill: 'wood', r: 6 },
    // Rapat 1
    { type: 'chairsAlong', x: 995, y0: 380, y1: 450, count: 3 },
    { type: 'chairsAlong', x: 1071, y0: 380, y1: 450, count: 3 },
    { type: 'box', x: 1005, y: 365, w: 56, h: 100, fill: 'wood', r: 6 },
    // Ruang Kepala Biro SDM
    { type: 'box', x: 1170, y: 445, w: 92, h: 34, fill: 'rug', r: 4, lw: 2 },
    { type: 'disc', x: 1216, y: 422, r: 8, fill: 'inkSoft' },
    { type: 'desk', x: 1191, y: 382, layer: 'room' },
    { type: 'sofa', x: 1116, y: 392, w: 18, h: 72 },
    { type: 'plant', x: 1266, y: 466, layer: 'room' },
    // Pintu Keluar
    { type: 'box', x: 856, y: 118, w: 104, h: 70, fill: 'tile', r: 2, lw: 2 },
    { type: 'stairLines', x0: 856, x1: 960, y0: 128, y1: 188, step: 10 },
    { type: 'box', x: 878, y: 206, w: 60, h: 16, fill: 'rug', r: 3, lw: 2 },
    // WC Perempuan
    { type: 'toilet', x: 1030, y: 160 },
    { type: 'toilet', x: 1070, y: 160 },
    { type: 'toilet', x: 1110, y: 160 },
    // WC Pria
    { type: 'toilet', x: 1180, y: 160 },
    { type: 'toilet', x: 1235, y: 160 },
    // R. Sholat
    { type: 'prayerRug', x: 138, y: 368 },
    { type: 'prayerRug', x: 176, y: 368 },
    { type: 'prayerRug', x: 214, y: 368 },
    { type: 'prayerRug', x: 252, y: 368 },
    // R. Pembinaan
    { type: 'plant', x: 376, y: 376, layer: 'room' },
    // R. Pantry (upper)
    { type: 'box', x: 132, y: 402, w: 126, h: 14, fill: 'wood', r: 2 },
    { type: 'box', x: 140, y: 404, w: 18, h: 10, fill: 'glass', r: 2, lw: 1.5 },
    { type: 'disc', x: 232, y: 478, r: 11, fill: 'wood', lw: 2.5 },
    { type: 'plant', x: 142, y: 482, layer: 'room' },
    // R. Pantry (lower)
    { type: 'box', x: 276, y: 486, w: 104, h: 8, fill: 'wood', r: 2, lw: 2 },
    // Perkap
    { type: 'box', x: 360, y: 402, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 360, y: 416, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 360, y: 430, w: 22, h: 13, fill: 'wood', r: 2, lw: 2 },
    // R. Kolaborasi
    { type: 'roundTable', x: 480, y: 392 },
    { type: 'roundTable', x: 540, y: 440 },
    { type: 'sofa', x: 452, y: 468, w: 54, h: 16 },
    // R. Tunggu
    { type: 'sofa', x: 881, y: 362, w: 18, h: 80 },
    { type: 'disc', x: 928, y: 402, r: 9, fill: 'wood', lw: 2.5 },
    { type: 'plant', x: 944, y: 470, layer: 'room' }
  ]
};

export default BIRO_SDM_PLAN;
