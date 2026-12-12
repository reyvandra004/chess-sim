# Simulasi Catur

Web catur dua mode, semua berjalan di browser:

- **Analisis** — kamu kendalikan kedua pemain. Langkah pertama bebas tanpa
  bantuan; setelah itu Stockfish 19 (lite, WASM) memberi saran anti-remis
  khusus untuk Putih (aura emas + jejak jalur + kotak tujuan menyala +
  3 kandidat), Hitam digerakkan manual. Bar evaluasi, kedalaman analisis,
  daftar langkah SAN, urungkan/ulangi, balik papan, salin/muat FEN,
  bidak tertangkap.
- **Lawan Maia** — main lawan Maia, jaringan saraf yang bermain seperti
  manusia di rating Elo 1100–1900 (termasuk blunder khas manusia).
  Pilih warna dan level; Maia membalas otomatis dengan langkah yang
  disampling dari distribusi policy-nya (nodes=1, tanpa search).
  Ada menyerah dan tarik mundur satu putaran.

Live: https://reyvandra004.github.io/chess-sim/

## Kredit & lisensi

- Maia weights (`maia/maia-*.pb.gz`): CSSLab, University of Toronto —
  https://github.com/CSSLab/maia-chess — GPL-3.0. Model dimuat sesuai
  level yang dipilih (±1,3 MB per level).
- Mesin lc0 WebAssembly: zerofish (@lichess-org/zerofish,
  `zerofishEngine.js`/`.wasm`, lihat `LICENSE-zerofish.txt`) — AGPL-3.0.
  Butuh cross-origin isolation; di GitHub Pages itu diaktifkan oleh
  `coi-serviceworker.js` (halaman dimuat ulang sekali saat mode Maia
  pertama dibuka).
- Stockfish 19 lite (WASM) untuk mode Analisis; aturan langkah chess.js.
