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
      x: 528,
      y: 140,
      size: 22,
      align: 'center',
      maxWidth: 440
    },
    {
      text: 'DIREKTORAT SISTEM INFORMASI STATISTIK',
      x: 528,
      y: 356,
      size: 22,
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
    // Two freestanding structural columns in the open area (decorative only)
    { type: 'pillar', x: 435, y: 246, w: 16, h: 22 },
    { type: 'pillar', x: 605, y: 246, w: 16, h: 22 },

    // Doors along corridor walls matching the sketch
    { type: 'door', roomId: 'teknisi-it', side: 'bottom', t: 0.85 },
    { type: 'door', roomId: 'r-cat', side: 'bottom', t: 0.14 },
    { type: 'door', roomId: 'toilet-wanita', side: 'bottom', t: 0.28 },
    { type: 'door', roomId: 'toilet-pria', side: 'bottom', t: 0.25 },
    { type: 'door', roomId: 'tangga-darurat-2', side: 'left', t: 0.82 },
    { type: 'door', roomId: 'r-fungsional-1', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'halo-sis', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'r-lab-komputer', side: 'top', t: 0.25 },
    { type: 'door', roomId: 'r-lab-komputer', side: 'top', t: 0.78 },
    { type: 'door', roomId: 'ruang-timur-lab', side: 'top', t: 0.3 }
  ]
};

export default DIR_SISTEM_INFORMASI_PLAN;
