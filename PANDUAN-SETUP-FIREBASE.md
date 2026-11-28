# RAZH STORE — Panduan migrasi Firebase

## Konfigurasi
- Firebase project: `razh-store`
- Firestore: `products/catalog`, `settings/main`, `orders/{id}`
- Admin UID: `MCS06oqU2lYJ1qSwVyeQ6J8nOzO2`
- Cloudinary cloud: `peeh9sup`
- Upload preset: `razh_store_upload` (Unsigned)

## 1. Firestore Rules
Firebase Console → Firestore Database → Rules. Ganti seluruh isi Rules dengan kode berikut lalu Publish:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAdmin() {
      return request.auth != null && request.auth.uid == "MCS06oqU2lYJ1qSwVyeQ6J8nOzO2";
    }
    match /products/{id} { allow read: if true; allow write: if isAdmin(); }
    match /settings/{id} { allow read: if true; allow write: if isAdmin(); }
    match /orders/{id} {
      allow create: if request.resource.data.keys().hasAll(['app_name','package_name','duration','quantity','unit_price','total_price','status','created_at'])
        && request.resource.data.keys().hasOnly(['app_name','package_name','duration','quantity','unit_price','total_price','status','created_at'])
        && request.resource.data.app_name is string && request.resource.data.app_name.size() <= 100
        && request.resource.data.package_name is string && request.resource.data.duration is string
        && request.resource.data.quantity is int && request.resource.data.quantity >= 1 && request.resource.data.quantity <= 10
        && request.resource.data.unit_price is number && request.resource.data.total_price is number
        && request.resource.data.unit_price >= 0
        && request.resource.data.total_price == request.resource.data.unit_price * request.resource.data.quantity
        && request.resource.data.status == 'pending' && request.resource.data.created_at == request.time;
      allow read, update, delete: if isAdmin();
    }
  }
}

```

## 1b. (Disarankan) Rules yang diperketat — file `firestore.rules`
Versi baru ini menutup celah kecil pada pesanan: harga satuan harus lebih dari 0 dan maksimal Rp1.000.000 (ubah angka bila ada produk lebih mahal), panjang teks dibatasi, dan admin hanya boleh mengubah field `status` dengan nilai `pending/processing/completed/cancelled`.
Cara aman menerapkannya:
1. Firebase Console → Firestore Database → Rules → buka tab **Rules Playground**.
2. Tempel isi `firestore.rules` ke editor, lalu uji: (a) buat dokumen `orders/tes` tanpa login dengan `unit_price: 0` → harus DITOLAK; (b) dengan data pesanan normal (status `pending`, `created_at` = waktu server) → harus DIIZINKAN; (c) baca `orders` tanpa login → DITOLAK.
3. Jika ketiganya sesuai, klik **Publish**. Setelah itu buat satu pesanan uji dari website dan ubah statusnya dari admin untuk memastikan keduanya masih berjalan.
Catatan: Rules ini tetap TIDAK memverifikasi harga terhadap katalog (lihat bagian 7). Untuk itu dibutuhkan perubahan struktur data/backend dan persetujuan Anda.

## 2. Firebase Authentication
Authentication → Sign-in method → Email/Password harus Enabled. Authentication → Settings → Authorized domains harus berisi `rahmat155.github.io`. Pastikan akun admin yang digunakan mempunyai UID yang sama dengan UID di Rules.

## 3. Cloudinary
Preset `razh_store_upload` harus Unsigned. Batasi format ke JPG/JPEG, PNG, WEBP dan ukuran file jika opsi tersedia. Unsigned preset bersifat publik; jangan unggah dokumen privat. Jangan pernah menaruh Cloudinary API Secret atau Firebase service-account key di website.

## 4. Upload GitHub Pages
Unggah/replace seluruh file di bawah ke root repository `razh_store` (bukan folder di dalam repository):
- `index.html`
- `admin.html`
- `backend.js`
- `ui.js` (BARU, wajib: toast, dialog konfirmasi, tombol loading)
- `qris-razh-store.jpg`
- `CATATAN-PERUBAHAN.md`
- `PANDUAN-SETUP-FIREBASE.md`
- `firestore.rules` (hanya referensi; Rules aktif diatur di Firebase Console)

Penting: `backend.js` dan `ui.js` wajib ada di root bersama kedua file HTML. Pada GitHub, gunakan Add file → Upload files, pilih semua file, lalu Commit changes. Jika diminta replace file yang sudah ada, konfirmasi replace.

Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save. Tunggu deployment selesai.

## 5. Login pertama dan katalog kosong
Buka `https://rahmat155.github.io/razh_store/admin.html`. Login dengan akun Firebase admin. Pada login admin pertama, aplikasi akan membuat dokumen awal `products/catalog` berisi `catalog: []` jika belum ada. Katalog di Firestore awalnya KOSONG (data lama ada di Supabase), sehingga toko belum menampilkan produk. Di tab Produk akan muncul kotak "Impor 18 produk bawaan"; tekan sekali untuk mengisi katalog dengan produk, paket, dan harga bawaan website, lalu sesuaikan harga terbaru dari panel admin. Jika harga terbaru Anda hanya ada di Supabase, ekspor dari sana dan masukkan manual.

