# 🎂 Website Ulang Tahun Mas Tomi

Website ulang tahun statis (HTML + CSS + JavaScript), tanpa build.

## Fitur
- Kado interaktif yang dibuka dulu sebelum masuk halaman utama
- Confetti, kembang api, dan balon melayang (balon bisa dipecahkan)
- Judul pelangi animasi dan teks mengetik otomatis
- Kue ulang tahun dengan lilin; tiup pakai tombol atau mic
- Musik Happy Birthday (WebAudio, tanpa file mp3) dengan tombol ON/OFF
- Kartu doa yang bisa dibalik
- Dinding ucapan (tersimpan di browser lewat localStorage)

## Cara Ubah Isi
Buka `script.js`, edit bagian `CONFIG` paling atas: nama, pesan yang diketik, kartu doa, dan pesan setelah tiup lilin.

## Jalankan Lokal
Buka `index.html` di browser, atau jalankan `npx serve .`

## Deploy ke Vercel
1. Upload semua file ke repository GitHub.
2. Buka vercel.com, klik **Add New > Project**, lalu import repository tersebut.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
4. Klik **Deploy**.
