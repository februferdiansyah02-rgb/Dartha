import { Trophy, BookOpen, Image } from "lucide-react";
import { Card } from "./index.jsx";

export function KartuProgram({ data }) {
  const isi = (
    <>
      <p className="text-sm font-semibold text-amber-700">{data.kategori}</p>
      <h3 className="mt-1 text-lg font-bold">{data.judul}</h3>
      <p className="mt-2 text-emerald-800">{data.isi}</p>
      {data.kitab && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {data.kitab.map((k) => (
            <li key={k} className="rounded-full bg-emerald-100 px-3 py-1 text-sm">{k}</li>
          ))}
        </ul>
      )}
    </>
  );
  if (data.foto) {
    return (
      <Card className="overflow-hidden p-0">
        <Foto src={data.foto} alt={data.judul} className="h-44" />
        <div className="p-6">{isi}</div>
      </Card>
    );
  }
  return (
    <Card>
      <BookOpen className="text-emerald-600" />
      <div className="mt-3">{isi}</div>
    </Card>
  );
}

export function KartuPrestasi({ data }) {
  const isi = (
    <>
      <h3 className="font-bold">{data.judul}</h3>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-emerald-700">
        <Trophy size={14} className="shrink-0 text-amber-500" />
        Tingkat {data.tingkat} · {data.tahun}
      </p>
    </>
  );
  if (data.foto) {
    return (
      <Card className="overflow-hidden p-0">
        {/* Kartu mengikuti ukuran asli foto (tanpa dipotong); portrait ekstrem dibatasi 320px agar kartu tidak raksasa */}
        <img src={data.foto} alt={data.judul} className="mx-auto block max-h-80 w-auto max-w-full" />
        <div className="p-6">{isi}</div>
      </Card>
    );
  }
  return (
    <Card className="flex gap-4">
      <Trophy className="shrink-0 text-amber-500" />
      <div>{isi}</div>
    </Card>
  );
}

export function KartuBerita({ data }) {
  return (
    <Card className="overflow-hidden p-0">
      {data.foto ? (
        // Tinggi kartu mengikuti foto aslinya (tanpa dipotong), portrait ekstrem dibatasi 320px
        <img src={data.foto} alt={data.judul} className="mx-auto block max-h-80 w-auto max-w-full" />
      ) : (
        <Foto src="" alt={data.judul} className="h-44" />
      )}
      <div className="p-6">
        <p className="text-sm text-amber-700">{data.tanggal}</p>
        <h3 className="mt-1 text-lg font-bold">{data.judul}</h3>
        <p className="mt-2 text-emerald-800">{data.isi}</p>
      </div>
    </Card>
  );
}

export function Foto({ src, alt, className = "" }) {
  // Default object-cover (penuh, bisa memotong tepi). Pemanggil boleh minta
  // object-contain lewat className agar seluruh gambar terlihat tanpa terpotong.
  const sudahAdaFit = /object-(contain|cover|fill|none|scale-down)/.test(className);
  return src ? (
    <img src={src} alt={alt} className={`w-full ${sudahAdaFit ? "" : "object-cover"} ${className}`} />
  ) : (
    <div role="img" aria-label={alt} className={`pola flex w-full items-center justify-center text-emerald-200 ${className}`}>
      <Image size={40} />
    </div>
  );
}
