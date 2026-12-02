# RAZH STORE Phase 4 — Operasional Pesanan Admin

## Fitur
- Admin dapat memberi prioritas pesanan: Normal, Prioritas tinggi, atau Segera ditangani.
- Admin dapat menulis catatan internal maksimal 500 karakter pada setiap pesanan.
- Catatan internal dan prioritas hanya ditampilkan di panel admin; query pelacakan pembeli tetap memilih kolom publik yang diperlukan saja.
- Status, prioritas, dan catatan dapat disimpan dalam satu aksi.
- Ekspor CSV pesanan menyertakan kolom prioritas dan catatan internal.
- Perubahan tetap dicatat ke log aktivitas admin.

## Firestore Rules
Rules pada paket ini memperluas izin update dokumen `orders` untuk admin saja. Admin boleh mengubah `status`, `priority`, dan `admin_note`; nilai prioritas dibatasi ke `normal`, `high`, `urgent`, dan catatan maksimal 500 karakter.

**Jangan menimpa Rules aktif secara membabi buta.** Backup Rules produksi, lalu gabungkan perubahan pada blok `match /orders/{id}` dengan aturan lain yang sudah digunakan proyek. Pastikan blok `claims` dari Phase 3 tetap ada.

## Deploy dan tes
1. Backup folder website dan Rules aktif.
2. Upload file website dari ZIP ke root GitHub Pages.
3. Gabungkan aturan `orders` Phase 4 ke Firestore Rules aktif dan publish.
4. Login admin, buka Pesanan, ubah prioritas dan tulis catatan internal, lalu simpan.
5. Pastikan data tersimpan setelah halaman admin dimuat ulang.
6. Uji pelacakan pesanan dari sisi pembeli dan pastikan catatan internal tidak muncul.
7. Ekspor CSV dan periksa kolom prioritas/catatan.

## Batasan
- Ini bukan manajemen stok inventori. Tidak ada pengurangan stok otomatis karena proyek belum memiliki sumber stok per paket yang terdefinisi dan aman dari race condition.
- Notifikasi otomatis ke pembeli belum dibuat.
- Pengujian dilakukan dengan pemeriksaan sintaks, bukan Firebase produksi atau transaksi nyata.
