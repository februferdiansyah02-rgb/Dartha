import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { useKonten } from "../../data/konten.jsx";

export default function Footer() {
  const { konten } = useKonten();
  const profil = konten.profil;
  return (
    <footer className="bg-emerald-950 px-4 py-12 text-emerald-100">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <img src={profil.logo} alt="Logo Darut Thalib" className="mb-3 size-14 rounded-xl object-cover" />
          <h3 className="font-display text-2xl font-bold text-white">{profil.nama}</h3>
          <p className="mt-2 text-sm">{profil.deskripsi}</p>
        </div>
        <div>
          <h4 className="font-bold text-amber-300">Tautan</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link to="/program" className="hover:underline">Program Pendidikan</Link></li>
            <li><Link to="/pendaftaran" className="hover:underline">Pendaftaran Santri Baru</Link></li>
            <li><Link to="/kontak" className="hover:underline">Kontak & Lokasi</Link></li>
            <li><Link to="/admin/login" className="hover:underline text-amber-300">Login Admin</Link></li>
          </ul>
        </div>
        <div className="space-y-2 text-sm">
          <h4 className="font-bold text-amber-300">Kontak</h4>
          <p className="flex gap-2"><MapPin size={18} className="shrink-0" />{profil.alamat}</p>
          <p className="flex gap-2"><Phone size={18} />{profil.telepon}</p>
          <p className="flex gap-2"><Mail size={18} />{profil.email}</p>
        </div>
      </div>
      <p className="mt-10 border-t border-emerald-800 pt-4 text-center text-xs">
        © {new Date().getFullYear()} {profil.nama}
      </p>
    </footer>
  );
}
