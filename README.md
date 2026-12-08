# WEB AR Pengenalan Komponen Perangkat Keras Komputer (Image Target)

## Cara menjalankan
1. Siapkan 8 gambar kartu target (detail, kontras tinggi, jangan polos), urutannya:
   Motherboard, CPU, RAM, VGA, PSU, SSD/HDD, Fan, Casing.
2. Buka https://hiukim.github.io/mind-ar-js-doc/tools/compile , upload gambar **sesuai urutan di atas**,
   klik Start, lalu download `targets.mind`. Taruh di folder `targets/`.
3. (Opsional) Taruh model .glb di `models/` dengan nama: motherboard, cpu, ram, gpu, psu, storage, fan, casing.
   Kalau belum ada, aplikasi menampilkan kotak berwarna sebagai pengganti.
4. Tes lokal: `python -m http.server 8000` lalu buka `http://localhost:8000` (localhost boleh pakai kamera).
5. Hosting: upload ke GitHub Pages atau Netlify (HTTPS wajib agar kamera di HP jalan).

## Catatan
- Kalau urutan kartu diubah, ubah juga urutan array `KOMPONEN` di `js/app.js`.
- Model Sketchfab: cek lisensi dan cantumkan kredit di laporan.
- Ukuran model ideal di bawah 5 MB per file agar cepat dimuat di HP.
