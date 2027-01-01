import * as bawaan from "../../src/data/site.js";
import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";

export const KOLOM = {
  statistik: ["angka", "label"],
  berita: ["tanggal", "judul", "isi", "foto"],
  prestasi: ["tahun", "tingkat", "judul", "foto"],
  galeri: ["judul", "foto"],
  program: ["kategori", "judul", "isi", "foto"],
};

const URUTAN = {
  statistik: ["urutan", true],
  berita: ["dibuat", false],
  prestasi: ["tahun", false],
  galeri: ["dibuat", false],
  program: ["urutan", true],
};

export function bersihkanBaris(baris, kolom) {
  const hasil = {};
  for (const k of kolom) {
    const nilai = baris?.[k];
    hasil[k] = k === "tahun" ? Number(nilai) || 0 : String(nilai ?? "").trim();
  }
  return hasil;
}

export function cekError(hasil) {
  if (hasil.error) throw apiError(hasil.error.status || 400, hasil.error.message, { code: hasil.error.code });
  return hasil.data;
}

// Tabel lama (mis. program sebelum migrasi) mungkin belum punya kolom foto.
// Insert yang gagal karena itu diulangi tanpa foto agar simpan tetap berhasil.
export function apakahKolomFotoHilang(err) {
  return err?.code === "42703" || err?.code === "PGRST204" || /foto/i.test(err?.message || "");
}

export function tanpaFoto(daftar) {
  return (Array.isArray(daftar) ? daftar : [daftar]).map(({ foto, ...b }) => b);
}

async function tabelAda(nama) {
  try {
    const { error } = await supabaseAdmin.from(nama).select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

export async function ambilTabel(nama, opsi = {}) {
  if (!(await tabelAda(nama))) {
    console.warn(`[api] Tabel ${nama} tidak bisa diakses di Supabase (belum ada / belum ada GRANT) — pakai data bawaan. Jalankan supabase/schema.sql di SQL Editor untuk memperbaikinya.`);
    return opsi.id !== undefined ? null : [];
  }
  let q = supabaseAdmin.from(nama).select("*");
  if (opsi.id !== undefined) q = q.eq("id", opsi.id).maybeSingle();
  else {
    const [kolom, asc] = URUTAN[nama] || ["dibuat", false];
    q = q.order(kolom, { ascending: asc });
  }
  return cekError(await q);
}

export async function gantiTabel(nama, baris) {
  if (!(await tabelAda(nama))) {
    // Jangan diam-diam sukses: admin harus tahu data belum masuk Supabase.
    throw apiError(500, `Tabel ${nama} belum ada atau belum diberi izin di Supabase. Jalankan supabase/schema.sql di SQL Editor Supabase, lalu coba lagi.`);
  }
  cekError(await supabaseAdmin.from(nama).delete().neq("id", 0));
  if (!baris.length) return [];
  const isi = baris.map((b, i) => ({ ...bersihkanBaris(b, KOLOM[nama]), urutan: i }));
  try {
    return cekError(await supabaseAdmin.from(nama).insert(isi).select("*"));
  } catch (err) {
    if (!apakahKolomFotoHilang(err) || !isi.some((b) => "foto" in b)) throw err;
    console.warn(`[api] Kolom foto pada tabel ${nama} belum ada — tersimpan tanpa foto. Jalankan ulang supabase/schema.sql untuk menambahkannya.`);
    return cekError(await supabaseAdmin.from(nama).insert(tanpaFoto(isi)).select("*"));
  }
}

function normalProfil(row) {
  const p = { ...bawaan.profil };
  if (row) for (const k of Object.keys(p)) if (row[k] != null && row[k] !== "") p[k] = row[k];
  return p;
}

async function bacaProfil() {
  if (!(await tabelAda("profil"))) return null;
  return cekError(await supabaseAdmin.from("profil").select("*").eq("id", 1).maybeSingle());
}

export async function ambilSemua() {
  const [profil, statistik, berita, prestasi, galeri, program] = await Promise.all([
    bacaProfil(),
    ambilTabel("statistik"),
    ambilTabel("berita"),
    ambilTabel("prestasi"),
    ambilTabel("galeri"),
    ambilTabel("program"),
  ]);
  return {
    profil: normalProfil(profil),
    statistik: statistik.length ? statistik.map(({ angka, label }) => ({ angka, label })) : bawaan.statistik,
    berita: berita.length ? berita.map(({ tanggal, judul, isi, foto }) => ({ tanggal, judul, isi, foto: foto || "" })) : bawaan.berita,
    prestasi: prestasi.length ? prestasi.map(({ tahun, tingkat, judul, foto }) => ({ tahun: Number(tahun), tingkat, judul, foto: foto || "" })) : bawaan.prestasi,
    galeri: galeri.length ? galeri.map(({ judul, foto }) => ({ judul, foto: foto || "" })) : bawaan.galeri,
    program: program.length ? program.map(({ kategori, judul, isi, foto }) => ({ kategori, judul, isi, foto: foto || "" })) : bawaan.program,
  };
}

export async function pulihkanSemua() {
  cekError(await supabaseAdmin.from("profil").upsert({ id: 1, ...bawaan.profil }));
  await gantiTabel("statistik", bawaan.statistik);
  await gantiTabel("berita", bawaan.berita);
  await gantiTabel("prestasi", bawaan.prestasi);
  await gantiTabel("galeri", bawaan.galeri);
  await gantiTabel("program", bawaan.program);
  return ambilSemua();
}
