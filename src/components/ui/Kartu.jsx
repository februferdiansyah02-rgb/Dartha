import { Trophy, BookOpen, Image } from "lucide-react";
import { Card } from "./index.jsx";

export function KartuProgram({ data }) {
  return (
    <Card>
      <BookOpen className="text-emerald-600" />
      <p className="mt-3 text-sm font-semibold text-amber-700">{data.kategori}</p>
      <h3 className="text-lg font-bold">{data.judul}</h3>
      <p className="mt-2 text-emerald-800">{data.isi}</p>
      {data.kitab && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {data.kitab.map((k) => (
            <li key={k} className="rounded-full bg-emerald-100 px-3 py-1 text-sm">{k}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function KartuPrestasi({ data }) {
  return (
    <Card className="flex gap-4">
      <Trophy className="shrink-0 text-amber-500" />
      <div>
        <h3 className="font-bold">{data.judul}</h3>
        <p className="text-sm text-emerald-700">Tingkat {data.tingkat} · {data.tahun}</p>
      </div>
    </Card>
  );
}

export function KartuBerita({ data }) {
  return (
    <Card className="overflow-hidden p-0">
      {data.foto && <Foto src={data.foto} alt={data.judul} className="h-44" />}
      <div className="p-6">
        <p className="text-sm text-amber-700">{data.tanggal}</p>
        <h3 className="mt-1 text-lg font-bold">{data.judul}</h3>
        <p className="mt-2 text-emerald-800">{data.isi}</p>
      </div>
    </Card>
  );
}

export function Foto({ src, alt, className = "" }) {
  return src ? (
    <img src={src} alt={alt} className={`w-full object-cover ${className}`} />
  ) : (
    <div role="img" aria-label={alt} className={`pola flex w-full items-center justify-center text-emerald-200 ${className}`}>
      <Image size={40} />
    </div>
  );
}
