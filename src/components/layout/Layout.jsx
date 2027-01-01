import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Loader from "../ui/Loader.jsx";
import PopupPenerimaan from "../ui/PopupPenerimaan.jsx";
import { useKonten } from "../../data/konten.jsx";

export default function Layout() {
  const { konten } = useKonten();
  const profil = konten.profil;
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Loader />
      <Navbar />
      <main key={pathname} className="page-masuk flex-1"><Outlet /></main>
      <Footer />
      <PopupPenerimaan />
      <a
        href={`https://wa.me/${profil.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp"
        className="fixed bottom-5 right-5 z-40 rounded-full bg-green-500 p-4 text-white shadow-xl transition hover:scale-110 hover:bg-green-600"
      >
        <MessageCircle />
      </a>
    </div>
  );
}
