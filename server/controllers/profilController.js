import * as bawaan from "../../src/data/site.js";
import { cekError } from "../services/kontenService.js";
import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";

export async function getProfil(_req, res) {
  const { data, error } = await supabaseAdmin.from("profil").select("*").eq("id", 1).maybeSingle();
  const row = cekError({ data, error });
  const profil = { ...bawaan.profil };
  if (row) for (const k of Object.keys(profil)) if (row[k] != null && row[k] !== "") profil[k] = row[k];
  res.json(profil);
}

export async function upsertProfil(req, res) {
  const allowed = Object.keys(bawaan.profil);
  const isi = { id: 1 };
  for (const k of allowed) if (req.body?.[k] !== undefined) isi[k] = String(req.body[k]).trim();
  const { data, error } = await supabaseAdmin.from("profil").upsert(isi).select("*").single();
  res.json(cekError({ data, error }));
}

export async function restoreProfil(_req, res) {
  const { data, error } = await supabaseAdmin.from("profil").upsert({ id: 1, ...bawaan.profil }).select("*").single();
  res.json(cekError({ data, error }));
}
