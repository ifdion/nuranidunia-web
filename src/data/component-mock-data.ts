/**
 * Frozen fixtures for the /components showcase.
 *
 * Nothing here imports page content modules. The showcase demos render against
 * these records so editorial changes to programmes, places, partners, or the
 * homepage do not alter the component previews.
 */
import type { Bank, CardItem, ContactGridContent, LinkItem } from "../lib/types";
import type { Category, Post } from "./programs";
import type { ArchiveRow, ArchiveVocabulary } from "./program-archive";
import type { HomeCopy } from "./home-i18n";
import type { ProgramMatrixCopy, ProgramModelCopy } from "./i18n/program-model";

export const categories: Category[] = [
  {
    slug: "contoh-bencana",
    name: "Contoh: Bencana Alam",
    code: "2A",
    description: "Kategori contoh untuk pratinjau komponen.",
  },
  {
    slug: "contoh-pendidikan",
    name: "Contoh: Pendidikan",
    code: "2B",
    description: "Kategori contoh kedua untuk pratinjau komponen.",
  },
];

export const categoryBySlug: Record<string, Category> = Object.fromEntries(
  categories.map((category) => [category.slug, category]),
);

export const posts: Post[] = [
  {
    id: 9001,
    slug: "contoh-posko-solidaritas",
    title: "Contoh: Posko Solidaritas",
    date: "24 September 2025",
    iso: "2025-09-24",
    place: "Banda Aceh",
    category: "contoh-bencana",
    categories: [1],
    excerpt: "Contoh ringkasan rekaman program untuk pratinjau komponen.",
    paragraphs: [
      "Paragraf contoh pertama untuk badan artikel program.",
      "Paragraf contoh kedua yang menjelaskan kegiatan secara ringkas.",
    ],
    image: "hero-aceh.jpg",
    alt: "Contoh foto kegiatan program di Aceh.",
  },
  {
    id: 9002,
    slug: "contoh-respons-bencana",
    title: "Contoh: Respons Bencana",
    date: "23 September 2025",
    iso: "2025-09-23",
    place: "Indonesia",
    category: "contoh-bencana",
    categories: [1],
    excerpt: "Contoh rekaman program tingkat nasional.",
    paragraphs: ["Paragraf contoh untuk rekaman program tingkat nasional."],
    image: "aid-convoy.jpg",
    alt: "Contoh foto logistik bantuan.",
  },
  {
    id: 9003,
    slug: "contoh-sekolah-perdamaian",
    title: "Contoh: Sekolah Perdamaian",
    date: "22 September 2025",
    iso: "2025-09-22",
    place: "Kota Contoh",
    category: "contoh-pendidikan",
    categories: [2],
    excerpt: "Contoh rekaman program pendidikan.",
    paragraphs: [
      "Paragraf contoh pertama untuk program pendidikan.",
      "Paragraf contoh kedua untuk program pendidikan.",
    ],
    image: "school-two-storey.jpg",
    alt: "Contoh foto bangunan sekolah.",
  },
  {
    id: 9004,
    slug: "contoh-pelatihan-warga",
    title: "Contoh: Pelatihan Warga",
    date: "21 September 2025",
    iso: "2025-09-21",
    place: "Jakarta",
    category: "contoh-pendidikan",
    categories: [2],
    excerpt: "Contoh rekaman pelatihan warga.",
    paragraphs: ["Paragraf contoh untuk pelatihan warga."],
    image: "training-wood.jpg",
    alt: "Contoh foto pelatihan warga.",
  },
];

export function postsIn(slug: string): Post[] {
  return posts.filter((post) => post.category === slug);
}

export function otherPrograms(post: Post, limit = 2): Post[] {
  return postsIn(post.category)
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, limit);
}

export function postUrl(post: Post, fromCategory?: string): string {
  if (!fromCategory || post.category === fromCategory) {
    return `/program/${post.category}/${post.slug}/`;
  }
  return `/program/${fromCategory}/`;
}

