# RAZH STORE Phase 9

Phase 9 menambahkan ringkasan stok di bagian atas tab **Produk** pada panel admin.

## Cara menggunakan
1. Upload seluruh isi ZIP ke root GitHub Pages dan timpa file versi sebelumnya.
2. Buka panel admin lalu masuk ke tab **Produk**.
3. Lihat kartu **Ringkasan stok** untuk jumlah durasi yang habis, menipis (stok 1–5), dan tidak dibatasi.
4. Tekan **Atur stok** pada baris yang ingin diperbarui. Editor aplikasi terkait akan terbuka; ubah stok pada paket/durasi yang sesuai lalu simpan.
5. Tekan **Perbarui** untuk menghitung ulang ringkasan dari katalog yang sedang dimuat.

Tidak perlu mengubah Firestore Rules atau membuat koleksi baru. QRIS lama dipertahankan.

Catatan: stok tidak berkurang otomatis saat pesanan masuk. Tetap perbarui stok secara manual setelah pemrosesan pesanan. Fitur ini tidak menjamin anti-overselling pada pesanan bersamaan.
