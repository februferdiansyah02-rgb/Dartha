import { Check, Building2 } from "lucide-react";
import { PageHeader, Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { tentang, fasilitas } from "../data/site";

export default function Tentang() {
  return (
    <>
      <PageHeader judul="Tentang Pondok" sub="Sejarah, visi, misi, dan fasilitas" />
      <Section judul="Sejarah Singkat">
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed">
          {tentang.sejarah.map((t, i) => <Reveal key={t} delay={i * 100}><p>{t}</p></Reveal>)}
        </div>
      </Section>
      <Section className="bg-emerald-100">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Card className="h-full">
              <h2 className="font-display text-2xl font-bold">Visi</h2>
              <p className="mt-3">{tentang.visi}</p>
            </Card>
          </Reveal>
          <Reveal delay={120}>
            <Card className="h-full">
              <h2 className="font-display text-2xl font-bold">Misi</h2>
              <ul className="mt-3 space-y-2">
                {tentang.misi.map((m) => (
                  <li key={m} className="flex gap-2"><Check className="shrink-0 text-emerald-600" />{m}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>
      <Section judul="Fasilitas">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {fasilitas.map((f, i) => (
            <Reveal key={f} delay={i * 60}>
              <Card className="text-center">
                <Building2 className="mx-auto text-emerald-600" />
                <p className="mt-2 font-semibold">{f}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
