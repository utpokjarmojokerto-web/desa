# Rancangan Arsitektur Awal — Aplikasi Administrasi Satu Desa

Status: **proposal teknis untuk ditinjau sebelum implementasi**  
Versi: 0.2

## 1. Keputusan cakupan

Aplikasi tahap awal melayani satu pemerintahan desa. Tidak ada kebutuhan tenant lintas desa, billing, atau superadmin platform. Identitas desa dapat disimpan sebagai konfigurasi profil aplikasi agar nama, alamat kantor, logo, dan identitas administrasi tidak tersebar sebagai teks hard-coded.

Walaupun single-village, data tetap harus dibatasi berdasarkan peran, tugas, dan klasifikasi dokumen.

## 2. Prinsip arsitektur

- Serverless-first sesuai lingkungan yang digunakan pemilik proyek.
- Modular monolith secara logis, bukan microservices yang tersebar tanpa kebutuhan.
- Server-side authorization untuk setiap aksi dan setiap objek data.
- Relational database dengan migration terkontrol.
- File dokumen disimpan terpisah dari database dan tidak diakses melalui direktori publik.
- Audit log append-only dari sudut pandang aplikasi.
- Pemisahan development, staging, dan production.
- Backup database dan file harus konsisten serta diuji pemulihannya.
- Hindari ketergantungan pada fitur proprietary yang membuat migrasi sulit, kecuali ada alasan kuat.

## 3. Stack serverless yang direkomendasikan (belum final)

**Opsi awal yang layak dievaluasi:**
- Frontend: aplikasi web responsif pada Cloudflare Pages/Workers atau platform frontend serverless sejenis.
- Backend/API: Supabase Edge Functions atau fungsi serverless terkelola.
- Database: Supabase PostgreSQL (managed Postgres).
- Autentikasi: Supabase Auth atau penyedia identitas terkelola yang dipilih.
- Penyimpanan arsip: object storage private bucket, misalnya Supabase Storage atau layanan kompatibel S3.
- Source code dan perubahan: GitHub dengan migration database yang terlacak.

Alasan:
- Mengurangi pekerjaan pemeliharaan OS dan server aplikasi.
- PostgreSQL menjaga relasi, constraint, transaksi, dan integritas data.
- Auth dan object storage terkelola dapat mengurangi komponen yang harus dibangun sendiri.
- Fungsi serverless cocok untuk proses administrasi berbasis permintaan yang tidak memerlukan proses komputasi panjang.

### Alternatif dan batasan

- Laravel tetap memungkinkan dijalankan pada pola serverless melalui layanan/adapter tertentu, tetapi menambah kompleksitas deployment dan bukan pilihan otomatis terbaik hanya karena sudah direkomendasikan sebelumnya.
- Cloudflare Workers memiliki batas CPU, ukuran, dan request yang perlu diperiksa terhadap kebutuhan upload dan pemrosesan dokumen.
- Fungsi serverless tidak cocok untuk pekerjaan panjang yang harus berjalan terus-menerus; gunakan antrean/background job terkelola bila nanti dibutuhkan.
- Database terkelola tetap memiliki batas koneksi, kuota, dan biaya. Gunakan connection pooling bila diperlukan.
- Paket gratis tidak boleh diasumsikan cocok untuk produksi pemerintahan.

Pilihan platform final harus mengikuti provider yang benar-benar dipakai pemilik proyek, wilayah pemrosesan data, biaya, dukungan, batas layanan, dan kemampuan ekspor/migrasi.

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

