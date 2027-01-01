import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Newspaper, Trophy, Images, Settings, ExternalLink, LogOut, Menu, X, BookOpen } from "lucide-react";
import { useAdmin } from "./auth.jsx";
import { useKonten } from "../data/konten.jsx";

const menu = [
  ["/admin", "Dashboard", LayoutDashboard],
  ["/admin/berita", "Berita & Pengumuman", Newspaper],
  ["/admin/prestasi", "Prestasi", Trophy],
  ["/admin/galeri", "Galeri", Images],
  ["/admin/program", "Program", BookOpen],
  ["/admin/profil", "Profil & Kontak", Settings],
];

export default function AdminLayout() {
  const { admin, keluar, mengecek } = useAdmin();
  const { konten, sumber } = useKonten();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setBuka(false);
  }, [pathname]);

  if (mengecek) return <div className="pola flex min-h-screen items-center justify-center text-white">Memeriksa sesi...</div>;
  if (!admin) return <Navigate to="/admin/login" replace />;

  const gaya = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
      isActive ? "bg-amber-400 text-emerald-950" : "text-emerald-100 hover:bg-emerald-800"
    }`;

  const keluarAdmin = async () => {
    await keluar();
    navigate("/admin/login", { replace: true });
  };

  const isi = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-emerald-700 px-5 py-5">
        <img src={konten.profil.logo} alt="Logo" className="size-10 rounded-full object-cover ring-2 ring-amber-300" />
        <div className="leading-tight text-white">
          <p className="text-[11px] text-emerald-200">Panel Admin · {sumber === "supabase" ? "Supabase" : "Lokal"}</p>
          <p className="font-bold">{konten.profil.singkat}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-5">
        {menu.map(([to, label, Ikon]) => (
          <NavLink key={to} to={to} end={to === "/admin"} className={gaya}>
            <Ikon size={18} /> {label}
          </NavLink>
        ))}
        <div className="my-3 border-t border-emerald-700" />
        <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-800">
          <ExternalLink size={18} /> Lihat Website
        </Link>
      </nav>

      <div className="border-t border-emerald-700 px-4 py-4">
        <p className="mb-2 text-xs text-emerald-200">Masuk sebagai <strong className="text-amber-300">{admin.nama}</strong></p>
        <button onClick={keluarAdmin} className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-800 py-2 text-sm font-semibold text-white hover:bg-red-700">
          <LogOut size={16} /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-emerald-50">
      <div className="flex items-center justify-between bg-emerald-900 px-4 py-3 text-white lg:hidden">
        <span className="font-bold">Panel Admin · {konten.profil.singkat}</span>
        <button onClick={() => setBuka(!buka)} aria-label="Buka menu admin">
          {buka ? <X /> : <Menu />}
        </button>
      </div>

      {buka && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="w-64 bg-emerald-900">{isi}</div>
          <button aria-label="Tutup menu" className="flex-1 bg-black/50" onClick={() => setBuka(false)} />
        </div>
      )}

      <div className="flex">
        <aside className="pola sticky top-0 hidden h-screen w-64 shrink-0 lg:block">{isi}</aside>
        <main className="min-w-0 flex-1 p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
