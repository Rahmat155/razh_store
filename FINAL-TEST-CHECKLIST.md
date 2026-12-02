# FINAL TEST CHECKLIST — RAZH STORE

Isi hasil tes menggunakan `PASS`, `FAIL`, `NOT TESTED`, atau `NEEDS MANUAL VERIFICATION`. Catat waktu, browser/perangkat, akun staging, dan bukti (tanpa mengunggah rahasia pelanggan).

## A. Sebelum deployment
- [ ] Backup ZIP/repository versi lama.
- [ ] Backup Firestore Rules aktif secara terpisah.
- [ ] Backup JSON data dari panel admin disimpan privat.
- [ ] Konfirmasi Firebase project, authorized domain, dan UID admin.
- [ ] Konfirmasi Cloudinary preset restrictions.

## B. Buyer website
- [ ] Halaman utama dan katalog tampil.
- [ ] Logo, gambar, kategori, pencarian dan filter tampil benar.
- [ ] Favorit dapat ditambah/dihapus dan tetap ada sesuai perilaku local storage.
- [ ] Detail produk, paket, durasi dan harga tepat.
- [ ] Produk maintenance/sold out tidak dapat dipesan.
- [ ] Opsi stok 0 tidak dapat dipilih.
- [ ] Kuantitas 1–10 divalidasi dan total dihitung benar.
- [ ] Paket email wajib menampilkan email saja; tidak ada password/OTP/recovery code.
- [ ] Pembelian dengan email-only berjalan pada paket yang membutuhkannya.
- [ ] Order dibuat sekali dan ID/kode pelacakan dapat membuka order yang sama.
- [ ] Jika request timeout, cek tracker sebelum mencoba ulang agar tidak membuat order ganda.
- [ ] QRIS image sesuai file asli dan alur pembayaran manual tidak berubah.
- [ ] Upload bukti/komunikasi WhatsApp ditangani manual; tidak ada klaim auto-verification.
- [ ] Invoice/print PDF menampilkan ringkasan yang benar, bukan kuitansi pembayaran terverifikasi.
- [ ] Riwayat status dan browser notification hanya berjalan sesuai izin browser.
- [ ] Klaim dapat dibuat dan kode tiket ditampilkan.
- [ ] Offline hanya menampilkan shell terbatas; checkout/Firebase/payment tidak dianggap berjalan.

## C. Admin authentication dan session
- [ ] Login berhasil untuk akun Firebase admin yang UID-nya diizinkan.
- [ ] Akun non-admin ditolak dan tidak dapat membaca data admin.
- [ ] Reload/akses langsung halaman admin mengikuti session Firebase yang diharapkan.
- [ ] Logout manual berfungsi.
- [ ] Idle timeout 30 menit berfungsi pada tab aktif; uji tambahan untuk tab background/komputer sleep.
- [ ] Firestore Rules tetap menolak operasi admin dari user non-admin meski UI dimanipulasi.

## D. Admin katalog, harga dan stok
- [ ] Katalog dapat dibaca.
- [ ] Tambah/edit/hapus produk diuji di staging.
- [ ] Paket, durasi, harga promo dan status ditampilkan benar.
- [ ] Kebutuhan email diwariskan dari aplikasi ke paket/durasi.
- [ ] Simpan katalog dan indeks harga batch berhasil atau gagal secara keseluruhan sesuai implementasi.
- [ ] Stok 0 menghasilkan `ok:false` pada `prices/{app_id}` setelah sinkron.
- [ ] Stok positif/unlimited menghasilkan `ok:true` hanya jika status available.
- [ ] Perubahan harga yang dimanipulasi buyer ditolak Rules.
- [ ] Perubahan stok pada satu paket tidak memengaruhi paket/durasi lain.
- [ ] Tidak menganggap stok positif aman dari race/oversell; perlu backend transaction untuk hal itu.

## E. Admin orders dan claims
- [ ] Order terbaru dimuat (maksimum 200 pada halaman list).
- [ ] Pencarian ID/kode/nama aplikasi/paket/durasi/status/prioritas berjalan.
- [ ] Filter tanggal awal/akhir berjalan pada data yang dimuat.
- [ ] Sort terbaru/terlama/total/prioritas berjalan.
- [ ] Reset filter berfungsi.
- [ ] Ubah status, prioritas dan catatan internal tersimpan.
- [ ] Status completed/cancelled meminta konfirmasi yang benar.
- [ ] Template pesan dapat disalin; admin memeriksa dan mengirim manual via WhatsApp.
- [ ] Ekspor CSV membuka data yang sesuai.
- [ ] Tab klaim memuat maksimal 200 tiket; filter/status/catatan tersimpan.
- [ ] Payload uji HTML/ID berbahaya hanya tampil sebagai teks, tanpa script/handler aktif.

