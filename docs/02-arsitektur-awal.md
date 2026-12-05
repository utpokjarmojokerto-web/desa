# Rancangan Arsitektur Awal — Aplikasi Administrasi Satu Desa

Status: **proposal teknis untuk ditinjau sebelum implementasi**  
Versi: 0.3

## 1. Keputusan cakupan

Aplikasi tahap awal melayani satu pemerintahan desa. Tidak ada kebutuhan tenant lintas desa, billing, atau superadmin platform. Identitas desa dapat disimpan sebagai konfigurasi profil aplikasi agar nama, alamat kantor, logo, dan identitas administrasi tidak tersebar sebagai teks hard-coded.

Walaupun single-village, data tetap harus dibatasi berdasarkan peran, tugas, dan klasifikasi dokumen.

## 2. Infrastruktur yang diketahui

- Source code disimpan di GitHub pada repository proyek.
- Platform deployment yang dipilih pengguna adalah Cloudflare.
- Produk Cloudflare yang dipakai (Workers atau Pages), database, dan object storage belum dikonfirmasi.
- Tidak ada aplikasi produksi, database, atau deployment yang telah diverifikasi pada tahap ini.

## 3. Arsitektur target yang direkomendasikan

**Rekomendasi awal: Cloudflare Workers + GitHub + database relasional terkelola + object storage privat.**

Komponen:
- GitHub: source code, version control, pull request, dan riwayat perubahan.
- Cloudflare Workers: runtime aplikasi dan API serverless. Untuk aplikasi baru yang membutuhkan backend, Workers lebih tepat dijadikan target utama daripada mengandalkan hosting situs statis saja.
- Frontend: aplikasi web responsif yang dilayani melalui Workers static assets atau frontend yang dibangun dan terhubung ke Worker.
- Database: keputusan antara Cloudflare D1 dan PostgreSQL terkelola menunggu kebutuhan dan preferensi operasional.
- Penyimpanan dokumen: Cloudflare R2 private bucket atau object storage privat yang setara.
- CI/CD: Cloudflare Workers Builds terhubung ke GitHub; deployment dilakukan dari branch yang ditentukan setelah build/test berhasil.

Cloudflare mendukung integrasi GitHub untuk membangun dan deploy Worker saat ada push ke repository. Preview deployment dapat dipakai untuk pengujian sebelum rilis produksi. Konfigurasi harus memisahkan environment preview/staging dan production.

## 4. Pilihan database

### Opsi A — Cloudflare D1

Kelebihan:
- Database SQL serverless yang terintegrasi langsung dengan Workers.
- Berbasis SQLite sehingga operasional dan koneksi relatif sederhana.
- Cocok untuk aplikasi satu desa dengan pola CRUD, transaksi administrasi, dan beban awal yang moderat.
- Mengurangi jumlah vendor dan komponen infrastruktur.

Batasan yang perlu diterima:
- D1 menggunakan SQLite, bukan PostgreSQL; ada perbedaan fitur SQL, tipe data, dan pola migrasi.
- Batas ukuran database, ukuran row, query, dan kuota mengikuti paket Cloudflare.
- Strategi migrasi keluar perlu diuji, terutama jika kelak membutuhkan fitur PostgreSQL.

### Opsi B — PostgreSQL terkelola

Kelebihan:
- Ekosistem relasional yang kaya, constraint, transaksi, dan tooling matang.
- Lebih fleksibel jika kebutuhan laporan, integrasi, dan struktur data berkembang.
- Bisa diakses dari Workers melalui koneksi yang sesuai, misalnya Hyperdrive untuk database yang didukung.

Batasan:
- Menambah satu penyedia layanan dan konfigurasi jaringan/credential.
- Perlu memperhatikan connection pooling, biaya, lokasi pemrosesan data, backup, dan pemulihan.

**Rekomendasi sementara:** untuk aplikasi administrasi satu desa yang dimulai dari surat, disposisi, arsip, dan laporan, D1 dapat menjadi pilihan awal yang sederhana jika batas SQLite dan kuotanya cocok. Pilih PostgreSQL terkelola jika sejak awal diperlukan kemampuan PostgreSQL tertentu, integrasi lebih luas, atau rencana pertumbuhan data/transaksi yang lebih kompleks. Dokumen dan file tidak boleh disimpan sebagai blob besar di database; gunakan object storage.

## 5. Penyimpanan dokumen

- Gunakan R2 private bucket atau object storage privat.
- Jangan aktifkan public bucket untuk arsip administrasi.
- Unduhan harus melewati pemeriksaan identitas dan otorisasi di backend.
- Jika memakai presigned URL, terbitkan setelah pemeriksaan akses dan gunakan masa berlaku singkat.
- Validasi tipe/ukuran file, gunakan object key acak, dan pertimbangkan pemindaian malware.
- Backup file harus dipisahkan dari backup database serta diuji restore-nya.

## 6. Batas modul aplikasi

- Identity & Access: akun, sesi, peran, izin, dan status akun.
- Master Administration: profil desa, unit kerja, klasifikasi dokumen, konfigurasi nomor surat.
- Correspondence: surat masuk, surat keluar, disposisi, dan riwayat status.
- Records: metadata arsip, versi dokumen, klasifikasi, dan akses berkas.
- Activities: kegiatan dan laporan operasional.
- Audit: jejak perubahan dan peristiwa keamanan.

