# RAZH STORE — Panduan Firebase (versi audit akhir)

Dokumen ini menjelaskan arsitektur dan konfigurasi yang sesuai dengan kode proyek Phase 14 yang diaudit. Ini **bukan** bukti bahwa Firebase produksi telah diuji atau bahwa Rules di Console sama dengan file lokal.

## 1. Struktur data yang digunakan kode

| Bagian kode | Koleksi/dokumen Firestore | Fungsi |
|---|---|---|
| `store_catalog` | `products/catalog` | Katalog produk dan paket |
| `store_settings` | `settings/main` | Nomor WhatsApp, banner, QRIS dan setelan toko |
| `store_prices` | `prices/{app_id}` | Indeks harga yang dibaca Firestore Rules |
| `store_orders` | `orders/{documentId}` | Pesanan; buyer hanya `get` satu dokumen berdasarkan ID |
| `store_claims` | `claims/{documentId}` | Tiket klaim; buyer hanya `get` satu dokumen berdasarkan ID |
| `admin_logs` | `admin_logs/{documentId}` | Log aktivitas admin, append-only |

Adapter di `backend.js` mempertahankan nama metode mirip Supabase untuk kompatibilitas UI, tetapi penyimpanan sebenarnya menggunakan Firebase Authentication dan Cloud Firestore.

## 2. Firebase configuration

`backend.js` berisi Firebase web configuration (`apiKey`, `authDomain`, `projectId`, `appId`) untuk project `razh-store`. Firebase Web API key bukan service-account key dan bukan pengganti Security Rules. Jangan pernah menaruh Firebase service-account private key atau Cloudinary API Secret di repository.

Periksa pada Firebase Console:

1. Authentication → Sign-in method → Email/Password aktif.
2. Authentication → Settings → Authorized domains mencakup domain GitHub Pages yang benar.
3. UID akun admin yang digunakan sama dengan UID admin yang ditetapkan di `backend.js`, `admin.html`, dan Firestore Rules.
4. Firestore Database sudah memiliki database pada project yang sama.
5. Firebase App Check belum dikonfigurasi oleh file ini. Evaluasi dan uji App Check terpisah sebelum enforcement.

## 3. Firestore Security Rules — prosedur aman

File `firestore.rules` adalah Rules FINAL yang sesuai dengan fitur kode Phase 14 saat paket ini dibuat. File `firestore.rules.transisi` bersifat sementara dan mengizinkan format pesanan lama **tanpa verifikasi harga katalog**.

**Jangan menyalin dan Publish Rules lokal secara membabi buta.** Sebelum perubahan:

1. Buka Firebase Console → Firestore Database → Rules dan salin Rules yang sedang aktif ke lokasi backup di luar repository.
2. Bandingkan Rules aktif dengan `firestore.rules` lokal. Pastikan aturan lain yang mungkin digunakan project tidak hilang.
3. Jalankan Firebase Emulator/Rules Playground untuk menguji kasus buyer dan admin, termasuk klaim, pesanan baru, sinkronisasi harga, status/prioritas/catatan pesanan, dan catatan klaim.
4. Hanya setelah hasil uji sesuai, terapkan perubahan secara terkoordinasi. Jangan mengubah Rules hanya untuk menghilangkan `permission-denied` tanpa mencari penyebabnya.
5. Simpan salinan Rules baru yang dipublikasikan beserta tanggal perubahan.

### Ringkasan perilaku Rules FINAL

- Katalog dan setelan dapat dibaca publik; penulisan hanya oleh UID admin.
- Indeks harga hanya dapat dibaca/ditulis admin.
- Buyer dapat membuat pesanan dengan bentuk data yang divalidasi dan harga yang dicocokkan ke `prices/{app_id}`.
- Buyer dapat `get` satu dokumen pesanan berdasarkan ID; `list`, update, dan delete pesanan hanya admin, dengan update hanya field `status`, `priority`, dan `admin_note` sesuai validasi.
- Buyer dapat membuat tiket klaim dengan field/ukuran tertentu dan `get` satu tiket berdasarkan ID. Daftar, update, dan delete hanya admin; update dibatasi pada `status` dan `admin_note`.
- Log aktivitas hanya dapat dibuat/dibaca admin dan tidak dapat diubah/dihapus.

### Perhatian untuk Rules TRANSISI

`firestore.rules.transisi` tetap mengizinkan pesanan legacy yang tidak dicocokkan dengan indeks harga server. Gunakan hanya jika memang masih ada klien lama yang perlu dilayani dalam migrasi singkat. Hindari membiarkannya aktif. File transisi saat ini sudah memuat aturan klaim dan field operasional admin agar tidak menghilangkan fitur saat migrasi.

## 4. Keamanan batas arsitektur

