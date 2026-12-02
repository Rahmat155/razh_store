# RAZH STORE — Phase 13

Paket ini melanjutkan Phase 12 dan menambahkan penguatan sesi panel admin.

## Instalasi
1. Unduh dan ekstrak ZIP.
2. Backup `admin.html` dan `backend.js` yang sedang dipakai.
3. Upload/ganti kedua file tersebut di hosting dengan versi dari paket ini.
4. Pastikan file lain tetap berada di direktori yang sama.
5. Buka panel admin, login, lalu uji aktivitas dan timeout.

## Perilaku baru
- Sesi autentikasi disimpan dengan Firebase SESSION persistence.
- Panel otomatis logout setelah 30 menit tanpa aktivitas.
- Akun selain UID admin yang diizinkan tidak dapat memulihkan sesi panel.

## Penting
Jangan mengubah Firestore Rules dari paket ini; Rules tidak berubah. Uji di perangkat/browser yang digunakan. Belum ada pengujian langsung pada Firebase produksi. Baca `PHASE-13-CHANGELOG.md`.
