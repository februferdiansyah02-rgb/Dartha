-- Jalankan di Supabase SQL Editor (sekali saja)
-- Aman dijalankan ulang kapan pun: tabel yang sudah ada tidak dibuat ulang dan data tidak terhapus.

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

-- Tabel program
create table if not exists public.program (
  id bigint generated always as identity primary key,
  kategori text not null default '',
  judul text not null default '',
  isi text not null default '',
  foto text not null default '',
  urutan int not null default 0,
  dibuat timestamptz not null default now()
);

-- Database lama yang tabel program-nya sudah terlanjur dibuat tanpa kolom foto
alter table public.program add column if not exists foto text not null default '';

-- Izin akses tabel program secara eksplisit (wajib: tanpa GRANT, anon publik
-- maupun service_role yang dipakai server sama-sama ditolak permission denied)
grant select on public.program to anon;
grant all on public.program to authenticated, service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;

-- RLS: publik bisa baca, hanya user login (admin) bisa tulis
alter table public.profil enable row level security;
alter table public.statistik enable row level security;
alter table public.berita enable row level security;
alter table public.prestasi enable row level security;
alter table public.galeri enable row level security;
alter table public.program enable row level security;

-- policy baca publik
drop policy if exists "publik baca profil" on public.profil;
drop policy if exists "publik baca statistik" on public.statistik;
drop policy if exists "publik baca berita" on public.berita;
drop policy if exists "publik baca prestasi" on public.prestasi;
drop policy if exists "publik baca galeri" on public.galeri;
drop policy if exists "publik baca program" on public.program;
create policy "publik baca profil" on public.profil for select using (true);
create policy "publik baca statistik" on public.statistik for select using (true);
create policy "publik baca berita" on public.berita for select using (true);
create policy "publik baca prestasi" on public.prestasi for select using (true);
create policy "publik baca galeri" on public.galeri for select using (true);
create policy "publik baca program" on public.program for select using (true);

-- policy tulis admin (user yang sudah login)
drop policy if exists "admin tulis profil" on public.profil;
drop policy if exists "admin tulis statistik" on public.statistik;
drop policy if exists "admin tulis berita" on public.berita;
drop policy if exists "admin tulis prestasi" on public.prestasi;
drop policy if exists "admin tulis galeri" on public.galeri;
drop policy if exists "admin tulis program" on public.program;
create policy "admin tulis profil" on public.profil for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis statistik" on public.statistik for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis berita" on public.berita for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis prestasi" on public.prestasi for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis galeri" on public.galeri for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "admin tulis program" on public.program for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- Storage bucket untuk gambar (jalankan juga di SQL Editor)
insert into storage.buckets (id, name, public)
values ('gambar', 'gambar', true)
on conflict (id) do nothing;

-- Storage policy: publik bisa lihat, admin login bisa upload/hapus
drop policy if exists "publik lihat gambar" on storage.objects;
drop policy if exists "admin upload gambar" on storage.objects;
drop policy if exists "admin update gambar" on storage.objects;
drop policy if exists "admin hapus gambar" on storage.objects;
create policy "publik lihat gambar" on storage.objects for select using (bucket_id = 'gambar');
create policy "admin upload gambar" on storage.objects for insert with check (bucket_id = 'gambar' and auth.role() = 'authenticated');
create policy "admin update gambar" on storage.objects for update using (bucket_id = 'gambar' and auth.role() = 'authenticated');
create policy "admin hapus gambar" on storage.objects for delete using (bucket_id = 'gambar' and auth.role() = 'authenticated');
