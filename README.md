# Aplikasi Layanan Pemerintahan Desa

Status: **inisiasi proyek — belum siap produksi**.

Repositori ini menjadi tempat pengembangan aplikasi layanan pemerintahan desa. Tujuan awalnya adalah membantu administrasi internal desa dan meningkatkan akses masyarakat terhadap informasi serta layanan, dengan tetap menjaga kerahasiaan data pribadi.

## Prinsip pengembangan

- Utamakan kebutuhan dan alur kerja nyata perangkat desa serta masyarakat.
- Terapkan hak akses minimum (least privilege), pencatatan aktivitas penting, validasi input, dan perlindungan data.
- Jangan gunakan data penduduk asli pada lingkungan pengembangan atau demo.
- Setiap fitur harus memiliki kriteria penerimaan dan pengujian.
- Jangan menyatakan aplikasi aman atau siap produksi sebelum pengujian keamanan, pemulihan cadangan, dan uji penerimaan dilakukan.
- Pisahkan konfigurasi rahasia dari kode sumber.

## Status saat ini

Repositori sebelumnya kosong. Dokumen ini adalah artefak awal proyek, bukan aplikasi yang sudah berjalan.

## Ruang lingkup awal yang diusulkan

1. Autentikasi dan manajemen akun petugas.
2. Peran dan hak akses (misalnya administrator, operator, kepala desa, dan warga) — finalisasi setelah proses bisnis disepakati.
3. Informasi publik desa.
4. Pengajuan dan pelacakan layanan administrasi.
5. Pengelolaan data internal dengan pembatasan akses ketat.
6. Pengaduan/aspirasi masyarakat.
7. Laporan operasional dan audit aktivitas.

**Catatan penting:** Data kependudukan dan dokumen pribadi tidak boleh otomatis dipublikasikan. Kebutuhan, dasar pemrosesan, retensi, akses, dan prosedur koreksi/penghapusan data harus ditetapkan sebelum fitur data warga dibangun.

## Tahapan proyek

- [x] Membuat repositori dan dokumen awal.
- [ ] Menggali proses bisnis, pengguna, dan jenis layanan desa.
- [ ] Menyusun spesifikasi kebutuhan dan kriteria penerimaan.
- [ ] Memilih arsitektur, stack teknologi, dan strategi hosting.
- [ ] Merancang model data, hak akses, audit log, dan kebijakan backup.
- [ ] Membangun prototipe alur inti.
- [ ] Pengujian fungsional, keamanan, aksesibilitas, dan pemulihan.
- [ ] Uji penerimaan bersama calon pengguna.
- [ ] Persiapan operasional, pelatihan, dan pemeliharaan.

## Risiko yang harus ditangani

- Kebocoran NIK, alamat, nomor kontak, dokumen, atau data keluarga.
- Akun petugas diambil alih atau hak akses terlalu luas.
- Kesalahan data dan perubahan data tanpa jejak audit.
- Pengajuan layanan tidak tercatat atau statusnya tidak jelas.
- Backup tersedia tetapi tidak dapat dipulihkan.
- Ketergantungan pada satu pengembang atau vendor.
- Infrastruktur internet/perangkat desa tidak stabil.
- Ketidaksesuaian proses digital dengan ketentuan dan prosedur administrasi yang berlaku.

## Gerbang keputusan

Sebelum implementasi fitur yang menyimpan data pribadi atau sebelum aplikasi dipublikasikan, pemilik proyek harus menyetujui:
- proses bisnis dan penanggung jawab data;
- kategori data yang dikumpulkan dan alasan pengumpulannya;
- peran pengguna dan batas akses;
- kebijakan retensi, koreksi, ekspor, dan penghapusan;
- lokasi hosting, pengelola infrastruktur, biaya, serta prosedur insiden.

## Kontribusi dan pelaporan

Perubahan harus dilakukan bertahap, disertai catatan perubahan dan pengujian yang relevan. Temuan yang belum diverifikasi harus dinyatakan sebagai asumsi, bukan fakta.
