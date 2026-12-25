/**
 * Homepage content. Section components stay layout-only; copy and records live
 * here so the same blocks can be reordered or reused without editing markup.
 */

export const fieldNotes = [
  {
    image: "/assets/img/school-two-storey.jpg",
    visual: "/assets/img/hero-aceh.jpg",
    href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
    alt: "Bangunan pusat pelatihan di Aceh.",
    title: "Pusat Pelatihan Meunasah Manyang, Aceh",
    note: "Aceh Peace and Empowerment Center menjadi ruang belajar, pelatihan kerja, dan pemberdayaan komunitas.",
    meta: "Aceh · 24 September 2025",
    priority: true,
  },
  {
    image: "/assets/img/training-wood.jpg",
    visual: "/assets/img/school-two-storey.jpg",
    href: "/kabar/aceh-pemberdayaan-ekonomi/",
    alt: "Pelatihan pertukangan kayu di Aceh.",
    title: "Aceh, Pemberdayaan Ekonomi",
    note: "Peralatan usaha dan pelatihan keramik membantu warga membangun kembali penghidupan setelah bencana.",
    meta: "Aceh · 24 September 2025",
    priority: false,
  },
  {
    image: "/assets/img/hero-aceh.jpg",
    visual: "/assets/img/training-wood.jpg",
    href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
    alt: "Upacara bendera di depan bangunan yang rusak di Aceh.",
    title: "Posko Solidaritas untuk Aceh: Komitmen yang Terus Hidup",
    note: "Relawan mengumpulkan bantuan di sebuah gedung bekas showroom di Jakarta; dari posko itu logistik kemanusiaan bergerak ke penyintas.",
    meta: "Aceh · 24 September 2025",
    priority: false,
  },
];

export const newsLead = {
  href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
  kicker: "24 September 2025 · Penanganan Bencana Alam",
  title: "Posko Solidaritas untuk Aceh: Komitmen yang Terus Hidup",
  deck: "Relawan mengumpulkan bantuan di sebuah gedung bekas showroom di Jakarta. Dari posko itu logistik kemanusiaan bergerak ke penyintas Aceh.",
};

export const newsMore = [
  {
    href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
    title: "Pusat Pelatihan Meunasah Manyang, Aceh",
    date: "2025-09-24",
    dateLabel: "24 September 2025",
  },
  {
    href: "/kabar/aceh-pemberdayaan-ekonomi/",
    title: "Aceh, Pemberdayaan Ekonomi",
    date: "2025-09-24",
    dateLabel: "24 September 2025",
  },
];

export type Level = {
  /** Level code, L1–L5. */
  code: string;
  title: string;
  meta: string;
  role: string;
  body: string[];
  attribution?: string;
};

export const levels: Level[] = [
  {
    code: "L1",
    title: "Dukungan mitra",
    meta: "Program mitra · didukung yayasan",
    role: "Mitra memimpin",
    body: [
      "Program dimiliki dan dijalankan mitra — lembaga pemerintah, kampus, LSM, perusahaan, atau organisasi warga. Nurani Dunia menyumbang dana, bantuan teknis, fasilitasi, data, atau penugasan staf.",
      "Peran yayasan dinyatakan sebagai dukungan, bukan pelaksanaan. Hasil mitra tidak masuk ke angka dampak yayasan; halaman program menyebut mitra dan baris atribusinya.",
    ],
    attribution: "Dijalankan oleh mitra pelaksana · Didukung Nurani Dunia",
  },
  {
    code: "L2",
    title: "Advokasi",
    meta: "Mengubah keputusan, aturan & penerapannya",
    role: "Nurani Dunia memimpin",
    body: [
      "Yayasan membawa persoalan warga ke ruang publik dan proses kebijakan melalui riset, kampanye, serta dialog dengan pihak yang berwenang.",
      "Perhatian diarahkan pada perubahan keputusan, aturan, dan penerapannya. Advokasi saja tetap L2; L5 menuntut pendekatan lain yang digabungkan.",
    ],
  },
  {
    code: "L3",
    title: "Penyediaan layanan",
    meta: "Memenuhi kebutuhan & memperkuat layanan",
    role: "Nurani Dunia memimpin",
    body: [
      "Layanan dijalankan langsung bersama warga: pendidikan, kesehatan, akses air bersih, tanggap bencana, dan pendampingan harian.",
      "Level ini memenuhi kebutuhan nyata sekaligus memperkuat layanan dan kelompok yang sudah ada, bukan menggantikannya. Rencana serah terima wajib ada.",
    ],
  },
  {
    code: "L4",
    title: "Dukungan kewirausahaan",
    meta: "Membangun kapasitas & keberlanjutan usaha",
    role: "Nurani Dunia memimpin",
    body: [
      "Pendampingan membantu warga atau unit usaha mengembangkan produk, jasa, keterampilan, akses pasar, dan pengelolaan usaha.",
      "Kewirausahaan memperkuat kemandirian dan keberlanjutan program. Unit, model, tahap, dan manfaat yang kembali ke program harus dijelaskan; peran yayasan dilabeli pendukung atau pemilik.",
    ],
  },
  {
    code: "L5",
    title: "Solusi sistemik terpadu",
    meta: "Menggabungkan minimal dua dari L2–L4",
    role: "Memimpin bersama mitra",
    body: [
      "Advokasi, layanan, dan dukungan kewirausahaan dirancang sebagai satu intervensi yang saling menguatkan, bukan kumpulan kegiatan.",
      "Aturan, kapasitas, dan pembiayaan berubah bersamaan, lalu hasilnya diserahterimakan. Tanpa bukti perubahan sistem dan pemilik setelah program, ini bukan L5.",
    ],
  },
];

