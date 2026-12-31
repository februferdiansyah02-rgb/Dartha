import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useKonten } from "../../data/konten.jsx";

const menu = [
  ["/", "Beranda"], ["/tentang", "Tentang"], ["/pimpinan", "Pimpinan"], ["/program", "Program"],
  ["/prestasi", "Prestasi"], ["/berita", "Berita"], ["/galeri", "Galeri"], ["/kontak", "Kontak"],
];

export default function Navbar() {
  const { konten } = useKonten();
  const profil = konten.profil;
  const [buka, setBuka] = useState(false);
  const tutup = () => setBuka(false);
  const gaya = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-emerald-700 text-amber-300" : "text-emerald-50 hover:bg-emerald-800"}`;

  return (
    <nav className="sticky top-0 z-50 bg-emerald-900 shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" onClick={tutup} className="flex items-center gap-3 text-white">
          <img src={profil.logo} alt="Logo Darut Thalib" className="size-10 rounded-full object-cover" />
          <span className="leading-tight">
            <span className="block text-xs text-emerald-200">Pondok Pesantren</span>
            <span className="block font-bold">{profil.singkat}</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {menu.map(([to, label]) => <NavLink key={to} to={to} className={gaya}>{label}</NavLink>)}
          <Link to="/pendaftaran" className="ml-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-emerald-950 hover:bg-amber-300">Daftar</Link>
        </div>
        <button className="text-white lg:hidden" onClick={() => setBuka(!buka)} aria-label="Buka menu" aria-expanded={buka}>
          {buka ? <X /> : <Menu />}
        </button>
      </div>
      {buka && (
        <div className="flex flex-col gap-1 border-t border-emerald-700 px-4 py-3 lg:hidden">
          {[...menu, ["/pendaftaran", "Pendaftaran"]].map(([to, label]) => (
            <NavLink key={to} to={to} onClick={tutup} className={gaya}>{label}</NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
