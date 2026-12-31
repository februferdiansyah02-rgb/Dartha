import AdminEditor from "./AdminEditor.jsx";

const kolom = [
  { nama: "tanggal", label: "Tanggal", placeholder: "Contoh: 12 Maret 2026", wajib: true },
  { nama: "judul", label: "Judul Berita", placeholder: "Judul berita atau pengumuman", wajib: true, lebar: "md:col-span-2" },
  { nama: "isi", label: "Isi Berita", tipe: "textarea", placeholder: "Tulis isi berita atau pengumuman...", wajib: true, lebar: "md:col-span-2" },
  { nama: "foto", label: "Foto (opsional)", tipe: "foto", lebar: "md:col-span-2" },
];

export default function AdminBerita() {
  return (
    <AdminEditor
      bagian="berita"
      judul="Berita & Pengumuman"
      sub="Tambah, ubah, atau hapus berita. Tampil di Beranda dan halaman Berita."
      kolom={kolom}
      buatKosong={() => ({
        tanggal: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
        judul: "", isi: "", foto: "",
      })}
      judulItem={(b) => b.judul}
      metaItem={(b) => `${b.tanggal}${b.isi ? ` · ${b.isi.slice(0, 80)}${b.isi.length > 80 ? "..." : ""}` : ""}`}
    />
  );
}
