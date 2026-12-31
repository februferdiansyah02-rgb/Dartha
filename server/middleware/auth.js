import { supabaseAdmin } from "../config/supabase.js";
import { apiError, asyncHandler } from "./error.js";

async function ambilUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) throw apiError(401, "Token akses diperlukan.");
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) throw apiError(401, "Sesi tidak valid atau sudah kedaluwarsa.");
  return data.user;
}

export const verifyAdmin = asyncHandler(async (req, _res, next) => {
  req.user = await ambilUser(req);
  next();
});
