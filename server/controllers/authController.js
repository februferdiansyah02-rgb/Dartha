import { supabaseAdmin } from "../config/supabase.js";
import { apiError } from "../middleware/error.js";

function emailAdmin(nama) {
  const n = String(nama ?? "").trim().toLowerCase();
  return n.includes("@") ? n : `${n}@darutthalib.local`;
}

export async function login(req, res) {
  const email = emailAdmin(req.body?.email || req.body?.nama);
  const password = String(req.body?.password ?? req.body?.sandi ?? "");
  if (!email || !password) throw apiError(400, "Email dan sandi wajib diisi.");
  const { data, error } = await supabaseAdmin.auth.signInWithPassword({ email, password });
  if (error) throw apiError(401, error.message === "Invalid login credentials" ? "Email atau sandi salah." : error.message);
  res.json({ token: data.session.access_token, user: { id: data.user.id, email: data.user.email } });
}

export async function me(req, res) {
  res.json({ user: { id: req.user.id, email: req.user.email } });
}

export async function logout(req, res) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "").trim();
  if (token) await supabaseAdmin.auth.admin.signOut(token);
  res.json({ ok: true });
}

export async function createUser(req, res) {
  const email = emailAdmin(req.body?.email);
  const password = String(req.body?.password ?? "");
  if (!email || password.length < 6) throw apiError(400, "Email dan sandi minimal 6 karakter wajib diisi.");
  const { data, error } = await supabaseAdmin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw apiError(400, error.message);
  res.status(201).json({ user: { id: data.user.id, email: data.user.email } });
}
