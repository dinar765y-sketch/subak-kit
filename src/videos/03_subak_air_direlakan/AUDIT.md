# Audit 19 poin: 03_subak_air_direlakan (sebelum render)
Dihasilkan dari `npm run audit -- 03_subak_air_direlakan B` (23 PASS, 1 WARN, 0 FAIL) ditambah pemeriksaan manual. Status: OK = terpenuhi di kode, BUKTI = angka terukur, RENDER = baru bisa dipastikan setelah render di komputer.

| # | Kriteria | Status | Bukti / temuan | Tindakan |
|---|---|---|---|---|
| 1 | Resolusi 1080p 9:16 | OK | komposisi `Video` 1080x1920, 30 fps; render PNG + crf 14; gerbang `quality.py` | RENDER: `npm run delivery` |
| 2 | Gerak kamera | OK | 36 kunci, 0 statis, jeda terpanjang 2,6 s | - |
| 3 | Pola kamera | OK | WS 10%, MS 25%, MCU 31%, CU 31%, ECU 3%; ECU+CU 33%; ada adegan "dari dalam" | - |
| 4 | Suara | BELUM | narasi belum direkam; bed belum dipasang | rekam narasi, jalankan `timeline.py`, master -14 LUFS |
| 5 | Caption | OK | Archivo Black 74 px @1080, pusat 70,3%, 1-3 kata, outline hitam | kata kunci kuning belum ada (opsional) |
| 6 | Warna | RENDER | palet di kit (hijau padi, biru langit, krem pura, cokelat tanah); saturasi baru terukur setelah render | `npm run motion` mengukur saturasi |
| 7 | Karakter | OK | 5 tokoh: hulu, hilir, pemangku, penyuluh, peneliti | - |
| 8 | Kostum | OK, cek visual | topi `udeng` (hulu, pemangku) dan `caping` (hilir) kini topi khusus, bukan lagi `cap`/`boater` | RENDER: cek bentuk topi di still |
| 9 | Aksi | OK | 12 aksi berbeda, tiap beat punya aksi | properti dipegang tangan belum ada |
| 10 | Latar tempat | OK | 4 latar: sawah, bukit + pura, liang gelap, papan simulasi/stempel | - |
| 11 | Efek | SEBAGIAN | air mengalir, hama bergerak, debu di liang | angin pada padi dan cipratan belum |
| 12 | Ekspresi | OK | 6 ekspresi (angry, happy, neutral, proud, smug, worried) tepat di batas | tambah satu kejutan (`surprised`) di `ledak` bila perlu |
| 13 | Tokoh tambahan | OK | hama (tikus, wereng) sebagai properti beranimasi | - |
| 14 | Adegan per shot | OK | 26 beat, 36 kunci; shot terpendek 0,79 s | - |
| 15 | Properti | OK | bendungan bambu, papan jadwal/REVOLUSI HIJAU/SIMULASI, tanda SUBAK, stempel WARISAN DUNIA, pura | - |
| 16 | Komposisi | RENDER | dicek `npm run gates` (framing, kepala terpotong) | jalankan gates di komputer |
| 17 | HD tanpa blur | OK | `SHARP = true` mematikan DOF dan blur whip; tidak ada `dof:`/`blur:` di takes | RENDER: `quality.py` mengukur ketajaman |
| 18 | Ritme cut | OK | satu cut tiap 1,51 s (gaya B diizinkan 1,5-9 s; terasa lebih cepat karena dua gaya dicampur) | - |
| 19 | Grafik HD | OK (diperbaiki) | teks dunia di papan/layar dulu digambar 512 px lalu diperbesar sampai ~1000 px di close-up (lembek); kini 3x supersampling | RENDER: cek papan di still ECU |

## Temuan dan perbaikan dari audit ini
1. **Blur bawaan kit**: kamera memakai DOF (blur latar sampai ~14 px pada close-up) dan blur whip. Dimatikan lewat `SHARP = true` di `render/Video.tsx`.
2. **Teks dunia lembek**: tekstur papan 512 px diperbesar di close-up. Kini digambar 3x (`SS = 3`) di kit subak dan minimarket.
3. **Kostum**: `udeng` dan `caping` ditambahkan sebagai topi khusus (Lite dan Full), menggantikan `cap` dan `boater`.
4. **Tidak ada adegan gelap "dari dalam"**: ditambahkan liang tikus gelap (mata menyala, wereng di batang, debu) pada kata "hama" di beat `hama`.
5. **Cut terlalu cepat**: lima kunci berdurasi 0,4-0,6 s digabung; sekarang minimum 0,79 s.
6. **Caption**: dokumen workflow salah menyebut 88 px; ukuran kit 74 px sudah sesuai ukuran acuan.
Belum diuji render: bentuk topi baru, pencahayaan liang, dan efek `nearScale: 0` pada lens blur.

## Tambahan setelah aturan variasi (poin 20 dan 21-28)
- **20 Variasi**: tokoh 0% tumpang tindih dengan video permen; kit `subak` berbeda dari `minimarket`; lima siluet berbeda (hulu kurus tinggi beruban, hilir pendek bulat bercaping, pemangku tinggi berbaju putih, penyuluh kekar, peneliti kurus berkepala besar); topi udeng/caping/cap; tanda tangan kamera berjarak 0,73 dari video permen (tampak atas petak sawah, dolly mengikuti air).
- **21-28 Poin khusus tema**: lihat `THEME.md` (8 poin). Tiga yang tadinya terbuka sudah dikerjakan di kode: canang sari dan kain poleng (21), saturasi turun untuk era 1970-an (27), hama lebih besar di shot lebar (28); ditambah poin 29, kata kunci caption kuning. Semua tetap perlu dicek di still hasil render.
- **Label ILUSTRASI** ditambahkan di papan simulasi (poin 26).

## Kesiapan (jujur)
- **Siap dirender**: kode lolos cek sintaks dan cek tipe TypeScript untuk semua file yang saya ubah (satu error nama ganda `leaf` ditemukan dan sudah diperbaiki), audit 23 PASS, 1 WARN, 0 FAIL.
- **Belum terbukti**: tidak pernah dijalankan oleh Remotion/Three.js di sini (sandbox tanpa internet). Yang paling mungkin perlu diperbaiki setelah render pertama: bentuk topi udeng dan caping, pencahayaan liang gelap, efek mematikan lens blur, posisi canang sari.
- **Belum ada**: rekaman narasi (timeline masih estimasi). Setelah direkam, jalankan `timeline.py` lalu `npm run audit` ulang sebelum render akhir.