- GitHub Pages adalah hosting statis. Pemeriksaan pada JavaScript browser bukan kontrol keamanan.
- Rules FINAL memeriksa kecocokan harga terhadap indeks `prices`; Rules belum melakukan pengurangan stok atomik. Cek stok di buyer masih dapat mengalami race condition ketika beberapa pembeli memesan bersamaan.
- Sistem QRIS lama tetap pembayaran manual. Bukti dikirim melalui WhatsApp dan diverifikasi manusia; tidak ada verifikasi pembayaran otomatis.
- Dokumen order/claim yang memakai `allow get: if true` mengandalkan ID dokumen sebagai bearer token. Jangan membagikan ID lengkap. Dokumen klaim berisi nama, tanggal pembelian, dan uraian kendala; perlakukan ID tiket sebagai rahasia.
- Rules tidak membatasi frekuensi pembuatan order/klaim (rate limiting). Untuk mitigasi spam/abuse, evaluasi App Check dan backend tepercaya.
- Jangan menyimpan password akun pelanggan, OTP, recovery code, atau kredensial primer pelanggan.

## 5. Cloudinary

Konfigurasi upload menggunakan Cloudinary cloud `peeh9sup` dan unsigned preset `razh_store_upload`. Unsigned preset memang dapat dipanggil publik; validasi MIME/ukuran pada `backend.js` hanya membantu UX dan dapat dilewati dengan request langsung.

Pada Cloudinary Console, pastikan preset membatasi:

- Allowed formats ke format gambar yang diperlukan (JPG/JPEG, PNG, WEBP).
- Ukuran file maksimum sesuai kebutuhan toko.
- Folder upload khusus dan aturan overwrite/filename yang sesuai.
- Transformasi/format yang diizinkan dan moderation bila tersedia.

Jangan menganggap nama preset sebagai password. Jangan unggah dokumen atau bukti identitas pribadi melalui preset publik.

## 6. Deploy GitHub Pages

Unggah file website yang diperlukan ke root repository (bukan subfolder), setidaknya:

- `index.html`
- `admin.html`
- `backend.js`
- `ui.js`
- `firestore.rules` dan `firestore.rules.transisi` sebagai referensi Rules (bukan Rules yang otomatis aktif)
- `manifest.webmanifest`
- `sw.js`
- `razh-pwa-icon.svg`
- `qris-razh-store.jpg`

File dokumentasi dan laporan audit boleh disimpan juga di repository. Pastikan semua path lokal tetap sesuai nama file. Gunakan Settings → Pages → Deploy from a branch → branch dan root directory yang benar.

### Sinkronisasi indeks harga setelah deploy kode audit

Perubahan audit membuat indeks `prices` menandai paket/durasi dengan `stock = 0` sebagai `ok: false`. Setelah mengunggah file final dan sebelum menerima pesanan baru, login sebagai admin, buka tab Pengaturan/area pemeriksaan harga, lalu periksa status **Pengecekan harga di server**. Bila ada peringatan, klik **Sinkronkan harga sekarang** atau **Sinkronkan sekarang** dan tunggu sampai status menyatakan indeks sinkron. Langkah ini memperbarui dokumen indeks harga melalui akun admin; ini bukan perubahan Firestore Rules otomatis. Jangan publish Rules FINAL sebelum indeks harga lengkap dan hasil uji Rules lolos.

## 7. Tes pascadeploy yang wajib

Lakukan dari perangkat/browsers yang benar-benar dipakai:

1. Halaman buyer terbuka; katalog, logo, harga, banner dan QRIS muncul.
2. Produk/paket yang tidak tersedia atau stok 0 tidak dapat dipilih.
3. Pesanan uji dibuat; dokumen masuk ke `orders` dan kode lacak bisa dipakai untuk membaca dokumen yang sama.
4. Admin login dengan UID yang benar; akun non-admin ditolak.
5. Admin dapat memuat order dan mengubah status/prioritas/catatan.
6. Tab Klaim dapat memuat tiket; status dan catatan klaim dapat disimpan.
7. Indeks harga tersinkron setelah katalog diubah; pesanan dengan harga dimanipulasi ditolak Rules.
8. Upload gambar Cloudinary mematuhi format dan ukuran preset.
9. Backup JSON terunduh dan file backup yang valid/tidak valid ditangani sesuai harapan.
10. Service worker diuji pada mode online/offline. Offline hanya shell/cache terbatas; pembelian, Firebase, dan pembayaran tidak tersedia offline.

## 8. Biaya dan monitoring

Pantau kuota Firestore, Authentication, Cloudinary, dan GitHub Pages. Paket gratis memiliki batas kuota/kebijakan dan tidak berarti penggunaan tanpa batas. Aktifkan budget/usage alert yang sesuai di masing-masing layanan.
