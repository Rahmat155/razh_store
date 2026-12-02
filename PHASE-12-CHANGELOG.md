# RAZH STORE — Phase 12: Backup & Recovery Prep

## Perubahan
- Menambahkan fitur backup JSON lengkap pada tab Setelan panel admin.
- Backup mengumpulkan dokumen katalog dan pengaturan serta seluruh dokumen yang dapat dibaca dari koleksi prices, orders, claims, dan admin_logs.
- Nama file backup menyertakan waktu pembuatan.
- Menambahkan pemeriksaan file backup JSON: validasi format, versi, tanggal, dan jumlah data per koleksi.
- Menambahkan peringatan keamanan karena backup dapat memuat pengaturan QRIS dan informasi pribadi pada tiket klaim.

## Batasan penting
- Fitur ini membuat dan memeriksa salinan backup; belum melakukan restore otomatis ke Firestore.
- Firestore Rules saat ini membatasi penghapusan dan penulisan ulang pesanan, klaim, serta log admin. Restore otomatis tanpa desain Rules/migrasi khusus berisiko gagal atau merusak data.
- Jangan mengubah Firestore Rules secara membabi buta. Pemulihan harus direncanakan dan diuji terpisah.
- Backup hanya memuat data yang berhasil dibaca oleh akun admin saat backup dibuat.
- File backup disimpan di perangkat admin, bukan otomatis di cloud.

## Kompatibilitas
- Perubahan hanya pada admin.html dan dokumentasi Phase 12.
- Tidak mengubah backend.js, Firestore Rules, skema database, checkout, QRIS, ataupun alur pembayaran.

## Pemeriksaan
- Pemeriksaan sintaks JavaScript inline admin.html berhasil.
- node --check backend.js berhasil; backend tidak diubah.
- Belum dilakukan uji langsung pada Firebase produksi atau uji pemulihan database.
