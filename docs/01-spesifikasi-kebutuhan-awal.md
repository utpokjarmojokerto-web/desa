# Spesifikasi Kebutuhan Awal — Administrasi Pemerintahan Desa

Status dokumen: **draft untuk validasi proses bisnis**  
Versi: 0.1  
Status aplikasi: **belum ada implementasi perangkat lunak**

Dokumen ini menetapkan batas awal produk. Ini bukan pengganti SOP desa, keputusan pejabat berwenang, atau telaah kepatuhan hukum.

## 1. Tujuan

Mendukung pekerjaan administrasi internal pemerintahan desa melalui pencatatan yang konsisten, pencarian dokumen, alur surat, pengelolaan arsip, dan laporan operasional. Sistem harus memperjelas siapa melakukan apa dan menyediakan jejak perubahan yang dapat diperiksa.

## 2. Di luar ruang lingkup tahap pertama

- Portal layanan mandiri masyarakat.
- Aplikasi Android/iOS native.
- Pembayaran dan transaksi keuangan desa.
- Pengelolaan APBDes atau pengganti sistem keuangan resmi.
- Tanda tangan elektronik tersertifikasi.
- Integrasi otomatis dengan SIAK, Dukcapil, atau sistem pemerintah lain.
- Keputusan otomatis yang menentukan hak atau status administrasi warga.

Integrasi atau fitur di atas hanya dapat dipertimbangkan setelah ada kebutuhan, kewenangan, persetujuan, dan spesifikasi teknis yang sah.

## 3. Kelompok pengguna awal (perlu disesuaikan dengan struktur desa)

| Peran | Kebutuhan umum | Batasan awal |
|---|---|---|
| Administrator sistem | Mengelola akun, konfigurasi, dan pemulihan operasional | Tidak otomatis berhak membaca semua isi dokumen pribadi |
| Sekretaris desa | Memantau administrasi, surat, disposisi, dan laporan | Akses sesuai tugas dan penetapan desa |
| Kepala desa | Melihat ringkasan dan memberi persetujuan sesuai kewenangan | Persetujuan harus tercatat; bukan berbagi akun |
| Operator/petugas | Mencatat dan memproses data sesuai penugasan | Tidak boleh mengubah data di luar kewenangan |
| Pengelola arsip | Mengklasifikasi dan mengelola dokumen yang ditugaskan | Akses dibatasi per kategori/berkas |
| Auditor/pemeriksa | Memeriksa catatan dan laporan sesuai penugasan | Akses baca; akses harus tercatat |

Nama jabatan dan kewenangan final harus dikonfirmasi terhadap struktur organisasi serta SOP desa. Jangan menganggap tabel ini sebagai penetapan kewenangan resmi.

## 4. Modul dan kebutuhan fungsional

### ADM-01 — Akun dan autentikasi
- Setiap petugas memiliki akun individual.
- Login menggunakan mekanisme autentikasi yang aman.
- Akun dapat dinonaktifkan tanpa menghapus jejak aktivitas.
- Sistem menyediakan pengaturan ulang kredensial yang aman.
- Akun bersama dilarang.

### ADM-02 — Peran dan hak akses
- Hak akses diberikan berdasarkan peran dan tugas.
- Terapkan prinsip least privilege dan deny-by-default.
- Batasi akses pada modul, tindakan, dan lingkup data yang diperlukan.
- Perubahan peran harus tercatat dan memerlukan kewenangan yang sesuai.

### ADM-03 — Data administrasi internal
- Pencatatan hanya atas atribut yang benar-benar diperlukan untuk tugas administrasi.
- Validasi format dan konsistensi data.
- Pencarian dan penyaringan dibatasi oleh hak akses.
- Perubahan penting menyimpan nilai sebelum/sesudah, pelaku, waktu, dan alasan.
- Koreksi data mengikuti prosedur; jangan menghapus catatan historis secara diam-diam.

### ADM-04 — Arsip dan dokumen
- Dokumen memiliki klasifikasi, nomor/referensi, tanggal, pemilik proses, dan status.
- Unggahan memvalidasi tipe dan ukuran file.
- Akses unduh/pratinjau diperiksa di server setiap permintaan.
- Dokumen pribadi tidak boleh menggunakan tautan publik permanen.
- Catat unggah, unduh, perubahan metadata, dan penghapusan sesuai kebijakan.

### ADM-05 — Surat masuk, surat keluar, dan disposisi
- Catat nomor, tanggal, asal/tujuan, perihal, klasifikasi, dan status.
- Dukung penugasan/disposisi dengan penanggung jawab dan tenggat bila diperlukan.
- Cegah nomor surat ganda melalui aturan yang disepakati.
- Riwayat status dan tindakan tidak boleh hilang saat proses diperbarui.

### ADM-06 — Kegiatan dan laporan operasional
- Catat kegiatan, tanggal, unit penanggung jawab, dan dokumen pendukung yang relevan.
- Laporan dapat difilter berdasarkan periode dan unit.
- Ekspor hanya tersedia bagi peran yang berwenang.
- Setiap ekspor data sensitif dicatat dalam audit log.

### ADM-07 — Audit aktivitas
- Catat login penting, kegagalan login, perubahan hak akses, baca/unduh dokumen sensitif, perubahan data, ekspor, dan tindakan administratif.
- Log tidak boleh dapat diedit melalui antarmuka aplikasi biasa.
- Hindari menyalin kata sandi, token, atau isi dokumen sensitif ke log.
- Tentukan retensi dan akses log sebelum produksi.

