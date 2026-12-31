import { PageHeader, Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import FormWhatsApp from "../components/ui/FormWhatsApp.jsx";
import { pendaftaran, faq } from "../data/site";

const kolom = [
  { nama: "Nama Calon Santri" },
  { nama: "Jenis Kelamin", pilihan: ["Laki-laki", "Perempuan"] },
  { nama: "Jenjang", pilihan: ["MTs / SMP", "MA / SMA", "Diniyah saja"] },
  { nama: "Nama Orang Tua / Wali" },
  { nama: "Nomor HP", tipe: "tel" },
  { nama: "Alamat", tipe: "textarea" },
];

export default function Pendaftaran() {
  return (
    <>
      <PageHeader judul="Pendaftaran Santri Baru" sub={`Tahun Ajaran ${pendaftaran.tahun}`} />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-6">
            <Reveal>
              <Card>
                <h2 className="text-xl font-bold">Persyaratan</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5">
                  {pendaftaran.syarat.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={100}>
              <Card>
                <h2 className="text-xl font-bold">Alur Pendaftaran</h2>
                <ol className="mt-3 list-decimal space-y-1 pl-5">
                  {pendaftaran.alur.map((a) => <li key={a}>{a}</li>)}
                </ol>
              </Card>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <Card>
              <h2 className="mb-4 text-xl font-bold">Formulir Online</h2>
              <FormWhatsApp judul="PENDAFTARAN SANTRI BARU" kolom={kolom} tombol="Kirim via WhatsApp" />
            </Card>
          </Reveal>
        </div>
      </Section>
      <Section judul="Pertanyaan Umum" className="bg-emerald-100">
        <div className="mx-auto max-w-3xl space-y-3">
          {faq.map(([t, j], i) => (
            <Reveal key={t} delay={i * 80}>
              <details className="rounded-xl bg-white p-4 shadow-sm">
                <summary className="cursor-pointer font-bold">{t}</summary>
                <p className="mt-2">{j}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