export const subPrograms: Record<string, CardItem[]> = {
  "contoh-bencana": [
    { title: "Respons darurat", body: "Contoh sub-program untuk kebutuhan hari pertama." },
    { title: "Rehabilitasi", body: "Contoh sub-program perbaikan fasilitas warga." },
  ],
  "contoh-pendidikan": [
    { title: "Ruang kelas", body: "Contoh sub-program ruang belajar." },
    { title: "Perpustakaan", body: "Contoh sub-program ruang baca." },
  ],
};

export const categoryPages: Record<string, { streams: { title: string; body: string }[] }> = {
  "contoh-bencana": {
    streams: [
      { title: "Pra-bencana", body: "Contoh kesiapsiagaan warga." },
      { title: "Respon darurat", body: "Contoh logistik dan kebutuhan dasar." },
      { title: "Rehabilitasi", body: "Contoh pembangunan kembali bersama warga." },
    ],
  },
  "contoh-pendidikan": {
    streams: [
      { title: "Ruang belajar", body: "Contoh ruang kelas yang aman." },
      { title: "Perpustakaan", body: "Contoh koleksi bacaan warga." },
    ],
  },
};

export const figures = [
  { value: "24", label: "Sekolah", type: "Contoh kegiatan 1999–2025" },
  { value: "11", label: "Perpustakaan komunitas", type: "Contoh kegiatan 1999–2025" },
  { value: "87", label: "Rumah permanen", type: "Contoh kegiatan 1999–2025" },
  { value: "134", label: "Jembatan gantung", type: "Contoh kegiatan 1999–2025" },
];

export const publications = [
  {
    year: "2025",
    type: "Laporan tahunan",
    title: "Contoh: Laporan Tahunan 2025",
    href: "/assets/documents/contoh-laporan-2025.pdf",
    action: "Unduh dokumen",
  },
  {
    year: "2024",
    type: "Laporan tahunan",
    title: "Contoh: Laporan Tahunan 2024",
    href: null,
    action: "Arsip",
  },
  {
    year: "2023",
    type: "Buku",
    title: "Contoh: Catatan Lapangan 2023",
    href: "/assets/documents/contoh-catatan-2023.pdf",
    action: "Unduh dokumen",
  },
];

export const partners = [
  { file: "binamarga.png", name: "Mitra Contoh 1" },
  { file: "jabar.png", name: "Mitra Contoh 2" },
  { file: "purwakarta.png", name: "Mitra Contoh 3" },
  { file: "pwc.png", name: "Mitra Contoh 4" },
  { file: "pln.png", name: "Mitra Contoh 5" },
  { file: "pupuk.png", name: "Mitra Contoh 6" },
  { file: "samudera.png", name: "Mitra Contoh 7" },
  { file: "taspen.jpg", name: "Mitra Contoh 8" },
  { file: "ptpn8.png", name: "Mitra Contoh 9" },
  { file: "primacom.png", name: "Mitra Contoh 10" },
  { file: "propcon.png", name: "Mitra Contoh 11" },
  { file: "ppi.png", name: "Mitra Contoh 12" },
];

export const governmentPartners = partners.slice(0, 3);
export const businessPartners = partners.slice(3, 8);
export const universityPartners = [
  { name: "Contoh Universitas 1" },
  { name: "Contoh Universitas 2" },
];
export const ngoPartners = partners.slice(8, 10);
export const internationalPartners = [
  { file: "ngosource.png", name: "Mitra Contoh Internasional 1" },
  { name: "Mitra Contoh Internasional 2" },
];

export const banks: Bank[] = [
  {
    name: "Bank Contoh Utama",
    rupiah: "000-00-0000-0001",
    dolar: "000-00-0000-0002",
    swift: "CONTOHID",
    holder: "Yayasan Contoh",
  },
  {
    name: "Bank Contoh Kedua",
    rupiah: "000-00-0000-0003",
    dolar: "000-00-0000-0004",
    swift: "CONTOH2ID",
    holder: "Yayasan Contoh",
  },
];

