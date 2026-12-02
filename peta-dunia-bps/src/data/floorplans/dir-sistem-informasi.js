// Floor plan data for Direktorat Sistem Informasi Statistik (dir-sistem-informasi)
// Calibrated at 1.32 world units per sketch pixel from the architectural sketch.

export const DIR_SISTEM_INFORMASI_PLAN = {
  unitId: 'dir-sistem-informasi',
  title: 'Lantai kantor',
  bounds: { x: 30, y: 70, w: 1340, h: 365 },
  spawn: { x: 1042, y: 225 },
  board: {
    x: 728,
    y: 76,
    w: 46,
    h: 118,
    radius: 18,
    label: 'Papan Informasi'
  },
  boardRadius: 80,
  rooms: [
    // Exterior corner cutouts (solid collision obstacles, drawn as stage background)
    { id: 'void-barat-laut', name: '', x: 30, y: 70, w: 78, h: 187, kind: 'void' },
    { id: 'void-tenggara', name: '', x: 1296, y: 265, w: 74, h: 170, kind: 'void' },

    // Top wing (y: 70..192)
    { id: 'teknisi-it', name: 'TEKNISI IT', x: 108, y: 70, w: 164, h: 122, kind: 'carpet' },
    { id: 'r-cat', name: 'R. CAT', x: 784, y: 70, w: 170, h: 122, kind: 'carpet' },
    { id: 'lift-kiri', name: 'LIFT', x: 954, y: 70, w: 56, h: 122, kind: 'tile' },
    // Open walkable LOBBY LIFT corridor: x 1010..1074 (w=64 >= 60)
    { id: 'lift-kanan', name: 'LIFT', x: 1074, y: 70, w: 56, h: 122, kind: 'tile' },
    { id: 'toilet-wanita', name: 'TOILET WANITA', x: 1130, y: 70, w: 86, h: 122, kind: 'tile' },
    { id: 'toilet-pria', name: 'TOILET PRIA', x: 1216, y: 70, w: 80, h: 122, kind: 'tile' },
    { id: 'tangga-darurat-2', name: 'TANGGA DARURAT', x: 1296, y: 70, w: 74, h: 195, kind: 'tile' },

    // Bottom-left wing (service core, y: 257..435)
    { id: 'tangga-darurat-1', name: 'TANGGA DARURAT', x: 30, y: 257, w: 78, h: 178, kind: 'tile' },
    { id: 'me', name: 'ME', x: 108, y: 257, w: 68, h: 76, kind: 'tile' },
    { id: 'ahu', name: 'AHU', x: 176, y: 257, w: 96, h: 92, kind: 'tile' },
    { id: 'lift-barang', name: 'LIFT BARANG', x: 108, y: 333, w: 68, h: 102, kind: 'tile' },
    { id: 'pantry', name: 'PANTRY', x: 176, y: 349, w: 96, h: 86, kind: 'wood' },

    // Bottom-right wing (y: 257..435)
    {
      id: 'r-fungsional-1',
      name: 'R. FUNGSIONAL MADYA',
      x: 784,
      y: 257,
      w: 170,
      h: 178,
      kind: 'carpet',
      group: 'r-fungsional-madya'
    },
    { id: 'halo-sis', name: 'HALO SIS', x: 954, y: 257, w: 98, h: 88, kind: 'green' },
    {
      id: 'r-fungsional-2',
      name: 'R. FUNGSIONAL MADYA',
      x: 954,
      y: 345,
      w: 98,
      h: 90,
      kind: 'carpet',
      group: 'r-fungsional-madya'
    },
    { id: 'r-lab-komputer', name: 'R. LAB KOMPUTER', x: 1052, y: 257, w: 172, h: 178, kind: 'carpet' },
    { id: 'ruang-timur-lab', name: '', x: 1224, y: 257, w: 72, h: 178, kind: 'carpet' }
  ],
  labels: [
    {
      text: 'DIREKTORAT SISTEM INFORMASI STATISTIK',
      x: 500,
      y: 160,
      size: 19,
      align: 'center',
      maxWidth: 440
    },
    {
      text: 'DIREKTORAT SISTEM INFORMASI STATISTIK',
      x: 528,
      y: 354,
      size: 20,
      align: 'center',
      maxWidth: 440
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
    { type: 'desk', x: 295, y: 80 },
    { type: 'desk', x: 365, y: 80 },
    { type: 'desk', x: 435, y: 80 },
    { type: 'desk', x: 505, y: 80 },
    { type: 'desk', x: 575, y: 80 },
    { type: 'desk', x: 645, y: 80 },

    { type: 'desk', x: 310, y: 276 },
    { type: 'desk', x: 380, y: 276 },
    { type: 'desk', x: 450, y: 276 },
    { type: 'desk', x: 520, y: 276 },
    { type: 'desk', x: 590, y: 276 },
    { type: 'desk', x: 660, y: 276 },
    { type: 'desk', x: 310, y: 384 },
    { type: 'desk', x: 380, y: 384 },
    { type: 'desk', x: 450, y: 384 },
    { type: 'desk', x: 520, y: 384 },
    { type: 'desk', x: 590, y: 384 },
    { type: 'desk', x: 660, y: 384 },

    // Two freestanding structural columns in the open area (decorative only)
    { type: 'pillar', x: 435, y: 246, w: 16, h: 22 },
    { type: 'pillar', x: 605, y: 246, w: 16, h: 22 },

    // Corridor & corner plants (matching Biro SDM mood)
    { type: 'plant', x: 132, y: 214 },
    { type: 'plant', x: 708, y: 88 },
    { type: 'plant', x: 292, y: 276 },
    { type: 'plant', x: 758, y: 276 },
    { type: 'plant', x: 936, y: 208 },
    { type: 'plant', x: 1264, y: 214 },

    // Doors along corridor walls matching the sketch
    { type: 'door', roomId: 'teknisi-it', side: 'bottom', t: 0.85 },
    { type: 'door', roomId: 'r-cat', side: 'bottom', t: 0.14 },
    { type: 'door', roomId: 'toilet-wanita', side: 'bottom', t: 0.28 },
    { type: 'door', roomId: 'toilet-pria', side: 'bottom', t: 0.25 },
    { type: 'door', roomId: 'tangga-darurat-2', side: 'left', t: 0.82 },
    { type: 'door', roomId: 'ahu', side: 'top', t: 0.5 },
    { type: 'door', roomId: 'r-fungsional-1', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'halo-sis', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'r-lab-komputer', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'r-lab-komputer', side: 'top', t: 0.78 },
    { type: 'door', roomId: 'ruang-timur-lab', side: 'top', t: 0.3 },

    // Room interiors (below top label plate when h >= 120, edge-tucked when h < 120)
    // TEKNISI IT
    { type: 'desk', x: 120, y: 130, layer: 'room' },
    { type: 'desk', x: 190, y: 130, layer: 'room' },
    { type: 'plant', x: 256, y: 176, layer: 'room' },
    // R. CAT
    { type: 'desk', x: 822, y: 128, layer: 'room' },
    { type: 'desk', x: 888, y: 128, layer: 'room' },
    { type: 'plant', x: 798, y: 176, layer: 'room' },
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
    { type: 'box', x: 1306, y: 138, w: 54, h: 108, fill: 'tile', r: 2, lw: 2 },
    { type: 'stairLines', x0: 1306, x1: 1360, y0: 148, y1: 244, step: 10 },
    // TANGGA DARURAT (west)
    { type: 'box', x: 40, y: 325, w: 58, h: 96, fill: 'tile', r: 2, lw: 2 },
    { type: 'stairLines', x0: 40, x1: 98, y0: 335, y1: 418, step: 10 },
    // ME & AHU
    { type: 'box', x: 114, y: 312, w: 56, h: 14, fill: 'tile', r: 2, lw: 2 },
    { type: 'box', x: 186, y: 324, w: 76, h: 16, fill: 'tile', r: 2, lw: 2 },
    // LIFT BARANG
    { type: 'box', x: 116, y: 412, w: 52, h: 14, fill: 'wood', r: 2, lw: 2 },
    // PANTRY
    { type: 'box', x: 184, y: 356, w: 80, h: 12, fill: 'wood', r: 2, lw: 2 },
    { type: 'box', x: 192, y: 358, w: 16, h: 8, fill: 'glass', r: 2, lw: 1.5 },
    { type: 'disc', x: 246, y: 416, r: 9, fill: 'wood', lw: 2 },
    { type: 'plant', x: 194, y: 422, layer: 'room' },
    // R. FUNGSIONAL MADYA (grouped L-shape)
    { type: 'desk', x: 798, y: 336, layer: 'room' },
    { type: 'desk', x: 882, y: 336, layer: 'room' },
    { type: 'sofa', x: 816, y: 406, w: 86, h: 18 },
    { type: 'plant', x: 936, y: 418, layer: 'room' },
    { type: 'roundTable', x: 1003, y: 390 },
    // HALO SIS
    { type: 'sofa', x: 966, y: 320, w: 54, h: 16 },
    { type: 'plant', x: 1036, y: 326, layer: 'room' },
    // R. LAB KOMPUTER
    { type: 'desk', x: 1068, y: 322, layer: 'room' },
    { type: 'desk', x: 1150, y: 322, layer: 'room' },
    { type: 'desk', x: 1068, y: 378, layer: 'room' },
    { type: 'desk', x: 1150, y: 378, layer: 'room' },
    // Unlabeled room east of lab
    { type: 'roundTable', x: 1260, y: 340 },
    { type: 'sofa', x: 1236, y: 404, w: 48, h: 16 },
    { type: 'plant', x: 1278, y: 282, layer: 'room' }
  ]
};

export default DIR_SISTEM_INFORMASI_PLAN;
