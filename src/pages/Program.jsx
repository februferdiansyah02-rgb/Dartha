import { useEffect, useMemo, useState } from "react";
import { PageHeader, Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import { KartuProgram } from "../components/ui/Kartu.jsx";
import { jadwal } from "../data/site";
import { useKonten } from "../data/konten.jsx";

export default function Program() {
  const { konten, memuat } = useKonten();
  const program = konten.program || [];
  const [pilih, setPilih] = useState("Semua");

  const kategori = useMemo(
    () => ["Semua", ...new Set(program.map((p) => p.kategori).filter(Boolean))],
    [program]
  );

  // Reset filter kalau kategori yang dipilih sudah tidak ada (mis. setelah data diubah di admin)
  useEffect(() => {
    if (pilih !== "Semua" && !kategori.includes(pilih)) setPilih("Semua");
  }, [kategori, pilih]);

  const daftar = program.filter((p) => pilih === "Semua" || p.kategori === pilih);

  return (
    <>
      <PageHeader judul="Program Pendidikan" sub="Kurikulum Darut Thalib memadukan ilmu agama, bahasa, karakter, dan kepemimpinan untuk membentuk santri yang unggul" />
      <Section>
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {kategori.map((k) => (
            <button key={k} onClick={() => setPilih(k)}
              className={`rounded-full px-5 py-2 font-medium transition ${pilih === k ? "bg-emerald-700 text-white" : "bg-white hover:bg-emerald-100"}`}>
              {k}
            </button>
          ))}
        </div>
        {memuat && daftar.length === 0 ? (
          <p className="py-10 text-center text-emerald-700">Memuat program...</p>
        ) : daftar.length === 0 ? (
          <p className="py-10 text-center text-emerald-700">Belum ada program.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {daftar.map((p, i) => <Reveal key={`${p.judul}-${i}`} delay={i * 80}><KartuProgram data={p} /></Reveal>)}
          </div>
        )}
      </Section>
      <Section judul="Jadwal Harian Santri" sub="Kedisiplinan harian yang membentuk karakter dan kemandirian" className="bg-emerald-100">
        <Reveal>
          <Card className="mx-auto max-w-3xl divide-y divide-emerald-100">
            {jadwal.map(([jam, acara]) => (
              <div key={jam} className="grid gap-1 py-3 sm:grid-cols-[160px_1fr]">
                <span className="font-bold text-emerald-700">{jam}</span>
                <span>{acara}</span>
              </div>
            ))}
          </Card>
        </Reveal>
      </Section>
    </>
  );
}
