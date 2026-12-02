# RAZH STORE — Phase 2 (Invoice & customer trust)

## Perubahan
- Menambahkan tombol **Cetak / Simpan invoice** pada detail pelacakan pesanan.
- Invoice memuat kode pesanan, tanggal dibuat, aplikasi, paket, durasi, jumlah, total, dan status terkini.
- Invoice bisa dicetak atau disimpan sebagai PDF melalui dialog print browser.
- Invoice secara jelas menyatakan bahwa dokumen ini bukan bukti pembayaran/kuitansi pelunasan.
- Perubahan hanya pada `index.html`; `admin.html`, `backend.js`, dan `ui.js` dipertahankan tanpa perubahan.

## Yang sengaja belum diaktifkan
- Tidak menambah field timestamp status karena Rules saat ini membatasi update pesanan dan schema harus dimigrasikan secara terkoordinasi.
- Tidak menambahkan notifikasi push/browser untuk pelanggan; notifikasi saat tab ditutup memerlukan backend tepercaya dan konfigurasi tambahan.
- Tidak menambah klaim garansi ke Firestore sebelum aturan akses, validasi, dan alur admin disepakati.

## Pengujian
Pemeriksaan sintaks JavaScript inline dan file JS dilakukan setelah perubahan. Tes popup/print dan koneksi Firebase tetap perlu diuji pada browser perangkat dan project Firebase aktif.