## F. Analytics dan backup
- [ ] Analytics memuat 90 hari data tanpa error.
- [ ] Revenue dihitung hanya dari order completed.
- [ ] Rata-rata nilai pesanan dan completion rate sesuai data.
- [ ] Filter 7/30/90 hari menampilkan angka/chart yang tepat.
- [ ] Backup JSON berisi enam koleksi yang diharapkan.
- [ ] File backup disimpan pada lokasi privat.
- [ ] Validator menerima backup valid dan menolak envelope/koleksi tidak lengkap.
- [ ] Jangan menganggap file yang lolos validasi struktur sudah pasti dapat direstore.
- [ ] Restore otomatis tetap tidak tersedia; jangan impor langsung ke produksi tanpa rencana pemulihan dan Rules teruji.

## G. Firebase / Firestore Rules
- [ ] Bandingkan Rules Console dengan `firestore.rules` lokal.
- [ ] Backup Rules aktif telah disimpan.
- [ ] Emulator/Playground: buyer boleh read catalog/settings sesuai kebutuhan.
- [ ] Emulator/Playground: buyer create order format valid berhasil.
- [ ] Emulator/Playground: harga/total/status/field tambahan yang dimanipulasi ditolak.
- [ ] Emulator/Playground: order stock 0 ditolak setelah indeks sinkron.
- [ ] Emulator/Playground: user non-admin tidak dapat list/update/delete orders.
- [ ] Emulator/Playground: user non-admin tidak dapat list/update/delete claims.
- [ ] Emulator/Playground: hanya UID admin dapat operasi admin.
- [ ] Uji risiko publik `get` dengan ID order/claim telah dipahami dan disetujui mitigasinya.
- [ ] `firestore.rules.transisi` tidak ditinggalkan aktif setelah migrasi legacy selesai.
- [ ] Rules final dipublish hanya setelah hasil tes terdokumentasi.

## H. Cloudinary / WhatsApp / QRIS
- [ ] Uji file JPG/PNG/WEBP yang diizinkan.
- [ ] Uji tipe file yang tidak diizinkan ditolak oleh preset.
- [ ] Uji file melebihi batas ukuran ditolak oleh preset.
- [ ] Pastikan folder/overwrite policy preset sesuai.
- [ ] Pastikan tidak ada API secret di HTML/JS repository.
- [ ] Pesan WhatsApp tidak berisi password/OTP/recovery code.
- [ ] Admin memverifikasi bukti QRIS manual sebelum menandai order selesai.

## I. PWA, mobile, browser dan performance
- [ ] Manifest dapat diambil tanpa 404.
- [ ] Ikon tampil dan instalasi PWA berhasil pada Chrome Android target.
- [ ] Service worker terdaftar dan cache version v3 aktif.
- [ ] Update service worker memperbarui cache lama milik app saja.
- [ ] Offline buyer shell terbatas dapat ditampilkan.
- [ ] Offline admin memberikan pesan bahwa koneksi dibutuhkan, bukan buyer page.
- [ ] Checkout, Firebase, upload, WhatsApp, dan pembayaran tidak diuji/diiklankan sebagai offline.
- [ ] Uji lebar 320/360/390/768/1440 px dan beberapa perangkat nyata.
- [ ] Uji Chrome Android dan setidaknya satu browser modern lain.
- [ ] Periksa console/network untuk 404, rejected promises, permission denied dan request lambat.
- [ ] Periksa biaya/kuota Firestore dan Cloudinary setelah staging soak test.

## J. Final gate
- [ ] Semua FAIL telah diperbaiki atau diterima secara tertulis.
- [ ] Semua NOT TESTED yang memengaruhi produksi telah dijadwalkan/dilaksanakan.
- [ ] Semua NEEDS MANUAL VERIFICATION telah ditutup.
- [ ] Risiko stok atomik, order/claim bearer ID, Cloudinary unsigned upload dan rate limiting memiliki mitigasi/keputusan.
- [ ] Rollback ZIP, commit dan Rules tersedia.
- [ ] Pemilik toko menyetujui hasil uji staging sebelum transaksi publik dibuka.

**Catatan:** audit otomatis/lokal bukan jaminan bebas bug atau 100% aman. Produksi hanya boleh dibuka setelah tes live yang relevan dan review risiko.
