-- Jalankan di Supabase SQL Editor (sekali saja)

-- Tabel profil (1 baris)
create table if not exists public.profil (
  id int primary key default 1,
  nama text, singkat text, arab text, slogan text, deskripsi text,
  alamat text, telepon text, whatsapp text, email text, jam text,
  lokasiMaps text, logo text
);
insert into public.profil (id) values (1) on conflict (id) do nothing;

-- Tabel statistik
create table if not exists public.statistik (
  id bigint generated always as identity primary key,
  angka text not null default '',
  label text not null default '',
  urutan int not null default 0
);

-- Tabel berita
create table if not exists public.berita (
  id bigint generated always as identity primary key,
  tanggal text not null default '',
  judul text not null default '',
  isi text not null default '',
  foto text not null default '',
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

-- Tabel prestasi
create table if not exists public.prestasi (
  id bigint generated always as identity primary key,
  tahun int not null default 0,
  tingkat text not null default '',
  judul text not null default '',
  foto text not null default '',
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

-- Tabel galeri
create table if not exists public.galeri (
  id bigint generated always as identity primary key,
  judul text not null default '',
  foto text not null default '',
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

-- RLS: publik bisa baca, hanya user login (admin) bisa tulis
alter table public.profil enable row level security;
alter table public.statistik enable row level security;
alter table public.berita enable row level security;
alter table public.prestasi enable row level security;
alter table public.galeri enable row level security;

-- policy baca publik
create policy "publik baca profil" on public.profil for select using (true);
create policy "publik baca statistik" on public.statistik for select using (true);
create policy "publik baca berita" on public.berita for select using (true);
create policy "publik baca prestasi" on public.prestasi for select using (true);
create policy "publik baca galeri" on public.galeri for select using (true);

-- policy tulis admin (user yang sudah login)
create policy "admin tulis profil" on public.profil for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis statistik" on public.statistik for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis berita" on public.berita for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis prestasi" on public.prestasi for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis galeri" on public.galeri for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Storage bucket untuk gambar (jalankan juga di SQL Editor)
insert into storage.buckets (id, name, public)
values ('gambar', 'gambar', true)
on conflict (id) do nothing;

-- Storage policy: publik bisa lihat, admin login bisa upload/hapus
create policy "publik lihat gambar" on storage.objects for select using (bucket_id = 'gambar');
create policy "admin upload gambar" on storage.objects for insert with check (bucket_id = 'gambar' and auth.role() = 'authenticated');
create policy "admin update gambar" on storage.objects for update using (bucket_id = 'gambar' and auth.role() = 'authenticated');
create policy "admin hapus gambar" on storage.objects for delete using (bucket_id = 'gambar' and auth.role() = 'authenticated');
