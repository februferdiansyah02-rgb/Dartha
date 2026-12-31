import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHeader, Section, Card } from "../components/ui";
import Reveal from "../components/ui/Reveal.jsx";
import FormWhatsApp from "../components/ui/FormWhatsApp.jsx";
import { useKonten } from "../data/konten.jsx";

export default function Kontak() {
  const { konten } = useKonten();
  const profil = konten.profil;
  const info = [
    [MapPin, "Alamat", profil.alamat],
    [Phone, "Telepon / WhatsApp", profil.telepon],
    [Mail, "Email", profil.email],
    [Clock, "Jam Layanan", profil.jam],
  ];
  const q = encodeURIComponent(profil.lokasiMaps);
  return (
    <>
      <PageHeader judul="Kontak & Lokasi" sub="Silakan hubungi atau berkunjung ke pondok" />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            {info.map(([Ikon, label, nilai], i) => (
              <Reveal key={label} delay={i * 80}>
                <Card className="flex gap-4">
                  <Ikon className="shrink-0 text-emerald-600" />
                  <div><p className="font-bold">{label}</p><p>{nilai}</p></div>
                </Card>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <Card>
              <h2 className="mb-4 text-xl font-bold">Kirim Pesan</h2>
              <FormWhatsApp judul="PESAN DARI WEBSITE" kolom={[{ nama: "Nama" }, { nama: "Pesan", tipe: "textarea" }]} tombol="Kirim via WhatsApp" />
            </Card>
          </Reveal>
        </div>
      </Section>
      <Section judul="Peta Lokasi" className="bg-emerald-100">
        <Reveal>
          <iframe
            title="Peta lokasi pondok" loading="lazy"
            src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
            className="h-96 w-full rounded-2xl border-0 shadow"
          />
          <p className="mt-4 text-center">
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline">Buka di Google Maps</a>
          </p>
        </Reveal>
      </Section>
    </>
  );
}
