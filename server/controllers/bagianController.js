import * as bawaan from "../../src/data/site.js";
import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";
import { ambilTabel, bersihkanBaris, cekError, gantiTabel, KOLOM } from "../services/kontenService.js";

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
      const { data, error } = await supabaseAdmin.from(nama).insert(isi).select("*").single();
      res.status(201).json(cekError({ data, error }));
    },
    update: async (req, res) => {
      const isi = bersihkanBaris(req.body, kolom);
      const { data, error } = await supabaseAdmin
        .from(nama)
        .update(isi)
        .eq("id", Number(req.params.id))
        .select("*")
        .maybeSingle();
      const row = cekError({ data, error });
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
