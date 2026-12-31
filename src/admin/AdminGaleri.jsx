import AdminEditor from "./AdminEditor.jsx";

const kolom = [
  { nama: "judul", label: "Judul Foto", placeholder: "Contoh: Kegiatan Kajian Al-Qur'an", wajib: true, lebar: "md:col-span-2" },
  { nama: "foto", label: "Foto", tipe: "foto", wajib: true, lebar: "md:col-span-2" },
];

export default function AdminGaleri() {
  return (
    <AdminEditor
      bagian="galeri"
      judul="Galeri Kegiatan"
      sub="Kelola foto kegiatan yang tampil di halaman Galeri."
      kolom={kolom}
      buatKosong={() => ({ judul: "", foto: "" })}
      judulItem={(g) => g.judul}
      metaItem={() => "Foto kegiatan"}
    />
  );
}
