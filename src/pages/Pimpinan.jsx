import { PageHeader, Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { Foto } from "../components/ui/Kartu.jsx";
import { pimpinan, pengurus } from "../data/site";

export default function Pimpinan() {
  return (
    <>
      <PageHeader judul="Pendiri & Pimpinan" sub="Para pengasuh yang membimbing santri" />
      <Section>
        <div className="space-y-8">
          {pimpinan.map((p, i) => (
            <Reveal key={p.jabatan} delay={i * 120}>
              <Card className="grid gap-6 md:grid-cols-[260px_1fr]">
                <Foto src={p.foto} alt={p.nama} className="h-72 rounded-xl" />
                <div>
                  <p className="font-semibold text-amber-700">{p.jabatan}</p>
                  <h2 className="font-display text-3xl font-bold">{p.nama}</h2>
                  <p className="mt-4 leading-relaxed">{p.bio}</p>
                  <blockquote className="mt-4 border-l-4 border-emerald-600 pl-4 italic">{p.pesan}</blockquote>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section judul="Struktur Pengurus" className="bg-emerald-100">
        <div className="grid gap-4 md:grid-cols-4">
          {pengurus.map((p, i) => (
            <Reveal key={p.jabatan} delay={i * 80}>
              <Card className="text-center">
                <p className="font-bold">{p.nama}</p>
                <p className="mt-1 text-sm text-emerald-700">{p.jabatan}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
