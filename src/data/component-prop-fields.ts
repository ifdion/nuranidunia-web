import type { PropDoc } from "./component-catalog";

/** Shared field documentation, expanded inline in each component's Props table. */
type Field = [name: string, type: string, description: string];

function fields(path: string, definitions: Field[]): PropDoc[] {
  return definitions.map(([name, type, description]) => ({
    name: `${path}.${name}`,
    type,
    description,
  }));
}

const link: Field[] = [
  ["href", "string", "Wajib. URL tujuan tautan."],
  ["label", "string", "Wajib. Teks tautan; bukan HTML."],
];
const fact: Field[] = [
  ["term", "string", "Wajib. Nama fakta atau label."],
  ["detail", "string (HTML)", "Wajib. Isi fakta; HTML diizinkan. Escape teks dari data yang tidak tepercaya."],
];
const step: Field[] = [
  ["title", "string", "Wajib. Judul langkah, dirender sebagai teks biasa di h3."],
  ["body", "string (HTML)", "Wajib. Isi paragraf tanpa pembungkus <p>. Escape teks dari data yang tidak tepercaya."],
];
const figure: Field[] = [
  ["value", "string", "Wajib. Nilai terformat, misalnya \"33\" atau \"1.200+\"."],
  ["label", "string", "Wajib. Keterangan di bawah nilai; teks biasa."],
  ["type", "string", "Opsional. Jenis atau periode; tidak dirender jika kosong."],
];
const linkItem: Field[] = [
  ["title", "string", "Wajib. Judul dokumen atau halaman; teks biasa."],
  ["subTitle", "string", "Opsional. Documents: tahun publikasi."],
  ["body", "string", "Opsional. Documents: jenis (teks biasa). Pages: deskripsi HTML; escape teks dari data yang tidak tepercaya."],
  ["file", "string", "Opsional. Documents: URL dokumen; tanpa file, judul dan aksi tanpa tautan."],
  ["href", "string", "Opsional. Pages: URL halaman tujuan."],
  ["action", "string", "Opsional. Documents: label unduh atau catatan arsip; default 'Unduh dokumen' / 'Arsip'."],
];
const bank: Field[] = [
  ["name", "string", "Wajib. Nama bank."],
  ["rupiah", "string", "Wajib. Nomor rekening rupiah; string mempertahankan nol di awal."],
  ["dolar", "string", "Wajib. Nomor rekening dolar AS."],
  ["swift", "string", "Wajib. Kode SWIFT bank."],
  ["holder", "string", "Wajib. Nama pemilik rekening resmi."],
];
const partner: Field[] = [
  ["name", "string", "Wajib. Nama mitra; juga dipakai sebagai teks alternatif logo."],
  ["file", "string", "Opsional. Nama berkas di /assets/img/partners/. Tanpa file, nama ditampilkan sebagai teks."],
];
const category: Field[] = [
  ["slug", "string", "Wajib. Identitas kategori dan segmen URL program."],
  ["name", "string", "Wajib. Nama kategori; teks biasa."],
  ["code", "string", "Wajib. Kode contoh sel keterlibatan, misalnya \"2A\"."],
  ["description", "string", "Wajib. Deskripsi kategori; teks biasa."],
];
const post: Field[] = [
  ["id", "number", "Wajib dalam Post. ID rekaman WordPress."],
  ["slug", "string", "Wajib. Segmen URL rekaman program."],
  ["title", "string", "Wajib. Judul rekaman; teks biasa."],
  ["date", "string", "Wajib. Tanggal terbit untuk pembaca."],
  ["iso", "string", "Wajib. Tanggal terbit ISO untuk datetime dan pengurutan."],
  ["place", "string", "Wajib. Nama tempat; juga kunci pemetaan wilayah."],
  ["category", "string", "Wajib. Slug kategori utama untuk URL kanonik."],
  ["categories", "number[]", "Wajib dalam Post. ID kategori WordPress untuk pemetaan kategori."],
  ["excerpt", "string", "Wajib. Ringkasan rekaman; teks biasa."],
  ["paragraphs", "string[]", "Wajib dalam Post. Paragraf arsip; array kosong jika belum tersedia."],
  ["image", "string", "Wajib. Nama berkas foto di /assets/img/."],
  ["alt", "string", "Wajib. Teks alternatif foto."],
];

