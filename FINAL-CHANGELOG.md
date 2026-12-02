# RAZH STORE — FINAL CHANGELOG

**Tanggal:** 2 Desember 2026  
**Basis:** ZIP Phase 14 yang diberikan pengguna  
**Target:** Memperbaiki temuan yang aman tanpa rebuild, perubahan skema, atau operasi database produksi.

## Perubahan final audit

### `admin.html`
- Menambahkan status klaim (`received`, `reviewing`, `need_info`, `approved`, `rejected`, `resolved`) beserta label, badge jumlah, filter/render, dan pemuatan maksimal 200 tiket terbaru.
- Menambahkan penyimpanan status dan catatan internal klaim; mencatat pembaruan melalui activity log.
- Menambahkan event delegation pada tombol kartu klaim dan pesanan.
- Menghapus interpolasi ID dokumen order ke handler JavaScript inline; ID kini dibawa melalui `data-*` dan diambil melalui DOM event.
- Mengubah indeks harga agar opsi dengan stok tepat `0` menghasilkan `ok:false`; stok positif dan `-1` (unlimited) tetap `ok:true` bila status katalog/paket tersedia.
- Memperketat validasi envelope backup: format, versi, project ID, timestamp, enam koleksi wajib, tipe array dan tipe record.
- Tidak menambahkan restore otomatis; validasi backup tetap hanya pemeriksaan file.
- Menghapus kontrol pengaturan baru yang meminta password akun pelanggan. UI hanya menyediakan opsi kebutuhan email.
- Mengonversi metadata katalog lama `requiresEmailPassword` menjadi kebutuhan email saja saat normalisasi; metadata password lama tidak dipakai sebagai permintaan kredensial.
- Mewariskan kebutuhan email tingkat produk ke paket/durasi saat konfigurasi katalog dibuka/disimpan.

### `index.html`
- Mengubah tombol pelacakan riwayat order agar tidak menyisipkan ID order ke JavaScript inline.
- Menambahkan event delegation untuk membuka tracker dengan ID dari `data-*`.
- Memperbaiki penggabungan konfigurasi email: kebutuhan di tingkat aplikasi, paket, dan durasi dipertimbangkan saat buyer memilih opsi.
- Mengubah default produk lama yang memerlukan email agar flag baru `requiresEmail` dipakai.
- Memperjelas bahwa checkout tidak meminta password, OTP, atau recovery code.
- Tidak menambahkan email/password ke dokumen order.

### `sw.js`
- Mengganti versi cache ke `razh-store-shell-v3`.
- Hanya menghapus versi cache dengan prefix `razh-store-`, bukan cache origin lain.
- Membatasi offline fallback ke storefront buyer.
- Menjadikan halaman admin network-only; tidak menampilkan buyer shell sebagai admin fallback.
- Menambahkan file shell/aset statis lokal yang relevan ke daftar cache.
- Tidak mengklaim Firebase, checkout, upload, atau pembayaran dapat berjalan offline.

### `firestore.rules.transisi`
- Menyelaraskan aturan transisi dengan struktur klaim dan field operasional admin dari Rules final.
- Mempertahankan penerimaan order legacy hanya untuk migrasi singkat.
- Menegaskan di komentar bahwa legacy path tidak memverifikasi harga dan harus dinonaktifkan setelah migrasi.

### `PANDUAN-SETUP-FIREBASE.md`
- Memperjelas bahwa Rules lokal tidak boleh di-publish tanpa backup dan pengujian.
- Menjelaskan risiko bearer-ID order/claim, stok non-atomik, dan unsigned Cloudinary preset.
- Menambahkan langkah sinkron indeks harga setelah deploy perubahan stok 0 sebelum memakai Rules FINAL.
- Memisahkan QRIS manual dari pembayaran otomatis.

### `LAPORAN-AUDIT.md`
- Menambahkan penanda bahwa laporan tersebut bersifat historis dan disupersede oleh `FINAL-AUDIT-REPORT.md`.

## File tidak diubah

- `backend.js`, `ui.js`, `firestore.rules`, `manifest.webmanifest`, `razh-pwa-icon.svg`, `qris-razh-store.jpg`.
- Seluruh README/CHANGELOG Phase 2–14 kecuali file catatan laporan lama di atas.
- Tidak ada Firebase configuration, collection/schema produksi, atau data produksi yang diubah.
- Tidak ada perubahan QRIS, checkout payment flow, payment gateway, atau kredensial pelanggan.

## Pengujian ulang

- `node --check` untuk `backend.js`, `ui.js`, `sw.js`, serta seluruh inline JavaScript buyer/admin: lulus.
- Pemeriksaan HTML: tidak ada ID duplikat; referensi lokal yang diperiksa tersedia.
- Parser CSS tidak menemukan parse error.
- Manifest JSON dan ikon SVG valid.
- Browser mock: buyer/admin tidak menunjukkan page error/console error; lima viewport tidak overflow horizontal.
- Browser mock: email-only inheritance, stok 0, order/claim payload berbahaya, builder indeks harga dan backup validator lulus.
- Tidak dilakukan tes Firebase/Cloudinary/WhatsApp/GitHub Pages produksi.

## Batasan

Stok positif belum memiliki reservasi/decrement atomik; dokumen order/claim masih bisa dibaca oleh siapa pun yang mengetahui ID; unsigned Cloudinary preset dan rate limit perlu mitigasi pada service console/backend. Lihat `FINAL-AUDIT-REPORT.md`.
