import { PageHeader, Section } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { KartuBerita } from "../components/ui/Kartu.jsx";
import { useKonten } from "../data/konten.jsx";

export default function Berita() {
  const { konten } = useKonten();
  const { berita } = konten;
  return (
    <>
      <PageHeader judul="Berita & Pengumuman" sub="Kabar terbaru dari Pondok Pesantren Darut Thalib" />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
          {berita.map((b, i) => <Reveal key={`${b.judul}-${i}`} delay={i * 100}><KartuBerita data={b} /></Reveal>)}
        </div>
      </Section>
    </>
  );
}
