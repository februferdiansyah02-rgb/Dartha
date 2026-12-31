import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, User, ArrowLeft } from "lucide-react";
import { useAdmin } from "./auth.jsx";
import { useKonten } from "../data/konten.jsx";

export default function AdminLogin() {
  const { admin, masuk, mengecek, supabaseAktif } = useAdmin();
  const { konten } = useKonten();
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [sandi, setSandi] = useState("");
  const [tampil, setTampil] = useState(false);
  const [galat, setGalat] = useState("");
  const [proses, setProses] = useState(false);

  if (mengecek) return <div className="pola flex min-h-screen items-center justify-center text-white">Memeriksa sesi...</div>;
  if (admin) return <Navigate to="/admin" replace />;

  const kirim = async (e) => {
    e.preventDefault();
    setProses(true);
    setGalat("");
    try {
      const hasil = await masuk(nama, sandi);
      if (hasil.ok) navigate("/admin", { replace: true });
      else setGalat(hasil.pesan || "Gagal masuk.");
    } catch (err) {
      setGalat(err.message || "Gagal masuk.");
    } finally {
      setProses(false);
    }
  };

  return (
    <div className="pola flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="text-center">
          <img src={konten.profil.logo} alt="Logo Darut Thalib" className="mx-auto size-20 rounded-full object-cover ring-4 ring-amber-300" />
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">Panel Pengelola</p>
          <h1 className="mt-1 font-display text-3xl font-bold text-emerald-900">Login Admin</h1>
          <p className="mt-2 text-sm text-emerald-800">Kelola berita, prestasi, galeri, dan profil {konten.profil.singkat}.</p>
        </div>

        <form onSubmit={kirim} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold">
            {supabaseAktif ? "Email Admin" : "Nama Pengguna"}
            <span className="mt-1 flex items-center rounded-lg border border-emerald-300 bg-emerald-50/50 px-3 focus-within:outline-2 focus-within:outline-emerald-700">
              <User size={18} className="text-emerald-600" />
              <input
                value={nama} onChange={(e) => { setNama(e.target.value); setGalat(""); }}
                autoComplete="username" required autoFocus
                placeholder={supabaseAktif ? "admin@darutthalib.local" : "Masukkan nama pengguna"}
                className="w-full bg-transparent px-2 py-2.5 focus:outline-none"
              />
            </span>
          </label>

          <label className="block text-sm font-semibold">
            Sandi
            <span className="mt-1 flex items-center rounded-lg border border-emerald-300 bg-emerald-50/50 px-3 focus-within:outline-2 focus-within:outline-emerald-700">
              <Lock size={18} className="text-emerald-600" />
              <input
                type={tampil ? "text" : "password"} value={sandi}
                onChange={(e) => { setSandi(e.target.value); setGalat(""); }}
                autoComplete="current-password" required placeholder="Masukkan sandi"
                className="w-full bg-transparent px-2 py-2.5 focus:outline-none"
              />
              <button type="button" onClick={() => setTampil(!tampil)} aria-label={tampil ? "Sembunyikan sandi" : "Tampilkan sandi"} className="text-emerald-700">
                {tampil ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>

          {galat && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{galat}</p>}

          <button type="submit" disabled={proses} className="w-full rounded-lg bg-emerald-800 py-3 font-bold text-amber-300 transition hover:bg-emerald-900 disabled:opacity-60">
            {proses ? "Memproses..." : "Masuk ke Panel Admin"}
          </button>
        </form>

        <Link to="/" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700 hover:underline">
          <ArrowLeft size={16} /> Kembali ke website
        </Link>
      </div>
    </div>
  );
}