function proseRail(): PropDoc[] {
  return [
    ...fields("rail", [
      ["title", "string", "Wajib jika rail diisi. Judul kolom samping."],
      ["blocks", "RailBlock[]", "Wajib jika rail diisi. Blok berurutan, dibedakan oleh kind."],
    ]),
    ...fields("rail.blocks[]", [
      ["kind", '"facts" | "links" | "rule" | "note" | "link"', "Wajib. Menentukan field dan bentuk blok."],
      ["items", "PageMeta[] | { href: string; label: string; spaced?: boolean }[]", "Wajib untuk facts dan links; tidak dipakai pada jenis lain."],
      ["items[].term", "string", "Wajib untuk facts. Nama fakta."],
      ["items[].detail", "string", "Wajib untuk facts. Isi fakta; teks biasa, bukan HTML."],
      ["items[].href", "string", "Wajib untuk links. URL tujuan."],
      ["items[].label", "string", "Wajib untuk links. Teks tautan."],
      ["items[].spaced", "boolean", "Opsional untuk links. Tambahkan jarak di atas item."],
      ["text", "string", "Wajib untuk note. Catatan teks biasa."],
      ["href", "string", "Wajib untuk link. URL tujuan."],
      ["label", "string", "Wajib untuk link. Teks tautan. rule hanya memerlukan kind."],
    ]),
  ];
}

function article(): PropDoc[] {
  return [
    ...fields("body[]", [
      ["kind", '"lead" | "heading" | "paragraph" | "meta" | "figure" | "gallery" | "quote"', "Wajib. Menentukan field yang diperlukan oleh blok."],
      ["text", "string", "Wajib untuk lead, heading, paragraph, meta, dan quote. Hanya quote menerima HTML; jenis lain teks biasa."],
      ["id", "string", "Opsional untuk heading. ID unik tujuan anchor."],
      ["src", "string", "Wajib untuk figure. URL gambar lengkap."],
      ["alt", "string", "Wajib untuk figure. Teks alternatif gambar."],
      ["caption", "string", "Wajib untuk figure. Keterangan gambar."],
      ["credit", "string", "Opsional untuk figure. Kredit foto; bawaan \"Foto: Yayasan Nurani Dunia\"."],
      ["figures", "{ src: string; alt: string; caption: string }[]", "Wajib untuk gallery. Gambar berurutan."],
      ["figures[].src", "string", "Wajib. Nama berkas di /assets/img/; bukan URL lengkap."],
      ["figures[].alt", "string", "Wajib. Teks alternatif gambar galeri."],
      ["figures[].caption", "string", "Wajib. Keterangan gambar galeri."],
      ["source", "string", "Wajib untuk quote. Atribusi kutipan."],
    ]),
    ...fields("rail", [
      ["kind", '"note" | "summary"', "Wajib. note untuk navigasi catatan; summary untuk ringkasan program."],
      ["anchors", "{ href: string; label: string }[]", "Wajib untuk note. Anchor bagian artikel."],
      ["kicker", "string", "Wajib untuk note. Keterangan catatan; teks biasa."],
      ["title", "string", "Wajib untuk summary. Judul ringkasan."],
      ["facts", "PageMeta[]", "Wajib untuk summary. Fakta ringkasan."],
      ["note", "string", "Wajib untuk summary. Catatan penjelas; teks biasa."],
      ["links", "{ href: string; label: string }[]", "Wajib untuk summary. Tautan lanjutan."],
    ]),
    ...fields("rail.anchors[]", link),
    ...fields("rail.facts[]", fact),
    ...fields("rail.links[]", link),
  ];
}

function archiveRows(): PropDoc[] {
  return [
    ...fields("rows[]", [
      ["post", "Post", "Wajib. Rekaman program untuk judul, ringkasan, dan tempat."],
      ["href", "string", "Wajib. URL kanonik rekaman program."],
      ["level", "string", "Wajib. Contoh level L1–L5; bukan klasifikasi resmi."],
      ["partner", "string", "Wajib. Contoh peran mitra, bukan nama organisasi."],
      ["year", "string", "Wajib. Tahun untuk filter."],
      ["region", "string", "Wajib. Kelompok wilayah untuk filter."],
      ["categorySlug", "string", "Wajib. Slug kategori untuk filter."],
      ["categoryName", "string", "Wajib. Nama kategori yang ditampilkan."],
    ]),
    ...fields("rows[].post", post),
  ];
}