export const transferSteps = [
  { title: "Pilih rekening", body: "Contoh langkah pertama transfer." },
  { title: "Transfer", body: "Contoh langkah kedua dari aplikasi pembayaran." },
  { title: "Simpan bukti", body: "Contoh langkah ketiga menyimpan bukti." },
  {
    title: "Konfirmasi",
    body: 'Contoh langkah keempat melalui <a href="https://example.org/">kanal konfirmasi</a>.',
  },
];

export const contactDetails: ContactGridContent["details"] = {
  title: "Detail kontak (contoh)",
  items: [
    { term: "Kantor", detail: "Alamat kantor contoh<br><a href=\"https://example.org/\">Buka peta ↗</a>" },
    { term: "Telepon", detail: '<a href="tel:+6200000000">000-0000</a>' },
    { term: "Surel", detail: '<a href="mailto:contoh@example.org">contoh@example.org</a>' },
  ],
  note: "Catatan keamanan contoh untuk pratinjau komponen.",
};

export const contactForm: ContactGridContent["form"] = {
  title: "Kirim pesan (contoh)",
  intro: "Formulir contoh untuk pratinjau komponen.",
  recipient: "contoh@example.org",
  labels: { name: "Nama", email: "Surel", topic: "Topik", message: "Pesan" },
  topics: ["Pertanyaan umum", "Program", "Kemitraan"],
  messageHint: "Sertakan konteks contoh yang membantu.",
  consentLabel: "Saya memahami bahwa pesan ini contoh untuk pratinjau.",
  submitLabel: "Kirim pesan",
  note: "Catatan formulir contoh untuk pratinjau komponen.",
};

export const placeCoords: Record<string, { x: number; y: number }> = {
  "Banda Aceh": { x: 39.3, y: 40.3 },
  Jakarta: { x: 274.5, y: 296.2 },
  "Kota Contoh": { x: 300, y: 305 },
};

export const places = ["Banda Aceh", "Jakarta", "Kota Contoh"];

export const placePages: Record<string, string> = {
  "Banda Aceh": "/wilayah/banda-aceh/",
  Jakarta: "/wilayah/jakarta/",
  "Kota Contoh": "/wilayah/kota-contoh/",
};

export const placeRegion: Record<string, string> = {
  "Banda Aceh": "Sumatra & Kalimantan",
  Jakarta: "Jawa",
  "Kota Contoh": "Jawa",
  Indonesia: "Nasional",
};

export const placePageList = [
  {
    name: "Banda Aceh",
    slug: "banda-aceh",
    mapContent: [
      "Contoh paragraf pertama untuk halaman tempat.",
      "Contoh paragraf kedua untuk halaman tempat.",
    ] as [string, string],
  },
  {
    name: "Jakarta",
    slug: "jakarta",
    mapContent: [
      "Contoh paragraf pertama untuk halaman tempat kedua.",
      "Contoh paragraf kedua untuk halaman tempat kedua.",
    ] as [string, string],
  },
];

export function mapPlacesContent(
  _locale: string,
  items: { name: string; href?: string }[],
): string {
  return `<p>Contoh ringkasan ${items.length} tempat.</p><ul>${items
    .map((item) => `<li>${item.name}</li>`)
    .join("")}</ul>`;
}

