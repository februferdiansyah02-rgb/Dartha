import { Link } from "react-router-dom";
import { PageHeader, Section } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader judul="Halaman Tidak Ditemukan" />
      <Section><p className="text-center"><Link to="/" className="font-bold underline">Kembali ke Beranda</Link></p></Section>
    </>
  );
}
