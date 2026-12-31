import AdminEditor from "./AdminEditor.jsx";

const kolom = [
  { nama: "judul", label: "Nama Prestasi", placeholder: "Contoh: Juara 1 Tahfidz Nasional", wajib: true, lebar: "md:col-span-2" },
  { nama: "tahun", label: "Tahun", tipe: "number", placeholder: "2026", wajib: true },
  { nama: "tingkat", label: "Tingkat", placeholder: "Contoh: Nasional / Sumatera Barat", wajib: true },
  { nama: "foto", label: "Foto (opsional)", tipe: "foto", lebar: "md:col-span-2" },
];

export default function AdminPrestasi() {
  return (
    <AdminEditor
      bagian="prestasi"
      judul="Prestasi Santri"
      sub="Kelola daftar prestasi yang tampil di Beranda, Prestasi, dan Galeri."
      kolom={kolom}
      buatKosong={() => ({ judul: "", tahun: new Date().getFullYear(), tingkat: "", foto: "" })}
      judulItem={(p) => p.judul}
      metaItem={(p) => `Tingkat ${p.tingkat} · ${p.tahun}`}
    />
  );
}