- Jangan mengekspos secret key, service-role key, atau database credentials ke browser maupun repository.
- Jika memakai Supabase Data API, aktifkan RLS pada semua tabel yang terekspos dan atur grants serta policy secara eksplisit.
- Jangan mengandalkan RLS saja: fungsi serverless juga harus memverifikasi identitas, peran, dan kewenangan atas objek yang diminta.
- Service-role key yang melewati RLS hanya boleh digunakan di lingkungan backend tepercaya dengan kontrol ketat.
- Hash password dengan algoritma khusus password jika aplikasi mengelola password sendiri; bila memakai Auth terkelola, ikuti konfigurasi keamanan penyedia.
- MFA untuk akun dengan kewenangan tinggi jika dapat diterapkan secara operasional.
- Rate limiting login dan mekanisme penguncian yang tidak mudah disalahgunakan untuk denial-of-service.
- Validasi input di server dan parameterized queries/ORM.
- Pemeriksaan otorisasi pada setiap permintaan, termasuk unduh file.
- Validasi upload berdasarkan allowlist MIME/ekstensi, ukuran, nama acak, dan pemindaian malware bila tersedia.
- Dokumen sensitif disimpan pada private bucket; signed URL harus berumur pendek dan hanya diterbitkan setelah otorisasi.
- Audit peristiwa penting tanpa menyalin password, token, atau isi dokumen.
- Dependensi diperbarui dan dipindai secara berkala.

## 7. Deployment dan operasi

Target awal adalah frontend serverless, backend functions, database terkelola, dan object storage privat. Provider dan wilayah hosting belum diputuskan.

Wajib ada:
- HTTPS dan domain yang dikelola desa.
- Pengaturan akses administratif dan MFA pada akun cloud.
- Pemantauan penggunaan, kuota, biaya, error, dan ketersediaan.
- Backup database terenkripsi di lokasi terpisah.
- Backup objek/file secara terpisah dari backup database; uji restore keduanya.
- Export berkala dalam format yang dapat dipindahkan (misalnya dump PostgreSQL dan salinan objek).
- Prosedur respons insiden, pemulihan, dan pergantian pengelola.
- Pengaturan spending limit/alert agar lonjakan pemakaian tidak menjadi tagihan tak terduga.

## 8. Hal yang tidak boleh dilakukan

- Jangan mengembangkan aplikasi dengan data penduduk asli.
- Jangan menyimpan file sensitif dalam bucket publik.
- Jangan memakai akun bersama.
- Jangan membuat akun default dengan password yang diketahui umum.
- Jangan mempercayai role yang dikirim browser tanpa validasi server/database.
- Jangan menaruh service key atau database password dalam frontend.
- Jangan menganggap backup database mencakup dokumen yang tersimpan di object storage.
- Jangan menganggap backup berhasil sebelum restore diuji.
- Jangan mengklaim sistem patuh atau tersertifikasi hanya karena memakai provider populer.

## 9. Keputusan yang masih menunggu informasi operasional

1. Provider serverless yang saat ini digunakan (nama layanan dan paket).
2. Stack frontend dan bahasa runtime yang didukung provider.
3. Database dan object storage yang tersedia.
4. Hosting region/lokasi pemrosesan data dan biaya operasional.
5. Ketersediaan internet dan kebutuhan akses dari luar kantor.
6. Peran dan kewenangan resmi petugas.
7. Proses surat, disposisi, dan klasifikasi arsip.
8. Target RPO/RTO dan masa retensi dokumen.
9. Persetujuan pemrosesan dan pengelolaan data pribadi.

## 10. Urutan implementasi

1. Konfirmasi provider dan kemampuan layanan serverless yang digunakan.
2. Validasi proses bisnis dan matriks kewenangan.
3. Finalisasi stack dan lingkungan deployment.
4. Bangun kerangka aplikasi, autentikasi, otorisasi, dan audit.
5. Bangun modul surat masuk/keluar dan arsip menggunakan data dummy.
6. Pengujian otorisasi, upload, backup/restore, biaya, dan alur kerja.
7. Uji penerimaan petugas.
8. Penilaian kesiapan sebelum data nyata dipakai.

## 11. Risiko dan kekurangan serverless

- Ketergantungan pada vendor dan perubahan harga/kuota.
- Cold start, batas durasi, CPU, memori, dan ukuran payload bergantung provider.
- Debugging dan observabilitas dapat tersebar di beberapa layanan.
- Koneksi database dapat habis jika pola koneksi fungsi tidak tepat.
- Backup database dan objek bisa memiliki mekanisme/retensi berbeda.
- Biaya berbasis penggunaan dapat melonjak tanpa alert dan spending limit.
- Migrasi keluar perlu diuji sejak awal, bukan saat sudah terkunci pada vendor.
