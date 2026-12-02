# RAZH STORE — Phase 13: Admin Security Upgrade

## Perubahan
- Firebase Authentication admin menggunakan persistence `SESSION`, bukan persistence default yang dapat bertahan lintas sesi browser.
- Operasi login, pembacaan sesi, dan logout menunggu konfigurasi persistence selesai.
- Sesi admin otomatis logout setelah 30 menit tanpa aktivitas pada panel. Aktivitas pointer, keyboard, sentuhan, gerakan mouse, dan klik mereset penghitung waktu.
- Sesi yang terdeteksi bukan milik `ADMIN_UID` akan langsung di-sign-out saat pemulihan sesi.
- Logout manual tetap meminta konfirmasi jika ada perubahan katalog/banner/QRIS yang belum disimpan. Logout otomatis karena idle mengakhiri sesi tanpa dialog agar batas waktu keamanan tetap berlaku.
- Tidak mengubah Firestore Rules atau struktur database.

## Batasan dan catatan keamanan
- Ini adalah penguatan sesi sisi klien, bukan pengganti Firestore Security Rules. Rules tetap menjadi kontrol otorisasi utama untuk data.
- `SESSION` berarti autentikasi mengikuti sesi browser; perilaku tepatnya dapat berbeda antar browser/perangkat. Uji login, reload, tutup browser, dan login ulang pada perangkat yang digunakan.
- Timeout idle bergantung pada JavaScript browser dan dapat tertunda ketika perangkat tidur atau browser membatasi tab latar belakang.
- Password Firebase tidak disimpan oleh fitur ini; password field tetap dibersihkan setelah login berhasil.
- Tidak menambahkan OTP, MFA, backend server, payment gateway, atau perubahan QRIS. MFA dapat diaktifkan terpisah di Firebase Authentication jika metode dan akun mendukungnya.

## File yang berubah
- `backend.js` — konfigurasi persistence SESSION dan menunggu kesiapan persistence pada auth methods.
- `admin.html` — idle timeout 30 menit, logout otomatis, dan penolakan sesi non-admin saat pemulihan.

## Pemeriksaan
- `node --check backend.js` berhasil.
- Pemeriksaan sintaks JavaScript inline pada `admin.html` berhasil.
- Belum dilakukan uji Firebase produksi, uji lintas browser, atau penetration test.

## Instalasi
Backup file lama, lalu ganti `admin.html` dan `backend.js` dari paket ini. Jangan mengubah `firestore.rules` atau `firestore.rules.transisi`.
