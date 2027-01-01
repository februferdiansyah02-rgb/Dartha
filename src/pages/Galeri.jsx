import { PageHeader, Section } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { Foto } from "../components/ui/Kartu.jsx";
import { useKonten } from "../data/konten.jsx";

export default function Galeri() {
  const { konten } = useKonten();
  return (
    <>
      <PageHeader judul="Galeri" sub="Dokumentasi kegiatan dan prestasi santri Darut Thalib" />
      <Section judul="Galeri Kegiatan" className="!py-10">
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {konten.galeri.map((g, i) => (
            <Reveal key={`${g.judul}-${i}`} delay={i * 80} zoom>
              <figure className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <Foto src={g.foto} alt={g.judul} className="h-52" />
                <figcaption className="p-4 text-center font-semibold">{g.judul}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section judul="Galeri Prestasi" sub="Dokumentasi prestasi santri Darut Thalib" className="!py-10">
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {konten.prestasi.map((p, i) => (
            <Reveal key={`${p.judul}-${i}`} delay={i * 80} zoom>
              <figure className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                {p.foto ? (
                  <img src={p.foto} alt={p.judul} className="mx-auto block max-h-80 w-auto max-w-full" />
                ) : (
                  <Foto src="" alt={p.judul} className="h-52" />
                )}
                <figcaption className="p-4">
                  <p className="text-sm text-amber-700">Tingkat {p.tingkat} · {p.tahun}</p>
                  <p className="mt-1 text-center font-semibold">{p.judul}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
