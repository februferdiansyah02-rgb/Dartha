import { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as bawaan from "./site.js";
import { supabase, supabaseAktif } from "../lib/supabase.js";
import { api } from "../lib/api.js";

const KUNCI = "darut-thalib:konten:v1";
const Konteks = createContext(null);

const dasar = () => ({
  profil: bawaan.profil,
  statistik: bawaan.statistik,
  berita: bawaan.berita,
  prestasi: bawaan.prestasi,
  galeri: bawaan.galeri,
  program: bawaan.program,
});

function dariLokal() {
  const d = dasar();
  try {
    const simpan = JSON.parse(localStorage.getItem(KUNCI) || "null");
    if (!simpan || typeof simpan !== "object") return d;
    return {
      profil: { ...d.profil, ...(simpan.profil || {}) },
      statistik: Array.isArray(simpan.statistik) ? simpan.statistik : d.statistik,
      berita: Array.isArray(simpan.berita) ? simpan.berita : d.berita,
      prestasi: Array.isArray(simpan.prestasi) ? simpan.prestasi : d.prestasi,
      galeri: Array.isArray(simpan.galeri) ? simpan.galeri : d.galeri,
      program: Array.isArray(simpan.program) ? simpan.program : d.program,
    };
  } catch {
    return d;
  }
}

function normalProfil(row) {
  if (!row) return bawaan.profil;
  const p = { ...bawaan.profil };
  for (const k of Object.keys(p)) if (row[k] != null && row[k] !== "") p[k] = row[k];
  return p;
}

async function muatDariApi() {
  const data = await api("/konten");
  return {
    profil: normalProfil(data.profil),
    statistik: data.statistik?.length ? data.statistik : bawaan.statistik,
    berita: data.berita?.length ? data.berita : bawaan.berita,
    prestasi: data.prestasi?.length ? data.prestasi : bawaan.prestasi,
    galeri: data.galeri?.length ? data.galeri : bawaan.galeri,
    program: data.program?.length ? data.program : bawaan.program,
  };
}

async function muatDariSupabase() {
  const [profil, statistik, berita, prestasi, galeri, program] = await Promise.all([
    supabase.from("profil").select("*").eq("id", 1).maybeSingle(),
    supabase.from("statistik").select("*").order("urutan", { ascending: true }),
    supabase.from("berita").select("*").order("dibuat", { ascending: false }),
    supabase.from("prestasi").select("*").order("tahun", { ascending: false }).order("dibuat", { ascending: false }),
    supabase.from("galeri").select("*").order("dibuat", { ascending: false }),
    supabase.from("program").select("*").order("urutan", { ascending: true }),
  ]);
  const err = [profil, statistik, berita, prestasi, galeri, program].find((r) => r.error)?.error;
  if (err) throw err;
  return {
    profil: normalProfil(profil.data),
    statistik: statistik.data?.length ? statistik.data.map(({ angka, label }) => ({ angka, label })) : bawaan.statistik,
    berita: berita.data?.length ? berita.data.map(({ tanggal, judul, isi, foto }) => ({ tanggal, judul, isi, foto: foto || "" })) : bawaan.berita,
    prestasi: prestasi.data?.length ? prestasi.data.map(({ tahun, tingkat, judul, foto }) => ({ tahun: Number(tahun), tingkat, judul, foto: foto || "" })) : bawaan.prestasi,
    galeri: galeri.data?.length ? galeri.data.map(({ judul, foto }) => ({ judul, foto: foto || "" })) : bawaan.galeri,
    program: program.data?.length ? program.data.map(({ kategori, judul, isi }) => ({ kategori, judul, isi })) : bawaan.program,
  };
}

async function simpanTabel(nama, baris) {
  const hapus = await supabase.from(nama).delete().neq("id", 0);
  if (hapus.error) throw hapus.error;
  if (!baris.length) return;
  const isi = baris.map((b, i) => ({ ...b, urutan: i }));
  const { error } = await supabase.from(nama).insert(isi);
  if (error) throw error;
}

export function KontenProvider({ children }) {
  const [konten, setKonten] = useState(dariLokal);
  const [memuat, setMemuat] = useState(supabaseAktif);
  const [sumber, setSumber] = useState(supabaseAktif ? "supabase" : "lokal");

  const muat = useCallback(async () => {
    if (!supabaseAktif) return;
    setMemuat(true);
    try {
      const data = await muatDariApi().catch(() => muatDariSupabase());
      setKonten(data);
      try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch {}
      setSumber("supabase");
    } catch (e) {
      console.error("Gagal memuat dari Supabase, pakai data lokal:", e.message);
      setSumber("lokal");
    } finally {
      setMemuat(false);
    }
  }, []);

  useEffect(() => { muat(); }, [muat]);

  useEffect(() => {
    if (supabaseAktif) return;
    try { localStorage.setItem(KUNCI, JSON.stringify(konten)); } catch {}
  }, [konten]);

  const simpanBagian = useCallback(async (bagian, nilai) => {
    const berikut = { ...konten, [bagian]: nilai };
    setKonten(berikut);
    if (!supabaseAktif) {
      try { localStorage.setItem(KUNCI, JSON.stringify(berikut)); } catch {}
      return;
    }
    const data = bagian === "profil" ? { ...nilai } : nilai;
    try {
      await api(`/${bagian}`, { method: "PUT", body: JSON.stringify(data) });
    } catch {
      if (bagian === "profil") {
        const { error } = await supabase.from("profil").upsert({ id: 1, ...nilai });
        if (error) throw error;
      } else if (bagian === "statistik") {
        await simpanTabel("statistik", nilai.map(({ angka, label }) => ({ angka, label })));
      } else if (bagian === "berita") {
        await simpanTabel("berita", nilai.map(({ tanggal, judul, isi, foto }) => ({ tanggal, judul, isi: isi || "", foto: foto || "" })));
      } else if (bagian === "prestasi") {
        await simpanTabel("prestasi", nilai.map(({ tahun, tingkat, judul, foto }) => ({ tahun: Number(tahun) || 0, tingkat: tingkat || "", judul, foto: foto || "" })));
      } else if (bagian === "galeri") {
        await simpanTabel("galeri", nilai.map(({ judul, foto }) => ({ judul, foto: foto || "" })));
      } else if (bagian === "program") {
        await simpanTabel("program", nilai.map(({ kategori, judul, isi }) => ({ kategori: kategori || "", judul, isi: isi || "" })));
      }
    }
    try { localStorage.setItem(KUNCI, JSON.stringify(berikut)); } catch {}
  }, [konten]);

  const pulihkanBagian = useCallback(async (bagian) => {
    const nilai = bawaan[bagian];
    await simpanBagian(bagian, nilai);
  }, [simpanBagian]);

  const pulihkanSemua = useCallback(async () => {
    const d = dasar();
    setKonten(d);
    if (!supabaseAktif) {
      try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch {}
      return;
    }
    await api("/konten/pulihkan", { method: "POST" }).catch(async () => {
      const { error: eProfil } = await supabase.from("profil").upsert({ id: 1, ...d.profil });
      if (eProfil) throw eProfil;
      await simpanTabel("statistik", d.statistik.map(({ angka, label }) => ({ angka, label })));
      await simpanTabel("berita", d.berita.map(({ tanggal, judul, isi, foto }) => ({ tanggal, judul, isi: isi || "", foto: foto || "" })));
      await simpanTabel("prestasi", d.prestasi.map(({ tahun, tingkat, judul, foto }) => ({ tahun: Number(tahun) || 0, tingkat: tingkat || "", judul, foto: foto || "" })));
      await simpanTabel("galeri", d.galeri.map(({ judul, foto }) => ({ judul, foto: foto || "" })));
      await simpanTabel("program", d.program.map(({ kategori, judul, isi }) => ({ kategori, judul, isi })));
    });
    try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch {}
  }, []);

  return (
    <Konteks.Provider value={{ konten, simpanBagian, pulihkanBagian, pulihkanSemua, memuat, sumber, muat, supabaseAktif }}>
      {children}
    </Konteks.Provider>
  );
}

export function useKonten() {
  const ctx = useContext(Konteks);
  if (!ctx) throw new Error("useKonten harus dipakai di dalam KontenProvider");
  return ctx;
}
