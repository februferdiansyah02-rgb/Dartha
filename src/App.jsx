import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Beranda from "./pages/Beranda.jsx";
import Tentang from "./pages/Tentang.jsx";
import Pimpinan from "./pages/Pimpinan.jsx";
import Program from "./pages/Program.jsx";
import Prestasi from "./pages/Prestasi.jsx";
import Berita from "./pages/Berita.jsx";
import Galeri from "./pages/Galeri.jsx";
import Pendaftaran from "./pages/Pendaftaran.jsx";
import Kontak from "./pages/Kontak.jsx";
import NotFound from "./pages/NotFound.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminLayout from "./admin/AdminLayout.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdminBerita from "./admin/AdminBerita.jsx";
import AdminPrestasi from "./admin/AdminPrestasi.jsx";
import AdminGaleri from "./admin/AdminGaleri.jsx";
import AdminProgram from "./admin/AdminProgram.jsx";
import AdminProfil from "./admin/AdminProfil.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="berita" element={<AdminBerita />} />
        <Route path="prestasi" element={<AdminPrestasi />} />
        <Route path="galeri" element={<AdminGaleri />} />
        <Route path="program" element={<AdminProgram />} />
        <Route path="profil" element={<AdminProfil />} />
      </Route>
      <Route element={<Layout />}>
        <Route index element={<Beranda />} />
        <Route path="tentang" element={<Tentang />} />
        <Route path="pimpinan" element={<Pimpinan />} />
        <Route path="program" element={<Program />} />
        <Route path="prestasi" element={<Prestasi />} />
        <Route path="berita" element={<Berita />} />
        <Route path="galeri" element={<Galeri />} />
        <Route path="pendaftaran" element={<Pendaftaran />} />
        <Route path="kontak" element={<Kontak />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
