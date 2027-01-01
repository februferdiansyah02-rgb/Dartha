import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";

const KUNCI = "darut-thalib:popup-ppdb:v1";
const FOTO_PPDB = "/berita/penerimaan-santri-baru.jpeg";

// Popup ala iklan: muncul sekali per sesi saat web pertama dibuka,
// bisa ditutup dengan tombol X, tombol "Nanti Saja", klik luar, atau tombol Escape.
export default function PopupPenerimaan() {
  const [buka, setBuka] = useState(false);
  const { pathname } = useLocation();

  const tutup = () => {
    setBuka(false);
    try { sessionStorage.setItem(KUNCI, "1"); } catch {}
  };

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/pendaftaran")) return;
    let sudah = false;
    try { sudah = Boolean(sessionStorage.getItem(KUNCI)); } catch {}
    if (sudah) return;
    const t = setTimeout(() => setBuka(true), 800);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!buka) return;
    const tekan = (e) => { if (e.key === "Escape") tutup(); };
    document.addEventListener("keydown", tekan);
    const lama = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tekan);
      document.body.style.overflow = lama;
    };
  }, [buka]);

  if (!buka) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Penerimaan Santri Baru">
      <button type="button" aria-label="Tutup" onClick={tutup} className="absolute inset-0 cursor-default bg-emerald-950/70 backdrop-blur-sm" />
      <div className="popup-masuk relative max-h-[92vh] w-full max-w-sm overflow-y-auto rounded-3xl border border-emerald-100 bg-white shadow-2xl">
        <button
          type="button" onClick={tutup} aria-label="Tutup"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2 text-emerald-900 shadow-lg transition hover:rotate-90 hover:bg-amber-300"
        >
          <X size={18} />
        </button>
        <img
          src={FOTO_PPDB} alt="Penerimaan Santri Baru Pondok Pesantren Darut Thalib"
          className="mx-auto block max-h-[74vh] w-auto max-w-full rounded-t-3xl"
        />
        <div className="p-4">
          <Link
            to="/pendaftaran" onClick={tutup}
            className="block rounded-xl bg-amber-400 px-6 py-3 text-center font-bold text-emerald-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}
