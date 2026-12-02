# RAZH STORE — Phase 12

## Isi
- `admin.html` — fitur backup JSON dan pemeriksaan file backup di tab Setelan.
- `PHASE-12-CHANGELOG.md` — rincian perubahan dan batasan.

## Instalasi
1. Backup folder website yang sedang dipakai.
2. Ganti `admin.html` dengan file dari paket ini.
3. File lain biarkan seperti semula.
4. Login admin → Setelan → Backup & pemulihan data.
5. Tekan **Buat backup lengkap** dan simpan file JSON di lokasi aman.

Catatan: fitur restore otomatis belum tersedia karena aturan Firestore saat ini membatasi penulisan ulang/penghapusan beberapa koleksi penting. Pemeriksaan file tidak mengubah database.
