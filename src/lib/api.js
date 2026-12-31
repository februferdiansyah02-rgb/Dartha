const BASE = import.meta.env.VITE_API_URL || "/api";

function token() {
  try { return localStorage.getItem("darut-thalib:token") || ""; } catch { return ""; }
}

export function simpanToken(t) {
  try { t ? localStorage.setItem("darut-thalib:token", t) : localStorage.removeItem("darut-thalib:token"); } catch {}
}

export async function api(path, opsi = {}) {
  const headers = { ...(opsi.headers || {}) };
  const body = opsi.body;
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  if (body && !isForm && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  const t = token();
  if (t && !headers.Authorization) headers.Authorization = `Bearer ${t}`;
  const res = await fetch(`${BASE}${path}`, { ...opsi, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Permintaan gagal (${res.status})`);
  return data;
}
