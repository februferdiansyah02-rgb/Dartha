import { Link, useNavigate } from "react-router-dom";
import { Newspaper, Trophy, Images, BarChart3, ExternalLink, Plus, ArrowRight, BookOpen } from "lucide-react";
import { useAdmin } from "./auth.jsx";
import { useKonten } from "../data/konten.jsx";
import { Panel, Tombol } from "./komponen.jsx";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { admin } = useAdmin();
  const { konten, sumber, memuat } = useKonten();
  const kartu = [
    ["/admin/berita", "Berita & Pengumuman", konten.berita.length, Newspaper],
    ["/admin/prestasi", "Prestasi Santri", konten.prestasi.length, Trophy],
    ["/admin/galeri", "Foto Galeri", konten.galeri.length, Images],
    ["/admin/program", "Program", konten.program.length, BookOpen],
    ["/admin/profil", "Statistik Beranda", konten.statistik.length, BarChart3],
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-emerald-700">Assalamu'alaikum,</p>
          <h1 className="font-display text-3xl font-bold text-emerald-900">Selamat datang, {admin.nama}</h1>
          <p className="mt-1 text-sm text-emerald-700">{sumber === "supabase" ? "Data tersimpan di Supabase dan tampil ke semua pengunjung." : "Mode lokal: perubahan hanya tersimpan di browser ini (atur Supabase untuk sinkron online)."} {memuat ? "Memuat data..." : ""}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Tombol varian="tambah" onClick={() => navigate("/admin/berita?baru=1")}><Plus size={16} /> Tambah Berita</Tombol>
          <Tombol varian="sekunder" onClick={() => navigate("/")}><ExternalLink size={16} /> Lihat Website</Tombol>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kartu.map(([to, label, jumlah, Ikon]) => (
          <Link key={to} to={to} className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <Ikon className="text-emerald-700" size={24} />
            <p className="mt-3 text-3xl font-extrabold text-emerald-900">{jumlah}</p>
            <p className="mt-1 flex items-center justify-between text-sm font-semibold text-emerald-700">
              {label} <ArrowRight size={15} />
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel judul="Berita Terbaru" aksi={<Link to="/admin/berita" className="text-sm font-bold text-emerald-700 hover:underline">Kelola semua</Link>}>
          {konten.berita.length === 0 ? (
            <p className="text-sm text-emerald-700">Belum ada berita.</p>
          ) : (
            <ul className="divide-y divide-emerald-100">
              {konten.berita.slice(0, 4).map((b, i) => (
                <li key={i} className="py-3">
                  <p className="text-xs font-semibold text-amber-700">{b.tanggal}</p>
                  <p className="font-bold text-emerald-900">{b.judul}</p>
                  <p className="line-clamp-2 text-sm text-emerald-700">{b.isi}</p>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel judul="Prestasi Terbaru" aksi={<Link to="/admin/prestasi" className="text-sm font-bold text-emerald-700 hover:underline">Kelola semua</Link>}>
          {konten.prestasi.length === 0 ? (
            <p className="text-sm text-emerald-700">Belum ada prestasi.</p>
          ) : (
            <ul className="divide-y divide-emerald-100">
              {konten.prestasi.slice(0, 4).map((p, i) => (
                <li key={i} className="flex items-center gap-3 py-3">
                  {p.foto && <img src={p.foto} alt={p.judul} className="size-12 rounded-lg object-cover" />}
                  <div>
                    <p className="font-bold text-emerald-900">{p.judul}</p>
                    <p className="text-xs text-emerald-700">Tingkat {p.tingkat} · {p.tahun}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}