Modul data penduduk hanya dibangun setelah tujuan, dasar kewenangan, sumber data, atribut minimum, dan aturan retensi disepakati.

## 7. Model data logis awal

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

## 8. Keamanan minimum

- Jangan mengekspos secret key, API token, atau database credentials ke browser maupun repository.
- Semua operasi sensitif dilakukan di backend Worker.
- Validasi identitas, peran, dan kewenangan atas objek pada setiap permintaan; jangan mempercayai role yang dikirim browser.
- Jika memakai database yang mendukung row-level security, aktifkan dan uji policy secara eksplisit; jangan menganggap policy menggantikan otorisasi aplikasi.
- Service key yang melewati kebijakan akses hanya boleh digunakan di lingkungan backend tepercaya.
- MFA untuk akun dengan kewenangan tinggi jika dapat diterapkan secara operasional.
- Rate limiting login dan mekanisme penguncian yang tidak mudah disalahgunakan untuk denial-of-service.
- Validasi input di server dan parameterized queries/ORM.
- Pemeriksaan otorisasi pada setiap permintaan, termasuk unduh file.
- Validasi upload berdasarkan allowlist MIME/ekstensi, ukuran, nama acak, dan pemindaian malware bila tersedia.
- Dokumen sensitif disimpan pada private bucket; signed URL harus berumur pendek dan hanya diterbitkan setelah otorisasi.
- Audit peristiwa penting tanpa menyalin password, token, atau isi dokumen.
- Dependensi diperbarui dan dipindai secara berkala.

## 9. Deployment dan operasi

Wajib ada:
- Domain dan HTTPS.
- GitHub branch protection dan review perubahan untuk branch produksi jika tersedia.
- Environment terpisah untuk development/preview dan production.
- Secret disimpan sebagai environment secrets/bindings Cloudflare, bukan di GitHub source code.
- Pengaturan akses administratif Cloudflare dan MFA.
- Pemantauan penggunaan, kuota, biaya, error, dan ketersediaan.
- Backup database terenkripsi di lokasi terpisah sesuai kemampuan provider.
- Backup objek/file secara terpisah dari backup database; uji restore keduanya.
- Export berkala dalam format yang dapat dipindahkan.
- Spending alert/limit jika tersedia agar lonjakan penggunaan terdeteksi.
- Prosedur respons insiden, pemulihan, dan pergantian pengelola.

## 10. Hal yang tidak boleh dilakukan

- Jangan mengembangkan aplikasi dengan data penduduk asli.
- Jangan menyimpan file sensitif dalam bucket publik.
- Jangan memakai akun bersama.
- Jangan membuat akun default dengan password yang diketahui umum.
- Jangan mempercayai role yang dikirim browser tanpa validasi backend.
- Jangan menaruh API token, secret key, atau database password dalam frontend/repository.
- Jangan menganggap backup database mencakup dokumen yang tersimpan di object storage.
- Jangan menganggap backup berhasil sebelum restore diuji.
- Jangan mengklaim sistem patuh atau tersertifikasi hanya karena memakai provider populer.

## 11. Keputusan yang masih menunggu informasi operasional

1. Apakah target deployment saat ini Cloudflare Workers atau Cloudflare Pages?
2. Pilihan database: D1 atau PostgreSQL terkelola.
3. Apakah R2 sudah tersedia/diaktifkan untuk penyimpanan arsip?
4. Domain, paket, biaya operasional, dan penanggung jawab akun Cloudflare.
5. Ketersediaan internet dan kebutuhan akses dari luar kantor.
6. Peran dan kewenangan resmi petugas.
7. Proses surat, disposisi, dan klasifikasi arsip.
8. Target RPO/RTO dan masa retensi dokumen.
9. Persetujuan pemrosesan dan pengelolaan data pribadi.

## 12. Urutan implementasi

1. Konfirmasi apakah memakai Workers atau Pages dan pilihan database.
2. Validasi proses bisnis dan matriks kewenangan.
3. Siapkan struktur proyek, konfigurasi deployment, dan environment preview.
4. Bangun autentikasi, otorisasi, dan audit menggunakan data dummy.
5. Bangun modul surat masuk/keluar dan arsip.
6. Uji otorisasi, upload, backup/restore, biaya, dan alur kerja.
7. Uji penerimaan petugas.
8. Penilaian kesiapan sebelum data nyata dipakai.

## 13. Risiko dan kekurangan serverless

- Ketergantungan pada vendor dan perubahan harga/kuota.
- Batas CPU, durasi, memori, dan ukuran payload bergantung produk.
- Debugging dan observabilitas dapat tersebar di beberapa layanan.
- Database D1 berbasis SQLite dan tidak identik dengan PostgreSQL.
- Backup database dan objek bisa memiliki mekanisme/retensi berbeda.
- Biaya berbasis penggunaan dapat meningkat tanpa alert.
- Migrasi keluar perlu diuji sejak awal, bukan saat sudah terkunci pada vendor.
