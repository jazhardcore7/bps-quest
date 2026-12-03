# Test Report: Demos and Scenarios with the New Floor Plan

- **Date:** 2 December 2026
- **Branch / commit:** `feat/floorplan-perencanaan-kerja-sama` @ `dea27e3`
- **Environment:** local Firebase emulators, project `demo-bps` (Auth 9099, Firestore 8080), Vite dev server on 5173, Node 22.14, Java 17. No cloud project was used.

## Result

**181 of 182 automated checks pass. 1 fails (QX-01), and it fails on `main` too.** The new floor plan (Biro Perencanaan dan Kerja Sama) passes every functional check. All 5 demo acts work in the browser. I found 6 visual or demo issues, listed below. Issue 1 and the covered desk in issue 2 were fixed after the first run (see "Fixes and retest").

## Automated checks

| Suite | Pass | Fail |
| --- | ---: | ---: |
| `structure.test.js` | 7 | 0 |
| `floorplans.test.js` (all 3 plans) | 17 | 0 |
| `config.test.js` | 23 | 0 |
| `contrast.test.js` | 16 | 0 |
| `escape.test.js` | 4 | 0 |
| `island-art.test.js` | 13 | 0 |
| `leaderboard.test.js` | 5 | 0 |
| `manage-helpers.test.js` | 13 | 0 |
| `demo-build.test.js` (after `npm run build`) | 1 | 0 |
| `rules.test.js` (emulator) | 29 | 0 |
| `part3-e2e.mjs` (emulator) | 4 | 0 |
| `demo-test/emulator-scenarios.mjs` (emulator) | 49 | **1** |
| **Total** | **181** | **1** |

Also passing: `npm run build` (with the known chunk-size warning: 677 kB), `demo:reset` and `demo:check` (33 units, 67 quests, 36 users, 11 Auth accounts, 0 placeholders).

### The failure: QX-01, quiz answers are readable by the client

- **Expected:** `quiz.correctIndex` is not in data the client reads.
- **Actual:** it is readable (`quest-checkpoint-1` = 0, `quest-checkpoint-2` = 1).
- **Cause:** quizzes are graded in the browser, so the answer ships with the quest. `SKENARIO_DEMO.md` already lists this as a known limitation.
- **Not caused by the floor plan:** the committed results on `main` show the same failure. This run's results file is identical to the committed one.
- **Fix:** needs server-side grading (Cloud Functions, Blaze plan).

## New floor plan in the browser

| Check | Result |
| --- | --- |
| Tile on the Sekretariat Utama island is an office building and opens `#/office/biro-perencanaan-kerja-sama` | PASS |
| Plan draws with rooms, labels and furniture | PASS, see issues 1 and 2 |
| Keyboard (WASD, arrows) and D-pad move the avatar | PASS |
| Collision: 3,000 random moves on each of the 3 plans | PASS, 0 wall violations |
| Information board is reachable on foot; `E` and mouse click open it | PASS |
| Panel shows the right unit, and all 4 info rows open | PASS |
| Biro SDM employee sees the "quest only for this unit" note and no quest button | PASS |
| Renja employee walks to the board and claims the daily quest (610 to 630 XP) | PASS |
| Back button returns to the right island (Sestama, or MIS for Sistem Informasi) | PASS |
| `#/office/biro-umum` (no plan) redirects to `#/world` | PASS |
| Regression: Biro SDM and Dit. Sistem Informasi Statistik offices | PASS |

For the Renja claim, I used Super Admin to move Pegawai SDM 3 into the unit first (see issue 6).

## Demo acts (`SKENARIO_DEMO.md`)

