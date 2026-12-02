# RAZH STORE — Phase 14: Advanced Order Management

## Perubahan
- Memperluas pencarian pesanan agar mencakup kode/ID pesanan, nama aplikasi, paket, durasi, status, dan prioritas.
- Menambahkan filter tanggal awal dan tanggal akhir berdasarkan `created_at` pesanan.
- Menambahkan pengurutan terbaru, terlama, total terbesar, total terkecil, dan prioritas tertinggi.
- Menambahkan tombol reset seluruh filter.
- Mempertahankan tindakan yang sudah ada: ubah status, prioritas, catatan internal, salin template pesan pembeli, dan ekspor CSV.
- Tidak mengubah query backend: panel tetap memuat maksimal 200 pesanan terbaru; filter dan pengurutan diterapkan pada data yang sudah dimuat.

## File yang berubah
- `admin.html`

## Tidak diubah
- `backend.js`, `index.html`, `ui.js`
- QRIS, checkout, alur pembayaran, skema database, dan Firestore Rules

## Pemeriksaan
- JavaScript inline pada `admin.html` lolos `node --check`.
- `backend.js` lolos `node --check`.
- Pemeriksaan ini bukan pengganti uji langsung Firebase. Belum dilakukan uji produksi atau uji lintas perangkat.

## Instalasi
Backup website terlebih dahulu, lalu ganti `admin.html` dengan file dari paket Phase 14. File lain tetap gunakan versi yang sudah dipakai pada Phase 13.