function vocabulary(): PropDoc[] {
  return [
    ...fields("vocabulary", [
      ["levels", "Level[]", "Wajib. Pilihan level keterlibatan."],
      ["categories", "Category[]", "Wajib. Pilihan kategori/tema."],
      ["partners", "string[]", "Wajib. Pilihan peran mitra."],
      ["years", "string[]", "Wajib. Pilihan tahun."],
      ["regions", "{ name: string; places: string[] }[]", "Wajib. Kelompok wilayah dan tempatnya."],
      ["places", "string[]", "Wajib. Pilihan nama tempat."],
      ["total", "number", "Wajib. Jumlah seluruh rekaman sebelum filter."],
    ]),
    ...fields("vocabulary.levels[]", [
      ["code", "string", "Wajib. Kode level L1–L5; nilai filter."],
      ["title", "string", "Wajib. Nama level."],
      ["meta", "string", "Wajib dalam Level. Keterangan singkat level."],
      ["role", "string", "Wajib dalam Level. Peran yayasan."],
      ["body", "string[]", "Wajib dalam Level. Paragraf penjelas."],
      ["attribution", "string", "Opsional. Atribusi pelaksana/pendukung."],
    ]),
    ...fields("vocabulary.categories[]", category),
    ...fields("vocabulary.regions[]", [
      ["name", "string", "Wajib. Nama kelompok wilayah."],
      ["places", "string[]", "Wajib. Nama tempat di wilayah ini."],
    ]),
  ];
}

