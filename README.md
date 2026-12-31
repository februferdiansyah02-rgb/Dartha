# Website Pondok Pesantren Darut Thalib

React + Vite + Tailwind CSS v4 + React Router.

## Menjalankan
Pasang Node.js (versi 22 atau lebih baru), lalu:

    npm install
    npm run dev               # buka alamat yang muncul di terminal
    npm run build             # hasil siap hosting ada di folder dist/
    npm run build:satu-file   # satu file HTML di folder dist-single/

## Struktur folder
    darut-thalib/
    ├── public/            foto dan aset (buat public/foto untuk gambar)
    ├── src/
    │   ├── admin/         panel admin (login, dashboard, editor konten)
    │   ├── components/
    │   │   ├── layout/    Navbar, Footer, Layout
    │   │   └── ui/        PageHeader, Section, Card, Kartu, FormWhatsApp
    │   ├── data/site.js   data awal/default website
    │   ├── data/konten.jsx sumber konten (Supabase / fallback lokal)
    │   ├── lib/supabase.js client Supabase
    │   ├── pages/         satu file per halaman
    │   ├── App.jsx        daftar rute
    │   ├── main.jsx
    │   └── index.css      tema dan motif hijau
    ├── supabase/schema.sql  SQL tabel + policy + storage bucket
    ├── .env.example
    ├── index.html
    └── vite.config.js

## Alur data (Supabase)
1. Admin login di `#/admin/login` (akun Supabase Auth).
2. Admin tambah/ubah/hapus berita, prestasi, galeri, profil, atau unggah foto.
3. Foto diunggah ke Supabase Storage (bucket `gambar`) → dapat URL publik.
4. Data disimpan ke tabel Supabase (`profil`, `statistik`, `berita`, `prestasi`, `galeri`).
5. Website utama membaca data dari Supabase saat dibuka, jadi perubahan tampil ke semua pengunjung.

Jika `.env` Supabase belum diisi, aplikasi otomatis memakai mode lokal (localStorage) seperti sebelumnya.

## Setup Supabase
1. Buat project di https://supabase.com.
2. Di **SQL Editor**, jalankan isi file `supabase/schema.sql`.
3. Di **Authentication > Users**, buat user admin (email + password) untuk login panel.
4. Di **Project Settings > API**, salin URL dan anon key ke file `.env`:

       VITE_SUPABASE_URL=https://xxxx.supabase.co
       VITE_SUPABASE_ANON_KEY=ey...

5. Jalankan ulang `npm run dev` / build ulang.

## Yang harus diganti (di src/data/site.js)
`site.js` dipakai sebagai data awal/default. Setelah Supabase aktif, konten dikelola lewat panel admin.
- Alamat, telepon, WhatsApp, email, lokasiMaps
- Nama, biografi, pesan, dan foto pendiri serta pimpinan
- Statistik, prestasi, berita, jadwal, syarat pendaftaran, FAQ

Formulir mengirim data lewat WhatsApp dan tidak menyimpan apa pun di server.
# Dartha
# Dartha
# Dartha
# Dartha
