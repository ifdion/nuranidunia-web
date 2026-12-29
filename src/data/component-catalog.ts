/**
 * Registry for the /dev/components showcase. One entry per component: where it
 * lives, what it does, its props, live demos (props + slot HTML), and a usage
 * snippet. Demos reuse the site's real data so they render exactly as they do
 * on the pages.
 */
import { escapeHtml } from "../lib/html";
import { componentPropFields } from "./component-prop-fields";
import {
  posts,
  categories,
  categoryBySlug,
  postsIn,
  otherPrograms,
  postUrl,
  subPrograms,
  figures,
  publications,
  partners,
  banks,
  transferSteps,
  contactDetails,
  contactForm,
  governmentPartners,
  businessPartners,
  universityPartners,
  ngoPartners,
  internationalPartners,
  placeRegion,
  placePages,
  placeCoords,
  placePageList,
  mapLocationContent,
  mapPlaceContent,
  archiveRows,
  archiveVocabulary,
  categoryPages,
  linkDocuments,
  linkPages,
  mockHomeCopy,
} from "./component-mock-data";

export type PropDoc = {
  name: string;
  type: string;
  default?: string;
  description: string;
};

export type Demo = {
  title: string;
  description?: string;
  props?: Record<string, unknown>;
  /** Optional clean example snippet; falls back to props serialization. */
  usage?: string;
  /** Render the demo full-bleed without the showcase content wrap (homepage sections). */
  fullBleed?: boolean;
  /** HTML for the default slot. */
  slot?: string;
  /** HTML for named slots, keyed by slot name (e.g. "rail"). */
  slots?: Record<string, string>;
};

export type ComponentEntry = {
  slug: string;
  name: string;
  /** Path under src/components/. */
  file: string;
  summary: string;
  props: PropDoc[];
  demos: Demo[];
  usage: string;
};

const samplePost = posts[0];
const sampleCategory = categoryBySlug[samplePost.category];
const firstCategory = categories[0];

const nilai = [
  { title: "Transparansi", body: "Dokumen dapat diperiksa publik." },
  { title: "Kejujuran", body: "Laporan menyebut yang belum selesai." },
  { title: "Keadilan", body: "Bantuan tanpa membedakan latar belakang." },
  { title: "Tanggung jawab", body: "Setiap program punya pemilik." },
  { title: "Inklusivitas", body: "Warga menjadi pelaku utama." },
];

const cardSteps = (items: { title: string; body: string }[]) =>
  items.map(({ title, body }) => ({ title, body }));

const cardPartners = (items: { name: string; file?: string }[]) =>
  items.map(({ name, file }) => ({ title: name, file }));

const cardFigures = (items: { value: string; label: string; type?: string }[]) =>
  items.map(({ value, label, type }) => ({ title: value, subTitle: label, body: type }));

const programStackItems = mockHomeCopy.programs.items.map(({ code, name, href }) => ({
  title: name,
  subTitle: code,
  href,
}));

const levelItems = mockHomeCopy.levels.items.map((level) => ({
  title: level.title,
  subTitle: level.meta,

  body: level.body.map((paragraph) => `<p>${paragraph}</p>`).join(""),
}));

const timelineItems = mockHomeCopy.timeline.items.map((milestone) => ({
  title: milestone.title,
  subTitle: milestone.year,
  body: milestone.body,
}));

/** Chrome props shared by the specialised *Section wrappers (SectionChrome). */
const sectionChrome: PropDoc[] = [
  { name: "title", type: "string", description: "Judul seksi (h2)." },
  { name: "side", type: "string", description: "Catatan pendek di kanan judul." },
  { name: "foot", type: "[string, string]", description: "Dua bagian catatan sumber (ds03-band-foot)." },
  { name: "variant", type: '"paper"', description: "\"paper\" untuk bidang grey-green; tanpa prop ini putih." },
  { name: "id", type: "string", description: "id pada section." },
  { name: "brush", type: "boolean", description: "Garis brush cyan di atas kepala band." },
  { name: "art", type: '"bridge" | "map" | "boat" | "report" | "notebook" | "partners"', description: "Opsional. Kartu ilustrasi sistem desain di kepala band." },
  { name: "pattern", type: '"contours" | "contours-2"', description: "Opsional. Pola atau latar dari design-imagery.css di belakang band." },
];

function sectionProps(...names: string[]): PropDoc[] {
  return sectionChrome.filter((prop) => names.includes(prop.name));
}