export function mapPlaceContent(_locale: string, paragraphs: [string, string]): string {
  return paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

export function mapLocationContent(
  _locale: string,
  data: { name: string; href?: string; national?: boolean; program?: boolean },
): string {
  return `<p>Contoh ringkasan lokasi program: ${data.name}.</p>`;
}

export const archiveRows: ArchiveRow[] = posts.map((post, index) => ({
  post,
  href: `/program/${post.category}/${post.slug}/`,
  level: ["L3", "L3", "L2", "L2"][index] ?? "L3",
  partner: ["Mitra lokal", "Mitra lokal", "Koalisi masyarakat", "Pengelola unit"][index] ?? "Mitra lokal",
  year: post.iso.slice(0, 4),
  region: placeRegion[post.place] ?? "Jawa",
  categorySlug: post.category,
  categoryName: categoryBySlug[post.category].name,
}));

const mockLevels = [
  {
    code: "L1",
    title: "Dukungan mitra",
    meta: "Contoh level 1",
    role: "Mitra memimpin",
    body: ["Contoh paragraf level 1."],
  },
  {
    code: "L2",
    title: "Advokasi",
    meta: "Contoh level 2",
    role: "Nurani Dunia memimpin",
    body: ["Contoh paragraf level 2."],
  },
  {
    code: "L3",
    title: "Penyediaan layanan",
    meta: "Contoh level 3",
    role: "Nurani Dunia memimpin",
    body: ["Contoh paragraf level 3."],
  },
];

export const archiveVocabulary: ArchiveVocabulary = {
  levels: mockLevels,
  categories,
  partners: ["Mitra lokal", "Koalisi masyarakat", "Pengelola unit"],
  years: ["2025", "2024", "Sebelum 2023"],
  regions: [
    { name: "Sumatra & Kalimantan", places: ["Banda Aceh"] },
    { name: "Jawa", places: ["Jakarta", "Kota Contoh"] },
  ],
  places: ["Banda Aceh", "Jakarta", "Kota Contoh", "Indonesia"],
  total: archiveRows.length,
};

export function linkDocuments(
  items: { year: string; type: string; title: string; href: string | null; action: string }[],
): LinkItem[] {
  return items.map(({ year, type, title, href, action }) => ({
    title,
    subTitle: year,
    body: type,
    file: href ?? undefined,
    action,
  }));
}

export function linkPages(
  items: { href: string; title: string; description: string }[],
): LinkItem[] {
  return items.map(({ href, title, description }) => ({
    title,
    href,
    body: description,
  }));
}

const mockFieldNotes = [
  {
    image: "/assets/img/school-two-storey.jpg",
    visual: "/assets/img/hero-aceh.jpg",
    href: "/kabar/contoh-catatan-1/",
    alt: "Contoh foto catatan lapangan 1.",
    title: "Contoh Catatan Lapangan 1",
    note: "Ringkasan contoh untuk kartu catatan lapangan pertama.",
    meta: "Kota Contoh · 24 September 2025",
    priority: true,
  },
  {
    image: "/assets/img/training-wood.jpg",
    visual: "/assets/img/school-two-storey.jpg",
    href: "/kabar/contoh-catatan-2/",
    alt: "Contoh foto catatan lapangan 2.",
    title: "Contoh Catatan Lapangan 2",
    note: "Ringkasan contoh untuk kartu catatan lapangan kedua.",
    meta: "Kota Contoh · 23 September 2025",
    priority: false,
  },
  {
    image: "/assets/img/hero-aceh.jpg",
    visual: "/assets/img/training-wood.jpg",
    href: "/kabar/contoh-catatan-3/",
    alt: "Contoh foto catatan lapangan 3.",
    title: "Contoh Catatan Lapangan 3",
    note: "Ringkasan contoh untuk kartu catatan lapangan ketiga.",
    meta: "Kota Contoh · 22 September 2025",
    priority: false,
  },
];

export const mockHomeCopy: HomeCopy = {
  htmlLang: "id",
  title: "Contoh Beranda — Yayasan Nurani Dunia",
  description: "Data contoh untuk pratinjau komponen beranda.",
  skip: "Langsung ke isi",
  nav: {
    links: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang Kami", dropdown: true },
      { href: "/program/", label: "Program", dropdown: true },
      { href: "/kabar/", label: "Kabar" },
      { href: "/mitra/", label: "Mitra" },
    ],
    brandAria: "Yayasan Nurani Dunia — beranda",
    menuLabel: "Menu",
    menuCloseLabel: "Tutup",
    navAria: "Navigasi utama",
    searchAria: "Cari di situs",
    donate: "Dukung Kami",
  },
  language: {
    aria: "Pilih bahasa",
    availableTitle: "Pilih bahasa",
  },
  search: {
    title: "Cari di situs",
    close: "Tutup",
    placeholder: "Cari program, tempat, laporan…",
    inputAria: "Kata pencarian",
    empty: "Tidak ada hasil contoh.",
    foot: "Esc untuk menutup · Enter membuka hasil pertama",
    items: [
      { query: "Contoh program", href: "/program/", label: "Program contoh", kind: "Halaman" },
      { query: "Contoh kabar", href: "/kabar/", label: "Kabar contoh", kind: "Halaman" },
    ],
  },
  hero: {
    title: "People to people aid",
    deck: "<strong>Yayasan Nurani Dunia</strong> adalah contoh teks pengantar beranda untuk pratinjau komponen.",
    primaryCta: "Telusuri Program",
    secondaryCta: "Kabar terbaru",
    notesAria: "Catatan dari lapangan",
    fieldNotePill: "Catatan lapangan",
    slidePosition: "{n} dari {total}",
    openNote: "Buka {title}",
    dotAria: "Catatan {n}: {title}",
    dotsAria: "Pilih catatan",
    prevAria: "Catatan sebelumnya",
    nextAria: "Catatan berikutnya",
    pauseAuto: "Jeda putar otomatis",
    playAuto: "Mulai putar otomatis",
    fieldNotes: mockFieldNotes,
  },
  news: {
    title: "Kabar",
    allCta: "Lihat Semua Kabar",
    pill: "Catatan lapangan",
    leadImageAlt: "Contoh foto berita utama.",
    leadMeta: "Kota Contoh · 24 September 2025",
    open: "Buka {title}",
    lead: {
      href: "/kabar/contoh-berita-utama/",
      kicker: "24 September 2025 · Contoh kategori",
      title: "Contoh Berita Utama untuk Pratinjau Komponen",
      deck: "Ringkasan contoh berita utama yang dipakai di halaman pratinjau komponen.",
    },
    fieldNotes: mockFieldNotes,
  },
  levels: {
    title: "Lima level keterlibatan",
    tag: "Cara kami bekerja",
    intro: "Contoh pengantar untuk lima level keterlibatan pada pratinjau komponen.",
    levelLabel: "Level {n}",
    items: [
      {
        code: "L1",
        title: "Dukungan mitra",
        meta: "Contoh program mitra",
        role: "Mitra memimpin",
        body: ["Contoh penjelasan level 1 untuk pratinjau komponen."],
      },
      {
        code: "L2",
        title: "Advokasi",
        meta: "Contoh advokasi kebijakan",
        role: "Nurani Dunia memimpin",
        body: ["Contoh penjelasan level 2 untuk pratinjau komponen."],
      },
      {
        code: "L3",
        title: "Penyediaan layanan",
        meta: "Contoh layanan langsung",
        role: "Nurani Dunia memimpin",
        body: ["Contoh penjelasan level 3 untuk pratinjau komponen."],
      },
      {
        code: "L4",
        title: "Dukungan kewirausahaan",
        meta: "Contoh dukungan usaha",
        role: "Nurani Dunia memimpin",
        body: ["Contoh penjelasan level 4 untuk pratinjau komponen."],
      },
      {
        code: "L5",
        title: "Solusi sistemik terpadu",
        meta: "Contoh solusi terpadu",
        role: "Memimpin bersama mitra",
        body: ["Contoh penjelasan level 5 untuk pratinjau komponen."],
      },
    ],
  },
  programs: {
    title: "Contoh Enam Program",
    all: "Lihat semua program",
    items: [
      { code: "01", name: "Contoh Program 1", href: "/program/contoh-1/" },
      { code: "02", name: "Contoh Program 2", href: "/program/contoh-2/" },
      { code: "03", name: "Contoh Program 3", href: "/program/contoh-3/" },
      { code: "04", name: "Contoh Program 4", href: "/program/contoh-4/" },
      { code: "05", name: "Contoh Program 5", href: "/program/contoh-5/" },
      { code: "06", name: "Contoh Program 6", href: "/program/contoh-6/" },
    ],
  },
  feature: {
    title: "Contoh Sorotan Komunitas",
    tag: "Usaha warga",
    intro: "Contoh pengantar sorotan komunitas untuk pratinjau komponen.",
    heading: "Contoh judul sorotan komunitas.",
    body: "Contoh paragraf sorotan komunitas yang menjelaskan kegiatan warga.",
    facts: [
      { term: "Contoh Produk", detail: "Produk contoh" },
      { term: "Contoh Pengelola", detail: "Warga contoh" },
      { term: "Contoh Jalur", detail: "Usaha sosial contoh" },
    ],
    cta: "Lihat Selengkapnya",
    prevAria: "Foto sebelumnya",
    nextAria: "Foto berikutnya",
    credit: "Foto: Yayasan Nurani Dunia",
    items: [
      {
        image: "/assets/img/community-meeting.jpg",
        alt: "Contoh foto pertemuan warga.",
        caption: "Contoh keterangan foto pertama.",
      },
      {
        image: "/assets/img/pottery.jpg",
        alt: "Contoh foto pelatihan keramik.",
        caption: "Contoh keterangan foto kedua.",
      },
    ],
  },
  timeline: {
    title: "Contoh Linimasa Yayasan",
    intro: "Contoh pengantar linimasa untuk pratinjau komponen.",
    showLabel: "Tampilkan {title}, {year}",
    cta: "Lihat Selengkapnya",
    items: [
      { year: "1999", title: "Contoh tonggak 1999", body: "Contoh penjelasan tonggak pertama." },
      { year: "2002", title: "Contoh tonggak 2002", body: "Contoh penjelasan tonggak kedua." },
      { year: "2004", title: "Contoh tonggak 2004", body: "Contoh penjelasan tonggak ketiga." },
      { year: "2011", title: "Contoh tonggak 2011", body: "Contoh penjelasan tonggak keempat." },
    ],
  },
  figures: {
    title: "Contoh Angka Kegiatan",
    intro: "Contoh pengantar angka kegiatan untuk pratinjau komponen.",
    cta: "Lihat Laporan Lengkap",
    source: "Contoh angka kegiatan, bukan klaim dampak.<br />Sumber: data contoh.",
    items: figures,
  },
  partners: {
    title: "Contoh Mitra Kami",
    intro: "Contoh pengantar daftar mitra untuk pratinjau komponen.",
    logoAlt: "Logo {name}",
    allCta: "Semua Mitra",
    categories: ["Contoh Pemerintah", "Contoh Swasta"],
    items: partners,
  },
  map: {
    title: "Contoh Sebaran Program",
    tag: "Sebaran program",
    intro: "Contoh pengantar peta wilayah untuk pratinjau komponen.",
    caption: "Contoh keterangan peta wilayah.",
    mapTitle: "Contoh Peta Wilayah Kerja",
    mapDescription: "Contoh peta Indonesia untuk pratinjau komponen.",
    placeCount: "{count} tempat",
    regions: [
      { name: "Contoh Wilayah 1", places: ["Contoh Tempat 1", "Contoh Tempat 2"], count: 2 },
      { name: "Contoh Wilayah 2", places: ["Contoh Tempat 3"], count: 1 },
    ],
  },
  publications: {
    title: "Contoh Publikasi & Laporan",
    allCta: "Lihat Semua Laporan",
    detail: "Detail laporan",
    download: "Unduh",
    archiveNote: "Arsip cetak",
    items: [
      {
        year: "2025",
        type: "Laporan tahunan",
        title: "Contoh: Laporan Tahunan 2025",
        href: "/assets/documents/contoh-laporan-2025.pdf",
        action: "Unduh dokumen",
      },
      {
        year: "2024",
        type: "Laporan tahunan",
        title: "Contoh: Laporan Tahunan 2024",
        href: null,
        action: "Arsip",
      },
    ],
  },
  support: {
    title: "Contoh Dukungan",
    tag: "Donasi",
    intro: "Contoh pengantar dukungan untuk pratinjau komponen.",
    accountNames: { idr: "Rekening contoh rupiah", usd: "Rekening contoh dolar" },
    swiftLine: "SWIFT {swift} · {name}",
    copy: "Salin",
    copied: "Tersalin",
    copyManual: "Salin manual",
    qrAria: "Contoh kode QR",
    qrCaption: "Contoh gambar QR untuk pratinjau komponen.",
  },
  footer: {
    columns: [
      {
        title: "Contoh Tautan",
        links: [
          ["Tentang Kami", "/tentang/"],
          ["Program", "/program/"],
        ],
      },
      {
        title: "Contoh Layanan",
        links: [
          ["Kabar", "/kabar/"],
          ["Mitra", "/mitra/"],
        ],
      },
    ],
    brandText: "Contoh teks profil yayasan untuk pratinjau komponen.",
    locationTitle: "Contoh Lokasi",
    contactTitle: "Contoh Kontak",
    certification: "Contoh keterangan sertifikasi.",
    copyright: "© Contoh Yayasan Nurani Dunia",
    credit: "Contoh kredit",
    privacy: "Kebijakan privasi",
    terms: "Ketentuan penggunaan",
  },
};

