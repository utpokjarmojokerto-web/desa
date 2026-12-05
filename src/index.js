const json = (data, status = 200) => new Response(JSON.stringify(data, null, 2), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });

const dashboard = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#123b32"><title>Administrasi Desa | Beranda</title>
<style>
:root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1c2b27;background:#f4f7f5;font-synthesis:none}*{box-sizing:border-box}body{margin:0}.shell{min-height:100vh;display:grid;grid-template-columns:252px 1fr}.side{background:#123b32;color:#eaf3ee;padding:26px 18px;display:flex;flex-direction:column}.brand{display:flex;align-items:center;gap:12px;padding:0 8px 30px}.logo{width:42px;height:42px;border-radius:13px;background:#d5e9a5;color:#173c31;display:grid;place-items:center;font-size:21px;font-weight:800}.brand strong{display:block;font-size:15px}.brand small{color:#a9c4b8;font-size:11px}.navlabel{padding:15px 12px 8px;color:#89a99b;font-size:10px;font-weight:800;letter-spacing:1.3px}.nav a{display:flex;align-items:center;gap:12px;color:#c6d8d0;text-decoration:none;padding:11px 12px;border-radius:10px;font-size:13px;margin:3px 0}.nav a.active,.nav a:hover{background:#245346;color:#fff}.nav .ico{width:18px;text-align:center;font-size:16px}.sidefoot{margin-top:auto;border-top:1px solid #315b4f;padding:18px 9px 0;color:#a9c4b8;font-size:11px;line-height:1.6}.main{min-width:0}.top{height:76px;background:#fff;border-bottom:1px solid #e8eeea;display:flex;align-items:center;justify-content:space-between;padding:0 34px}.crumb{font-size:12px;color:#7b8c84}.crumb b{color:#263c33}.profile{display:flex;align-items:center;gap:11px;font-size:12px}.avatar{width:36px;height:36px;border-radius:50%;background:#e4edda;color:#28503d;display:grid;place-items:center;font-weight:800}.wrap{max-width:1400px;margin:auto;padding:32px 34px 50px}.heading{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:25px}.eyebrow{color:#648071;font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase}.heading h1{font-size:27px;margin:7px 0 5px;letter-spacing:-.7px}.muted{color:#7d8c84;font-size:13px}.date{border:1px solid #e1e9e3;background:#fff;border-radius:10px;padding:10px 13px;color:#52685d;font-size:12px;white-space:nowrap}.notice{display:flex;align-items:center;gap:10px;background:#f0f5e8;border:1px solid #e1ebd2;color:#526b3f;padding:11px 14px;border-radius:10px;font-size:12px;margin-bottom:22px}.notice b{color:#3d5a2b}.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-bottom:22px}.stat,.panel{background:#fff;border:1px solid #e8eeea;border-radius:14px;box-shadow:0 3px 12px #193e2c08}.stat{padding:18px}.stathead{display:flex;justify-content:space-between;align-items:center;color:#73857b;font-size:12px}.staticon{width:34px;height:34px;border-radius:10px;background:#eff5ed;display:grid;place-items:center;font-size:16px}.num{font-size:28px;font-weight:750;letter-spacing:-1px;margin:13px 0 4px}.statfoot{font-size:11px;color:#87958e}.statfoot em{font-style:normal;color:#43845d;font-weight:700}.grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(270px,.85fr);gap:18px}.panel{padding:20px}.panelhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:17px}.panel h2{font-size:15px;margin:0}.panelhead a,.all{font-size:11px;color:#397455;text-decoration:none;font-weight:700}.search{width:190px;border:1px solid #e3eae5;border-radius:8px;padding:8px 10px;font:inherit;font-size:11px;outline:none}.search:focus{border-color:#79a58a}.tablewrap{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left;white-space:nowrap}th{font-size:10px;color:#85948c;font-weight:700;padding:11px 9px;border-bottom:1px solid #edf1ee}td{font-size:11px;padding:14px 9px;border-bottom:1px solid #f0f3f1;color:#53645b}tbody tr:last-child td{border:0}.doc{display:flex;align-items:center;gap:9px}.docicon{width:30px;height:34px;border-radius:7px;background:#f2f5ef;display:grid;place-items:center;color:#64816e}.doc b{display:block;color:#2b3d34;font-size:11px}.doc small{display:block;color:#91a097;font-size:10px;margin-top:3px}.pill{display:inline-block;border-radius:20px;padding:5px 8px;font-size:10px;font-weight:700}.green{background:#e8f4eb;color:#43815a}.amber{background:#fff3dd;color:#a77824}.blue{background:#e9f1fa;color:#4f78a4}.quick{display:grid;grid-template-columns:1fr 1fr;gap:10px}.quick a{border:1px solid #e8eeea;border-radius:11px;padding:15px 12px;text-decoration:none;color:#334b3d;transition:.15s}.quick a:hover{border-color:#9fbea8;background:#f8fbf8}.quick i{font-style:normal;font-size:20px;display:block;margin-bottom:10px}.quick b{font-size:11px;display:block}.quick small{font-size:10px;color:#87958e;display:block;margin-top:4px}.activity{margin-top:22px}.event{display:flex;gap:11px;padding:12px 0;border-bottom:1px solid #eff2f0}.event:last-child{border:0}.dot{width:8px;height:8px;background:#79a889;border-radius:50%;margin:5px 2px 0}.event b{display:block;font-size:11px;color:#40544a}.event small{display:block;font-size:10px;color:#8b9991;margin-top:4px}.footnote{text-align:center;color:#9aa69f;font-size:10px;padding:24px 0 0}
@media(max-width:1050px){.stats{grid-template-columns:repeat(2,1fr)}.grid{grid-template-columns:1fr}}@media(max-width:700px){.shell{grid-template-columns:1fr}.side{padding:14px 16px}.brand{padding:0 4px 12px}.nav{display:flex;overflow:auto;gap:4px}.navlabel,.sidefoot{display:none}.nav a{white-space:nowrap;padding:9px;font-size:11px}.top{height:60px;padding:0 18px}.wrap{padding:23px 16px}.heading h1{font-size:22px}.date{display:none}.stats{gap:9px}.stat{padding:13px}.num{font-size:24px}.panel{padding:15px}.search{width:125px}.profile span{display:none}}