export type Theme = {
  code: string;
  name: string;
  href: string;
};

export const themes: Theme[] = [
  { code: "01", name: "Penanganan Bencana Alam", href: "/program/penanganan-bencana-alam/" },
  { code: "02", name: "Rekonsiliasi Konflik Sosial", href: "/program/penanganan-konflik-sosial/" },
  { code: "03", name: "Pendidikan & Dream School", href: "/program/pendidikan-dream-school/" },
  { code: "04", name: "Pemberdayaan Masyarakat", href: "/program/pemberdayaan-masyarakat/" },
  { code: "05", name: "Kesehatan & Akses Air Bersih", href: "/program/kesehatan-akses-air-bersih/" },
  { code: "06", name: "Membangun Komunitas", href: "/program/membangun-komunitas/" },
];

export const milestones = [
  {
    year: "1999",
    title: "Yayasan berdiri",
    body: "Imam Budidarmawan Prasodjo memulai bersama akademisi, wartawan, dan aktivis. Kampanye <em>Indonesia Menangis</em> membawa persoalan pengungsi ke ruang publik.",
  },
  {
    year: "2002",
    title: "Sekolah Perdamaian",
    body: "Di Maluku Utara, warga Muslim dan Kristen membangun satu sekolah bersama. Model yang sama berlanjut di Desa Matako, Poso.",
  },
  {
    year: "2004",
    title: "Respon Aceh",
    body: "Gempa dan tsunami menggerakkan posko solidaritas; bantuan darurat berlanjut menjadi rehabilitasi dan rekonstruksi.",
  },
  {
    year: "2011",
    title: "Jembatan gantung",
    body: "Bersama Toni Ruttimann, YND mendampingi pembangunan jembatan bagi desa yang terputus aksesnya.",
  },
];

export const figures = [
  { value: "24", label: "Sekolah dibangun atau direnovasi", type: "Kegiatan · s.d. 2025" },
  { value: "11", label: "Perpustakaan komunitas", type: "Kegiatan · s.d. 2025" },
  { value: "87", label: "Rumah permanen", type: "Kegiatan · s.d. 2025" },
  { value: "134", label: "Jembatan gantung", type: "Kegiatan · s.d. 9 Sep 2025" },
];

export const partners = [
  { file: "pwc.png", name: "PwC" },
  { file: "pln.png", name: "PLN" },
  { file: "pupuk.png", name: "Pupuk Indonesia" },
  { file: "samudera.png", name: "Samudera Indonesia" },
  { file: "taspen.jpg", name: "Taspen" },
  { file: "ptpn8.png", name: "PTPN VIII" },
  { file: "primacom.png", name: "Primacom" },
  { file: "propcon.png", name: "Propcon" },
  { file: "ppi.png", name: "Perusahaan Perdagangan Indonesia" },
  { file: "binamarga.png", name: "Bina Marga" },
  { file: "jabar.png", name: "Pemerintah Provinsi Jawa Barat" },
  { file: "purwakarta.png", name: "Pemerintah Kabupaten Purwakarta" },
];

export const partnerCategories = ["Pemerintah", "Korporasi", "Perguruan tinggi", "Lembaga", "Individu"];

export const publications = [
  {
    year: "2026",
    type: "Laporan",
    title: "Laporan Pertanggungjawaban",
    href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf",
    action: "Unduh PDF · 0,7 MB",
  },
  {
    year: "2025",
    type: "Buku",
    title: "Komunitas Proklamasi",
    href: null,
    action: "Buku · arsip menyusul",
  },
  {
    year: "2025",
    type: "Media",
    title: "Serial video & iklan layanan masyarakat",
    href: null,
    action: "Media · arsip menyusul",
  },
];

