# Aplikasi Administrasi Pemerintahan Desa

Status: **inisiasi dan analisis kebutuhan — belum siap produksi**.

Aplikasi web internal untuk mendukung administrasi satu pemerintahan desa: pengelolaan akun dan kewenangan petugas, data administrasi yang diperlukan, arsip, surat masuk/keluar, disposisi, kegiatan, laporan operasional, dan audit aktivitas.

## Cakupan

- **Satu desa** pada tahap awal; tidak membangun multi-tenant.
- Pengguna utama adalah petugas/perangkat desa sesuai penetapan kewenangan.
- Data dan dokumen dibatasi berdasarkan peran, tugas, dan klasifikasi.
- Penggunaan data penduduk nyata ditunda sampai dasar kewenangan, tujuan, atribut minimum, dan aturan retensi disetujui.

## Prinsip pengembangan

- Sesuaikan fitur dengan proses bisnis dan SOP desa yang telah divalidasi.
- Terapkan hak akses minimum (least privilege) dan deny-by-default.
- Catat tindakan penting agar perubahan dapat dipertanggungjawabkan.
- Gunakan data sintetis pada development, demo, dan pengujian.
- Jangan simpan rahasia aplikasi atau data pribadi nyata di repository.
- Jangan menyatakan aplikasi aman atau siap produksi sebelum pengujian keamanan, pemulihan cadangan, dan uji penerimaan dilakukan.
- Pisahkan konfigurasi rahasia dari kode sumber.

## Status saat ini

Repository baru memiliki dokumen perencanaan. **Belum ada aplikasi, API, database, autentikasi, maupun fitur yang dapat digunakan.**

## Ruang lingkup tahap pertama

1. Manajemen akun, autentikasi, peran, dan hak akses petugas.
2. Data administrasi internal dengan pembatasan akses.
3. Administrasi arsip dan dokumen.
4. Surat masuk, surat keluar, dan disposisi.
5. Administrasi kegiatan dan laporan operasional.
6. Audit aktivitas dan dukungan operasional.

Di luar tahap pertama: portal layanan mandiri masyarakat, pembayaran, pengelolaan keuangan desa, tanda tangan elektronik tersertifikasi, dan integrasi sistem pemerintah lain. Fitur tersebut memerlukan kajian dan persetujuan tersendiri.

## Dokumen proyek

- [Spesifikasi kebutuhan awal](docs/01-spesifikasi-kebutuhan-awal.md)
- [Rancangan arsitektur awal](docs/02-arsitektur-awal.md)

## Tahapan proyek

- [x] Membuat repository dan piagam proyek.
- [x] Menetapkan ruang lingkup administrasi satu desa.
- [x] Menulis spesifikasi kebutuhan awal dan kontrol risiko.
- [x] Menyusun proposal arsitektur teknis awal.
- [ ] Memvalidasi proses bisnis, kewenangan, jenis surat, dan klasifikasi arsip.
- [ ] Menetapkan matriks peran-hak akses dan aturan data.
- [ ] Memilih stack final, hosting, dan anggaran operasional.
- [ ] Merancang model data rinci, threat model, audit log, dan backup.
- [ ] Membangun prototipe menggunakan data sintetis.
- [ ] Pengujian fungsional, keamanan, aksesibilitas, dan pemulihan.
- [ ] Uji penerimaan bersama calon pengguna.
- [ ] Persetujuan sebelum penggunaan data nyata dan operasional.

## Risiko utama

- Kebocoran data pribadi atau dokumen administrasi.
- Penyalahgunaan akun atau hak akses yang terlalu luas.
- Data lama tidak akurat, ganda, atau tidak memiliki sumber yang jelas.
- Perubahan data tanpa jejak audit yang memadai.
- Backup tidak dapat dipulihkan ketika dibutuhkan.
- Ketergantungan pada satu pengembang atau penyedia hosting.
- Gangguan listrik, internet, perangkat, dan dukungan teknis.
- Sistem digital tidak sesuai SOP atau kewenangan administrasi.

## Gerbang sebelum produksi

Sebelum data nyata diproses atau aplikasi dipublikasikan, pemilik proyek harus menyetujui proses bisnis, dasar kewenangan pemrosesan data, kategori dan retensi data, matriks akses, lokasi hosting, biaya operasional, prosedur insiden, dan penanggung jawab sistem.

## Kontribusi dan pelaporan

Setiap perubahan harus memiliki tujuan, catatan perubahan, dan pengujian yang relevan. Asumsi dan temuan yang belum diverifikasi harus dinyatakan secara terbuka.
