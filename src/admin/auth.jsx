import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase, supabaseAktif } from "../lib/supabase.js";
import { api, simpanToken } from "../lib/api.js";

const KUNCI = "darut-thalib:admin:v1";
const KUNCI_TOKEN = "darut-thalib:token";
const AKUN = { nama: "dartha", sandi: "dartha" };
const Konteks = createContext(null);

function sesiAwal() {
  try { return JSON.parse(localStorage.getItem(KUNCI) || "null"); } catch { return null; }
}

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(() => (supabaseAktif ? null : sesiAwal()));
  const [mengecek, setMengecek] = useState(supabaseAktif);

  useEffect(() => {
    if (!supabaseAktif) return;
    let hidup = true;
    async function cek() {
      try {
        const token = localStorage.getItem(KUNCI_TOKEN);
        if (token) {
          const data = await api("/auth/me");
          if (hidup) setAdmin({ nama: data.user?.email || "admin" });
          return;
        }
      } catch {
        simpanToken("");
      }
      const { data } = await supabase.auth.getSession();
      if (!hidup) return;
      const user = data.session?.user;
      setAdmin(user ? { nama: user.email || "admin" } : null);
    }
    cek().finally(() => { if (hidup) setMengecek(false); });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      setAdmin(user ? { nama: user.email || "admin" } : null);
    });
    return () => { hidup = false; sub.subscription.unsubscribe(); };
  }, []);

  const masuk = useCallback(async (nama, sandi) => {
    if (supabaseAktif) {
      try {
        const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ nama, sandi }) });
        simpanToken(data.token);
        setAdmin({ nama: data.user?.email || nama });
        return { ok: true };
      } catch (e) {
        const email = nama.includes("@") ? nama.trim() : `${nama.trim().toLowerCase()}@darutthalib.local`;
        const { data, error } = await supabase.auth.signInWithPassword({ email, password: sandi });
        if (error) return { ok: false, pesan: error.message === "Invalid login credentials" ? "Email/nama pengguna atau sandi salah." : error.message };
        setAdmin({ nama: data.user?.email || "admin" });
        return { ok: true };
      }
    }
    if (nama.trim().toLowerCase() !== AKUN.nama || sandi !== AKUN.sandi) return { ok: false, pesan: "Nama pengguna atau sandi salah." };
    const sesi = { nama: AKUN.nama };
    setAdmin(sesi);
    try { localStorage.setItem(KUNCI, JSON.stringify(sesi)); } catch {}
    return { ok: true };
  }, []);

  const keluar = useCallback(async () => {
    if (supabaseAktif) {
      simpanToken("");
      await supabase.auth.signOut().catch(() => {});
      setAdmin(null);
      return;
    }
    setAdmin(null);
    try { localStorage.removeItem(KUNCI); } catch {}
  }, []);

  return (
    <Konteks.Provider value={{ admin, masuk, keluar, mengecek, supabaseAktif }}>
      {children}
    </Konteks.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(Konteks);
  if (!ctx) throw new Error("useAdmin harus dipakai di dalam AdminProvider");
  return ctx;
}
