import { BUCKET_GAMBAR, supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";

function ekstensi(contentType) {
  return ({ "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" })[contentType] || "jpg";
}

export async function upload(req, res) {
  const Json = !Buffer.isBuffer(req.body);
  const data = Json ? String(req.body?.data ?? "") : "";
  const contentType = String(
    (Json ? req.body?.contentType : req.headers["content-type"]) || "image/jpeg"
  ).split(";")[0];
  const buffer = Json
    ? Buffer.from(data.includes(",") ? data.split(",")[1] : data, "base64")
    : req.body;

  if (!buffer?.length) throw apiError(400, "Kirim data gambar (JSON base64 atau raw binary).");
  if (!contentType.startsWith("image/")) throw apiError(400, "Hanya berkas gambar yang diizinkan.");

  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ekstensi(contentType)}`;
  const path = `upload/${nama}`;
  const { error } = await supabaseAdmin.storage
    .from(BUCKET_GAMBAR)
    .upload(path, buffer, { contentType, upsert: false });
  if (error) throw apiError(error.status || 400, error.message);

  const { data: url } = supabaseAdmin.storage.from(BUCKET_GAMBAR).getPublicUrl(path);
  res.status(201).json({ path, url: url.publicUrl });
}

export async function remove(req, res) {
  let path = String(req.body?.path ?? "");
  const url = String(req.body?.url ?? "");
  if (!path && url) {
    const penanda = `/object/public/${BUCKET_GAMBAR}/`;
    const i = url.indexOf(penanda);
    if (i === -1) throw apiError(400, "URL bukan milik bucket gambar.");
    path = url.slice(i + penanda.length);
  }
  if (!path) throw apiError(400, "path atau url wajib diisi.");
  const { error } = await supabaseAdmin.storage.from(BUCKET_GAMBAR).remove([path]);
  if (error) throw apiError(error.status || 400, error.message);
  res.json({ ok: true });
}