## 5. Kebutuhan nonfungsional

### Keamanan dan privasi
- HTTPS wajib pada lingkungan produksi.
- Kata sandi disimpan menggunakan algoritma hashing khusus kata sandi yang kuat; jangan pernah menyimpan plaintext.
- Terapkan perlindungan terhadap CSRF, XSS, SQL injection, brute force, dan session hijacking.
- Validasi otorisasi dilakukan di sisi server, bukan hanya menyembunyikan tombol di antarmuka.
- Rahasia aplikasi disimpan di secret manager atau environment aman, tidak di Git.
- Data sensitif dienkripsi saat transit dan, berdasarkan klasifikasi risiko, saat tersimpan.
- Gunakan data sintetis pada pengembangan, demo, dan pengujian.
- Siapkan prosedur insiden dan pembatasan akses darurat.

### Keandalan dan pemulihan
- Backup terenkripsi dan terjadwal.
- Uji pemulihan backup secara berkala; status backup sukses saja tidak cukup.
- Tentukan target kehilangan data yang dapat diterima (RPO) dan waktu pemulihan (RTO) sebelum produksi.
- Sediakan pemantauan error dan kesehatan layanan tanpa membocorkan data pribadi.

### Kemudahan penggunaan
- Antarmuka berbahasa Indonesia.
- Dapat digunakan pada komputer kantor dan ponsel melalui browser.
- Formulir memiliki validasi dan pesan kesalahan yang jelas.
- Mendukung koneksi internet yang tidak selalu stabil dengan penanganan kegagalan yang jelas; mode offline penuh belum dijanjikan.

### Pemeliharaan
- Pisahkan lingkungan development, staging, dan production.
- Perubahan skema basis data memakai migration yang terlacak.
- Sediakan dokumentasi instalasi, konfigurasi, backup, restore, dan prosedur operasional.
- Gunakan pengujian otomatis untuk alur kritis.

## 6. Aturan data yang wajib disepakati

Sebelum memasukkan data penduduk nyata, pemilik proses wajib menetapkan:
1. tujuan dan dasar kewenangan pemrosesan setiap kategori data;
2. sumber data dan pihak yang bertanggung jawab atas akurasinya;
3. atribut minimum yang benar-benar diperlukan;
4. siapa yang boleh melihat, mengubah, mengekspor, dan menghapus;
5. masa retensi, koreksi, arsip, dan pemusnahan;
6. prosedur permintaan warga dan penanganan insiden;
7. apakah data boleh disimpan pada penyedia hosting yang dipilih.

Jangan menyalin seluruh isi KTP/KK atau mengumpulkan data tambahan hanya karena secara teknis memungkinkan.

## 7. Kriteria penerimaan minimum

- Pengguna tanpa izin tidak dapat membuka data melalui URL/API langsung.
- Petugas yang dinonaktifkan tidak dapat login atau memakai sesi lama.
- Perubahan data penting memiliki jejak pelaku dan waktu.
- Nomor surat mengikuti aturan yang disepakati dan tidak ganda.
- Dokumen sensitif tidak dapat diunduh tanpa pemeriksaan otorisasi.
- Backup dapat dipulihkan pada lingkungan uji.
- Tidak ada rahasia atau data pribadi nyata dalam repository.
- Alur utama diuji oleh perwakilan pengguna desa sebelum digunakan.

## 8. Risiko dan kekurangan yang sudah diketahui

- SOP dan jenis surat tiap desa dapat berbeda; aplikasi generik berisiko tidak cocok dengan praktik nyata.
- Data lama bisa tidak konsisten atau duplikat; migrasi tanpa pembersihan akan memindahkan masalah ke sistem baru.
- Hak akses yang terlalu luas meningkatkan risiko penyalahgunaan internal.
- Audit log dapat membesar dan menyimpan informasi sensitif bila tidak dirancang hati-hati.
- Sistem online bergantung pada listrik, internet, hosting, dan dukungan teknis.
- Jika hanya satu orang memahami sistem, keberlanjutan proyek rapuh.
- Digitalisasi tidak otomatis membuat dokumen sah atau menggantikan prosedur resmi.

## 9. Tahapan implementasi yang disarankan

1. Validasi proses bisnis dan kewenangan.
2. Tetapkan matriks peran-hak akses dan klasifikasi data.
3. Pilih arsitektur, stack, hosting, dan anggaran operasional.
4. Rancang model data dan threat model.
5. Bangun autentikasi, otorisasi, audit log, dan backup.
6. Implementasikan alur surat dan arsip sebagai pilot menggunakan data sintetis.
7. Uji keamanan, pemulihan, dan penerimaan pengguna.
8. Baru setelah persetujuan formal, rencanakan penggunaan data nyata secara terbatas.

## 10. Hal yang belum boleh diasumsikan

- Struktur organisasi dan nama jabatan final.
- Daftar surat dan format nomor surat.
- SOP disposisi dan persetujuan.
- Kategori/klasifikasi arsip dan masa retensi.
- Volume pengguna, dokumen, dan data.
- Ketersediaan server, domain, anggaran, dan operator TI.
- Dasar kewenangan untuk setiap data pribadi.