## 6. Tes awal
1. Login admin dan tambahkan satu produk percobaan.
2. Simpan, refresh, dan pastikan produk tetap ada.
3. Tes upload logo/banner/QRIS ke Cloudinary.
4. Tes pesanan dan perubahan status.

## 7. Batas keamanan pesanan
Rules pesanan saat ini memeriksa struktur data dan konsistensi total, tetapi belum memverifikasi harga dengan katalog. Karena itu, jangan aktifkan pembayaran sungguhan sampai pembuatan pesanan dipindahkan ke backend tepercaya yang menghitung harga dari katalog. Jangan menganggap pemeriksaan harga pada browser sebagai proteksi.

## 8. Biaya
GitHub Pages, Firebase, dan Cloudinary memiliki kuota dan ketentuan paket. Pantau pemakaian di dashboard masing-masing; paket gratis tidak berarti tanpa batas atau dijamin gratis selamanya.


---
## Migrasi v5: verifikasi harga di server (WAJIB diikuti berurutan)
Mulai v5, setiap pesanan membawa `app_id` dan `price_key`, dan Firestore Rules mencocokkan harganya dengan indeks harga
di koleksi `prices/{app_id}` (ditulis admin bersamaan dengan katalog). Agar toko tidak berhenti menerima pesanan,
ikuti urutan ini:

1. **Firebase Console → Firestore → Rules:** tempel isi `firestore.rules.transisi` → Publish.
   (Menerima pesanan format lama DAN baru, jadi aman selama migrasi.)
2. **Upload semua file v5 ke GitHub** (index.html, admin.html, backend.js, ui.js, qris-razh-store.jpg). Tunggu deploy selesai, lalu refresh keras (Ctrl+Shift+R / hapus cache) di HP dan laptop.
3. **Login admin.** Jika muncul kotak kuning "Indeks harga server belum sinkron", tekan **Sinkronkan sekarang**. Tunggu toast hijau.
   (Pengecekan juga ada di tab Setelan → "Pengecekan harga di server".)
4. **Uji dari HP pembeli:** buat satu pesanan nyata sampai halaman QRIS muncul. Di admin → Pesanan, pesanan itu harus muncul langsung (tanpa reload).
5. **Firebase Console → Rules:** tempel isi `firestore.rules` (FINAL) → Publish.
6. **Uji ulang** satu pesanan. Selesai. Mulai sekarang harga tidak bisa dimanipulasi dari browser.

Jika setelah langkah 5 semua pesanan gagal: kembalikan `firestore.rules.transisi` (langkah 1), lalu cek tab Setelan → Sinkronkan harga.

### Uji cepat di Rules Playground (opsional)
Simulasi `create` di `/orders/tes123` tanpa login dengan data berikut:
- BERHASIL: `app_id:"1", price_key:"0_0", app_name/package_name/duration persis seperti di katalog, quantity:1, unit_price:<harga>, total_price:<harga>, status:"pending", created_at: request.time`
- GAGAL: sama persis tetapi `unit_price` dan `total_price` diubah lebih kecil.
Catatan: Rules Playground memakai `get()` pada dokumen `prices/1`; pastikan sudah disinkronkan.

### Cara kerja lain di v5
- **Lacak pesanan:** ID dokumen pesanan (20 karakter acak) menjadi "kunci rahasia". Pembeli yang tahu ID-nya boleh membaca SATU pesanan; daftar pesanan tetap hanya untuk admin. Pesanan tidak memuat email/password pembeli.
- **Notifikasi real-time:** admin memakai satu listener Firestore (200 pesanan terbaru). Aktif selama halaman admin terbuka. Tidak bisa mengirim notifikasi saat browser ditutup (butuh Cloud Functions/paket Blaze).
- **Log aktivitas admin:** koleksi `admin_logs` (hanya admin yang bisa membaca/menulis; tidak bisa diubah/dihapus).
- **Nomor WhatsApp** disimpan di `settings/main.wa_number`. **Label Terlaris** di `settings/main.top_apps`.