.archive-toolbar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:16px}.archive-toolbar input,.archive-toolbar select{border:1px solid #e1e9e3;border-radius:9px;padding:10px 12px;background:#fff;color:#40544a;font:inherit;font-size:12px}.archive-toolbar input{flex:1;min-width:190px}.primary{border:0;border-radius:9px;background:#245b43;color:white;padding:11px 15px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}.primary:hover{background:#174b35}.archive-table{width:100%;border-collapse:collapse;white-space:nowrap}.archive-table th{font-size:10px;color:#85948c;text-align:left;padding:12px 10px;border-bottom:1px solid #edf1ee}.archive-table td{font-size:11px;padding:13px 10px;border-bottom:1px solid #f0f3f1;color:#53645b}.filetype{display:inline-grid;place-items:center;width:31px;height:34px;border-radius:7px;background:#f1f5ee;color:#587963;font-size:9px;font-weight:800}.filecell{display:flex;align-items:center;gap:10px}.filecell b{display:block;color:#2b3d34}.filecell small{display:block;color:#91a097;margin-top:3px}.archive-empty{text-align:center;padding:28px;color:#89978f;font-size:12px}.uploadbox{border:1px dashed #b8cbbd;border-radius:12px;background:#f8fbf8;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}.uploadbox b{font-size:12px;color:#334b3d}.uploadbox small{display:block;color:#84938a;font-size:10px;margin-top:4px}.subtle{font-size:10px;color:#87958e}.archive-note{margin-top:14px;padding:12px 14px;border-radius:9px;background:#fff7e7;color:#86652a;font-size:11px;line-height:1.6}.archive-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px}.archive-summary .stat{padding:14px}.archive-summary .num{font-size:23px;margin:7px 0 2px}@media(max-width:700px){.archive-summary{grid-template-columns:1fr 1fr}.archive-toolbar input{min-width:100%}.archive-table{min-width:680px}}
</style>
</head>
<body><div class="shell">
<aside class="side"><div class="brand"><div class="logo">D</div><div><strong>DESA DIGITAL</strong><small>Sistem Administrasi Desa</small></div></div>
<div class="navlabel">MENU UTAMA</div><nav class="nav">
<a class="active" href="#beranda"><span class="ico">▦</span> Beranda</a><a href="#surat"><span class="ico">✉</span> Persuratan</a><a href="#disposisi"><span class="ico">↗</span> Disposisi</a><a href="#/arsip"><span class="ico">▤</span> Arsip Dokumen</a>
<div class="navlabel">MANAJEMEN</div><a href="#pegawai"><span class="ico">♙</span> Data Pegawai</a><a href="#laporan"><span class="ico">▥</span> Laporan</a><a href="#pengaturan"><span class="ico">⚙</span> Pengaturan</a>
</nav><div class="sidefoot">Aplikasi internal pemerintah desa<br>Konsep antarmuka · Versi 0.1</div></aside>
<main class="main"><header class="top"><div class="crumb">Administrasi / <b>Beranda</b></div><div class="profile"><div class="avatar">AD</div><span><b>Administrator</b><br><small style="color:#87958e">Pengelola Sistem</small></span></div></header>
<div class="wrap" id="beranda"><div class="heading"><div><div class="eyebrow">Ringkasan aktivitas</div><h1>Selamat datang 👋</h1><div class="muted">Pantau kegiatan administrasi desa dalam satu tempat.</div></div><div class="date">▦ &nbsp; Ringkasan dashboard</div></div>
<div class="notice"><span>ⓘ</span><span><b>Mode pratinjau UI.</b> Angka, surat, dan aktivitas di bawah adalah data contoh, bukan data desa yang sebenarnya.</span></div>
<section class="stats">
<div class="stat"><div class="stathead">Surat Masuk <span class="staticon">📥</span></div><div class="num">24</div><div class="statfoot"><em>18 tercatat</em> · 6 perlu tindak lanjut</div></div>
<div class="stat"><div class="stathead">Surat Keluar <span class="staticon">📤</span></div><div class="num">16</div><div class="statfoot">Dokumen diterbitkan bulan ini</div></div>
<div class="stat"><div class="stathead">Menunggu Disposisi <span class="staticon">🗂️</span></div><div class="num">5</div><div class="statfoot">Perlu arahan kepala desa</div></div>
<div class="stat"><div class="stathead">Arsip Digital <span class="staticon">🗄️</span></div><div class="num">128</div><div class="statfoot">Dokumen tersimpan (contoh)</div></div>
</section>
<div class="grid"><section class="panel" id="surat"><div class="panelhead"><h2>Surat terbaru</h2><input class="search" id="filter" placeholder="Cari nomor / perihal..." aria-label="Cari surat"></div>
<div class="tablewrap"><table><thead><tr><th>NOMOR / PERIHAL</th><th>ASAL</th><th>TANGGAL</th><th>STATUS</th></tr></thead><tbody id="rows">
<tr><td><div class="doc"><span class="docicon">✉</span><span><b>005/UND/ XII/2026</b><small>Undangan rapat koordinasi</small></span></div></td><td>Kecamatan</td><td>04 Des 2026</td><td><span class="pill amber">Perlu disposisi</span></td></tr>
<tr><td><div class="doc"><span class="docicon">✉</span><span><b>014/PEM/XII/2026</b><small>Permohonan data wilayah</small></span></div></td><td>Dinas PMD</td><td>03 Des 2026</td><td><span class="pill green">Selesai</span></td></tr>
<tr><td><div class="doc"><span class="docicon">✉</span><span><b>021/RT/XII/2026</b><small>Laporan kegiatan lingkungan</small></span></div></td><td>Ketua RT</td><td>02 Des 2026</td><td><span class="pill blue">Diproses</span></td></tr>
<tr><td><div class="doc"><span class="docicon">✉</span><span><b>009/UND/XII/2026</b><small>Undangan sosialisasi</small></span></div></td><td>Puskesmas</td><td>01 Des 2026</td><td><span class="pill green">Selesai</span></td></tr>
</tbody></table></div><div style="text-align:right;margin-top:15px"><a class="all" href="#surat">Lihat semua surat →</a></div></section>
<aside><section class="panel"><div class="panelhead"><h2>Akses cepat</h2></div><div class="quick"><a href="#surat"><i>📝</i><b>Catat Surat Masuk</b><small>Registrasi dokumen</small></a><a href="#surat"><i>📨</i><b>Buat Surat Keluar</b><small>Draft surat dinas</small></a><a href="#disposisi"><i>↗️</i><b>Disposisi</b><small>Teruskan arahan</small></a><a href="#/arsip"><i>🗃️</i><b>Arsip Dokumen</b><small>Kelola penyimpanan</small></a></div></section>
<section class="panel activity" id="disposisi"><div class="panelhead"><h2>Aktivitas terbaru</h2><a href="#laporan">Lihat laporan</a></div><div class="event"><span class="dot"></span><div><b>Surat undangan diterima</b><small>Contoh aktivitas · 04 Des 2026</small></div></div><div class="event"><span class="dot"></span><div><b>Dokumen masuk diregistrasi</b><small>Contoh aktivitas · 03 Des 2026</small></div></div><div class="event"><span class="dot"></span><div><b>Arsip surat diperbarui</b><small>Contoh aktivitas · 02 Des 2026</small></div></div></section></aside></div>
<div class="footnote">DESA DIGITAL · Konsep awal antarmuka · Belum terhubung ke database atau data operasional</div>
</div></main></div>
<script>
const homeMarkup=document.querySelector('.wrap').innerHTML;
let archiveDocs=[
{id:'ARS-001',name:'Peraturan Desa Tahun 2026',category:'Peraturan',date:'04 Des 2026',size:'245 KB',type:'PDF'},
{id:'ARS-002',name:'Berita Acara Musyawarah Desa',category:'Berita Acara',date:'02 Des 2026',size:'180 KB',type:'PDF'},
{id:'ARS-003',name:'Surat Keputusan Kepala Desa',category:'Surat Keputusan',date:'28 Nov 2026',size:'320 KB',type:'DOCX'},
{id:'ARS-004',name:'Laporan Kegiatan Bulanan',category:'Laporan',date:'25 Nov 2026',size:'410 KB',type:'PDF'},
{id:'ARS-005',name:'Dokumentasi Kegiatan Desa',category:'Foto',date:'20 Nov 2026',size:'1,2 MB',type:'JPG'}
];
const archiveMarkup=()=>\`
<div class="heading"><div><div class="eyebrow">Manajemen dokumen</div><h1>Arsip Dokumen</h1><div class="muted">Pusat pencatatan dan penelusuran dokumen administrasi desa.</div></div><div class="date">▤ &nbsp; Modul Arsip</div></div>
<div class="notice"><span>ⓘ</span><span><b>Mode pratinjau.</b> Daftar arsip berisi data contoh. Berkas yang dipilih belum diunggah ke penyimpanan server.</span></div>
<div class="archive-summary">
<div class="stat"><div class="stathead">Total dokumen contoh <span class="staticon">🗄️</span></div><div class="num" id="archiveTotal">5</div><div class="statfoot">Dalam daftar pratinjau</div></div>
<div class="stat"><div class="stathead">Kategori <span class="staticon">🗂️</span></div><div class="num">5</div><div class="statfoot">Jenis arsip contoh</div></div>
<div class="stat"><div class="stathead">Unggahan sesi ini <span class="staticon">📎</span></div><div class="num" id="sessionUploads">0</div><div class="statfoot">Hanya tersimpan sementara di halaman ini</div></div>
</div>
<section class="panel" style="margin-bottom:18px"><div class="panelhead"><div><h2>Tambah dokumen</h2><div class="subtle" style="margin-top:5px">Pilih berkas untuk simulasi pencatatan arsip</div></div></div>
<div class="uploadbox"><div><b>📄 Pilih dokumen dari perangkat</b><small>Format: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG · Maks. 10 MB per berkas</small></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><input id="archiveFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png" multiple style="max-width:230px;font-size:11px"><button class="primary" id="addArchive">Tambahkan ke daftar</button></div></div>
<div class="archive-note">Catatan: fitur ini baru simulasi antarmuka. Dokumen tidak dikirim atau disimpan ke Cloudflare R2 maupun database. Penyimpanan permanen akan diaktifkan setelah backend arsip disiapkan.</div></section>
<section class="panel"><div class="panelhead"><div><h2>Daftar arsip</h2><div class="subtle" style="margin-top:5px">Cari dokumen berdasarkan nama, nomor, atau kategori</div></div><span class="pill green">Pratinjau</span></div>
<div class="archive-toolbar"><input id="archiveSearch" placeholder="Cari nama atau nomor arsip..." aria-label="Cari arsip"><select id="archiveCategory" aria-label="Filter kategori"><option value="">Semua kategori</option><option>Peraturan</option><option>Berita Acara</option><option>Surat Keputusan</option><option>Laporan</option><option>Foto</option><option>Dokumen Unggahan</option></select></div>
<div class="tablewrap"><table class="archive-table"><thead><tr><th>DOKUMEN</th><th>NOMOR ARSIP</th><th>KATEGORI</th><th>TANGGAL</th><th>UKURAN</th><th>STATUS</th></tr></thead><tbody id="archiveRows"></tbody></table></div>
<div id="archiveCount" class="subtle" style="padding-top:13px"></div></section>
<div class="footnote">DESA DIGITAL · Modul Arsip Dokumen · Data pratinjau belum tersimpan permanen</div>\`;
function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function paintArchives(){
 const q=(document.getElementById('archiveSearch')?.value||'').toLowerCase();
 const cat=document.getElementById('archiveCategory')?.value||'';
 const list=archiveDocs.filter(d=>(!cat||d.category===cat)&&(!q||[d.name,d.id,d.category].join(' ').toLowerCase().includes(q)));
 const rows=document.getElementById('archiveRows');
 rows.innerHTML=list.length?list.map(d=>\`<tr><td><div class="filecell"><span class="filetype">\${esc(d.type)}</span><span><b>\${esc(d.name)}</b><small>Dokumen administrasi</small></span></div></td><td>\${esc(d.id)}</td><td>\${esc(d.category)}</td><td>\${esc(d.date)}</td><td>\${esc(d.size)}</td><td><span class="pill green">Contoh / Lokal</span></td></tr>\`).join(''):'<tr><td colspan="6" class="archive-empty">Tidak ada dokumen yang cocok dengan pencarian.</td></tr>';
 document.getElementById('archiveCount').textContent='Menampilkan '+list.length+' dari '+archiveDocs.length+' dokumen dalam daftar.';
 document.getElementById('archiveTotal').textContent=archiveDocs.length;
 document.getElementById('sessionUploads').textContent=archiveDocs.filter(d=>d.local).length;
}
function bindArchive(){
 document.getElementById('archiveSearch').addEventListener('input',paintArchives);
 document.getElementById('archiveCategory').addEventListener('change',paintArchives);
 document.getElementById('addArchive').addEventListener('click',()=>{
  const input=document.getElementById('archiveFile');const files=Array.from(input.files||[]);
  if(!files.length){alert('Pilih minimal satu berkas terlebih dahulu.');return;}
  const allowed=/\\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png)$/i;
  const accepted=files.filter(file=>allowed.test(file.name)&&file.size<=10*1024*1024);
  const rejected=files.length-accepted.length;
  accepted.forEach(file=>{const ext=file.name.split('.').pop().toUpperCase();archiveDocs.unshift({id:'LOK-'+Date.now().toString().slice(-6)+'-'+Math.random().toString(36).slice(2,5).toUpperCase(),name:file.name,category:'Dokumen Unggahan',date:new Date().toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}),size:file.size<1024*1024?Math.max(1,Math.round(file.size/1024))+' KB':(file.size/1024/1024).toFixed(1)+' MB',type:ext,local:true});});
  input.value='';paintArchives();alert(accepted.length+' berkas ditambahkan ke daftar sementara di halaman ini.'+(rejected?' '+rejected+' berkas ditolak karena format tidak didukung atau ukuran melebihi 10 MB.':'')+' Berkas belum tersimpan ke server.');
 });
 paintArchives();
}
function renderRoute(){
 const isArchive=location.hash.startsWith('#/arsip');
 const wrap=document.querySelector('.wrap');
 if(isArchive){wrap.innerHTML=archiveMarkup();document.querySelector('.crumb').innerHTML='Administrasi / <b>Arsip Dokumen</b>';document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#/arsip'));bindArchive();}
 else{wrap.innerHTML=homeMarkup;document.querySelector('.crumb').innerHTML='Administrasi / <b>Beranda</b>';document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#beranda'));const input=document.getElementById('filter');if(input)input.addEventListener('input',()=>{const q=input.value.toLowerCase();document.querySelectorAll('#rows tr').forEach(row=>row.hidden=!row.innerText.toLowerCase().includes(q));});}
}
window.addEventListener('hashchange',renderRoute);
renderRoute();
</script>
</body></html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/api/health") {
      return json({ status: "ok", application: "aplikasi-administrasi-desa", environment: "ui-preview", timestamp: new Date().toISOString() });
    }
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405, headers: { "allow": "GET, HEAD" } });
    return new Response(request.method === "HEAD" ? null : dashboard, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin" } });
  }
};