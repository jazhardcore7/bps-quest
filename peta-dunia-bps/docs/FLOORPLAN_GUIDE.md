# Panduan Menambahkan Denah Lantai Unit Kerja (`Floor Plan`)

Panduan ini menjelaskan cara menambahkan denah lantai kantor baru (biro, direktorat, pusat, atau inspektorat) pada layar Kantor (`#/office/<unitId>`), lengkap dengan contoh dari **Biro SDM** (`biro-sdm`), **Direktorat Sistem Informasi Statistik** (`dir-sistem-informasi`), dan **Biro Perencanaan dan Kerja Sama** (`biro-perencanaan-kerja-sama`).

---

## 1. Struktur Berkas

Semua denah tersimpan di `src/data/floorplans/`:

- `src/data/floorplans/index.js` — registri `FLOOR_PLANS`, `getFloorPlan(unitId)`, dan `hasFloorPlan(unitId)`.
- `src/data/floorplans/biro-sdm.js` — contoh denah **Biro SDM** (`biro-sdm`, rute alias `#/office` dan `#/office/biro-sdm`).
- `src/data/floorplans/dir-sistem-informasi.js` — contoh denah **Direktorat Sistem Informasi Statistik** (`dir-sistem-informasi`, rute `#/office/dir-sistem-informasi`).
- `src/data/floorplans/biro-perencanaan-kerja-sama.js` — contoh denah **Biro Perencanaan dan Kerja Sama** (`biro-perencanaan-kerja-sama`, rute `#/office/biro-perencanaan-kerja-sama`).
- `src/screens/office.js` — layar kanvas generik yang membaca data dari `getFloorPlan(unitId)`.
- `src/ui/office-art.js` — modul gambar statis dan dinamis berbasis data denah.

---

## 2. Format Data Denah

Setiap berkas denah mengekspor satu objek konfigurasi dengan struktur berikut:

```js
export const CONTOH_PLAN = {
  unitId: 'dir-sistem-informasi', // harus ada di src/data/bps-structure.json
  title: 'Lantai kantor',           // subjudul di kartu HUD kiri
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
    { id: 'teknisi-it', name: 'TEKNISI IT', x: 108, y: 70, w: 164, h: 122, kind: 'carpet' }
  ],
  labels: [
    { text: 'DIREKTORAT SISTEM INFORMASI STATISTIK', x: 528, y: 140, size: 22, align: 'center', maxWidth: 440 }
  ],
  decor: [
    { type: 'pillar', x: 435, y: 246, w: 16, h: 22 },
    { type: 'door', roomId: 'teknisi-it', side: 'bottom', t: 0.85 }
  ]
};
```

### Penjelasan field utama

