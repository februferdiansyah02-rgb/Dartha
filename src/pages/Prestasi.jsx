import { PageHeader, Section } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { KartuPrestasi } from "../components/ui/Kartu.jsx";
import { useKonten } from "../data/konten.jsx";

export default function Prestasi() {
  const { konten } = useKonten();
  const { prestasi } = konten;
  const tahun = [...new Set(prestasi.map((p) => Number(p.tahun)))].sort((a, b) => b - a);
  return (
    <>
      <PageHeader judul="Prestasi Santri" sub="Buah dari ketekunan, disiplin, dan bimbingan yang istiqamah" />
      {tahun.map((t) => (
        <Section key={t} judul={`Tahun ${t}`} className="!py-8">
          <div className="grid gap-4 md:grid-cols-2">
            {prestasi.filter((p) => Number(p.tahun) === t).map((p, i) => <Reveal key={`${p.judul}-${i}`} delay={i * 100}><KartuPrestasi data={p} /></Reveal>)}
          </div>
        </Section>
      ))}
    </>
  );
}
