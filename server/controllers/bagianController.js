import * as bawaan from "../../src/data/site.js";
import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";
import { ambilTabel, apakahKolomFotoHilang, bersihkanBaris, cekError, gantiTabel, KOLOM, tanpaFoto } from "../services/kontenService.js";

export function buatController(nama) {
  const kolom = KOLOM[nama];
  return {
    list: async (_req, res) => res.json(await ambilTabel(nama)),
    getById: async (req, res) => {
      const row = await ambilTabel(nama, { id: Number(req.params.id) });
      if (!row) throw apiError(404, "Data tidak ditemukan.");
      res.json(row);
    },
    create: async (req, res) => {
      const isi = bersihkanBaris(req.body, kolom);
      const simpan = async (baris) => cekError(await supabaseAdmin.from(nama).insert(baris).select("*").single());
      try {
        res.status(201).json(await simpan(isi));
      } catch (err) {
        if (!apakahKolomFotoHilang(err) || !("foto" in isi)) throw err;
        res.status(201).json(await simpan(tanpaFoto(isi)[0]));
      }
    },
    update: async (req, res) => {
      const isi = bersihkanBaris(req.body, kolom);
      const simpan = async (baris) =>
        cekError(
          await supabaseAdmin.from(nama).update(baris).eq("id", Number(req.params.id)).select("*").maybeSingle()
        );
      let row;
      try {
        row = await simpan(isi);
      } catch (err) {
        if (!apakahKolomFotoHilang(err) || !("foto" in isi)) throw err;
        row = await simpan(tanpaFoto(isi)[0]);
      }
      if (!row) throw apiError(404, "Data tidak ditemukan.");
      res.json(row);
    },
    remove: async (req, res) => {
      cekError(await supabaseAdmin.from(nama).delete().eq("id", Number(req.params.id)));
      res.json({ ok: true });
    },
    replaceAll: async (req, res) => {
      const daftar = Array.isArray(req.body) ? req.body : req.body?.items;
      if (!Array.isArray(daftar)) throw apiError(400, "Kirim array data atau { items: [...] }.");
      res.json(await gantiTabel(nama, daftar));
    },
    restore: async (_req, res) => {
      await gantiTabel(nama, bawaan[nama]);
      res.json(await ambilTabel(nama));
    },
  };
}