- **`unitId`**: ID unik unit di [src/data/bps-structure.json](file:///d:/career/bps-quest/peta-dunia-bps/src/data/bps-structure.json). Menjadi kunci rute `#/office/<unitId>`, judul HUD (`shortName` atau `name`), tombol kembali (`#/island/<unit.island>`), dan parameter `openInfoPanel(unitId)`.
- **`title`**: Subjudul pada kartu HUD kiri (standar: `'Lantai kantor'`).
- **`bounds`**: Persegi panjang batas lantai dunia `{ x, y, w, h }`. Avatar dibatasi di dalam `bounds` yang diperkecil sejauh radius avatar (`22` unit) di keempat sisi.
- **`spawn`**: Titik awal avatar `{ x, y }` di area yang dapat dilalui (walkable), idealnya dekat pintu masuk atau lobi lift.
- **`board`**: Posisi dan ukuran **Papan Informasi** `{ x, y, w, h, radius, label }`. Papan ini sekaligus menjadi obstacle dan target interaksi tombol `E` atau klik.
- **`boardRadius`**: Radius interaksi dari pusat papan (`80` unit pada Biro SDM dan Dit. Sistem Informasi Statistik).
- **`rooms`**: Daftar persegi panjang obstacle ruangan `{ id, name, x, y, w, h, kind, group? }`:
  - `id`: unik dalam satu denah.
  - `name`: teks label persis dari sketsa. Gunakan `''` (string kosong) jika ruangan memang tidak berlabel atau bertipe `'void'`. Jangan gunakan karakter `[` atau `]`.
  - `kind`: jenis permukaan lantai (lihat Bagian 4).
  - `group` *(opsional)*: nama grup untuk menggabungkan beberapa persegi panjang yang bersentuhan (misalnya ruangan berbentuk **L**) agar digambar sebagai **satu ruangan utuh** tanpa garis pemisah di tengah, dan labelnya hanya digambar satu kali di bagian terbesar.
- **`labels`**: Label area terbuka `{ text, x, y, size, align?, maxWidth? }`.
- **`decor`**: Dekorasi non-kolisi seperti `{ type: 'desk', x, y }`, `{ type: 'plant', x, y }`, `{ type: 'pillar', x, y, w, h }`, `{ type: 'door', roomId, side, t }`, serta perabot interior ruangan (`box`, `disc`, `sofa`, `toilet`, `prayerRug`, `roundTable`, `chairsAlong`, `stairLines`). Tambahkan `layer: 'room'` pada `desk`/`plant` yang berada di dalam ruangan agar digambar di atas lantai ruangan.

---

## 3. Kalibrasi Skala dan Ukuran Dunia

Agar gerak avatar konsisten di seluruh kantor:

- Gunakan skala dunia yang sama dengan Biro SDM: **radius avatar = `22` unit** (diameter `44`) dan **kecepatan = `220` unit/detik**.
- Pertahankan ukuran total `bounds` dalam kisaran **`1400 x 700` unit dunia**.
- **Kalibrasi dari sketsa**: pilih satu ruangan pembanding pada sketsa yang ukurannya sebanding dengan ruangan di Biro SDM, lalu hitung rasio `unit / piksel`:
  - *Contoh Biro SDM*: `bounds` = `1215 x 430` (`x: 70..1285, y: 70..500`), `R. Sholat` = `165 x 85`, `Rapat 1` = `140 x 180`, `Ruang Kepala Biro SDM` = `175 x 185`.
  - *Contoh Dit. Sistem Informasi Statistik*: sketsa asli `1016 x 271` px dikalibrasi dengan faktor **`1.32` unit/px** (membandingkan `R. CAT` `129 x 83` px → `170 x 122` dan `R. LAB KOMPUTER` `131 x 129` px → `172 x 178`), menghasilkan `bounds` = `{ x: 30, y: 70, w: 1340, h: 365 }`.
  - *Contoh Biro Perencanaan dan Kerja Sama*: sketsa `1706 x 522` px (`5850 cm`: `300 + 7×750 + 300 cm`, 1 bay `750 cm` = `214` px → `~171` unit) dikalibrasi pada **`0.80` unit/px**, menghasilkan `bounds` = `{ x: 30, y: 70, w: 1340, h: 370 }`, dua potongan sudut luar `void`, Papan Informasi menempel rapat ke `lift-kiri` (celah `0`, koridor `74` unit ke `sekretaris`), serta **nol celah sempit `0 < gap < 50` unit**.
- **Lebar koridor dan celah pintu minimal `60` unit**: karena diameter avatar `44` unit, pastikan setiap lorong dan celah antar-ruangan/papan minimal `60` unit agar avatar tidak tersangkut atau menciptakan kantong buntu.
- **Ruangan berbentuk L**: pecah menjadi beberapa persegi panjang sumbu-sejajar (*axis-aligned*) yang bersentuhan tanpa tumpang-tindih, lalu beri `group` yang sama (contoh: `r-fungsional-1` dan `r-fungsional-2` memakai `group: 'r-fungsional-madya'`).
- **Skala kanvas & legibilitas label**: `src/screens/office.js` otomatis menghitung `worldScale` agar `bounds` muat di kanvas `920 x 382` CSS px (dengan *letterbox* latar belakang gelap bila rasio berbeda) serta mengkompensasi ukuran font label sebesar `SDM_WORLD_SCALE / worldScale` dan membungkus (*wrap*) teks panjang agar tidak keluar dari batas ruangan.

---

## 4. Daftar `kind` Ruangan

| `kind` | Warna / Pola Lantai | Contoh Pemakaian (SDM & Sistem Informasi) |
|---|---|---|
| `'carpet'` | Biru pastel berbintik (`--room-carpet`) | Ruang rapat, ruang pimpinan, `TEKNISI IT`, `R. CAT`, `R. FUNGSIONAL MADYA`, `R. LAB KOMPUTER`, ruangan tanpa label |
| `'tile'` | Abu-abu grid ubin (`--room-tile`) | `Pintu Keluar`, `WC Perempuan`/`WC Pria`, `TOILET WANITA`/`TOILET PRIA`, `TANGGA DARURAT`, `LIFT`, `LIFT BARANG`, `ME`, `AHU` |
| `'green'` | Hijau pastel bergaris (`--room-green`) | `R. Sholat`, `R. Kolaborasi`, `HALO SIS` |
| `'wood'` | Krem papan kayu (`--room-wood`) | `R. Pantry` / `PANTRY`, `R. Tunggu` |
| `'void'` | Transparan mengikuti latar panggung, tanpa label | Potongan sudut luar gedung (obstacle solid agar avatar tidak keluar tapak bangunan, dan garis dinding luar mengikuti bentuk tapak) |

---

## 5. Cara Mendaftarkan Denah Baru

1. Buat berkas baru di `src/data/floorplans/<unit-id>.js`.
2. Daftarkan di [src/data/floorplans/index.js](file:///d:/career/bps-quest/peta-dunia-bps/src/data/floorplans/index.js):
   ```js
   import { UNIT_BARU_PLAN } from './unit-baru.js';

   export const FLOOR_PLANS = {
     [BIRO_SDM_PLAN.unitId]: BIRO_SDM_PLAN,
     [DIR_SISTEM_INFORMASI_PLAN.unitId]: DIR_SISTEM_INFORMASI_PLAN,
     [UNIT_BARU_PLAN.unitId]: UNIT_BARU_PLAN
   };
   ```
3. **Keterkaitan otomatis dengan layar Pulau & Router**:
   - [src/screens/island.js](file:///d:/career/bps-quest/peta-dunia-bps/src/screens/island.js) memakai `hasFloorPlan(unit.id)`. Begitu denah terdaftar di `FLOOR_PLANS`, ubin unit tersebut di pulaunya otomatis mendapat gaya gedung kantor (`.is-office-unit`) dan saat diklik mengarah ke `#/office/<unitId>`. Unit lain yang belum punya denah tetap membuka panel informasi langsung.
   - [src/router.js](file:///d:/career/bps-quest/peta-dunia-bps/src/router.js) otomatis mengenali `#/office/<unitId>` jika `hasFloorPlan(unitId)` bernilai `true`. Jika belum tersedia, pengguna mendapat toast *"Peta kantor belum tersedia untuk unit ini."* dan dialihkan ke `#/world`.

---

## 6. Tes Validator & Checklist

Jalankan validator otomatis setiap kali menambah atau mengubah denah:

```bash
npm run test:floorplans
```

Tes di [tests/floorplans.test.js](file:///d:/career/bps-quest/peta-dunia-bps/tests/floorplans.test.js) memverifikasi untuk **setiap** denah di `FLOOR_PLANS`:

- [ ] `unitId` terdaftar di `src/data/bps-structure.json` dan skema lengkap valid.
- [ ] Semua `room.id` unik dan `kind` termasuk `carpet | tile | green | wood | void`.
- [ ] Tidak ada karakter `[` atau `]` di teks mana pun.
- [ ] Setiap ruangan (termasuk `void`) dan `board` berada di dalam `bounds`.
- [ ] Ruangan non-`void` tidak saling tumpang-tindih (persegi panjang bersentuhan dalam satu `group` diperbolehkan), dan `board` tidak memotong ruangan mana pun.
- [ ] `spawn` berada di titik walkable (jarak `>= 22` dari dinding luar dan seluruh obstacle).
- [ ] Pada grid `10` unit dengan radius avatar `22`, wilayah yang terjangkau dari `spawn` mencakup minimal satu sel dalam radius `boardRadius` dari pusat papan dan menjangkau **>= 90%** seluruh sel walkable (tanpa kantong terisolasi; area `void` dikecualikan dari sel walkable).
- [ ] Anchor regresi Biro SDM (`clamp` `x: 92..1263`, `y: 92..478`, papan `(765, 95, 46, 140)`, spawn `(700, 290)`, `boardRadius: 80`, `13` ruangan) tetap lolos.
- [ ] Jalankan juga `npm run build`, `npm run test:helpers`, `npm run test:structure`, dan `node --test tests/leaderboard.test.js`.
