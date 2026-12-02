# RAZH STORE — Phase 8: Manajemen Stok

- Menambahkan stok per kombinasi paket dan durasi (bukan stok global aplikasi).
- Nilai stok disimpan sebagai elemen ke-7 pada data durasi katalog (`v[6]`), sehingga data lama tetap kompatibel.
- `-1` = stok tidak dibatasi (default untuk seluruh durasi lama dan durasi baru); `0` = habis; angka positif = stok tersedia.
- Admin dapat mengatur stok melalui Pengaturan khusus harga pada setiap durasi.
- Pembeli melihat status stok, pilihan stok 0 tidak dapat dipilih, dan kuantitas dibatasi stok yang ditampilkan.
- Pemeriksaan katalog terbaru dilakukan sebelum pesanan dibuat; jika stok terbaru tidak mencukupi, pesanan tidak diteruskan.
- QRIS lama, harga, invoice, klaim, PWA, riwayat dan notifikasi dipertahankan.

## Batasan penting

Stok belum dikurangi otomatis ketika pesanan dibuat atau selesai. Website masih memakai GitHub Pages dan operasi katalog dari browser; tanpa transaksi stok atomik di backend tepercaya, dua pembeli bisa membaca stok yang sama dan memesan bersamaan. Karena itu fitur ini adalah pengelolaan dan pemeriksaan stok sisi aplikasi, bukan reservasi stok anti-overselling. Admin perlu memperbarui stok secara manual setelah pesanan diproses. Firestore Rules tidak diubah.
