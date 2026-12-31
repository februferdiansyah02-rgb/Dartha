import { useKonten } from "../../data/konten.jsx";

export default function FormWhatsApp({ judul, kolom, tombol }) {
  const { konten } = useKonten();
  const kirim = (e) => {
    e.preventDefault();
    const isi = [...new FormData(e.currentTarget)].map(([k, v]) => `${k}: ${v}`).join("\n");
    window.open(`https://wa.me/${konten.profil.whatsapp}?text=${encodeURIComponent(`${judul}\n\n${isi}`)}`, "_blank", "noopener");
  };
  const gaya = "mt-1 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 focus:outline-2 focus:outline-emerald-600";

  return (
    <form onSubmit={kirim} className="space-y-4">
      {kolom.map(({ nama, tipe = "text", pilihan }) => (
        <label key={nama} className="block font-medium">
          {nama}
          {pilihan ? (
            <select name={nama} required className={gaya}>
              {pilihan.map((p) => <option key={p}>{p}</option>)}
            </select>
          ) : tipe === "textarea" ? (
            <textarea name={nama} rows={4} required className={gaya} />
          ) : (
            <input name={nama} type={tipe} required className={gaya} />
          )}
        </label>
      ))}
      <button className="w-full rounded-lg bg-emerald-700 py-3 font-bold text-white hover:bg-emerald-800">{tombol}</button>
    </form>
  );
}
