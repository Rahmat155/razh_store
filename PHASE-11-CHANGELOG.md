# RAZH STORE — Phase 11: Analytics Dashboard Upgrade

## Perubahan
- Mengembangkan tab Statistik yang sudah ada; tidak membuat ulang panel admin.
- Menambahkan KPI: jumlah pesanan selesai, tingkat penyelesaian, rata-rata nilai pesanan selesai, dan jumlah pesanan dibatalkan.
- Menambahkan peringkat produk berdasarkan omzet dari pesanan berstatus `completed`.
- Menambahkan distribusi status: selesai, menunggu, diproses, dan dibatalkan.
- Memperluas field yang dibaca untuk statistik agar nama paket dan jumlah pesanan tersedia bila diperlukan pada pengembangan berikutnya.
- Filter tetap tersedia untuk 7, 30, dan 90 hari terakhir.

## Definisi perhitungan
- Omzet hanya menjumlahkan `total_price` pesanan berstatus `completed`.
- Rata-rata nilai pesanan = omzet selesai dibagi jumlah pesanan selesai.
- Tingkat penyelesaian = jumlah pesanan `completed` dibagi seluruh pesanan dalam rentang yang dipilih.
- Produk terlaris berdasarkan jumlah pesanan; produk omzet tertinggi hanya memakai pesanan selesai.
- Pesanan hari ini dan omzet bulan ini mengikuti waktu lokal perangkat admin.

## Kompatibilitas dan batasan
- Perubahan hanya pada `admin.html` dan dokumentasi Phase 11.
- Tidak mengubah `backend.js`, skema Firestore, Firestore Rules, checkout, QRIS, ataupun alur pembayaran.
- Statistik hanya mencakup pesanan yang dapat dibaca dalam query 90 hari terakhir; ini bukan laporan akuntansi permanen dan tidak mencakup data sebelum jendela tersebut.
- Tingkat penyelesaian adalah rasio status pesanan, bukan conversion rate pengunjung menjadi pembeli.
- Data status bergantung pada pembaruan manual admin; dashboard tidak memverifikasi pembayaran secara otomatis.

## Pemeriksaan
- Pemeriksaan sintaks JavaScript inline `admin.html` berhasil.
- `node --check backend.js` berhasil; file backend tidak diubah.
- Belum dilakukan uji langsung Firebase, pengujian browser, atau validasi data produksi.
