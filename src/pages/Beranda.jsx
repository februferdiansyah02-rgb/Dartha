import { Link } from "react-router-dom";
import { Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { KartuProgram, KartuPrestasi, KartuBerita, Foto } from "../components/ui/Kartu.jsx";
import { pimpinan } from "../data/site";
import { useKonten } from "../data/konten.jsx";

const Selengkapnya = ({ to }) => (
  <Reveal className="mt-8 text-center">
    <Link to={to} className="font-bold text-emerald-700 underline underline-offset-4">Lihat selengkapnya</Link>
  </Reveal>
);

export default function Beranda() {
  const { konten } = useKonten();
  const { profil, statistik, prestasi, berita, program } = konten;
  const pengasuh = pimpinan[1];
  return (
    <>
      <header className="pola px-4 py-24 text-center text-white">
        <div className="hero-anim">
          <p dir="rtl" lang="ar" className="font-display text-5xl text-amber-300">{profil.arab}</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold md:text-6xl">{profil.nama}</h1>
          <p className="mt-3 text-xl text-amber-200">{profil.slogan}</p>
          <p className="mx-auto mt-4 max-w-2xl text-emerald-100">{profil.deskripsi}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/pendaftaran" className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-amber-300">Daftar Santri Baru</Link>
            <Link to="/tentang" className="rounded-xl border border-white/50 px-6 py-3 font-bold transition hover:bg-white/10">Profil Pondok</Link>
          </div>
        </div>
      </header>

      <div className="mx-auto -mt-8 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {statistik.map((s, i) => (
          <Reveal key={s.label} delay={i * 100}>
            <Card className="text-center">
              <p className="text-3xl font-extrabold text-emerald-700">{s.angka}</p>
              <p className="text-sm">{s.label}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Section judul="Sambutan Pimpinan">
        <Reveal>
          <Card className="grid items-center gap-6 md:grid-cols-[220px_1fr]">
            <Foto src={pengasuh.foto} alt={pengasuh.nama} className="h-56 rounded-xl" />
            <div>
              <p dir="rtl" lang="ar" className="text-right font-display text-2xl text-emerald-700">السلام عليكم ورحمة الله وبركاته</p>
              <p className="mt-3">{pengasuh.pesan}</p>
              <p className="mt-4 font-bold">{pengasuh.nama}</p>
              <p className="text-sm text-emerald-700">{pengasuh.jabatan}</p>
            </div>
          </Card>
        </Reveal>
      </Section>

      <Section judul="Program Unggulan" className="bg-emerald-100">
        <div className="grid gap-5 md:grid-cols-3">
          {program.slice(0, 3).map((p, i) => <Reveal key={p.judul} delay={i * 100}><KartuProgram data={p} /></Reveal>)}
        </div>
        <Selengkapnya to="/program" />
      </Section>

      <Section judul="Prestasi Santri" sub="Bukti nyata dedikasi santri dan pembina dalam mengukir prestasi">
        <div className="grid gap-4 md:grid-cols-3">
          {prestasi.slice(0, 3).map((p, i) => <Reveal key={`${p.judul}-${i}`} delay={i * 100}><KartuPrestasi data={p} /></Reveal>)}
        </div>
        <Selengkapnya to="/prestasi" />
      </Section>

      <Section judul="Berita & Kegiatan" sub="Kabar terbaru dari Pondok Pesantren Darut Thalib" className="bg-emerald-100">
        <div className="grid gap-5 md:grid-cols-3">
          {berita.map((b, i) => <Reveal key={`${b.judul}-${i}`} delay={i * 100}><KartuBerita data={b} /></Reveal>)}
        </div>
        <Selengkapnya to="/berita" />
      </Section>
    </>
  );
}
