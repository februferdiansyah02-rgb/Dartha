import AdminEditor from "./AdminEditor.jsx";

const kolom = [
  { nama: "kategori", label: "Kategori", placeholder: "Contoh: Ilmu Agama", wajib: true },
  { nama: "judul", label: "Nama Program", placeholder: "Contoh: Tahfidz Al-Qur'an", wajib: true, lebar: "md:col-span-2" },
  { nama: "isi", label: "Isi Program", tipe: "textarea", placeholder: "Tulis isi program...", wajib: true, lebar: "md:col-span-2" },
  { nama: "foto", label: "Foto (opsional)", tipe: "foto", lebar: "md:col-span-2" },
];

export default function AdminProgram() {
  return (
    <AdminEditor
      bagian="program"
      judul="Program"
      sub="Tambah, ubah, atau hapus program yang tampil di Beranda dan halaman Program."
      kolom={kolom}
      buatKosong={() => ({
        kategori: "Ilmu Agama",
        judul: "",
        isi: "",
        foto: "",
      })}
      judulItem={(p) => p.judul}
      metaItem={(p) => `Kategori ${p.kategori}`}
    />
  );
}
