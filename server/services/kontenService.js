import * as bawaan from "../../src/data/site.js";
import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";

export const KOLOM = {
  statistik: ["angka", "label"],
  berita: ["tanggal", "judul", "isi", "foto"],
  prestasi: ["tahun", "tingkat", "judul", "foto"],
  galeri: ["judul", "foto"],
  program: ["kategori", "judul", "isi"],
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

export async function ambilTabel(nama, opsi = {}) {
  let q = supabaseAdmin.from(nama).select("*");
  if (opsi.id !== undefined) q = q.eq("id", opsi.id).maybeSingle();
  else {
    const [kolom, asc] = URUTAN[nama] || ["dibuat", false];
    q = q.order(kolom, { ascending: asc });
  }
  return cekError(await q);
}

export async function gantiTabel(nama, baris) {
  cekError(await supabaseAdmin.from(nama).delete().neq("id", 0));
  if (!baris.length) return [];
  const isi = baris.map((b, i) => ({ ...bersihkanBaris(b, KOLOM[nama]), urutan: i }));
  return cekError(await supabaseAdmin.from(nama).insert(isi).select("*"));
}

function normalProfil(row) {
  const p = { ...bawaan.profil };
  if (row) for (const k of Object.keys(p)) if (row[k] != null && row[k] !== "") p[k] = row[k];
  return p;
}

export async function ambilSemua() {
  const [profil, statistik, berita, prestasi, galeri, program] = await Promise.all([
    cekError(await supabaseAdmin.from("profil").select("*").eq("id", 1).maybeSingle()),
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
    program: program.length ? program.map(({ kategori, judul, isi }) => ({ kategori, judul, isi })) : bawaan.program,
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
