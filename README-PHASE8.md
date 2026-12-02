# RAZH STORE Phase 8

Upload seluruh isi ZIP ke root GitHub Pages dengan menimpa file versi sebelumnya. Jangan mengubah Firestore Rules; Phase 8 tidak memerlukan perubahan Rules maupun koleksi baru.

## Pengaturan stok
1. Buka panel admin dan edit aplikasi.
2. Buka paket lalu pilih Pengaturan khusus harga pada durasi yang ingin diatur.
3. Isi Stok tersedia:
   - `-1`: tidak dibatasi (default untuk katalog lama)
   - `0`: habis
   - `1` atau lebih: jumlah stok yang tersedia
4. Simpan aplikasi dan pastikan pesan verifikasi penyimpanan berhasil.
5. Periksa tampilan toko pembeli.

Stok dicatat per paket dan durasi. Stok tidak berkurang otomatis; admin harus memperbaruinya setelah pesanan diproses. Pembatasan ini belum menjamin anti-overselling ketika beberapa pembeli memesan bersamaan.

QRIS lama tetap dipakai. Tidak ada payment gateway.
