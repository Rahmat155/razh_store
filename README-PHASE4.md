# RAZH STORE — Phase 4

Paket ini melanjutkan Phase 3 dan menambahkan alat operasional pesanan admin.

## Isi
- `index.html` — halaman toko/pembeli
- `admin.html` — panel admin dengan prioritas dan catatan internal pesanan
- `backend.js`, `ui.js` — backend client dan utilitas UI
- `firestore.rules` — contoh Rules lengkap yang mencakup pesanan dan klaim
- `firestore.rules.transisi` — aturan transisi dari paket sebelumnya
- `qris-razh-store.jpg` — gambar QRIS bawaan
- dokumentasi audit, setup, dan changelog Phase 2–4

## Penting
Rules pada paket hanyalah acuan proyek. Sebelum deploy, backup dan gabungkan aturan `orders` dan `claims` ke Rules aktif. Jangan publish file Rules penuh sebelum memeriksa konfigurasi Firebase produksi.

Lakukan uji pembeli dan admin setelah deploy. Syntax check tidak menjamin integrasi live.
