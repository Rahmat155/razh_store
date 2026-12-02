# RAZH STORE Phase 3 — Pusat Garansi & Klaim

## Perubahan
- Form bantuan pembeli kini membuat tiket Firestore di koleksi `claims` sebelum membuka WhatsApp.
- Kode tiket pendek ditampilkan dan disertakan di pesan WhatsApp; catatan lokal menyimpan lima tiket terakhir pada perangkat yang sama.
- Panel admin mendapat tab Klaim: pencarian, filter status, daftar laporan, catatan admin, dan perubahan status.
- Status tiket: Diterima, Sedang diperiksa, Butuh informasi, Disetujui, Ditolak, Selesai.
- Firestore Rules membatasi pembuatan tiket publik, panjang data, daftar tiket dan perubahan hanya admin. Pembeli dapat `get` satu dokumen jika mengetahui ID acak tiket.

## PENTING — urutan deploy
1. Backup situs dan Rules aktif.
2. Upload `index.html`, `admin.html`, `backend.js`, `ui.js` ke root GitHub Pages.
3. Firebase Console → Firestore → Rules: gabungkan blok `match /claims/{id}` dari `firestore.rules` ke Rules AKTIF yang sekarang. Jangan menimpa Rules aktif dengan file ini secara membabi buta karena proyek mungkin memiliki perubahan lain.
4. Uji kirim tiket sebagai pembeli; pastikan dokumen masuk ke `claims` dan WhatsApp terbuka dengan kode tiket.
5. Login admin → Klaim; ubah status dan catatan; pastikan tersimpan.

## Privasi & batasan
- Tidak meminta atau menyimpan password akun, password email, atau OTP. Jangan kirim informasi tersebut lewat catatan admin/WhatsApp.
- Bukti foto tetap dikirim manual lewat WhatsApp.
- Kode singkat enam karakter hanya untuk referensi; akses dokumen publik tetap menggunakan ID Firestore acak lengkap. Jangan membagikan ID lengkap ke pihak lain.
- Fitur status tidak mengirim notifikasi otomatis kepada pembeli. Admin perlu menghubungi pembeli via WhatsApp.
- Rules harus diuji sebelum publish. Perubahan Rules tidak dilakukan otomatis oleh paket.
