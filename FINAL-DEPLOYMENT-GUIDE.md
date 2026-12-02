# FINAL DEPLOYMENT GUIDE — RAZH STORE

Panduan ini berlaku untuk `RAZH-STORE-FINAL-AUDITED.zip`. Deployment harus dilakukan bertahap. Jangan menghapus atau mengganti Rules produksi tanpa backup dan uji.

## 1. Sebelum deploy

1. Simpan ZIP saat ini dan salinan repository GitHub yang sedang live sebagai rollback.
2. Buat backup JSON dari panel admin versi saat ini. Simpan secara privat karena berisi order, klaim, dan data operasional.
3. Di Firebase Console, salin Firestore Rules aktif ke file backup terpisah. Jangan mengandalkan `firestore.rules` lokal sebagai bukti Rules live sama.
4. Pastikan kamu memiliki akses ke akun admin Firebase dan Cloudinary Console.
5. Catat versi commit/ZIP lama agar rollback dapat dilakukan tepat.

## 2. File website yang diunggah ke GitHub Pages

Ekstrak ZIP. Upload isi website ke root yang dipakai GitHub Pages dengan struktur/nama file tetap. File runtime utama:

- `index.html`
- `admin.html`
- `backend.js`
- `ui.js`
- `manifest.webmanifest`
- `sw.js`
- `razh-pwa-icon.svg`
- `qris-razh-store.jpg`

File `.md`, `firestore.rules`, `firestore.rules.transisi`, dan checklist dapat disimpan di repository sebagai dokumentasi. Rules tidak aktif hanya karena ada dalam repository.

**Penting:** jangan unggah direktori pembungkus ZIP jika itu membuat file runtime berada satu level terlalu dalam. Pastikan `index.html` dan asetnya berada pada path yang sesuai dengan `./`.

## 3. Deploy GitHub Pages

1. Commit file final ke branch deployment setelah backup selesai.
2. Buka repository → Settings → Pages.
3. Pastikan source branch dan folder (`/root` atau pilihan aktual repository) benar.
4. Tunggu GitHub Pages selesai deploy; buka URL situs dan cek tab Network/Console.
5. Buka buyer dan admin secara online. Pastikan tidak ada 404 pada `backend.js`, `ui.js`, QRIS, manifest, ikon atau service worker.
6. Jika memakai custom domain, pastikan domain/authorized domains Firebase dan URL callback yang relevan sesuai konfigurasi Firebase Auth.

## 4. Konfigurasi Firebase yang harus diperiksa

- `backend.js` menggunakan web config Firebase publik; cek project ID dan authorized domain sesuai proyek produksi. Jangan mengganti config berdasarkan tebakan.
- Pastikan akun admin yang dipakai memang memiliki UID admin yang diizinkan kode/Rules.
- Firebase web API key bukan service-account secret. Jangan pernah memasukkan service-account JSON/private key ke repository.
- Periksa Firebase Authentication email/password provider (untuk login admin) dan authorized domains.
- Periksa Rules aktif di Firebase Console dan bandingkan dengan `firestore.rules` lokal.
- Lakukan Rules Emulator/Playground untuk read/write buyer, admin, order, klaim, perubahan status/prioritas/catatan, dan indeks harga.

### Sinkronisasi indeks harga sebelum memakai Rules FINAL

Perubahan audit membuat paket/durasi stok `0` menjadi `ok:false` pada indeks `prices`.

1. Deploy kode final terlebih dahulu.
2. Login ke panel admin menggunakan akun admin.
3. Buka area Pengaturan / pengecekan harga server.
4. Bila `priceSyncBox` menampilkan peringatan, klik **Sinkronkan sekarang** atau buka bagian Pengecekan harga dan klik **Sinkronkan harga sekarang**.
5. Tunggu hingga status menunjukkan indeks sinkron. Jangan menutup halaman saat batch sedang berjalan.
6. Periksa beberapa dokumen `prices/{app_id}` di staging: opsi stok 0 harus mempunyai `ok:false`; opsi available stok positif/unlimited boleh `ok:true`.
7. Setelah indeks benar, uji Rules FINAL di emulator. Baru pertimbangkan publish Rules yang sudah direview.

**Jangan publish `firestore.rules` final sebelum semua dokumen harga tersinkron dan Rules diuji.** Jangan menggunakan `firestore.rules.transisi` kecuali migrasi klien legacy memang diperlukan; transisi menerima order legacy tanpa validasi harga.

## 5. Cloudinary

Unsigned preset `razh_store_upload` dapat dipanggil publik. Di Cloudinary Console:

- Batasi allowed formats sesuai jenis gambar yang diizinkan (misalnya JPG/JPEG, PNG, WEBP).
- Atur batas file size.
- Atur folder khusus, overwrite/filename behavior, dan moderation jika tersedia.
- Periksa apakah preset hanya memperbolehkan image upload, bukan file mentah berbahaya.
- Lakukan uji upload dengan file valid, tipe tidak diizinkan, dan file melebihi batas.

Audit ini tidak memiliki akses untuk mengubah atau memverifikasi pengaturan Cloudinary.

## 6. Tes pascadeploy wajib

Gunakan `FINAL-TEST-CHECKLIST.md`. Minimal verifikasi:

- buyer: katalog, detail, harga, status/stok, email-only, checkout, order tracking, QRIS image, bukti pembayaran manual/WhatsApp, invoice, klaim;
- admin: login UID benar, akun non-admin ditolak, timeout, order/claim, prioritas, catatan, CSV, template salin, analytics, backup;
- Firestore: Rules positif/negatif, sinkron indeks harga, create/update, tidak ada permission yang terlalu terbuka;
- Cloudinary preset: upload dibatasi;
- PWA: install, update service worker, offline shell terbatas, admin tidak tampil offline;
- perangkat: Android target, Chrome, browser modern lain, tablet/desktop.

Lakukan order uji di proyek staging, bukan transaksi pelanggan nyata. Pastikan pembayaran QRIS manual tidak ditandai otomatis.

## 7. Rollback

Jika buyer/admin gagal setelah deploy:

1. Hentikan sementara promosi/order baru bila menyentuh alur transaksi.
2. Revert commit Git ke versi sebelumnya atau upload file dari backup ZIP sebelumnya.
3. Jangan memulihkan database dari backup file tanpa rencana dan uji terpisah.
4. Jika Rules sudah diubah, pulihkan Rules backup yang sebelumnya aktif hanya setelah dipastikan masih cocok dengan versi kode yang di-rollback.
5. Jika service worker menahan versi lama, deploy ulang dengan versi cache baru dan instruksikan pengguna menutup/membuka kembali tab atau membersihkan site data hanya bila diperlukan.
6. Uji kembali buyer/admin dan periksa Firebase Console/log sebelum membuka toko.

## 8. Batasan operasional yang harus diterima

- GitHub Pages tidak menyediakan server tepercaya untuk transaksi stok atomik.
- Stock positive masih dapat race/oversell; perlu backend/Cloud Functions untuk jaminan inventori.
- Order dan claim dapat dibaca dengan mengetahui ID dokumen; jangan membagikan ID secara publik.
- QRIS tetap manual, pembayaran tidak terverifikasi otomatis.
- Offline hanya shell/aset terbatas; Firebase, checkout, upload, WhatsApp, dan pembayaran butuh internet.
- Backup saat ini mengunduh seluruh data dan pemeriksaan file tidak sama dengan restore.