| Act | Result | Evidence |
| --- | --- | --- |
| 1. Pegawai SDM 1 | PASS | All 8 islands open; 7 units on Sestama; no Kelola button; `#/manage` redirects; daily claim 180 to 200 XP; 3 leaderboard tabs load |
| 2. Kabiro SDM | PASS | 3 tabs; only Biro SDM selectable; 150 XP rejected, 30 XP saved; team of 4, no email column; announcement saved |
| 3. Pegawai SDM 2 | PASS | Sees the new quest and the new announcement |
| 4. Sestama / Deputi Sosial | PASS | Teams of 12 and 4. Also: Kepala BPS 36, Dir. Harga 2 |
| 5. Super Admin | PASS | 5 tabs; 36 accounts; role changed; account deactivated and its login blocked; no deactivate button on own account; unit created, archived and hidden from the island |

## Issues found

| # | Severity | Issue | Origin |
| --- | --- | --- | --- |
| 1 | Medium, **FIXED** | **Wide plans sit at the top of the canvas.** The Renja plan uses 65% of the canvas height and leaves a large empty area below. Dit. Sistem Informasi looks the same. `src/screens/office.js` centred horizontally (`worldOffsetX`) but not vertically (`worldOffsetY`). | This branch |
| 2 | Low, **desk FIXED**, partition open | **Label covers furniture:** the `KEPALA BIRO PERENCANAAN DAN KERJASAMA` label hides most of the desk in that room. The partition beside the board is decoration only, so the avatar walks through it. | This branch |
| 3 | Medium | **Kelola tabs are unstyled:** plain browser buttons with no highlight on the active tab. `src/screens/manage/index.js:137` lacks the `segmented__btn` class that the leaderboard tabs use; `.lb-tab-btn` has no CSS. | Already on `main` |
| 4 | Medium | **Leaderboard shows raw unit IDs** such as `dir-sistem-informasi` and `biro-perencanaan-kerja-sama`. `src/screens/leaderboard.js:18` only knows Biro SDM and Biro Umum. | Already on `main` |
| 5 | Low | **Web fonts are missing:** `public/fonts/` has only a README, so the four `.woff2` requests fail to decode and fallback fonts are used. | Already on `main`, documented |
| 6 | Low | **Demo gaps:** no switcher account belongs to Renja, so its quests cannot be shown without moving someone. The switcher panel covers the D-pad's down button at 1280x800, even when collapsed. A deactivated account shows "Gagal masuk akun demo..." in the switcher, not the real reason. 31 of 33 units have no services, so "Fasilitas & Layanan" is empty for all 3 offices. The script's leaderboard tab names (Minggu Ini, Bulan Ini, Semua Waktu) differ from the app (Mingguan, Bulanan, Sepanjang Waktu). | Already on `main` |

## Fixes and retest

Same day, uncommitted changes on top of `dea27e3`:

- **Centring (`src/screens/office.js`):** plans drawn smaller than Biro SDM are now centred vertically. Gaps above and below are equal: 66/66 px for Renja and 68/68 px for Sistem Informasi. Biro SDM is deliberately unchanged (7/56 px), because moving it down would put more of it under the D-pad.
- **Covered desk (`src/data/floorplans/biro-perencanaan-kerja-sama.js`):** the furniture in the Kepala Biro room moved below the label. The separate chair was removed, since the desk already draws one.
- **Retest:** all suites, the build and `demo:check` give the same results as above (181 pass, only QX-01 fails). In the browser, clicking the board opens the panel in all 3 offices. The 5 demo acts were not repeated.

## How the browser checks were run

- Manage forms, quest claims and account switching were driven by scripted clicks on the app's own controls, not by a person with a mouse. The board click and the Renja tile click were real mouse clicks.
- The random-walk collision check stepped the app's own movement code at a fixed 60 Hz. A separate run used live animation.
- In the Act 1 and Act 3 quest steps, the Biro SDM panel was opened directly from script. Walking to the board and opening it was tested separately.
- **Not covered in the browser:** checkpoint quiz submission, Google sign-in, sign-up, phone layout, and browsers other than the in-app one.

After testing, the demo data was reset and `demo:check` passed. Emulator data is in memory, so run `npm run demo:reset` again after the next emulator start.