export const mockProgramModelCopy: ProgramModelCopy = {
  title: "Contoh Cara Kami Terlibat",
  side: "Contoh catatan samping model keterlibatan.",
  layerKicker1: "Lapisan 1",
  layerTitle1: "Contoh Tiga Tipe",
  layerNote1: "contoh keterangan lapisan pertama",
  types: [
    {
      kicker: "Tipe 1 · contoh",
      title: "Contoh Tipe 1",
      paragraphs: ["Contoh paragraf pertama tipe 1.", "Contoh paragraf kedua tipe 1."],
    },
    {
      kicker: "Tipe 2 · contoh",
      title: "Contoh Tipe 2",
      paragraphs: ["Contoh paragraf pertama tipe 2.", "Contoh paragraf kedua tipe 2."],
    },
    {
      kicker: "Tipe 3 · contoh",
      title: "Contoh Tipe 3",
      paragraphs: ["Contoh paragraf pertama tipe 3.", "Contoh paragraf kedua tipe 3."],
    },
  ],
  layerKicker2: "Lapisan 2",
  layerTitle2: "Contoh Tiga Sifat",
  layerNote2: "contoh keterangan lapisan kedua",
  scaleLow: "Contoh paling rendah",
  scaleHigh: "Contoh paling tinggi",
  stops: [
    { code: "A", title: "Contoh Sifat A", meta: "contoh meta A", body: "Contoh penjelasan sifat A." },
    { code: "B", title: "Contoh Sifat B", meta: "contoh meta B", body: "Contoh penjelasan sifat B." },
    { code: "C", title: "Contoh Sifat C", meta: "contoh meta C", body: "Contoh penjelasan sifat C." },
  ],
  footHtml: "Contoh catatan kaki model keterlibatan.",
};

