import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, Pencil, Trash2, Search, X } from "lucide-react";
import { useKonten } from "../data/konten.jsx";
import { Panel, Tombol, Pesan, Kolom, PilihFoto, gayaInput } from "./komponen.jsx";

export default function AdminEditor({ bagian, judul, sub, kolom, buatKosong, judulItem, metaItem }) {
  const { konten, simpanBagian, pulihkanBagian } = useKonten();
  const daftar = konten[bagian];
  const [params, setParams] = useSearchParams();
  const [mode, setMode] = useState(null);
  const [form, setForm] = useState({});
  const [cari, setCari] = useState("");
  const [pesan, setPesan] = useState(null);

  const bukaBaru = () => {
    setForm(buatKosong());
    setMode("baru");
    setPesan(null);
  };

  useEffect(() => {
    if (params.get("baru") === "1") {
      bukaBaru();
      params.delete("baru");
      setParams(params, { replace: true });
    }
  }, []);

  const ubah = (nama, nilai) => setForm((lama) => ({ ...lama, [nama]: nilai }));

  const [proses, setProses] = useState(false);

  const simpan = async (e) => {
    e.preventDefault();
    const kurang = kolom.find((k) => k.wajib && !String(form[k.nama] ?? "").trim());
    if (kurang) {
      setPesan({ teks: `Isi ${kurang.label} terlebih dahulu.`, jenis: "galat" });
      return;
    }
    const data = Object.fromEntries(kolom.map((k) => [k.nama, String(form[k.nama] ?? "").trim()]));
    const berikutnya = mode === "baru" ? [data, ...daftar] : daftar.map((item, i) => (i === mode ? data : item));
    setProses(true);
    try {
      await simpanBagian(bagian, berikutnya);
      setMode(null);
      setForm({});
      setPesan({ teks: "Tersimpan! Perubahan langsung tampil di website." });
    } catch (err) {
      setPesan({ teks: `Gagal menyimpan: ${err.message}`, jenis: "galat" });
    } finally {
      setProses(false);
    }
  };

  const hapus = async (i) => {
    if (!window.confirm(`Hapus "${judulItem(daftar[i])}"?`)) return;
    setProses(true);
    try {
      await simpanBagian(bagian, daftar.filter((_, idx) => idx !== i));
      setPesan({ teks: "Data berhasil dihapus." });
    } catch (err) {
      setPesan({ teks: `Gagal menghapus: ${err.message}`, jenis: "galat" });
    } finally {
      setProses(false);
    }
  };

  const pulihkan = async () => {
    if (!window.confirm("Kembalikan daftar ke data awal? Semua perubahan pada bagian ini akan hilang.")) return;
    setProses(true);
    try {
      await pulihkanBagian(bagian);
      setMode(null);
      setPesan({ teks: "Data awal dipulihkan." });
    } catch (err) {
      setPesan({ teks: `Gagal memulihkan: ${err.message}`, jenis: "galat" });
    } finally {
      setProses(false);
    }
  };

  const tampil = daftar.filter((item) =>
    Object.values(item).some((v) => String(v).toLowerCase().includes(cari.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-emerald-900">{judul}</h1>
          <p className="mt-1 text-sm text-emerald-700">{sub}</p>
        </div>
        {mode === null && <Tombol varian="tambah" onClick={bukaBaru}><Plus size={16} /> Tambah Baru</Tombol>}
      </div>

      <Pesan teks={pesan?.teks} jenis={pesan?.jenis} />

      {mode !== null && (
        <Panel judul={mode === "baru" ? "Tambah Baru" : "Ubah Data"} aksi={<Tombol varian="sekunder" onClick={() => setMode(null)}><X size={16} /> Batal</Tombol>}>
          <form onSubmit={simpan} className="grid gap-4 md:grid-cols-2">
            {kolom.map((k) => (
              <div key={k.nama} className={k.lebar || ""}>
                <Kolom label={k.label} wajib={k.wajib}>
                  {k.tipe === "textarea" ? (
                    <textarea rows={4} value={form[k.nama] ?? ""} onChange={(e) => ubah(k.nama, e.target.value)} placeholder={k.placeholder} className={gayaInput} required={k.wajib} />
                  ) : k.tipe === "foto" ? (
                    <PilihFoto nilai={form[k.nama] ?? ""} onChange={(v) => ubah(k.nama, v)} />
                  ) : (
                    <input type={k.tipe || "text"} value={form[k.nama] ?? ""} onChange={(e) => ubah(k.nama, e.target.value)} placeholder={k.placeholder} className={gayaInput} required={k.wajib} />
                  )}
                </Kolom>
              </div>
            ))}
            <div className="flex flex-wrap gap-2 md:col-span-2">
              <Tombol type="submit" disabled={proses}>{proses ? "Menyimpan..." : "Simpan"}</Tombol>
              <Tombol type="button" varian="sekunder" onClick={() => setMode(null)}>Batal</Tombol>
            </div>
          </form>
        </Panel>
      )}

      <Panel judul={`Daftar (${daftar.length})`} aksi={
        <label className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm">
          <Search size={16} className="text-emerald-600" />
          <input value={cari} onChange={(e) => setCari(e.target.value)} placeholder="Cari..." className="w-40 focus:outline-none" />
        </label>
      }>
        {tampil.length === 0 ? (
          <p className="py-6 text-center text-sm text-emerald-700">Belum ada data.</p>
        ) : (
          <ul className="divide-y divide-emerald-100">
            {tampil.map((item) => {
              const indeks = daftar.indexOf(item);
              return (
                <li key={`${judulItem(item)}-${indeks}`} className="flex flex-wrap items-center gap-4 py-3">
                  {item.foto && <img src={item.foto} alt={judulItem(item)} className="size-14 shrink-0 rounded-lg object-cover" />}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-emerald-900">{judulItem(item)}</p>
                    <p className="text-xs text-emerald-700">{metaItem(item)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Tombol varian="sekunder" onClick={() => { setForm({ ...item }); setMode(indeks); setPesan(null); }} className="px-3 py-1.5">
                      <Pencil size={14} /> Ubah
                    </Tombol>
                    <Tombol varian="bahaya" onClick={() => hapus(indeks)} className="px-3 py-1.5" disabled={proses}>
                      <Trash2 size={14} /> Hapus
                    </Tombol>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <div className="mt-5 border-t border-emerald-100 pt-4">
          <button onClick={pulihkan} disabled={proses} className="text-xs font-semibold text-emerald-700 underline hover:text-red-700 disabled:opacity-50">Pulihkan data awal bagian ini</button>
        </div>
      </Panel>
    </div>
  );
}
