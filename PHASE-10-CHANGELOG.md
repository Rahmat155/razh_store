# RAZH STORE — Phase 10: Template Pesan Status Pesanan

## Perubahan
- Menambahkan tombol **Salin pesan pembeli** pada setiap kartu pesanan di panel admin.
- Template dibuat sesuai status yang dipilih pada dropdown: menunggu, diproses, selesai, atau dibatalkan.
- Pesan menyertakan kode pesanan, produk, paket, durasi, jumlah, dan total.
- Admin dapat meninjau dan mengedit pesan sebelum mengirimkannya secara manual melalui WhatsApp.
- Penyalinan memakai Clipboard API pada secure context dan fallback `execCommand`.

## Batasan dan keamanan
- Pesan tidak dikirim otomatis dan tidak membuka WhatsApp otomatis.
- Tidak menambahkan atau menyimpan nomor telepon pembeli.
- Status yang dipilih pada dropdown digunakan untuk memilih template; menyimpan status pesanan tetap melalui tombol **Simpan perubahan pesanan**.
- Pastikan pembayaran benar-benar diverifikasi sebelum memilih atau mengirim pesan status diproses/selesai.
- QRIS lama, alur pembayaran, backend, skema Firestore, dan Firestore Rules tidak diubah.

## Pemeriksaan
- Pemeriksaan sintaks JavaScript inline dan `node --check backend.js` dilakukan.
- Belum dilakukan uji langsung Firebase atau pengiriman WhatsApp produksi.
