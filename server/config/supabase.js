import "./env.js";
import { createClient } from "@supabase/supabase-js";

function bersihkanUrl(mentah) {
  if (!mentah) return "";
  const url = mentah.trim().replace(/\/+$/, "");
  return url.replace(/\/(rest|auth|storage|realtime|functions)\/v1$/i, "");
}

const url = bersihkanUrl(
  process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL
);
const key = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SECRET_KEY ||
  ""
).trim();

if (!url || !key) {
  throw new Error(
    "Set SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY (kunci secret, bukan publishable) di .env"
  );
}

export const SUPABASE_URL = url;
export const BUCKET_GAMBAR = "gambar";
export const supabaseAdmin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});