export const mockProgramMatrixCopy: ProgramMatrixCopy = {
  title: "Contoh Matriks Keterlibatan",
  side: "Contoh catatan samping matriks.",
  caption: "Contoh pengantar matriks keterlibatan.",
  regionAria: "Contoh wilayah matriks",
  tableAria: "Contoh tabel matriks",
  cornerAxes: ["Contoh Tipe", "Contoh Sifat"],
  columns: [
    { code: "1", title: "Contoh Kolom 1", sub: "contoh" },
    { code: "2", title: "Contoh Kolom 2", sub: "contoh" },
    { code: "3", title: "Contoh Kolom 3", sub: "contoh" },
  ],
  rows: [
    { code: "A", title: "Contoh Baris A", sub: "contoh", cells: ["Contoh sel 1A", "Contoh sel 2A", "Contoh sel 3A"] },
    { code: "B", title: "Contoh Baris B", sub: "contoh", cells: ["Contoh sel 1B", "Contoh sel 2B", "Contoh sel 3B"] },
    { code: "C", title: "Contoh Baris C", sub: "contoh", cells: ["Contoh sel 1C", "Contoh sel 2C", "Contoh sel 3C"] },
  ],
  hint: "Contoh petunjuk matriks.",
  noteHtml: "Contoh catatan matriks.",
};

export const mockQuote = {
  text: "Contoh kutipan untuk pratinjau komponen.",
  source: "Contoh narasumber",
};
