/**
 * Site-wide search index: the same records the static mockup shipped inside
 * the search dialog, kept as data so the dialog stays a single component.
 */
export type SearchItem = {
  query: string;
  href: string;
  label: string;
  kind: string;
};

export const searchItems: SearchItem[] = [
  { query: "Beranda Yayasan, program, wilayah, kabar, dukungan", href: "/", label: "Beranda", kind: "Halaman" },
  { query: "Tentang Nurani Dunia Latar, prinsip, dan halaman yayasan", href: "/tentang/", label: "Tentang Nurani Dunia", kind: "Halaman" },
  { query: "Visi & misi Arah perubahan, enam misi, lima nilai, prinsip partisipasi", href: "/tentang/visi-misi/", label: "Visi & misi", kind: "Halaman" },
  { query: "Sejarah 1999, Indonesia Menangis, Aceh, Poso, jembatan", href: "/tentang/sejarah/", label: "Sejarah", kind: "Halaman" },
  { query: "Tata kelola Pembina, pengawas, pengurus, pelaksana", href: "/tentang/tata-kelola/", label: "Tata kelola", kind: "Halaman" },
  { query: "Kontak Kantor, telepon, surel, rekening", href: "/tentang/kontak/", label: "Kontak", kind: "Halaman" },
  { query: "Program Enam kategori, program dari arsip WordPress, dan lensa tipe serta sifat", href: "/program/", label: "Program", kind: "Halaman" },
  { query: "Arsip program Semua post terbit, filter level tema mitra tahun wilayah", href: "/arsip-program/", label: "Arsip program", kind: "Halaman" },
  { query: "Lima level keterlibatan L1 dukungan mitra sampai L5 solusi sistemik terpadu", href: "/#program", label: "Lima level keterlibatan", kind: "Bagian" },
  { query: "Penanganan Bencana Alam Bantuan darurat, rehabilitasi, dan rekonstruksi partisipatif", href: "/program/penanganan-bencana-alam/", label: "Penanganan Bencana Alam", kind: "Halaman" },
  { query: "Rekonsiliasi Konflik Sosial Sekolah Perdamaian dan program lintas kelompok", href: "/program/penanganan-konflik-sosial/", label: "Rekonsiliasi Konflik Sosial", kind: "Halaman" },
  { query: "Pendidikan & Dream School Sekolah, perpustakaan, dan beasiswa", href: "/program/pendidikan-dream-school/", label: "Pendidikan & Dream School", kind: "Halaman" },
  { query: "Pemberdayaan Masyarakat Usaha warga, keterampilan kerja, dan pangan", href: "/program/pemberdayaan-masyarakat/", label: "Pemberdayaan Masyarakat", kind: "Halaman" },
  { query: "Kesehatan & Akses Air Bersih Jaringan air bersih dan fasilitas kesehatan", href: "/program/kesehatan-akses-air-bersih/", label: "Kesehatan & Akses Air Bersih", kind: "Halaman" },
  { query: "Membangun Komunitas Komunitas Proklamasi, Kampung Ilmu, dan Serayu Network", href: "/program/membangun-komunitas/", label: "Membangun Komunitas", kind: "Halaman" },
  { query: "Posko Solidaritas untuk Aceh Program bantuan darurat untuk penyintas Aceh", href: "/program/penanganan-bencana-alam/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/", label: "Posko Solidaritas untuk Aceh", kind: "Halaman" },
  { query: "Pusat Pelatihan Meunasah Manyang Pusat pelatihan dan pemberdayaan di Aceh", href: "/program/pendidikan-dream-school/pusat-pelatihan-meunasah-manyang-aceh/", label: "Pusat Pelatihan Meunasah Manyang", kind: "Halaman" },
  { query: "Aceh, Pemberdayaan Ekonomi Fasilitas usaha, keramik, dan bengkel rumah kayu", href: "/program/pemberdayaan-masyarakat/aceh-pemberdayaan-ekonomi/", label: "Aceh, Pemberdayaan Ekonomi", kind: "Halaman" },
  { query: "Matriks keterlibatan Alat klasifikasi 3 × 3 yang dipakai di seluruh situs", href: "/program/#matriks", label: "Matriks keterlibatan", kind: "Bagian" },
  { query: "Wilayah kerja Empat kelompok wilayah, 33 tempat yang tercatat", href: "/wilayah/", label: "Wilayah kerja", kind: "Halaman" },
  { query: "Banda Aceh Tempat: program dan cerita di Aceh", href: "/wilayah/banda-aceh/", label: "Banda Aceh", kind: "Halaman" },
  { query: "Laporan & publikasi Angka berlabel, laporan pertanggungjawaban, buku, media", href: "/laporan/", label: "Laporan & publikasi", kind: "Halaman" },
  { query: "Kabar Catatan terbaru dari program dan komunitas", href: "/kabar/", label: "Kabar", kind: "Halaman" },
  { query: "Posko Solidaritas untuk Aceh Relawan mengumpulkan bantuan di Jakarta untuk penyintas Aceh", href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/", label: "Posko Solidaritas untuk Aceh", kind: "Halaman" },
  { query: "Pusat Pelatihan Meunasah Manyang Ruang belajar, pelatihan kerja, dan pemberdayaan di Aceh", href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/", label: "Pusat Pelatihan Meunasah Manyang", kind: "Halaman" },
  { query: "Aceh, Pemberdayaan Ekonomi Fasilitas usaha, keramik, dan bengkel rumah kayu", href: "/kabar/aceh-pemberdayaan-ekonomi/", label: "Aceh, Pemberdayaan Ekonomi", kind: "Halaman" },
  { query: "Mitra Lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, mitra luar negeri", href: "/mitra/", label: "Mitra", kind: "Halaman" },
  { query: "Dukung Rekening resmi, langkah konfirmasi, cara lain membantu", href: "/dukung/", label: "Dukung", kind: "Halaman" },
];