export const catalog: ComponentEntry[] = [
  // ---------------------------------------------------------------- Shared
  {
    slug: "breadcrumbs",
    name: "Breadcrumbs",
    file: "shared/Breadcrumbs.astro",
    summary:
      "Jejak halaman sebagai bar paper full-bleed di kaki halaman, tepat sebelum footer (ds03-crumbs). Item terakhir adalah halaman kini (tanpa tautan). Dirender sebagai satu string HTML agar tidak ada spasi di antara tautan dan pemisah.",
    props: [
      {
        name: "trail",
        type: "{ href?: string; label: string }[]",
        description: "Urutan jejak; item tanpa href menjadi span aria-current=\"page\".",
      },
    ],
    demos: [
      {
        title: "Dua tingkat",
        props: { trail: [{ href: "/", label: "Beranda" }, { label: "Program" }] },
      },
      {
        title: "Tiga tingkat",
        props: {
          trail: [
            { href: "/", label: "Beranda" },
            { href: "/program/", label: "Program" },
            { label: "Pendidikan & Dream School" },
          ],
        },
      },
    ],
    usage: `<Breadcrumbs
  trail={[
    { href: "/", label: "Beranda" },
    { href: "/program/", label: "Program" },
    { label: "Pendidikan & Dream School" },
  ]}
/>`,
  },
  {
    slug: "page-head",
    name: "PageHead",
    file: "shared/PageHead.astro",
    summary:
      "Kepala halaman dalam (ds03-head): pill outline opsional, h1 serif, paragraf content, dan daftar fakta mono di atas garis hairline. Paragraf pertama memakai gaya deck; sisanya intro. content dan detail meta adalah HTML — escape teks yang berasal dari data. leadImage opsional menambahkan foto hero full-bleed di atas header (dipakai rekaman program).",
    props: [
      { name: "title", type: "string", description: "Judul halaman (h1)." },
      { name: "pills", type: "string[]", description: "Label pill outline di atas judul, termasuk bagian atau kategori." },
      { name: "content", type: "string[] (HTML)", description: "Paragraf berurutan: pertama bergaya deck, sisanya intro. Tanpa pembungkus <p>." },
      { name: "meta", type: "{ term, detail }[]", description: "Daftar fakta; detail adalah HTML." },
      { name: "leadImage", type: "{ src: string; alt: string }", description: "Opsional. Foto hero full-bleed (LeadImage varian hero) di atas header." },
    ],
    demos: [
      {
        title: "Judul + deck",
        props: {
          title: "Wilayah kerja",
          content: ["Empat kelompok wilayah, 33 tempat yang tercatat dalam program yayasan."],
        },
      },
      {
        title: "Lengkap dengan meta",
        props: {
          pills: ["Kabar", "Catatan yayasan"],
          title: "Kabar",
          content: [
            "Apa yang sedang terjadi?",
            "Sorotan terbaru, catatan dari program, dan bahan yang bisa dikutip media.",
            'Baca <a href="/laporan/">laporan & publikasi</a> untuk memeriksa sumbernya.',
          ],
          meta: [
            { term: "Terbaru", detail: "24 September 2025" },
            { term: "Sumber", detail: "Catatan yayasan" },
          ],
        },
      },
      {
        title: "Kepala artikel dengan pills",
        props: {
          pills: ["Catatan lapangan", "Penanganan Bencana Alam"],
          title: "Posko Solidaritas untuk Aceh",
          content: ["Relawan mengumpulkan bantuan di Jakarta; dari posko itu logistik bergerak ke Aceh."],
          meta: [
            { term: "Terbit", detail: '<time datetime="2025-09-24">24 September 2025</time>' },
            { term: "Program", detail: '<a href="/program/penanganan-bencana-alam/">Penanganan Bencana Alam</a>' },
          ],
        },
      },
      {
        title: "Kepala program dengan foto hero",
        props: {
          leadImage: { src: `/assets/img/${samplePost.image}`, alt: samplePost.alt },
          pills: ["Program", sampleCategory.name],
          title: samplePost.title,
          content: [escapeHtml(samplePost.excerpt)],
          meta: [
            { term: "Kategori", detail: `<a href="/program/${sampleCategory.slug}/">${escapeHtml(sampleCategory.name)}</a>` },
            { term: "Tempat", detail: escapeHtml(samplePost.place) },
            { term: "Terbit", detail: `<time datetime="${samplePost.iso}">${escapeHtml(samplePost.date)}</time>` },
            { term: "Contoh sel", detail: sampleCategory.code },
          ],
        },
      },
    ],
    usage: `<PageHead
  pills={["Kabar", "Catatan yayasan"]}
  title="Kabar"
   content={[
     "Apa yang sedang terjadi?",
     "Sorotan terbaru, catatan dari program, dan bahan yang bisa dikutip media.",
   ]}
  meta={[
    { term: "Terbaru", detail: '<time datetime="2025-09-24">24 September 2025</time>' },
    { term: "Sumber", detail: "Catatan yayasan" },
  ]}
/>`,
  },
  {
    slug: "lead-image",
    name: "LeadImage",
    file: "shared/LeadImage.astro",
    summary:
      "Foto pembuka. Varian \"hero\" adalah hero full-bleed tanpa caption di puncak halaman; \"article\" dan bawaan memakai figure paper (ds03-figure) dengan caption dan kredit.",
    props: [
      { name: "src", type: "string", description: "URL gambar." },
      { name: "alt", type: "string", description: "Teks alternatif." },
      { name: "caption", type: "string", description: "Opsional. Caption di bawah gambar (diabaikan pada hero)." },
      { name: "credit", type: "string", default: '"Foto: Yayasan Nurani Dunia"', description: "Opsional. Baris kredit (diabaikan pada hero)." },
      { name: "variant", type: '"article" | "hero"', description: "hero: full-bleed tanpa caption; article: figure paper di dalam prose." },
    ],
    demos: [
      {
        title: "Hero full-bleed",
        props: {
          variant: "hero",
          src: "/assets/img/hero-aceh.jpg",
          alt: "Upacara bendera di depan bangunan yang rusak di Aceh.",
        },
      },
      {
        title: "Gambar dalam artikel",
        props: {
          variant: "article",
          src: "/assets/img/aid-convoy.jpg",
          alt: "Truk bantuan di Aceh.",
          caption: "Truk bantuan di Aceh.",
        },
      },
      {
        title: "Kredit khusus",
        props: {
          variant: "article",
          src: "/assets/img/school-two-storey.jpg",
          alt: "Bangunan pusat pelatihan di Aceh.",
          caption: "Meunasah Manyang, Aceh — pusat pelatihan dan pemberdayaan.",
          credit: "Dokumentasi Yayasan Nurani Dunia",
        },
      },
    ],
    usage: `<LeadImage
  src="/assets/img/hero-aceh.jpg"
  alt="Upacara bendera di depan bangunan yang rusak di Aceh."
  caption="Aceh, 2005 — upacara bendera di depan bangunan yang rusak."
/>`,
  },
  {
    slug: "illustration",
    name: "Illustration",
    file: "shared/Illustration.astro",
    summary:
      "Kartu ilustrasi sistem desain: salah satu dari sepuluh doodle marker 240 × 200 (jembatan, peta, perahu, laporan, catatan, mitra, bencana, rekonsiliasi, pemberdayaan, kesehatan) di atas latar kertas cat air (.illus-card + .wash-paper dari design-imagery.css). Label mengikuti locale; nomor mengikuti urutan ilustrasi. Dipakai di kepala band (Section).",
    props: [
      { name: "name", type: '"bridge" | "map" | "boat" | "report" | "notebook" | "partners" | "disaster" | "reconciliation" | "empowerment" | "health"', description: "Wajib. Ilustrasi yang ditampilkan; memilih label lokal dan nomor urut." },
      { name: "caption", type: "string", description: "Opsional. Catatan mono di bawah kartu." },
    ],
    demos: [
      { title: "Peta", props: { name: "map" } },
      { title: "Laporan", props: { name: "report", caption: "Dipakai pada band laporan dan publikasi." } },
      { title: "Mitra", props: { name: "partners" } },
      { title: "Perahu", props: { name: "boat" } },
    ],
    usage: `<Illustration name="map" />
<Illustration name="report" caption="Laporan pertanggungjawaban" />`,
  },
  {
    slug: "section",
    name: "Section",
    file: "shared/Section.astro",
    summary:
      "Band konten DS03 (ds03-band, full-bleed): judul serif uppercase di atas garis hairline, aksi outline opsional di kanan, isi (slot), dan catatan sumber dua bagian (ds03-band-foot) opsional. Varian \"paper\" memakai bidang paper hangat. Bila diberi art, kartu ilustrasi sistem desain tampil di kepala band; pattern memasang pola atau latar dari design-imagery.css. Cards dan Links memakai Section sebagai kerangka; slot bebas hanya untuk isi yang benar-benar unik.",
    props: [
      { name: "title", type: "string", description: "Judul seksi (h2.ds03-title)." },
      { name: "side", type: "string", description: "Catatan pendek mono di kanan judul." },
      { name: "moreHref", type: "string", description: "Tautan \"more\" outline di kanan judul." },
      { name: "moreLabel", type: "string", description: "Label tautan more." },
      { name: "variant", type: '"paper"', description: "\"paper\" untuk bidang paper hangat; tanpa prop ini putih." },
      { name: "id", type: "string", description: "id pada section." },
      { name: "foot", type: "[string, string]", description: "Dua bagian catatan sumber (ds03-band-foot)." },
      { name: "brush", type: "boolean", description: "Garis brush cyan di atas kepala band." },
      { name: "art", type: '"bridge" | "map" | "boat" | "report" | "notebook" | "partners" | "disaster" | "reconciliation" | "empowerment" | "health"', description: "Opsional. Kartu ilustrasi sistem desain (Illustration) di kepala band." },
      { name: "pattern", type: '"contours" | "contours-2"', description: "Opsional. Pola/latar dari design-imagery.css di belakang band." },
      { name: "class", type: "string", description: "Opsional. Kelas tambahan pada band (identitas komponen atau hook halaman)." },
    ],
    demos: [
      {
        title: "Dengan ilustrasi dan pola",
        props: {
          title: "Akuntabilitas",
          side: "Angka yang diterbitkan, bukan klaim dampak.",
          variant: "paper",
          art: "report",
          pattern: "contours-2",
        },
        slot: "<p>Isi seksi dengan kepala berilustrasi.</p>",
      },
      {
        title: "Dengan catatan samping",
        props: {
          title: "Cara membaca daftar ini",
          side: "Tempat yang tercatat, bukan klaim jangkauan menyeluruh.",
        },
        slot: "<p>Isi seksi apa adanya: paragraf, daftar, atau komponen lain.</p>",
      },
      {
        title: "Dengan tautan more",
        props: {
          title: "Publikasi & laporan",
          moreHref: "/laporan/",
          moreLabel: "Semua publikasi →",
        },
        slot: "<p>Isi seksi.</p>",
      },
      {
        title: "Dengan catatan sumber (foot)",
        props: {
          title: "Cerita terkait",
          variant: "paper",
          foot: [
            "Catatan lapangan dari arsip yayasan; angka hanya yang diterbitkan.",
            "Foto: Yayasan Nurani Dunia",
          ],
        },
        slot: "<p>Isi seksi.</p>",
      },
      {
        title: "Judul saja",
        props: {
          title: "Lima level keterlibatan",
        },
        slot: "<p>Isi seksi.</p>",
      },
      {
        title: "Dengan garis brush",
        props: {
          title: "Peta tempat",
          side: "Peta skematis; daftar lengkap di halaman Wilayah.",
          brush: true,
        },
        slot: "<p>Isi seksi.</p>",
      },
    ],
    usage: `<Section title="Judul seksi" side="Catatan samping.">
  <p>Isi unik yang tidak punya wrapper khusus.</p>
</Section>`,
  },
  {
    slug: "cards",
    name: "Cards",
    file: "shared/Cards.astro",
    summary: "Satu band kartu dengan tiga belas varian: Basic, Numbered, RoleGrid, Steps, Images, Figures, History, SubPrograms, ProgramStack, Levels, Numbers, PartnerWall, dan Timeline. Semua memakai CardItem[] yang sama: title wajib; subTitle, body, file, alt, dan href opsional.",
    props: [
      { name: "variant", type: '"Basic" | "Numbered" | "RoleGrid" | "Steps" | "Images" | "Figures" | "History" | "SubPrograms" | "ProgramStack" | "Levels" | "Numbers" | "PartnerWall" | "Timeline"', description: "Wajib. Memilih tata letak; kontrak items sama untuk semua varian." },
      ...sectionProps("title", "foot"),
      { name: "subTitle", type: "string", description: "Opsional. Teks pendamping judul bagian." },
      { name: "items", type: "CardItem[]", description: "Wajib. Satu antarmuka untuk semua varian, diekspor dari lib/types.ts dan Cards.astro." },
      { name: "items[].title", type: "string", description: "Wajib. Judul utama; pernyataan untuk Numbered, nama mitra untuk Images/PartnerWall, nilai angka untuk Figures, judul tonggak untuk History/Timeline, nama tema untuk ProgramStack. Teks biasa." },
      { name: "items[].subTitle", type: "string", description: "Opsional. Nama Inggris pada RoleGrid, label angka pada Figures, tahun/periode pada History/Timeline, kode tema (01–06) untuk ProgramStack, atau keterangan level untuk Levels. Teks biasa." },
      { name: "items[].body", type: "string", description: "Opsional. Penjelasan pada Basic/RoleGrid/Steps/SubPrograms, jenis/periode pada Figures, isi tonggak pada History/Timeline, atau paragraf HTML pada Levels. Steps, History, Levels, dan Timeline merender HTML; escape teks dari data yang tidak tepercaya." },
      { name: "items[].file", type: "string", description: "Opsional. Nama berkas logo di /assets/img/partners/ untuk Images/PartnerWall, atau URL foto untuk History; tanpa berkas, title menjadi teks pengganti pada Images/PartnerWall dan entri History memakai tata letak tanpa foto." },
      { name: "items[].alt", type: "string", description: "Opsional. PartnerWall/History: teks alternatif gambar pada file; tanpa alt, PartnerWall memakai templat logoAlt dan History memakai title." },
      { name: "items[].href", type: "string", description: "Opsional. ProgramStack: URL tujuan lembar program; tanpa href, tautan jatuh ke /program/." },
      { name: "moreLabel", type: "string", default: '"Lihat semua program"', description: "ProgramStack/PartnerWall: label tautan bagian; default \"Lihat semua program\" untuk ProgramStack dan allCta beranda untuk PartnerWall." },
      { name: "intro", type: "string", description: "Khusus Levels/Numbers/PartnerWall/Timeline: paragraf pengantar di bawah judul." },
      { name: "categories", type: "string[]", description: "Khusus PartnerWall: label kategori di bawah grid logo." },
      { name: "logoAlt", type: "string", description: "Khusus PartnerWall: templat teks alternatif logo, misalnya \"Logo {name}\"; default label UI terjemahan." },
      { name: "levelLabel", type: "string", default: '"Level {n}"', description: "Khusus Levels: template label nomor level." },
      { name: "ctaLabel", type: "string", description: "Khusus Numbers/Timeline: label tombol CTA; tanpa nilai ini tombol tidak ditampilkan." },
      { name: "source", type: "string (HTML)", description: "Khusus Numbers: catatan sumber HTML di bawah pengantar." },
      { name: "shape", type: '"streams" | "ladder"', default: '"streams"', description: "Khusus Steps: bentuk lingkup kerja atau langkah transfer." },
      { name: "columns", type: "4", description: "Khusus Steps: empat kolom untuk ladder." },
    ],
    demos: [
      {
        title: "Cards:Basic — lima nilai",
        props: { variant: "Basic", title: "Lima nilai", items: nilai },
      },
      {
        title: "Cards:Numbered — pernyataan misi",
        props: {
          variant: "Numbered",
          title: "Enam misi",
          items: [
            { title: "Menyediakan bantuan cepat, tepat, dan efektif untuk korban bencana alam maupun konflik sosial." },
            { title: "Membangun kembali sekolah, rumah, fasilitas kesehatan, dan ekonomi melalui pendekatan partisipatif bersama masyarakat." },
            { title: "Mendorong rekonsiliasi lintas agama, budaya, dan kelompok sosial sebagai upaya perdamaian berkelanjutan." },
          ],
        },
      },
      {
        title: "Cards:RoleGrid — organ yayasan",
        props: {
          variant: "RoleGrid",
          title: "Empat organ",
          items: [
            { title: "Pembina", subTitle: "Trustees", body: "Individu pendiri dan/atau orang yang memiliki visi dan misi sama dengan yayasan. Pembina menetapkan arah dan mengawasi penyelenggaraan yayasan." },
            { title: "Pengawas", subTitle: "Supervisors", body: "Mengawasi dan memberi nasihat kepada Pengurus dalam menjalankan kegiatan yayasan. Pengawas diangkat oleh Pembina." },
          ],
        },
      },
      {
        title: "Cards:Steps — ladder empat kolom",
        props: { variant: "Steps", title: "Langkah transfer", items: cardSteps(transferSteps), shape: "ladder", columns: 4 },
      },
      {
        title: "Cards:Steps — streams",
        props: { variant: "Steps", title: "Lingkup kerja", items: cardSteps(categoryPages[firstCategory.slug].streams) },
      },
      {
        title: "Cards:Images — lembaga pemerintah",
        props: { variant: "Images", title: "Lembaga pemerintah", subTitle: `${governmentPartners.length} mitra`, items: cardPartners(governmentPartners) },
      },
      {
        title: "Cards:Images — dunia usaha",
        props: { variant: "Images", title: "Dunia usaha", items: cardPartners(businessPartners) },
      },
      {
        title: "Cards:Images — perguruan tinggi",
        props: { variant: "Images", title: "Perguruan tinggi", items: cardPartners(universityPartners), foot: ["Daftar dan logo mengikuti data yayasan.", "Nama tanpa logo adalah contoh tata letak."] },
      },
      {
        title: "Cards:Images — lembaga NGO",
        props: { variant: "Images", title: "Lembaga NGO", items: cardPartners(ngoPartners) },
      },
      {
        title: "Cards:Images — mitra luar negeri",
        props: { variant: "Images", title: "Mitra luar negeri", items: cardPartners(internationalPartners) },
      },
      {
        title: "Cards:Figures — angka laporan",
        props: {
          variant: "Figures",
          title: "Angka kegiatan",
          items: figures.map(({ value, label }) => ({ title: value, subTitle: label })),
          foot: [
            "Sumber: Yayasan Nurani Dunia — Pendidikan & Dream School; Tentang Kami; catatan jembatan gantung.",
            "Angka kegiatan, bukan klaim dampak.",
          ],
        },
      },
      {
        title: "Cards:History — linimasa dengan dan tanpa foto",
        props: {
          variant: "History",
          title: "Linimasa",
          items: [
            { subTitle: "1999", title: "Yayasan berdiri", body: "Bersama akademisi, wartawan, dan aktivis, YND didirikan dengan semangat <em>Kita Semua Bersaudara</em>." },
            { subTitle: "2004", title: "Aceh", body: "Gempa dan tsunami memicu respon cepat; bantuan darurat berlanjut menjadi rehabilitasi dan rekonstruksi partisipatif.", file: "/assets/img/hero-aceh.jpg", alt: "Upacara bendera di depan bangunan yang rusak di Aceh." },
          ],
        },
      },
      {
        title: "Cards:SubPrograms — rail sub-program",
        props: {
          variant: "SubPrograms",
          title: "Sub program",
          subTitle: "Bagian-bagian di dalam program ini.",
          items: subPrograms[firstCategory.slug],
        },
      },
      {
        title: "Cards:ProgramStack — lembar program beranda",
        fullBleed: true,
        props: {
          variant: "ProgramStack",
          title: mockHomeCopy.programs.title,
          moreLabel: mockHomeCopy.programs.all,
          items: programStackItems,
        },
      },
      {
        title: "Cards:Levels — lima level keterlibatan",
        fullBleed: true,
        props: {
          variant: "Levels",
          title: mockHomeCopy.levels.title,
          intro: mockHomeCopy.levels.intro,
          levelLabel: mockHomeCopy.levels.levelLabel,
          items: levelItems,
        },
      },
      {
        title: "Cards:Numbers — angka kegiatan beranda",
        fullBleed: true,
        props: {
          variant: "Numbers",
          title: mockHomeCopy.figures.title,
          intro: mockHomeCopy.figures.intro,
          ctaLabel: mockHomeCopy.figures.cta,
          source: mockHomeCopy.figures.source,
          items: cardFigures(mockHomeCopy.figures.items),
        },
      },
      {
        title: "Cards:PartnerWall — dinding mitra beranda",
        fullBleed: true,
        props: {
          variant: "PartnerWall",
          title: mockHomeCopy.partners.title,
          intro: mockHomeCopy.partners.intro,
          categories: mockHomeCopy.partners.categories,
          logoAlt: mockHomeCopy.partners.logoAlt,
          moreLabel: mockHomeCopy.partners.allCta,
          items: cardPartners(mockHomeCopy.partners.items),
        },
      },
      {
        title: "Cards:Timeline — linimasa beranda",
        fullBleed: true,
        props: {
          variant: "Timeline",
          title: mockHomeCopy.timeline.title,
          intro: mockHomeCopy.timeline.intro,
          ctaLabel: mockHomeCopy.timeline.cta,
          items: timelineItems,
        },
      },
    ],
    usage: `<Cards variant="Basic" title="Lima nilai" items={[{ title: "Transparansi", body: "Dokumen dapat diperiksa publik." }]} />
<Cards variant="Numbered" title="Misi" items={[{ title: "Menyediakan bantuan cepat, tepat, dan efektif." }]} />
<Cards variant="RoleGrid" title="Organ" items={[{ title: "Pembina", subTitle: "Trustees", body: "Menetapkan arah yayasan." }]} />
<Cards variant="Steps" title="Langkah transfer" items={cardSteps(transferSteps)} shape="ladder" columns={4} />
<Cards variant="Images" title="Mitra" items={[{ title: "Contoh mitra", file: "contoh.png" }]} />
<Cards variant="Figures" title="Angka kegiatan" items={[{ title: "33", subTitle: "Tempat program", body: "Kegiatan" }]} />
<Cards variant="History" title="Linimasa" items={[{ subTitle: "1999", title: "Yayasan berdiri", body: "Bersama akademisi, wartawan, dan aktivis, YND didirikan." }]} />
<Cards variant="SubPrograms" title="Sub program" subTitle="Bagian-bagian di dalam program ini." items={subPrograms[category.slug]} />
<Cards variant="ProgramStack" title="Contoh Enam Program" moreLabel="Lihat semua program" items={homeProgramItems(home)} />
<Cards variant="Levels" title="Lima level keterlibatan" intro="Pengantar level." levelLabel="Level {n}" items={homeLevelItems(home)} />
<Cards variant="Numbers" title="Hasil kerja kami" intro="Pengantar angka." ctaLabel="Lihat Laporan Lengkap" source="Angka kegiatan, bukan klaim dampak." items={homeFigureItems(home)} />
<Cards variant="PartnerWall" title="Mitra kami" intro="Pengantar mitra." categories={["Pemerintah", "Korporasi"]} logoAlt="Logo {name}" moreLabel="Semua Mitra" items={[{ title: "PwC", file: "pwc.png" }]} />
<Cards variant="Timeline" title="Sejarah Yayasan" intro="Pengantar linimasa." ctaLabel="Lihat Selengkapnya" items={homeTimelineItems(home)} />`,
  },
  {
    slug: "links",
    name: "Links",
    file: "shared/Links.astro",
    summary: "Satu band tautan dengan tiga varian: Documents untuk publikasi, Pages untuk indeks halaman, dan Compact untuk baris publikasi beranda. Semuanya memakai LinkItem[] yang sama; title wajib, field lain opsional.",
    props: [
      { name: "variant", type: '"Documents" | "Pages" | "Compact"', description: "Wajib. Memilih daftar dokumen, kartu tautan halaman, atau baris publikasi kompak beranda." },
      ...sectionProps("title", "foot"),
      { name: "subTitle", type: "string", description: "Opsional. Teks pendamping judul bagian." },
      { name: "items", type: "LinkItem[]", description: "Wajib. Satu antarmuka untuk ketiga varian, diekspor dari lib/types.ts dan Links.astro." },
      { name: "items[].title", type: "string", description: "Wajib. Judul dokumen atau halaman; teks biasa." },
      { name: "items[].subTitle", type: "string", description: "Opsional. Documents/Compact: tahun." },
      { name: "items[].body", type: "string", description: "Opsional. Documents/Compact: jenis (teks biasa). Pages: deskripsi HTML; escape teks dari data." },
      { name: "items[].file", type: "string", description: "Opsional. Documents/Compact: URL dokumen. Menjadi tautan unduh; tanpa file/href, judul dan aksi tanpa tautan." },
      { name: "items[].href", type: "string", description: "Opsional. Pages/Compact: URL halaman atau dokumen tujuan." },
      { name: "items[].action", type: "string", description: "Opsional. Documents: label unduh atau catatan arsip; default 'Unduh dokumen' / 'Arsip'." },
      { name: "items[].image", type: "string", description: "Opsional. Compact: URL gambar mini baris; default gambar publikasi beranda." },
      { name: "items[].alt", type: "string", description: "Opsional. Compact: teks alternatif gambar mini; default dekoratif." },
      { name: "paper", type: "boolean", description: "Opsional. Latar grey-green untuk band; gunakan ini alih-alih variant=\"paper\"." },
      { name: "moreLabel", type: "string", description: "Khusus Compact: label tautan ke halaman laporan; default allCta beranda." },
      { name: "detailLabel", type: "string", description: "Khusus Compact: label tombol detail tiap baris; default detail beranda." },
      { name: "downloadLabel", type: "string", description: "Khusus Compact: label tombol unduh; default download beranda." },
      { name: "archiveNote", type: "string", description: "Khusus Compact: catatan untuk baris tanpa tautan; default archiveNote beranda." },
    ],
    demos: [
      {
        title: "Links:Documents — daftar laporan",
        props: {
          variant: "Documents",
          title: "Publikasi & laporan",
          items: linkDocuments(publications),
        },
      },
      {
        title: "Links:Compact — publikasi beranda",
        props: {
          variant: "Compact",
          title: mockHomeCopy.publications.title,
          moreLabel: mockHomeCopy.publications.allCta,
          detailLabel: mockHomeCopy.publications.detail,
          downloadLabel: mockHomeCopy.publications.download,
          archiveNote: mockHomeCopy.publications.archiveNote,
          items: mockHomeCopy.publications.items.map(({ year, type, title, href }) => ({
            title,
            subTitle: year,
            body: type,
            href: href ?? undefined,
          })),
        },
      },
      {
        title: "Links:Pages — cerita terkait",
        props: {
          variant: "Pages",
          paper: true,
          title: "Cerita terkait",
          foot: ["Catatan lapangan dari arsip yayasan; angka hanya yang diterbitkan.", "Foto: Yayasan Nurani Dunia"],
          items: linkPages([
            { href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/", title: "Pusat Pelatihan Meunasah Manyang, Aceh", description: "Aceh Peace and Empowerment Center menjadi ruang belajar, pelatihan kerja, dan pemberdayaan komunitas." },
            { href: "/kabar/aceh-pemberdayaan-ekonomi/", title: "Aceh, Pemberdayaan Ekonomi", description: "Peralatan usaha, pelatihan keramik, dan bengkel rumah kayu membantu warga membangun kembali penghidupan." },
          ]),
        },
      },
      {
        title: "Links:Pages — program lain di kategori ini",
        props: {
          variant: "Pages",
          title: "Program lain di kategori ini",
          items: linkPages(otherPrograms(samplePost).map((other) => ({
            href: postUrl(other, sampleCategory.slug),
            title: other.title,
            description: escapeHtml(other.excerpt),
          }))),
        },
      },
    ],
    usage: `<Links variant="Documents" title="Publikasi & laporan" items={linkDocuments(publications)} />
<Links variant="Pages" paper title="Cerita terkait" items={linkPages(items)} />
<Links variant="Compact" title="Publikasi & laporan" moreLabel="Lihat Semua Publikasi" detailLabel="Lihat Detail" downloadLabel="Unduh" archiveNote="Arsip menyusul" items={homePublicationItems(home)} />`,
  },
  {
    slug: "programs-section",
    name: "ProgramsSection",
    file: "shared/ProgramsSection.astro",
    summary: "Lima tampilan: Programs (bawaan) membungkus ProgramList — kartu rekaman program atau catatan kosong; Hero menampilkan lead beranda dengan CTA opsional dan carousel catatan lapangan; HeroNotes adalah lead \"Catatan Lapangan\" — kolom salinan di atas kertas hangat bersanding foto dokumenter berwarna dengan kartu catatan yang menyatu pada tepi foto; HeroPoster adalah lead poster — foto lapangan penuh warna, pelat judul biru, dan docket catatan lapangan di atas kertas; HeroRibbon adalah lead kampanye — bidang biru dengan judul Spectral miring dan tombol pil di atas pita penuh tiga catatan lapangan di atas kertas hangat.",
    props: [
      { name: "variant", type: '"Programs" | "Hero" | "HeroNotes" | "HeroPoster" | "HeroRibbon"', default: '"Programs"', description: "Opsional. Programs untuk daftar rekaman; Hero untuk lead beranda; HeroNotes untuk lead Catatan Lapangan (pratinjau: /dev/components/programs-section/hero/1/); HeroPoster untuk lead poster (pratinjau: /dev/components/programs-section/hero/4/); HeroRibbon untuk lead kampanye berpita catatan lapangan (pratinjau: /dev/components/programs-section/hero/2/)." },
      { name: "posts", type: "Post[]", description: "Varian Programs: rekaman program." },
      ...sectionProps("title"),
      { name: "subTitle", type: "string", description: "Opsional. Teks pendamping judul bagian (varian Programs)." },
      { name: "cta", type: "HeroCta[]", description: "Khusus Hero dan HeroNotes: tombol CTA opsional; default dua tombol beranda. HeroNotes memetakan item pertama ke tombol utama dan gaya outline-light ke tombol hantu." },
      { name: "image", type: "HeroImage[]", description: "Khusus Hero dan HeroNotes: gambar dan kartu catatan lapangan opsional; default fieldNotes beranda." },
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Khusus varian Hero (Hero, HeroNotes, HeroPoster, HeroRibbon): bahasa teks bawaan; tautan dan deck mengikuti locale." },
      { name: "copy", type: "HomeCopy", description: "Opsional. Salinan beranda pengganti untuk varian Hero; default dari locale." },
    ],
    demos: [
      {
        title: "Terisi",
        props: { title: "Program di kategori ini", posts: postsIn(firstCategory.slug).slice(0, 2) },
      },
      {
        title: "Hero — bawaan beranda",
        fullBleed: true,
        props: { variant: "Hero", copy: mockHomeCopy },
        usage: `<ProgramsSection variant="Hero" />`,
      },
      {
        title: "HeroNotes — Catatan Lapangan",
        description: "Kertas hangat, foto dokumenter berwarna, dan kartu catatan lapangan yang duduk di tepi foto. Kartu dapat diklik penuh; tombol jeda menghentikan putar otomatis.",
        fullBleed: true,
        props: { variant: "HeroNotes", copy: mockHomeCopy },
        usage: `<ProgramsSection variant="HeroNotes" />`,
      },
      {
        title: "HeroPoster — poster catatan lapangan",
        description: "Foto lapangan penuh warna di belakang pelat judul biru, dengan docket catatan lapangan di atas kertas: judul, ringkasan, tempat dan tanggal, tab 01–03, serta kontrol jeda dan navigasi.",
        fullBleed: true,
        props: { variant: "HeroPoster", copy: mockHomeCopy },
        usage: `<ProgramsSection variant="HeroPoster" />`,
      },
      {
        title: "HeroRibbon — pita catatan lapangan",
        description: "Bidang biru utama dengan judul Spectral miring, deck Manrope, tombol pil, dan indeks 01–03; di bawahnya pita penuh tiga catatan lapangan di atas kertas hangat — foto berwarna saat aktif, tag cyan, bilah progres, serta kontrol jeda dan navigasi.",
        fullBleed: true,
        props: { variant: "HeroRibbon", copy: mockHomeCopy },
        usage: `<ProgramsSection variant="HeroRibbon" />`,
      },
    ],
    usage: `<ProgramsSection title="Program di kategori ini" posts={list} />
<ProgramsSection variant="Hero" cta={heroCtas} image={heroImages} />
<ProgramsSection variant="HeroNotes" locale="id" />
<ProgramsSection variant="HeroPoster" locale="id" />
<ProgramsSection variant="HeroRibbon" locale="id" />`,
  },
  {
    slug: "map-section",
    name: "MapSection",
    file: "shared/MapSection.astro",
    summary: "Tiga varian: Default (peta ds03 dalam map-grid dengan content HTML di sampingnya), Overview (peta titik beranda dengan label wilayah/tempat), dan Cities (peta titik beranda yang sama dengan daftar kota yang halaman detailnya tersedia).",
    props: [
      { name: "variant", type: '"Default" | "Overview" | "Cities"', default: '"Default"', description: "Opsional. Default untuk peta halaman dalam; Overview untuk blok wilayah beranda; Cities untuk daftar kota berhalaman detail." },
      { name: "content", type: "string (HTML)", description: "Varian Default: HTML di samping peta; escape teks dari data yang tidak tepercaya." },
      { name: "subTitle", type: "string", description: "Opsional. Teks pendamping judul bagian (Default)." },
      { name: "focus", type: "Focus | Focus[] | null", description: "Varian Default: satu tempat untuk detail, array tempat untuk peta wilayah; null untuk jangkauan luas tanpa titik." },
      ...sectionProps("title", "brush"),
      { name: "intro", type: "string", description: "Overview/Cities: paragraf pengantar di samping judul." },
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Overview/Cities: bahasa teks bawaan." },
      { name: "copy", type: "HomeCopy", description: "Overview/Cities: salinan beranda pengganti; default dari locale." },
    ],
    demos: [
      {
        title: "Overview — blok wilayah beranda",
        fullBleed: true,
        props: { variant: "Overview", copy: mockHomeCopy },
        usage: `<MapSection variant="Overview" copy={home} />`,
      },
      {
        title: "/wilayah/ — kota tersedia",
        fullBleed: true,
        props: {
          variant: "Cities",
          title: "Peta & daftar",
          intro: "Peta dan daftar kota yang halaman detailnya sudah tersedia.",
        },
      },
      {
        title: "/wilayah/[tempat]/ — peta tempat",
        props: {
          title: "Peta tempat",
          subTitle: "Peta skematis; daftar lengkap di halaman Wilayah.",
          brush: true,
          focus: placeCoords[placePageList[0].name] ? { name: placePageList[0].name, ...placeCoords[placePageList[0].name] } : null,
          content: mapPlaceContent("id", placePageList[0].mapContent),
        },
      },
      {
        title: "/program/[kategori]/[slug]/ — wilayah program",
        props: {
          title: "Wilayah program",
          subTitle: "Peta skematis; daftar lengkap di halaman Wilayah.",
          brush: true,
          focus: placeCoords[samplePost.place] ? { name: samplePost.place, ...placeCoords[samplePost.place] } : null,
          content: mapLocationContent("id", {
            name: samplePost.place,
            href: placePages[samplePost.place],
            national: placeRegion[samplePost.place] === "Nasional",
            program: true,
          }),
        },
      },
    ],
    usage: `<MapSection
  variant="Cities"
  title="Peta & daftar"
  intro="Peta dan daftar kota yang halaman detailnya sudah tersedia."
  locale={locale}
/>

<MapSection
  title="Peta tempat"
  subTitle="Peta skematis; daftar lengkap di halaman Wilayah."
  brush
  focus={point ? { name: place.name, ...point } : null}
  content={mapPlaceContent(place.mapContent)}
/>

<MapSection variant="Overview" copy={home} />`,
  },
  {
    slug: "prose-rail",
    name: "ProseRail",
    file: "shared/ProseRail.astro",
    summary:
      "Blok pengantar data-driven: kolom prose (paragraf HTML) plus rail aside opsional dari blok data — facts (dl), links (ul.plain), rule (hr), note (p.meta), link (text-link). Tanpa slot.",
    props: [
      { name: "prose", type: "string[]", description: "Paragraf kolom prose; HTML (boleh memuat strong/em)." },
      {
        name: "rail",
        type: "ProseRailData",
        description: "Opsional: { title, blocks: RailBlock[] }. Label aksesibel otomatis memakai title; tanpa rail tidak ada aside.",
      },
    ],
    demos: [
      {
        title: "Prose saja",
        props: {
          prose: [
            "Daftar ini memuat tempat yang muncul dalam program-program yayasan.",
            "Satu tempat dapat berisi lebih dari satu program.",
          ],
        },
      },
      {
        title: "Prose + rail",
        props: {
          prose: [
            "Struktur organisasi yayasan terdiri dari Pembina, Pengawas, Pengurus, dan Pelaksana.",
            "Rincian kewenangan diatur dalam Anggaran Dasar.",
          ],
          rail: {
            title: "Ringkas",
            blocks: [
              { kind: "facts", items: [{ term: "Kategori", detail: "6" }, { term: "Program", detail: "26" }, { term: "Tempat", detail: "33" }] },
              { kind: "links", items: [{ href: "/laporan/", label: "Laporan & publikasi" }] },
              { kind: "note", text: "Angka yang ditampilkan berasal dari catatan yayasan." },
              { kind: "rule" },
              { kind: "link", href: "/program/", label: "Lihat program →" },
            ],
          },
        },
      },
    ],
    usage: `<ProseRail
  prose={["Paragraf pengantar."]}
  rail={{
    title: "Ringkas",
    blocks: [{ kind: "facts", items: [{ term: "Program", detail: "26" }] }],
  }}
/>`,
  },
  {
    slug: "closing-cta",
    name: "ClosingCta",
    file: "shared/ClosingCta.astro",
    summary:
      "Pita penutup sistem desain (closing-cta): bidang sky paper, judul serif uppercase di kiri, salinan HTML dan deretan aksi pill biru/outline di kanan. body adalah HTML.",
    props: [
      { name: "title", type: "string", description: "Judul pita (h2)." },
      { name: "body", type: "string (HTML)", description: "Paragraf ajakan." },
      { name: "actions", type: "array of { href: string; label: string }", description: "Item pertama menjadi tombol pill biru; sisanya tombol pill outline biru. Semua tautan membuka di tab yang sama." },
    ],
    demos: [
      {
        title: "Standar",
        props: {
          title: "Langkah berikutnya",
          body: "Mulai dari program yang paling dekat dengan tempat Anda, atau periksa rekam jejak yayasan lebih dulu.",
          actions: [
            { href: "/program/", label: "Lihat enam program" },
            { href: "/laporan/", label: "Baca laporan" },
          ],
        },
      },
      {
        title: "Dokumen dengan tautan unduh",
        props: {
          title: "Dokumen",
          body: "<strong>Laporan Pertanggungjawaban</strong><br>PDF · 0,7 MB · diterbitkan Januari 2026.",
          actions: [
            { href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf", label: "Unduh laporan" },
            { href: "/laporan/", label: "Halaman laporan" },
          ],
        },
      },
      {
        title: "Dukungan program (pengganti SupportProgram)",
        props: {
          title: "Dukung program ini",
          body: "Dukungan untuk program ini masuk melalui rekening resmi yayasan. Konfirmasi transfer agar donasi tercatat.",
          actions: [
            { href: "/dukung/", label: "Dukung program" },
            { href: "/dukung/", label: "Cara transfer" },
          ],
        },
      },
      {
        title: "Langkah setelah artikel (pengganti ArticleNext)",
        props: {
          title: "Pahami programnya",
          body: "Kenali program di balik catatan ini dan tempat yayasan bekerja.",
          actions: [
            { href: "/program/penanganan-bencana-alam/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/", label: "Baca catatan program" },
            { href: "/program/penanganan-bencana-alam/", label: "Lihat kategori Penanganan Bencana Alam →" },
            { href: "/wilayah/", label: "Lihat tempat kerja →" },
          ],
        },
      },
    ],
    usage: `<ClosingCta
  title="Langkah berikutnya"
  body="Mulai dari program yang paling dekat dengan tempat Anda."
  actions={[
    { href: "/program/", label: "Lihat enam program" },
    { href: "/laporan/", label: "Baca laporan" },
  ]}
/>`,
  },
  {
    slug: "link-index",
    name: "LinkIndex",
    file: "shared/LinkIndex.astro",
    summary:
      "Indeks baris tautan DS03 (ds03-links): judul serif, deskripsi satu baris, panah bulat biru di kanan, dipisah garis hairline. body adalah HTML (boleh memuat <em>); escape teks dari data.",
    props: [
      {
        name: "items",
        type: "LinkItem[]",
        description: "Kartu tautan: title wajib; href atau file sebagai tujuan; body dirender sebagai HTML.",
      },
    ],
    demos: [
      {
        title: "Dua kartu",
        props: {
          items: linkPages([
            {
              href: "/program/pendidikan-dream-school/",
              title: "Pendidikan & Dream School",
              description: "Sekolah dibangun kembali, dengan perpustakaan, laboratorium, dan lapangan — Aceh sampai Papua.",
            },
            {
              href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
              title: "Posko Solidaritas untuk Aceh",
              description: "Relawan mengumpulkan bantuan di Jakarta; dari posko itu logistik bergerak ke penyintas Aceh.",
            },
          ]),
        },
      },
    ],
    usage: `<LinkIndex items={linkPages(items)} />`,
  },
  {
    slug: "quotes",
    name: "Quotes",
    file: "shared/Quotes.astro",
    summary: "Satu blok kutipan dengan dua varian: Pullquote untuk kutipan beratribusi dan Vision untuk pernyataan visi. Keduanya memakai kontrak QuoteItem yang sama.",
    props: [
      { name: "variant", type: '"Pullquote" | "Vision"', description: "Wajib. Memilih kutipan ringkas atau blok visi bertajuk." },
      { name: "body", type: "string (HTML)", description: "Wajib. Isi kutipan; boleh <em>. Escape teks dari data yang tidak tepercaya." },
      { name: "title", type: "string", description: "Opsional. Vision: judul bagian (h2); diabaikan oleh Pullquote." },
      { name: "subTitle", type: "string", description: "Opsional. Pullquote: atribusi di footer. Vision: catatan penjelas." },
    ],
    demos: [
      {
        title: "Quotes:Pullquote — dengan penekanan",
        props: {
          variant: "Pullquote",
          body: "Kami tidak membangun untuk warga; kami membangun <em>bersama</em> warga.",
          subTitle: "Catatan yayasan",
        },
      },
      {
        title: "Quotes:Vision — pernyataan visi",
        props: {
          variant: "Vision",
          title: "Visi",
          body: "Menjadi lembaga nirlaba yang mendorong lahirnya masyarakat Indonesia yang <em>damai, inklusif, mandiri, dan berdaya</em> — dengan menempatkan solidaritas sosial, pendidikan dan pemberdayaan sebagai kekuatan utama pembangunan bangsa.",
          subTitle: "Visi ini menuntun pilihan program: bukan hanya memulihkan apa yang rusak, tetapi membuka kesempatan baru bagi warga untuk menentukan arah hidupnya.",
        },
      },
    ],
    usage: `<Quotes variant="Pullquote" body={quote.text} subTitle={quote.source} />
<Quotes variant="Vision" title="Visi" body={visionText} subTitle={visionNote} />`,
  },
  {
    slug: "program-card",
    name: "ProgramCard",
    file: "shared/ProgramCard.astro",
    summary:
      "Satu kartu rekaman program: judul + kutipan, tempat + tanggal terbit, foto. Tertaut ke URL kanonik rekaman.",
    props: [
      { name: "post", type: "Post", description: "Rekaman program dari src/data/programs.ts." },
    ],
    demos: [{ title: "Dari data", props: { post: samplePost } }],
    usage: `<ProgramCard post={post} />`,
  },
  {
    slug: "program-list",
    name: "ProgramList",
    file: "shared/ProgramList.astro",
    summary: "Daftar kartu program, atau catatan kosong yang diterbitkan bila belum ada program.",
    props: [
      { name: "posts", type: "Post[]", description: "Rekaman program." },
    ],
    demos: [
      { title: "Terisi", props: { posts: postsIn(firstCategory.slug).slice(0, 2) } },
    ],
    usage: `<ProgramList posts={postsIn(category.slug)} />`,
  },
  {
    slug: "category-block",
    name: "CategoryBlock",
    file: "shared/CategoryBlock.astro",
    summary:
      "Satu blok kategori di indeks program: kepala bernomor, deskripsi, tiga kartu terbaru, dan tombol \"lihat semua\". Kategori kosong tetap tampil dengan catatan kosong.",
    props: [
      { name: "category", type: "Category", description: "Kategori program." },
      { name: "number", type: "number", description: "Posisi dalam daftar, 1-based (dirender 01, 02, …)." },
      { name: "posts", type: "Post[]", description: "Program dalam kategori (urut postsIn)." },
    ],
    demos: [
      { title: "Terisi", props: { category: firstCategory, number: 1, posts: postsIn(firstCategory.slug) } },
    ],
    usage: `<CategoryBlock category={category} number={index + 1} posts={postsIn(category.slug)} />`,
  },
  {
    slug: "principles",
    name: "Principles",
    file: "shared/Principles.astro",
    summary: "Grid prinsip/nilai: nama dan satu baris penjelasan.",
    props: [
      { name: "items", type: "{ title, body }[]", description: "Pasangan nama + penjelasan." },
    ],
    demos: [{ title: "Lima nilai", props: { items: nilai } }],
    usage: `<Principles items={[{ title: "Transparansi", body: "Dokumen dapat diperiksa publik." }]} />`,
  },
  {
    slug: "steps",
    name: "Steps",
    file: "shared/Steps.astro",
    summary:
      "Langkah bernomor dalam dua bentuk: \"streams\" (article.stream, lingkup kerja) dan \"ladder\" (div.rung, langkah transfer). Nomor dibangkitkan; body adalah HTML. columns={4} menambah ladder--four.",
    props: [
      { name: "items", type: "{ title, body }[]", description: "Langkah; body dirender sebagai HTML." },
      { name: "variant", type: '"streams" | "ladder"', default: '"streams"', description: "Bentuk blok." },
      { name: "columns", type: "4", description: "Hanya ladder: empat kolom (ladder--four)." },
    ],
    demos: [
      { title: "Streams (lingkup kerja)", props: { items: categoryPages[firstCategory.slug].streams } },
      { title: "Ladder empat kolom (transfer)", props: { items: transferSteps, variant: "ladder", columns: 4 } },
    ],
    usage: `<Steps items={transferSteps} variant="ladder" columns={4} />`,
  },
  {
    slug: "figure-grid",
    name: "FigureGrid",
    file: "shared/FigureGrid.astro",
    summary: "Angka kegiatan: nilai + label, opsional dengan baris jenis/periode. Bukan klaim dampak.",
    props: [
      { name: "items", type: "{ value, label, type? }[]", description: "type menambah baris jenis/periode." },
    ],
    demos: [
      { title: "Tanpa jenis (laporan)", props: { items: figures.map(({ value, label }) => ({ value, label })) } },
    ],
    usage: `<FigureGrid items={figures} />`,
  },
  {
    slug: "pub-list",
    name: "PubList",
    file: "shared/PubList.astro",
    summary:
      "Daftar publikasi dengan LinkItem[]: subTitle = tahun, body = jenis, file = URL dokumen, action = label aksi.",
    props: [
      { name: "items", type: "LinkItem[]", description: "Tanpa file/href, judul tanpa tautan dan aksi memakai span." },
    ],
    demos: [
      { title: "Kompak (laporan)", props: { items: linkDocuments(publications) } },
    ],
    usage: `<PubList items={linkDocuments(publications)} />`,
  },
  {
    slug: "support-grid",
    name: "SupportGrid",
    file: "shared/SupportGrid.astro",
    summary:
      "Grid dukungan: judul, intro (HTML), rekening resmi, dan gambar QR donasi resmi di sampingnya.",
    props: [
      { name: "title", type: "string", description: "Judul dukungan (h2)." },
      { name: "intro", type: "string (HTML)", description: "Paragraf di bawah judul." },
      { name: "banks", type: "Bank[]", description: "Rekening yang ditampilkan." },
    ],
    demos: [
      {
        title: "Halaman Dukung (semua bank)",
        props: {
          title: "Dukung lewat rekening resmi.",
          intro: "Transfer ke salah satu rekening bank di bawah, dalam rupiah atau dolar AS. Simpan bukti transfer dan konfirmasi agar donasi tercatat.",
          banks,
        },
      },
    ],
    usage: `<SupportGrid
  title="Dukung lewat rekening resmi."
  intro="Transfer ke rekening resmi yayasan."
  banks={banks}
/>`,
  },
  {
    slug: "support-accounts",
    name: "SupportAccounts",
    file: "shared/SupportAccounts.astro",
    summary:
      "Seksi dukungan dengan dua varian: Default membungkus SupportGrid dengan judul, rekening resmi, dan gambar QR untuk halaman Dukung; Compact menampilkan blok dukungan beranda (bank pertama dengan tombol salin, gambar QR donasi).",
    props: [
      { name: "variant", type: '"Default" | "Compact"', default: '"Default"', description: "Default: SupportGrid halaman Dukung. Compact: blok dukungan beranda." },
      { name: "title", type: "string", description: "Default: judul dukungan (h2)." },
      { name: "intro", type: "string (HTML)", description: "Default: paragraf di bawah judul." },
      { name: "banks", type: "Bank[]", description: "Rekening yang ditampilkan; default data rekening resmi." },
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Compact: opsional. Bahasa teks dukungan beranda." },
      { name: "copy", type: "HomeCopy", description: "Compact: opsional. Salinan beranda pengganti; default dari locale." },
    ],
    demos: [
      {
        title: "Polos (Dukung)",
        props: {
          title: "Dukung lewat rekening resmi.",
          intro: "Transfer ke salah satu rekening bank di bawah, dalam rupiah atau dolar AS. Simpan bukti transfer dan konfirmasi agar donasi tercatat.",
          banks,
        },
      },
      {
        title: "Compact — blok dukungan beranda",
        props: { variant: "Compact", copy: mockHomeCopy, banks },
        fullBleed: true,
      },
    ],
    usage: `<SupportAccounts
  variant="Default"
  title="Dukung lewat rekening resmi."
  intro="Transfer ke rekening resmi yayasan."
  banks={banks}
/>
<SupportAccounts variant="Compact" locale={locale} copy={home} />`,
  },
  {
    slug: "bank-accounts",
    name: "BankAccounts",
    file: "shared/BankAccounts.astro",
    summary: "Rekening resmi: satu kartu per bank dengan rupiah, dolar, SWIFT, dan nama pemilik.",
    props: [
      { name: "banks", type: "Bank[]", description: "Dari src/data/support.ts." },
    ],
    demos: [
      { title: "Semua bank (dukung)", props: { banks } },
    ],
    usage: `<BankAccounts banks={banks} />`,
  },
  {
    slug: "partner-logos",
    name: "PartnerLogos",
    file: "shared/PartnerLogos.astro",
    summary: "Dinding logo mitra. Entri dengan file menampilkan logo; entri nama-saja menampilkan varian teks.",
    props: [
      { name: "items", type: "{ name, file? }[]", description: "file di bawah /assets/img/partners/." },
    ],
    demos: [{ title: "Campuran logo + teks", props: { items: partners.slice(0, 12) } }],
    usage: `<PartnerLogos items={partners} />`,
  },
  {
    slug: "article",
    name: "Article",
    file: "shared/Article.astro",
    summary:
      "Artikel data-driven DS03: kolom prose (ds03-prose) plus rail paper (ds03-side), dirender dari data blok — bukan slot. Badan: lead, heading, paragraph, meta, figure, gallery, quote. Rail: note (anchor + kicker) atau summary (fakta + catatan + tautan). Slot \"side\" menambah isi rail (kartu penulis, bagikan, donasi).",
    props: [
      {
        name: "body",
        type: "ArticleBlock[]",
        description: "Blok berurutan: lead | heading(id?) | paragraph | meta | figure | gallery | quote. Teks quote adalah HTML.",
      },
      {
        name: "rail",
        type: "ArticleRail",
        description: "note: anchors + kicker; summary: title + facts (detail HTML) + note + links.",
      },
      { name: "class", type: "string", description: "Opsional. Kelas tambahan pada akar artikel (misalnya ProgramArticle)." },
    ],
    demos: [
      {
        title: "Catatan (rail note)",
        props: {
          body: [
            { kind: "lead", text: "Paragraf pembuka artikel." },
            { kind: "heading", id: "subjudul", text: "Subjudul" },
            { kind: "paragraph", text: "Isi paragraf berikutnya." },
            { kind: "meta", text: "Dokumentasi kegiatan dari arsip yayasan." },
            { kind: "figure", src: "/assets/img/aid-convoy.jpg", alt: "Truk bantuan di Aceh.", caption: "Truk bantuan di Aceh." },
            {
              kind: "gallery",
              figures: [
                { src: "aid-convoy.jpg", alt: "Truk bantuan di Aceh.", caption: "Distribusi bantuan." },
                { src: "hero-aceh.jpg", alt: "Upacara bendera di Aceh.", caption: "Kegiatan bersama warga." },
              ],
            },
          ],
          rail: {
            kind: "note",
            kicker: "Catatan lapangan · Contoh",
            anchors: [{ href: "#subjudul", label: "Subjudul" }],
          },
        },
      },
      {
        title: "Rekaman program (rail summary)",
        props: {
          body: [
            { kind: "heading", text: "Yang dikerjakan" },
            { kind: "paragraph", text: "Paragraf isi program." },
            { kind: "quote", text: "Kutipan dengan <em>penekanan</em>.", source: "Tentang Kami, Yayasan Nurani Dunia" },
          ],
          rail: {
            kind: "summary",
            title: "Ringkas",
            facts: [
              { term: "Kategori", detail: '<a href="/program/penanganan-bencana-alam/">Penanganan Bencana Alam</a>' },
              { term: "Tempat", detail: "Aceh" },
            ],
            note: "Catatan rail: contoh tata letak, bukan klaim resmi.",
            links: [
              { href: "/program/penanganan-bencana-alam/", label: "← Semua program kategori ini" },
              { href: "/laporan/", label: "Laporan & publikasi" },
            ],
          },
        },
      },
    ],
    usage: `<Article
  body={[
    { kind: "lead", text: "Pembuka." },
    { kind: "heading", id: "posko", text: "Subjudul" },
    { kind: "paragraph", text: "Isi." },
  ]}
  rail={{ kind: "note", kicker, anchors: [{ href: "#posko", label: "Subjudul" }] }}
/>`,
  },
  {
    slug: "note-rail",
    name: "NoteRail",
    file: "shared/NoteRail.astro",
    summary: "Rail catatan kabar di aside paper (ds03-side): anchor dalam halaman, tautan kembali, dan kicker catatan. Article memakainya untuk rail kind \"note\".",
    props: [
      { name: "anchors", type: "{ href, label }[]", description: "Daftar anchor dalam halaman." },
      { name: "kicker", type: "string", description: "Kicker catatan, ditampilkan di bawah." },
    ],
    demos: [
      {
        title: "Rail catatan",
        props: {
          kicker: "Catatan lapangan · Penanganan Bencana Alam",
          anchors: [
            { href: "#posko", label: "Dari showroom kosong menjadi posko" },
            { href: "#pemulihan", label: "Bantuan darurat, lalu pemulihan" },
            { href: "#terbuka", label: "Apa yang belum selesai?" },
          ],
        },
      },
    ],
    usage: `<NoteRail kicker={kicker} anchors={[{ href: "#posko", label: "Dari showroom kosong menjadi posko" }]} />`,
  },

  {
    slug: "page-refs",
    name: "PageRefs",
    file: "shared/PageRefs.astro",
    summary:
      "Daftar halaman pemakai komponen: tautan per halaman statis; rute dinamis menampilkan pola, jumlah halaman, dan satu tautan contoh. Dipakai kartu daftar top-level dan halaman showcase.",
    props: [
      { name: "pages", type: "PageRef[]", description: "Referensi halaman dari audit build: route, dynamic?, count?, example?." },
    ],
    demos: [
      {
        title: "Statis + dinamis",
        props: {
          pages: [
            { route: "/dukung/" },
            { route: "/tentang/" },
            { route: "/program/[kategori]/", dynamic: true, count: 6, example: "/program/penanganan-bencana-alam/" },
          ],
        },
      },
    ],
    usage: `<PageRefs pages={pages} />`,
  },
  // ---------------------------------------------------------------- Tentang
  {
    slug: "participation",
    name: "Participation",
    file: "tentang/Participation.astro",
    summary: "Blok partisipasi dengan judul, pengantar, daftar prinsip, dan aside dukungan. Seluruh isi diberikan melalui props teks biasa.",
    props: [
      { name: "title", type: "string", description: "Wajib. Judul bagian." },
      { name: "text", type: "string", description: "Wajib. Paragraf pengantar." },
      { name: "items", type: "string[]", description: "Wajib. Daftar prinsip partisipasi." },
      { name: "aside.title", type: "string", description: "Wajib. Judul panel dukungan." },
      { name: "aside.text", type: "string", description: "Wajib. Paragraf panel dukungan." },
      { name: "aside.link.href", type: "string", description: "Wajib. URL tautan panel." },
      { name: "aside.link.label", type: "string", description: "Wajib. Label tautan panel." },
    ],
    demos: [{
      title: "Blok partisipasi",
      props: {
        title: "Partisipasi masyarakat",
        text: "Dalam setiap kegiatan atau program, YND mengutamakan keterlibatan masyarakat dan semangat gotong royong yang inklusif serta integratif. Warga tidak hanya menerima manfaat; mereka ikut merencanakan, membangun, dan mengelola.",
        items: [
          "Mendorong terbentuknya lembaga sosial masyarakat lokal, dari dalam maupun luar daerah, selama visi dan prinsip kerjanya sejalan dengan YND.",
          "Membuka ruang bagi individu, pemerintah, sektor swasta, dan lembaga sosial yang memiliki tujuan sejalan untuk mendukung kerja yayasan.",
        ],
        aside: {
          title: "Dukungan kerja",
          text: "YND bekerja bersama lembaga pemerintah, dunia usaha, perguruan tinggi, lembaga NGO, dan mitra luar negeri yang memiliki tujuan sejalan dengan yayasan.",
          link: { href: "/mitra/", label: "Lihat mitra" },
        },
      },
    }],
    usage: `<Participation
  title="Partisipasi masyarakat"
  text={participationText}
  items={participationItems}
  aside={{
    title: "Dukungan kerja",
    text: supportText,
    link: { href: "/mitra/", label: "Lihat mitra" },
  }}
/>`,
  },
  {
    slug: "contact-grid",
    name: "ContactGrid",
    file: "tentang/ContactGrid.astro",
    summary:
      "Grid halaman Kontak: detail kontak dan formulir mailto dari props. Validasi tetap berbahasa Indonesia; perilaku ada di src/scripts/site.js dan memakai id tetap.",
    props: [
      { name: "details.title", type: "string", description: "Wajib. Judul detail kontak." },
      { name: "details.items", type: "{ term: string; detail: string }[]", description: "Wajib. Label dan isi HTML setiap entri; escape teks yang berasal dari data." },
      { name: "details.note", type: "string", description: "Wajib. Catatan keamanan dalam teks biasa." },
      { name: "form.title", type: "string", description: "Wajib. Judul formulir." },
      { name: "form.intro", type: "string", description: "Wajib. Pengantar formulir." },
      { name: "form.recipient", type: "string", description: "Wajib. Alamat surel penerima, dipakai saat membuka aplikasi surel." },
      { name: "form.labels", type: "{ name: string; email: string; topic: string; message: string }", description: "Wajib. Label kolom; ID dan nama kolom tetap untuk validasi." },
      { name: "form.topics", type: "string[]", description: "Wajib. Pilihan topik, urut sesuai tampilan." },
      { name: "form.messageHint", type: "string", description: "Wajib. Petunjuk pengisian pesan." },
      { name: "form.consentLabel", type: "string", description: "Wajib. Teks persetujuan." },
      { name: "form.submitLabel", type: "string", description: "Wajib. Label tombol kirim." },
      { name: "form.note", type: "string", description: "Wajib. Catatan HTML di bawah formulir; escape teks yang berasal dari data." },
    ],
    demos: [
      {
        title: "Grid kontak",
        description: "Formulir membuka aplikasi surel lewat site.js; di showcase tanpa JS, tombol tidak mengirim.",
        props: { details: contactDetails, form: contactForm },
      },
    ],
    usage: `<ContactGrid details={contactDetails} form={contactForm} />`,
  },

  // ---------------------------------------------------------------- Kabar
  {
    slug: "news-section",
    name: "NewsSection",
    file: "kabar/NewsSection.astro",
    summary: "Satu antarmuka NewsItem[] untuk empat tampilan: highlights (kartu sorotan), feed (kartu bertanggal dengan contoh pagination), press (baris rilis pers contoh), dan compact (blok beranda: satu cerita utama plus kartu ringkas). Tautan, foto, label kategori, tanggal, dan meta opsional; hanya title wajib.",
    props: [
      { name: "variant", type: '"highlights" | "feed" | "press" | "compact"', description: "Wajib. Memilih tata letak, judul default, dan chrome seksi." },
      { name: "title", type: "string", description: "Opsional. Timpa judul default: Sorotan / Kabar lainnya / Rilis pers / Kabar." },
      { name: "moreLabel", type: "string", description: "Khusus compact. Label tautan ke halaman kabar; default \"Lihat Semua Kabar\"." },
      { name: "items", type: "NewsItem[]", description: "Antarmuka bersama untuk semua varian. title wajib; href, image, alt, kicker, linkLabel, date, dateLabel, meta opsional. Compact memakai item pertama sebagai cerita utama dan sisanya sebagai kartu ringkas." },
    ],
    demos: [
      {
        title: "Highlights — pengganti HighlightsSection",
        props: {
          variant: "highlights",
          items: [
            { href: "/dukung/", image: "/assets/img/team.jpg", alt: "Relawan dan truk logistik Yayasan Nurani Dunia.", kicker: "Dukung", title: "Dukung program yang sedang berjalan", linkLabel: "Lihat cara mendukung →" },
            { href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/", image: "/assets/img/aid-convoy.jpg", alt: "Truk bantuan di Aceh.", kicker: "Penanganan Bencana Alam", title: "Posko Solidaritas untuk Aceh: Komitmen yang Terus Hidup", linkLabel: "Baca cerita →" },
          ],
        },
      },
      {
        title: "Feed — pengganti FeedSection",
        props: {
          variant: "feed",
          items: [
            { image: "/assets/img/garden.jpg", alt: "Dua siswa memegang sayuran hijau di kantin sekolah.", kicker: "Pemberdayaan Masyarakat", title: "Kantin Sehat untuk Jakarta Cerdas dan Berkelanjutan", date: "2025-09-23", dateLabel: "23 September 2025" },
            { image: "/assets/img/microenterprise.jpg", alt: "Anak-anak membaca buku di taman bacaan komunitas.", kicker: "Membangun Komunitas", title: "Kiprah YND di Jakarta", date: "2025-09-23", dateLabel: "23 September 2025" },
          ],
        },
      },
      {
        title: "Press — pengganti PressSection",
        props: {
          variant: "press",
          items: [
            { date: "2025-09-24", dateLabel: "24 September 2025", title: "Catatan media: Posko Solidaritas Aceh dan pemulihan jangka panjang" },
            { date: "2025-09-23", dateLabel: "23 September 2025", title: "Pernyataan tentang kantin sehat dan kualitas hidup warga Jakarta" },
          ],
        },
      },
      {
        title: "Compact — pengganti HomeNewsArchive",
        fullBleed: true,
        props: {
          variant: "compact",
          title: "Kabar",
          moreLabel: "Lihat Semua Kabar",
          items: [
            {
              href: "/kabar/contoh-berita-utama/",
              image: "/assets/img/aid-handover.jpg",
              alt: "Contoh foto berita utama.",
              kicker: "Catatan lapangan",
              title: "Contoh Berita Utama untuk Pratinjau Komponen",
              meta: "Kota Contoh · 24 September 2025",
            },
            { href: "/kabar/contoh-catatan-1/", image: "/assets/img/school-two-storey.jpg", alt: "Contoh foto catatan 1.", kicker: "Catatan lapangan", title: "Contoh Catatan Lapangan 1", meta: "Kota Contoh · 24 September 2025" },
            { href: "/kabar/contoh-catatan-2/", image: "/assets/img/training-wood.jpg", alt: "Contoh foto catatan 2.", kicker: "Catatan lapangan", title: "Contoh Catatan Lapangan 2", meta: "Kota Contoh · 23 September 2025" },
            { href: "/kabar/contoh-catatan-3/", image: "/assets/img/hero-aceh.jpg", alt: "Contoh foto catatan 3.", kicker: "Catatan lapangan", title: "Contoh Catatan Lapangan 3", meta: "Kota Contoh · 22 September 2025" },
          ],
        },
      },
    ],
    usage: `<NewsSection variant="highlights" items={highlights} />
<NewsSection variant="feed" items={feed} />
<NewsSection variant="press" items={releases} />
<NewsSection variant="compact" title={copy.news.title} moreLabel={copy.news.allCta} items={homeNewsItems(copy)} />

{/* Setiap varian menerima NewsItem[] yang sama. */}
<NewsSection
  variant="feed"
  title="Catatan yayasan"
  items={[
    { title: "Posko Solidaritas untuk Aceh", href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/", date: "2025-09-24" },
  ]}
/>`,
  },
  // ---------------------------------------------------------------- Chrome
  {
    slug: "language-picker",
    name: "LanguagePicker",
    file: "LanguagePicker.astro",
    summary: "Pemilih bahasa pada navigasi. Pada semua halaman konten (id/en/es/zh) memilih bahasa akan berpindah ke edisi bahasa yang sama dengan slug yang sama; halaman pratinjau komponen (/dev/components/) tidak memakai pemilih ini.",
    props: [
      { name: "class", type: "string", description: "Opsional. Kelas tampilan dari header: home-lang atau lang." },
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Opsional. Bahasa halaman saat ini; menentukan opsi terpilih dan label aksesibilitas." },
      { name: "translated", type: "boolean", default: "true", description: "Opsional. true pada halaman konten yang memiliki edisi di semua bahasa; opsi lain berupa tautan ke edisi bahasa yang sama." },
      { name: "copy", type: "HomeCopy", description: "Opsional. Salinan beranda pengganti; default dari locale." },
    ],
    demos: [
      { title: "Navigasi pill", props: { class: "home-lang", copy: mockHomeCopy }, usage: `<LanguagePicker class="home-lang" />` },
      { title: "Beranda bahasa Inggris", props: { class: "home-lang", locale: "en", translated: true, copy: mockHomeCopy }, usage: `<LanguagePicker class="home-lang" locale="en" translated />` },
    ],
    usage: `<LanguagePicker class="home-lang" />`,
  },
  {
    slug: "search-dialog",
    name: "SearchDialog",
    file: "SearchDialog.astro",
    summary:
      "Overlay pencarian. Perilaku ada di src/scripts/site.js; komponen ini hanya merender dialog dan indeks terlokalisasi dari src/data/home-i18n.ts. Tanpa site.js dialog tetap tersembunyi.",
    props: [
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Opsional. Bahasa teks dialog dan indeks pencarian." },
    ],
    demos: [
      {
        title: "Dialog (tersembunyi)",
        description:
          "Dirender tersembunyi; terbuka lewat tombol pencarian di masthead ketika site.js dimuat. Di showcase ini tidak ada JS, jadi yang tampak hanya catatan ini.",
        props: {},
        usage: `<SearchDialog />`,
      },
    ],
    usage: `<SearchDialog />`,
  },

  // ---------------------------------------------------------------- Home
  {
    slug: "home-header",
    name: "HomeHeader",
    file: "home/HomeHeader.astro",
    summary: "Navigasi pill beranda dan halaman dalam; varian interior memakai tautan serif. Di layar sempit bilah atas hanya menampilkan logo, pencarian, dan tombol menu; tautan, Dukung Kami, dan pemilih bahasa ada di panel menu.",
    props: [
      { name: "variant", type: '"home" | "interior"', default: '"home"', description: "Gaya navigasi beranda atau halaman dalam." },
      { name: "active", type: "string", description: "Seksi navigasi yang ditandai aktif." },
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Opsional. Bahasa teks navigasi pada edisi beranda." },
    ],
    demos: [
      { title: "Beranda", props: { variant: "home" }, usage: `<HomeHeader variant="home" />` },
      { title: "Halaman dalam", props: { variant: "interior", active: "program" }, usage: `<HomeHeader variant="interior" active="program" />` },
    ],
    usage: `<HomeHeader variant="interior" active="program" />`,
  },
  {
    slug: "home-footer",
    name: "HomeFooter",
    file: "home/HomeFooter.astro",
    summary: "Colophon deep-blue pada beranda dan halaman DS03: logo yayasan, navigasi, alamat, kontak, dan logo NGOsource.",
    props: [
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Opsional. Bahasa teks footer pada edisi beranda." },
    ],
    demos: [{ title: "Footer beranda dan halaman dalam", props: {}, usage: `<HomeFooter />` }],
    usage: `<HomeFooter />`,
  },
  {
    slug: "featured",
    name: "Featured",
    file: "home/Featured.astro",
    summary: "Sorotan usaha warga: salinan, tiga fakta, dan galeri foto yang dapat diganti dengan tombol.",
    props: [
      { name: "locale", type: '"id" | "en" | "es" | "zh"', default: '"id"', description: "Opsional. Bahasa teks sorotan." },
    ],
    demos: [{ title: "Sorotan usaha warga", props: { locale: "id" }, usage: `<Featured />` }],
    usage: `<Featured />`,
  },
  // ---------------------------------------------------------------- Program
  {
    slug: "program-article",
    name: "ProgramArticle",
    file: "program/ProgramArticle.astro",
    summary:
      "Badan artikel dan rail ringkasan rekaman program. Rekaman dengan teks arsip memakai paragrafnya sendiri; yang lain memakai paragraf contoh kategori. Salinan contoh tata letak, bukan klaim baru.",
    props: [
      { name: "post", type: "Post", description: "Rekaman program." },
      { name: "category", type: "Category", description: "Kategori rekaman." },
    ],
    demos: [{ title: "Dari data", props: { post: samplePost, category: sampleCategory }, usage: `<ProgramArticle post={post} category={category} />` }],
    usage: `<ProgramArticle post={post} category={category} />`,
  },
  {
    slug: "program-model",
    name: "ProgramModel",
    file: "program/ProgramModel.astro",
    summary: "\"Cara kami terlibat\" di indeks program: dua lapisan model (tiga tipe, tiga sifat) dengan ikon, skala, dan catatan kode sel. Konten contoh tetap di komponen; tanpa props.",
    props: [],
    demos: [{ title: "Seperti di indeks program", props: {}, usage: `<ProgramModel />` }],
    usage: `<ProgramModel />`,
  },
  {
    slug: "program-matrix",
    name: "ProgramMatrix",
    file: "program/ProgramMatrix.astro",
    summary: "\"Matriks keterlibatan\" di indeks program: lensa 3 × 3 tipe/sifat dengan contoh penempatan, bukan klasifikasi resmi. Tanpa props.",
    props: [],
    demos: [{ title: "Seperti di indeks program", props: {}, usage: `<ProgramMatrix />` }],
    usage: `<ProgramMatrix />`,
  },
  {
    slug: "program-category",
    name: "ProgramCategory",
    file: "program/ProgramCategory.astro",
    summary: "\"Enam kategori program\" di indeks program: satu CategoryBlock per kategori dengan tiga rekaman terbaru. Chrome seksi tetap; kategori adalah data.",
    props: [
      { name: "categories", type: "Category[]", description: "Kategori; nomor dan kartu dibangkitkan dari postsIn()." },
      { name: "title", type: "string", default: '"Enam kategori program"', description: "Opsional. Judul seksi." },
      { name: "side", type: "string", description: "Opsional. Catatan pendamping di kanan judul." },
      { name: "moreLabel", type: "string", default: '"Buka arsip program"', description: "Opsional. Label tautan ke arsip program." },
      { name: "foot", type: "[string, string]", description: "Opsional. Dua bagian catatan sumber di kaki seksi." },
      { name: "postsBySlug", type: "Record<string, Post[]>", description: "Opsional. Peta slug kategori ke daftar rekaman; default postsIn(category.slug)." },
    ],
    demos: [
      {
        title: "Dua kategori",
        props: {
          categories: categories.slice(0, 2),
          postsBySlug: Object.fromEntries(categories.map((category) => [category.slug, postsIn(category.slug)])),
        },
      },
    ],
    usage: `<ProgramCategory categories={categories} />`,
  },
  // ---------------------------------------------------------------- Map
  {
    slug: "indonesia-map",
    name: "IndonesiaMap",
    file: "map/IndonesiaMap.astro",
    summary:
      "Peta skematis Indonesia dari satu aset SVG: overview berlabel, program dengan sorotan tempat, home dengan pola titik biru, dan ds03 dengan pola titik abu-abu serta label pill.",
    props: [
      { name: "variant", type: '"overview" | "program" | "home" | "ds03"', default: '"overview"', description: "Bentuk peta." },
      { name: "title", type: "string", description: "Judul aksesibel peta (title SVG)." },
      { name: "description", type: "string", description: "Deskripsi aksesibel peta." },
      { name: "focus", type: "Focus | Focus[] | null", default: "null", description: "Satu tempat untuk detail atau beberapa tempat untuk peta wilayah; null untuk jangkauan luas tanpa titik." },
      { name: "labels", type: "MapLabel[]", description: "Khusus home: pill tautan berisi nama, koordinat, dan href tempat yang ditempatkan di sekitar titik." },
    ],
    demos: [
      {
        title: "Beranda (home) dengan label",
        props: {
          variant: "home",
          labels: [
            { name: "Banda Aceh", ...placeCoords["Banda Aceh"], href: "/wilayah/banda-aceh/" },
            { name: "Jakarta", ...placeCoords.Jakarta, href: "/wilayah/jakarta/" },
          ],
        },
      },
      { title: "DS03 tanpa sorotan", props: { variant: "ds03" } },
      {
        title: "DS03 dengan label pill",
        props: {
          variant: "ds03",
          focus: { name: "Banda Aceh", ...placeCoords["Banda Aceh"] },
        },
      },
    ],
    usage: `<IndonesiaMap />
<IndonesiaMap variant="program" focus={{ name: "Banda Aceh", ...placeCoords["Banda Aceh"] }} />`,
  },
  {
    slug: "program-archive",
    name: "ProgramArchive",
    file: "arsip/ProgramArchive.astro",
    summary:
      "\"Filter arsip\" dan \"Hasil\" di /arsip-program/ sebagai satu komponen tingkat atas (anak langsung div.wrap.page): selalu menampilkan ArchiveFilters (lima select yang dapat digabungkan) diikuti ArchiveList (baris hasil, kotak keadaan kosong, pagination client-side 20 per halaman). Chrome seksi tetap; kosakata dan baris adalah data.",
    props: [
      { name: "rows", type: "ArchiveRow[]", description: "Baris urut terbaru; href ke catatan program kanonik." },
      { name: "vocabulary", type: "ArchiveVocabulary", description: "Kosakata filter (level, tema, mitra, tahun, wilayah, tempat) + jumlah baris, dibundel jadi satu prop." },
    ],
    demos: [
      {
        title: "Seperti di halaman arsip",
        props: { rows: archiveRows, vocabulary: archiveVocabulary },
      },
    ],
    usage: `<ProgramArchive rows={archiveRows} vocabulary={archiveVocabulary} />`,
  },
  {
    slug: "archive-filters",
    name: "ArchiveFilters",
    file: "arsip/ArchiveFilters.astro",
    summary:
      "Filter arsip program: lima select (level, tema, mitra, tahun, wilayah) yang dapat digabungkan lewat query parameter (?level=&tema=&mitra=&tahun=&wilayah=), baris jumlah hidup, dan tautan hapus filter. Perilaku di site.js ([data-archive-filters]); komponen hanya membawa kosakata filter. Dirender di dalam ProgramArchive bersama ArchiveList.",
    props: [
      { name: "vocabulary", type: "ArchiveVocabulary", description: "Kosakata filter (level, tema, mitra, tahun, wilayah, tempat) + jumlah baris, dibundel jadi satu prop." },
    ],
    demos: [
      {
        title: "Kosakata lengkap",
        props: { vocabulary: archiveVocabulary },
      },
    ],
    usage: `<ArchiveFilters vocabulary={archiveVocabulary} />`,
  },
  {
    slug: "archive-list",
    name: "ArchiveList",
    file: "arsip/ArchiveList.astro",
    summary:
      "Hasil arsip program: satu baris per post terbit dengan level, tema, mitra, tahun, dan wilayah (data-* untuk filter site.js), kotak keadaan kosong — termasuk penjelasan \"level belum terisi\" — dan pagination client-side (20 per halaman). Level dan mitra adalah contoh tata letak, bukan klasifikasi resmi. Dirender di dalam ProgramArchive bersama ArchiveFilters.",
    props: [
      { name: "rows", type: "ArchiveRow[]", description: "Baris urut terbaru; href ke catatan program kanonik." },
    ],
    demos: [
      { title: "Empat baris teratas", props: { rows: archiveRows.slice(0, 4) } },
    ],
    usage: `<ArchiveList rows={archiveRows} />`,
  },
  {
    slug: "program-side",
    name: "ProgramSide",
    file: "program/ProgramSide.astro",
    summary:
      "Kartu rail kertas pada catatan program: penulis, bagikan (salin tautan + Facebook/LinkedIn/X), dan donasi. Href bagikan/salin fallback ke URL kanonik produksi tanpa JS; site.js menargetkan ulang ke URL yang sedang dilihat saat load.",
    props: [],
    demos: [{ title: "Seperti di catatan program", props: {} }],
    usage: `<Article body={body} rail={rail}>
  <ProgramSide slot="side" />
</Article>`,
  },
];

for (const entry of catalog) {
  const details = componentPropFields(entry.slug);
  const documented = new Set(entry.props.map((prop) => prop.name));
  entry.props = entry.props.flatMap((prop) => [
    prop,
    ...details.filter((detail) =>
      !documented.has(detail.name) &&
      (detail.name.startsWith(`${prop.name}[].`) || detail.name.startsWith(`${prop.name}.`)),
    ),
  ]);
}

export const entryBySlug = Object.fromEntries(catalog.map((entry) => [entry.slug, entry]));
