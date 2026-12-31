import { useEffect, useState } from "react";
import { useKonten } from "../../data/konten.jsx";

export default function Loader() {
  const { konten } = useKonten();
  const [keluar, setKeluar] = useState(false);
  const [hapus, setHapus] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setKeluar(true), 1800);
    const t2 = setTimeout(() => setHapus(true), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (hapus) return null;
  return (
    <div className={`loader ${keluar ? "keluar" : ""}`} role="status" aria-label="Memuat">
      <div className="relative flex items-center justify-center" style={{ width: 170, height: 170 }}>
        <div className="loader-ring a" />
        <div className="loader-ring b" />
        <img src={konten.profil.logo} alt="Logo Darut Thalib" className="loader-logo relative z-10" />
      </div>
      <p dir="rtl" lang="ar" className="mt-7 font-display text-3xl text-amber-300">دار الطالب</p>
      <p className="mt-1 text-sm font-semibold tracking-[0.25em] text-emerald-100 uppercase">Pondok Pesantren Darut Thalib</p>
      <div className="loader-bar"><span /></div>
    </div>
  );
}
