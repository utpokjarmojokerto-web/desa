# Setup Cloudflare dan GitHub

Status: fondasi repository disiapkan; deployment dan integrasi GitHub belum diverifikasi.

## Target
- GitHub repository: utpokjarmojokerto-web/desa
- Production branch: main
- Cloudflare runtime: Workers
- Worker name: aplikasi-administrasi-desa
- Health endpoint: GET /api/health

## Integrasi GitHub
Di Cloudflare Dashboard:
1. Buka Workers & Pages.
2. Pilih Create application > Workers > Connect to Git.
3. Otorisasi Cloudflare Workers & Pages GitHub App jika diminta.
4. Pilih repository utpokjarmojokerto-web/desa.
5. Pilih production branch main dan root directory /.
6. Build command: npm install.
7. Deploy command: npx wrangler deploy.
8. Aktifkan Preview builds untuk branch non-production.

## Status infrastruktur awal
- Worker belum diverifikasi terbuat.
- D1 belum dibuat.
- R2 belum aktif di akun; dashboard meminta aktivasi R2.
- Belum ada domain/zone yang terlihat pada akun saat pemeriksaan.
- Region database belum dipilih; jangan masukkan data nyata sebelum keputusan lokasi pemrosesan dan dasar pengelolaan data disepakati.

## Uji setelah deployment
Buka endpoint /api/health pada URL workers.dev yang diberikan Cloudflare. Pastikan respons JSON berisi status ok.

## Keamanan
Tahap bootstrap hanya menggunakan data sintetis. Endpoint health tidak memuat data pribadi. Jangan deploy fitur autentikasi/arsip produksi sebelum kontrol akses, secret, backup, dan kebijakan retensi diuji.