const objectFields: Record<string, PropDoc[]> = {
  breadcrumbs: fields("trail[]", [
    ["href", "string", "Opsional. URL halaman. Tanpa href, item menjadi halaman kini (aria-current=\"page\")."],
    ["label", "string", "Wajib. Nama halaman; teks biasa yang di-escape saat dirender."],
  ]),
  "page-head": [
    ...fields("meta[]", fact),
    ...fields("leadImage", [
      ["src", "string", "Wajib jika leadImage diisi. URL foto hero."],
      ["alt", "string", "Wajib jika leadImage diisi. Teks alternatif foto."],
    ]),
  ],
  steps: fields("items[]", step),
  "figure-grid": fields("items[]", figure),
  links: fields("items[]", linkItem),
  "pub-list": fields("items[]", linkItem),
  "partner-logos": fields("items[]", partner),
  cards: fields("items[]", [
    ["title", "string", "Wajib. Judul utama; pernyataan untuk Numbered, nama mitra untuk Images, nilai angka untuk Figures/Numbers, judul tonggak untuk History, nama tema untuk ProgramStack, judul level untuk Levels. Teks biasa."],
    ["subTitle", "string", "Opsional. Nama Inggris pada RoleGrid, label angka pada Figures/Numbers, tahun/periode pada History, kode tema (01–06) untuk ProgramStack, atau keterangan level untuk Levels. Teks biasa."],
    ["body", "string", "Opsional. Penjelasan pada Basic/RoleGrid/Steps/SubPrograms, jenis/periode pada Figures/Numbers, isi tonggak pada History, atau paragraf HTML pada Levels. Steps, History, dan Levels merender HTML; escape teks dari data yang tidak tepercaya."],
    ["file", "string", "Opsional. Nama berkas logo di /assets/img/partners/ untuk Images, atau URL foto untuk History; tanpa berkas, title menjadi teks pengganti pada Images dan entri History memakai tata letak tanpa foto."],
    ["alt", "string", "Opsional. History: teks alternatif foto pada file; tanpa alt, title dipakai."],
    ["href", "string", "Opsional. ProgramStack: URL tujuan lembar program; tanpa href, tautan jatuh ke /program/."],
    ["role", "string", "Opsional. Levels: lencana peran singkat di bawah judul."],
  ]),

  "programs-section": [
    ...fields("posts[]", post),
    ...fields("cta[]", [
      ["href", "string", "Wajib dalam CTA. URL tujuan tombol."],
      ["label", "string", "Wajib. Teks tombol; teks biasa."],
      ["style", '"white" | "outline-light"', "Opsional. Gaya tombol; default putih untuk item pertama dan outline-light untuk berikutnya."],
    ]),
    ...fields("image[]", [
      ["src", "string", "Wajib. URL gambar kartu catatan lapangan."],
      ["alt", "string", "Opsional. Teks alternatif gambar kartu."],
      ["visual", "string", "Opsional. URL gambar latar hero; default src."],
      ["href", "string", "Opsional. URL tautan judul dan panah."],
      ["title", "string", "Opsional. Judul catatan lapangan."],
      ["note", "string", "Opsional. Ringkasan catatan."],
      ["meta", "string", "Opsional. Baris meta mono."],
    ]),
  ],
  "program-list": fields("posts[]", post),
  "category-block": [...fields("category", category), ...fields("posts[]", post)],
  "program-category": fields("categories[]", category),
  principles: fields("items[]", [
    ["title", "string", "Wajib. Nama prinsip; teks biasa."],
    ["body", "string", "Wajib. Penjelasan prinsip; teks biasa, bukan HTML."],
  ]),
  "prose-section": proseRail(),
  "prose-rail": proseRail(),
  "closing-cta": fields("actions[]", link),
  "support-grid": fields("banks[]", bank),
  "support-accounts": fields("banks[]", bank),
  "bank-accounts": fields("banks[]", bank),
  article: article(),
  "note-rail": fields("anchors[]", link),
  "page-refs": fields("pages[]", [
    ["route", "string", "Wajib. URL halaman statis atau pola rute dinamis."],
    ["dynamic", "boolean", "Opsional. true menampilkan pola rute, jumlah, dan tautan contoh."],
    ["count", "number", "Opsional. Jumlah halaman untuk rute dinamis."],
    ["example", "string", "Opsional. URL satu halaman contoh untuk rute dinamis."],
  ]),
  "news-section": fields("items[]", [
    ["title", "string", "Wajib. Judul berita untuk semua varian."],
    ["href", "string", "Opsional. URL pada judul; highlights dan compact juga menautkan foto dan panah."],
    ["image", "string", "Opsional. URL foto pada highlights/feed/compact; diabaikan oleh press."],
    ["alt", "string", "Teks alternatif foto; isi jika image digunakan. Tanpa alt, gambar bersifat dekoratif."],
    ["kicker", "string", "Opsional. Label kategori pada highlights/feed/compact; diabaikan oleh press."],
    ["linkLabel", "string", "Opsional. Teks aksi highlights; default Baca cerita →. Diabaikan oleh feed/press/compact."],
    ["date", "string", "Opsional. Tanggal ISO untuk datetime, ditampilkan pada feed/press jika diisi."],
    ["dateLabel", "string", "Opsional. Tanggal yang ditampilkan; tanpa nilai ini memakai date."],
    ["deck", "string", "Khusus compact. Ringkasan pada cerita utama atau kartu ringkas."],
    ["meta", "string", "Khusus compact. Baris meta mono (tempat · tanggal)."],
  ]),
  "archive-list": archiveRows(),
  "program-archive": [...archiveRows(), ...vocabulary()],
  "archive-filters": vocabulary(),
};

objectFields["link-index"] = objectFields.links;
objectFields["program-card"] = fields("post", post);
objectFields["program-article"] = [...fields("post", post), ...fields("category", category)];
for (const slug of ["map-section", "indonesia-map"]) {
  const focus: Field[] = [
    ["name", "string", "Wajib jika focus diisi. Nama tempat yang disorot."],
    ["x", "number", "Wajib jika focus diisi. Koordinat horizontal dalam viewBox SVG."],
    ["y", "number", "Wajib jika focus diisi. Koordinat vertikal dalam viewBox SVG."],
  ];
  objectFields[slug] = [...fields("focus", focus), ...fields("focus[]", focus)];
}

export function componentPropFields(slug: string): PropDoc[] {
  return objectFields[slug] ?? [];
}
