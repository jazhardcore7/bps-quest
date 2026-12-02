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
      x: 560,
      y: 140,
      size: 20,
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
    // Two freestanding structural columns in the central open workspace (decorative only)
    { type: 'pillar', x: 608, y: 248, w: 16, h: 22 },
    { type: 'pillar', x: 780, y: 248, w: 16, h: 22 },
    // Bay 5 vertical partition cue (non-solid floor decor)
    { type: 'box', x: 858, y: 74, w: 6, h: 116, fill: '#B8860B', r: 1, lw: 1.5, layer: 'floor' },

    // Doors along corridor walls matching the sketch
    { type: 'door', roomId: 'arsip', side: 'bottom', t: 0.55 },
    { type: 'door', roomId: 'toilet-wanita', side: 'bottom', t: 0.28 },
    { type: 'door', roomId: 'toilet-pria', side: 'bottom', t: 0.25 },
    { type: 'door', roomId: 'tangga-darurat-2', side: 'left', t: 0.85 },
    { type: 'door', roomId: 'kabag-manrisk', side: 'right', t: 0.28 },
    { type: 'door', roomId: 'r-laktasi', side: 'right', t: 0.5 },
    { type: 'door', roomId: 'sekretaris', side: 'top', t: 0.88 }
  ]
};

export default BIRO_PERENCANAAN_PLAN;
