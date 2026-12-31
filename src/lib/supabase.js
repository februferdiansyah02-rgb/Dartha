import { createClient } from "@supabase/supabase-js";

function bersihkanUrl(mentah) {
  if (!mentah) return "";
  const url = mentah.trim().replace(/\/+$/, "");
  return url.replace(/\/(rest|auth|storage|realtime|functions)\/v1$/i, "");
}

const env = import.meta.env;
const url = bersihkanUrl(
  env.VITE_SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL
);
const key = (
  env.VITE_SUPABASE_ANON_KEY ||
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  ""
).trim();

export const supabaseAktif = Boolean(url && key);
export const supabase = supabaseAktif ? createClient(url, key) : null;
