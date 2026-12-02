# RAZH STORE — Phase 9: Ringkasan Stok Admin

## Perubahan
- Menambahkan kartu Ringkasan Stok di bagian atas tab Produk pada panel admin.
- Menghitung jumlah kombinasi paket/durasi dengan stok habis (0), stok menipis (1–5), dan stok tidak dibatasi (-1).
- Menampilkan daftar maksimal 12 kombinasi stok habis/menipis, lengkap dengan nama aplikasi, paket, durasi, dan tombol Atur stok.
- Tombol Atur stok membuka editor aplikasi terkait agar admin dapat memperbarui nilai stok dari pengaturan durasi yang sudah tersedia di Phase 8.
- Ringkasan diperbarui saat katalog dirender ulang/dimuat ulang dan melalui tombol Perbarui.

## Kompatibilitas dan batasan
- Perubahan hanya pada `admin.html`; tidak ada perubahan skema Firestore, koleksi, `backend.js`, atau Firestore Rules.
- Katalog dan data stok lama tetap kompatibel dengan format Phase 8.
- Stok tetap tidak berkurang otomatis. Ringkasan ini adalah alat pemantauan berdasarkan katalog terakhir yang dimuat, bukan reservasi stok real-time atau proteksi anti-overselling.
- QRIS lama dan alur pembayaran tidak diubah.

## Pemeriksaan
- Pemeriksaan sintaks inline JavaScript `index.html` dan `admin.html` berhasil.
- `node --check backend.js` berhasil.
- Belum dilakukan uji transaksi langsung ke Firebase atau uji browser lintas perangkat.
