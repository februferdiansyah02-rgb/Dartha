import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { supabase, supabaseAktif } from "../lib/supabase.js";
import { api } from "../lib/api.js";

export function Panel({ judul, sub, aksi, children }) {
  return (
    <section className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm md:p-6">
      {(judul || aksi) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            {judul && <h2 className="text-xl font-bold text-emerald-900">{judul}</h2>}
            {sub && <p className="mt-1 text-sm text-emerald-700">{sub}</p>}
          </div>
          {aksi}
        </div>
      )}
      {children}
    </section>
  );
}

export function Tombol({ children, varian = "utama", className = "", ...props }) {
  const gaya = {
    utama: "bg-emerald-800 text-amber-300 hover:bg-emerald-900",
    sekunder: "border border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50",
    bahaya: "bg-red-600 text-white hover:bg-red-700",
    tambah: "bg-amber-400 text-emerald-950 hover:bg-amber-300",
  };
  return (
    <button {...props} className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition disabled:opacity-50 ${gaya[varian]} ${className}`}>
      {children}
    </button>
  );
}

export function Pesan({ teks, jenis = "sukses" }) {
  if (!teks) return null;
  const gaya = jenis === "galat" ? "bg-red-50 text-red-700 border-red-200" : "bg-emerald-100 text-emerald-900 border-emerald-300";
  return <p role="status" className={`mb-4 rounded-lg border px-4 py-3 text-sm font-semibold ${gaya}`}>{teks}</p>;
}

function kompresFoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("Pilih berkas gambar."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca berkas."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Gagal memuat gambar."));
      img.onload = () => {
        const maks = 1200;
        const skala = Math.min(1, maks / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * skala);
        canvas.height = Math.round(img.height * skala);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Gagal memproses gambar."))), "image/jpeg", 0.82);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function unggahKeApi(blob) {
  const data = await new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(new Error("Gagal membaca berkas."));
    r.onload = () => resolve(String(r.result));
    r.readAsDataURL(blob);
  });
  const res = await api("/upload", { method: "POST", body: JSON.stringify({ data, contentType: "image/jpeg" }) });
  return res.url;
}

async function unggahKeSupabase(file) {
  const blob = await kompresFoto(file);
  const nama = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const path = `upload/${nama}`;
  const { error } = await supabase.storage.from("gambar").upload(path, blob, { contentType: "image/jpeg", upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("gambar").getPublicUrl(path);
  return data.publicUrl;
}

export function PilihFoto({ nilai = "", onChange }) {
  const [galat, setGalat] = useState("");
  const [memuat, setMemuat] = useState(false);

  const unggah = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMemuat(true);
    setGalat("");
    try {
      if (supabaseAktif) {
        try {
          const blob = await kompresFoto(file);
          onChange(await unggahKeApi(blob));
        } catch {
          onChange(await unggahKeSupabase(file));
        }
      } else {
        const blob = await kompresFoto(file);
        onChange(await new Promise((resolve, reject) => {
          const r = new FileReader();
          r.onerror = () => reject(new Error("Gagal membaca berkas."));
          r.onload = () => resolve(r.result);
          r.readAsDataURL(blob);
        }));
      }
    } catch (err) {
      setGalat(err.message || "Gagal mengunggah foto.");
    } finally {
      setMemuat(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      {nilai && (
        <div className="relative w-fit">
          <img src={nilai} alt="Pratinjau foto" className="h-36 rounded-lg border border-emerald-200 object-cover" />
          <button type="button" onClick={() => onChange("")} aria-label="Hapus foto" className="absolute -top-2 -right-2 rounded-full bg-red-600 p-1 text-white hover:bg-red-700">
            <Trash2 size={14} />
          </button>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-100">
          <ImagePlus size={16} /> {memuat ? "Mengunggah..." : "Unggah Foto"}
          <input type="file" accept="image/*" onChange={unggah} className="hidden" disabled={memuat} />
        </label>
        <input
          value={nilai.startsWith("data:") ? "" : nilai}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Atau tempel alamat/path foto, mis. /foto/prestasi/..."
          className="min-w-56 flex-1 rounded-lg border border-emerald-300 px-3 py-2 text-sm focus:outline-2 focus:outline-emerald-700"
        />
      </div>
      {galat && <p className="text-xs font-semibold text-red-600">{galat}</p>}
      <p className="text-xs text-emerald-700">{supabaseAktif ? "Foto diunggah ke server/Supabase Storage (bucket: gambar) dan URL-nya disimpan otomatis." : "Mode lokal: foto dikompres dan disimpan di browser ini saja."}</p>
    </div>
  );
}

export function Kolom({ label, children, wajib }) {
  return (
    <label className="block text-sm font-semibold text-emerald-900">
      {label} {wajib && <span className="text-red-600">*</span>}
      <div className="mt-1">{children}</div>
    </label>
  );
}

export const gayaInput = "w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 font-normal focus:outline-2 focus:outline-emerald-700";
