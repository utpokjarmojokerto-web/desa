# Rancangan Arsitektur Awal — Aplikasi Administrasi Satu Desa

Status: **proposal teknis untuk ditinjau sebelum implementasi**  
Versi: 0.1

## 1. Keputusan cakupan

Aplikasi tahap awal melayani satu pemerintahan desa. Tidak ada kebutuhan tenant lintas desa, billing, atau superadmin platform. Identitas desa dapat disimpan sebagai konfigurasi profil aplikasi agar nama, alamat kantor, logo, dan identitas administrasi tidak tersebar sebagai teks hard-coded.

Walaupun single-village, data tetap harus dibatasi berdasarkan peran, tugas, dan klasifikasi dokumen.

## 2. Prinsip arsitektur

- Modular monolith, bukan microservices.
- Server-side authorization untuk setiap aksi dan setiap objek data.
- Relational database dengan migration terkontrol.
- File dokumen disimpan terpisah dari database dan tidak diakses melalui direktori publik.
- Audit log append-only dari sudut pandang aplikasi.
- Pemisahan development, staging, dan production.
- Backup database dan file harus konsisten serta diuji pemulihannya.

## 3. Stack yang direkomendasikan (belum final)

**Rekomendasi awal:** Laravel (versi stabil yang masih mendapat dukungan keamanan), PostgreSQL, Blade + Livewire atau antarmuka server-rendered yang setara.

Alasan:
- Laravel menyediakan fondasi autentikasi, validasi, migration, queue, dan ekosistem pengujian yang matang.
- PostgreSQL mendukung integritas relasional, constraint, transaksi, dan indeks.
- Modular monolith lebih mudah dipasang, dipantau, dan dipelihara daripada microservices untuk skala satu kantor desa.
- Antarmuka server-rendered mengurangi kompleksitas frontend dan permukaan API pada tahap awal.

Alternatif:
- Laravel + MySQL/MariaDB jika hosting dan kompetensi pengelola lebih mendukungnya.
- Framework lain hanya dipilih jika ada alasan operasional yang kuat, seperti kompetensi tim, dukungan hosting, atau standar instansi.

Stack belum boleh dianggap final sampai kemampuan pengelola, biaya hosting, backup, dan kebutuhan operasional dikonfirmasi.

## 4. Batas modul aplikasi

- Identity & Access: akun, sesi, peran, izin, dan status akun.
- Master Administration: profil desa, unit kerja, klasifikasi dokumen, konfigurasi nomor surat.
- Correspondence: surat masuk, surat keluar, disposisi, dan riwayat status.
- Records: metadata arsip, versi dokumen, klasifikasi, dan akses berkas.
- Activities: kegiatan dan laporan operasional.
- Audit: jejak perubahan dan peristiwa keamanan.

Modul data penduduk hanya dibangun setelah tujuan, dasar kewenangan, sumber data, atribut minimum, dan aturan retensi disepakati.

## 5. Model data logis awal

Entitas inti yang diperkirakan diperlukan:

- users
- roles
- permissions
- role_permissions
- user_roles
- organizational_units
- village_profile
- incoming_letters
- outgoing_letters
- dispositions
- correspondence_status_history
- archive_records
- document_files
- activity_records
- audit_events

Relasi dan atribut final ditentukan setelah proses bisnis divalidasi. Jangan menyimpan NIK atau data keluarga pada tabel yang tidak memerlukannya. Gunakan foreign key, unique constraints, check constraints, dan transaksi untuk menjaga integritas.

## 6. Keamanan minimum

- Hash password dengan algoritma khusus password yang direkomendasikan framework.
- MFA untuk akun dengan kewenangan tinggi jika dapat diterapkan secara operasional.
- Rate limiting login dan mekanisme penguncian yang tidak mudah disalahgunakan untuk denial-of-service.
- Session cookie Secure, HttpOnly, dan SameSite yang sesuai.
- CSRF protection dan output escaping.
- Validasi input di server dan parameterized queries/ORM.
- Pemeriksaan otorisasi pada setiap permintaan, termasuk unduh file.
- Validasi upload berdasarkan allowlist MIME/ekstensi, ukuran, nama acak, dan pemindaian malware bila tersedia.
- Dokumen sensitif tidak ditempatkan di web root atau public storage.
- Secret tidak disimpan dalam repository.
- Audit peristiwa penting tanpa menyalin password, token, atau isi dokumen.
- Dependensi diperbarui dan dipindai secara berkala.

## 7. Deployment dan operasi

Target awal yang disarankan adalah satu aplikasi web pada server yang dikelola secara jelas, dengan database relasional dan penyimpanan dokumen privat. Detail VPS/shared hosting/cloud belum diputuskan.

Wajib ada:
- HTTPS dan domain yang dikelola desa.
- Firewall dan pembatasan akses administratif.
- Patch OS, runtime, framework, dan database.
- Backup terenkripsi di lokasi terpisah.
- Uji restore database dan file.
- Monitoring uptime, kapasitas disk, error, dan masa berlaku sertifikat.
- Prosedur respons insiden, pemulihan, dan pergantian pengelola.

## 8. Hal yang tidak boleh dilakukan

- Jangan mengembangkan aplikasi dengan data penduduk asli.
- Jangan menyimpan file sensitif dalam folder publik.
- Jangan memakai akun bersama.
- Jangan membuat akun default dengan password yang diketahui umum.
- Jangan mempercayai role yang dikirim browser tanpa validasi server.
- Jangan menganggap backup berhasil sebelum restore diuji.
- Jangan membuka akses internet untuk panel administrasi tanpa kontrol akses yang memadai.
- Jangan mengklaim sistem patuh atau tersertifikasi hanya karena menggunakan framework populer.

## 9. Keputusan yang masih menunggu informasi operasional

1. Stack final dan kompetensi pengelola.
2. Hosting, domain, biaya bulanan/tahunan, dan penanggung jawab.
3. Ketersediaan internet dan kebutuhan akses dari luar kantor.
4. Peran dan kewenangan resmi petugas.
5. Proses surat, disposisi, dan klasifikasi arsip.
6. Target RPO/RTO dan masa retensi dokumen.
7. Persetujuan pemrosesan dan pengelolaan data pribadi.

## 10. Urutan implementasi

1. Validasi proses bisnis dan matriks kewenangan.
2. Finalisasi stack dan lingkungan deployment.
3. Bangun kerangka aplikasi, autentikasi, otorisasi, dan audit.
4. Bangun modul surat masuk/keluar dan arsip menggunakan data dummy.
5. Pengujian otorisasi, file upload, backup/restore, dan alur kerja.
6. Uji penerimaan petugas.
7. Penilaian kesiapan sebelum data nyata dipakai.
