import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useKonten } from "../data/konten.jsx";
import * as bawaan from "../data/site.js";
import { Panel, Tombol, Pesan, Kolom, PilihFoto, gayaInput } from "./komponen.jsx";

const bidang = [
  { nama: "nama", label: "Nama Lengkap Pondok", wajib: true, lebar: "md:col-span-2" },
  { nama: "singkat", label: "Nama Singkat", wajib: true },
  { nama: "arab", label: "Nama Arab", wajib: true },
  { nama: "slogan", label: "Slogan", wajib: true, lebar: "md:col-span-2" },
  { nama: "deskripsi", label: "Deskripsi Singkat", tipe: "textarea", wajib: true, lebar: "md:col-span-2" },
  { nama: "alamat", label: "Alamat", wajib: true, lebar: "md:col-span-2" },
  { nama: "telepon", label: "Telepon", wajib: true },
  { nama: "whatsapp", label: "Nomor WhatsApp (tanpa +)", wajib: true },
  { nama: "email", label: "Email", tipe: "email", wajib: true },
  { nama: "jam", label: "Jam Layanan", wajib: true },
  { nama: "lokasiMaps", label: "Kata Kunci Lokasi Maps", wajib: true, lebar: "md:col-span-2" },
  { nama: "logo", label: "Logo Pondok", tipe: "foto", lebar: "md:col-span-2" },
];

export default function AdminProfil() {
  const { konten, simpanBagian, pulihkanBagian } = useKonten();
  const [profil, setProfil] = useState(konten.profil);
  const [statistik, setStatistik] = useState(konten.statistik);
  const [pesan, setPesan] = useState(null);
  const [proses, setProses] = useState(false);

  const ubahProfil = (nama, nilai) => setProfil((lama) => ({ ...lama, [nama]: nilai }));
  const ubahStat = (i, nama, nilai) => setStatistik((lama) => lama.map((s, idx) => (idx === i ? { ...s, [nama]: nilai } : s)));

  const jalankan = async (fn) => {
    setProses(true);
    try { await fn(); }
    catch (err) { setPesan({ teks: `Gagal menyimpan: ${err.message}`, jenis: "galat" }); }
    finally { setProses(false); }
  };

  const simpanProfil = (e) => {
    e.preventDefault();
    jalankan(async () => { await simpanBagian("profil", profil); setPesan({ teks: "Profil tersimpan! Perubahan langsung tampil di website." }); });
  };

  const simpanStatistik = (e) => {
    e.preventDefault();
    jalankan(async () => { await simpanBagian("statistik", statistik); setPesan({ teks: "Statistik tersimpan! Perubahan langsung tampil di Beranda." }); });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-emerald-900">Profil & Kontak</h1>
        <p className="mt-1 text-sm text-emerald-700">Ubah identitas, informasi kontak, logo, dan statistik website.</p>
      </div>

      <Pesan teks={pesan?.teks} jenis={pesan?.jenis} />

      <Panel judul="Identitas & Kontak Pondok" sub="Dipakai di seluruh halaman website, termasuk navbar, footer, dan formulir WhatsApp.">
        <form onSubmit={simpanProfil} className="grid gap-4 md:grid-cols-2">
          {bidang.map((k) => (
            <div key={k.nama} className={k.lebar || ""}>
              <Kolom label={k.label} wajib={k.wajib}>
                {k.tipe === "textarea" ? (
                  <textarea rows={3} value={profil[k.nama] ?? ""} onChange={(e) => ubahProfil(k.nama, e.target.value)} className={gayaInput} required={k.wajib} />
                ) : k.tipe === "foto" ? (
                  <PilihFoto nilai={profil[k.nama] ?? ""} onChange={(v) => ubahProfil(k.nama, v)} />
                ) : (
                  <input type={k.tipe || "text"} value={profil[k.nama] ?? ""} onChange={(e) => ubahProfil(k.nama, e.target.value)} className={gayaInput} required={k.wajib} />
                )}
              </Kolom>
            </div>
          ))}
          <div className="flex flex-wrap gap-2 md:col-span-2">
            <Tombol type="submit" disabled={proses}>{proses ? "Menyimpan..." : "Simpan Profil"}</Tombol>
            <Tombol type="button" varian="sekunder" disabled={proses} onClick={() => {
              if (!window.confirm("Kembalikan profil ke data awal?")) return;
              jalankan(async () => { await pulihkanBagian("profil"); setProfil(bawaan.profil); setPesan({ teks: "Profil awal dipulihkan." }); });
            }}>Pulihkan Data Awal</Tombol>
          </div>
        </form>
      </Panel>

      <Panel judul="Statistik Beranda" sub="Angka yang tampil di bawah halaman Beranda.">
        <form onSubmit={simpanStatistik} className="space-y-4">
          <div className="space-y-3">
            {statistik.map((s, i) => (
              <div key={i} className="flex flex-wrap items-end gap-3">
                <Kolom label="Angka">
                  <input value={s.angka} onChange={(e) => ubahStat(i, "angka", e.target.value)} className={`${gayaInput} w-32`} required />
                </Kolom>
                <Kolom label="Label">
                  <input value={s.label} onChange={(e) => ubahStat(i, "label", e.target.value)} className={`${gayaInput} min-w-48 flex-1`} required />
                </Kolom>
                <Tombol type="button" varian="bahaya" className="px-3 py-2" onClick={() => setStatistik((lama) => lama.filter((_, idx) => idx !== i))}>
                  <Trash2 size={15} />
                </Tombol>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Tombol type="button" varian="sekunder" onClick={() => setStatistik((lama) => [...lama, { angka: "0", label: "Label Baru" }])}>
              <Plus size={15} /> Tambah Statistik
            </Tombol>
            <Tombol type="submit" disabled={proses}>{proses ? "Menyimpan..." : "Simpan Statistik"}</Tombol>
            <Tombol type="button" varian="sekunder" disabled={proses} onClick={() => {
              if (!window.confirm("Kembalikan statistik ke data awal?")) return;
              jalankan(async () => { await pulihkanBagian("statistik"); setStatistik(bawaan.statistik); setPesan({ teks: "Statistik awal dipulihkan." }); });
            }}>Pulihkan Data Awal</Tombol>
          </div>
        </form>
      </Panel>
    </div>
  );
}
