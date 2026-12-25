/**
 * The three kabar notes, as data for the /kabar/[slug]/ template. Content is
 * unchanged from the ported mockup-1 pages; the hub's highlight cards derive
 * from the same records. Order matters: "Cerita terkait" lists the other
 * notes in this order.
 */
import type { ArticleBlock } from "../lib/types";

export type KabarNote = {
  slug: string;
  title: string;
  kicker: string;
  deck: string;
  date: string;
  dateLabel: string;
  /** Category of the matching programme record (same slug there). */
  categorySlug: string;
  lead: { src: string; alt: string; caption: string };
  body: ArticleBlock[];
  anchors: { href: string; label: string }[];
  /** Hub highlight card: photograph, alt, and category kicker. */
  highlight: { image: string; alt: string; kicker: string };
};

export const notes: KabarNote[] = [
  {
    slug: "posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup",
    title: "Posko Solidaritas untuk Aceh: Komitmen yang Terus Hidup",
    kicker: "Catatan lapangan · Penanganan Bencana Alam",
    deck: "Relawan mengumpulkan bantuan di sebuah gedung bekas showroom di Jakarta. Dari posko itu logistik kemanusiaan bergerak ke penyintas Aceh.",
    date: "2025-09-24",
    dateLabel: "24 September 2025",
    categorySlug: "penanganan-bencana-alam",
    lead: {
      src: "/assets/img/hero-aceh.jpg",
      alt: "Upacara bendera di depan bangunan yang rusak di Aceh.",
      caption: "Aceh, 2005 — upacara bendera di depan bangunan yang rusak.",
    },
    body: [
      { kind: "lead", text: "Di tengah derasnya solidaritas untuk Aceh pascatsunami, relawan Yayasan Nurani Dunia mengumpulkan bantuan di sebuah gedung bekas showroom BMW yang kosong usai kerusuhan — kini showroom Lexus." },
      { kind: "heading", id: "posko", text: "Dari showroom kosong menjadi posko" },
      { kind: "paragraph", text: "Dari posko inilah berbagai logistik kemanusiaan digerakkan untuk para penyintas. Gudang bantuan ini sempat dikunjungi Charles Moed, donatur dari Amerika Serikat, serta Tarmizi Karim, Bupati Aceh Utara saat itu, yang meninjau langsung wujud nyata solidaritas bagi masyarakat Aceh." },
      { kind: "figure", src: "/assets/img/aid-convoy.jpg", alt: "Truk bantuan di Aceh.", caption: "Truk bantuan di Aceh." },
      { kind: "heading", id: "pemulihan", text: "Bantuan darurat, lalu pemulihan" },
      { kind: "paragraph", text: "Respons Aceh tidak berhenti pada pengiriman logistik. Dalam catatan sejarah yayasan, bantuan darurat berlanjut menjadi rehabilitasi dan rekonstruksi partisipatif: sekolah, rumah, air bersih, dan usaha warga dibangun kembali bersama komunitas." },
      { kind: "figure", src: "/assets/img/aid-boxes.jpg", alt: "Bantuan logistik untuk penyintas.", caption: "Bantuan logistik untuk penyintas." },
      { kind: "heading", id: "terbuka", text: "Apa yang belum selesai?" },
      { kind: "paragraph", text: "Arsip ini tidak menyebut jumlah penerima manfaat, rincian logistik, atau lama posko beroperasi. Angka dan klaim tambahan tidak dimasukkan ke halaman ini; yang tercatat adalah peran posko sebagai titik awal solidaritas." },
    ],
    anchors: [
      { href: "#posko", label: "Dari showroom kosong menjadi posko" },
      { href: "#pemulihan", label: "Bantuan darurat, lalu pemulihan" },
      { href: "#terbuka", label: "Apa yang belum selesai?" },
    ],
    highlight: {
      image: "/assets/img/aid-convoy.jpg",
      alt: "Truk bantuan di Aceh.",
      kicker: "Penanganan Bencana Alam",
    },
  },
  {
    slug: "pusat-pelatihan-meunasah-manyang-aceh",
    title: "Pusat Pelatihan Meunasah Manyang, Aceh",
    kicker: "Catatan lapangan · Pendidikan & pemberdayaan",
    deck: "Aceh Peace and Empowerment Center menjadi ruang belajar, pelatihan kerja, dan pemberdayaan komunitas.",
    date: "2025-09-24",
    dateLabel: "24 September 2025",
    categorySlug: "pendidikan-dream-school",
    lead: {
      src: "/assets/img/school-two-storey.jpg",
      alt: "Bangunan pusat pelatihan di Aceh.",
      caption: "Meunasah Manyang, Aceh — pusat pelatihan dan pemberdayaan.",
    },
    body: [
      { kind: "lead", text: "Sebagai langkah jangka panjang, Yayasan Nurani Dunia mendirikan Aceh Peace and Empowerment Center (APEC) di Meunasah Manyang, sebuah pusat pelatihan yang menjadi ruang pembelajaran masyarakat." },
      { kind: "heading", id: "ruang", text: "Ruang belajar, pelatihan kerja, pemberdayaan" },
      { kind: "paragraph", text: "Fasilitas ini difokuskan untuk pendidikan, pelatihan kerja, dan pemberdayaan komunitas. APEC menjadi fondasi berkelanjutan untuk membangun kembali kehidupan warga Aceh." },
      { kind: "figure", src: "/assets/img/community-meeting.jpg", alt: "Pertemuan warga di Aceh.", caption: "Pertemuan warga di Aceh." },
      { kind: "heading", id: "radio", text: "Radio komunitas sebagai penunjang" },
      { kind: "paragraph", text: "Pemerintah Belanda turut membantu dengan menyediakan fasilitas stasiun radio FM, sehingga informasi dan semangat pemberdayaan bisa menjangkau lebih luas." },
      { kind: "heading", id: "terbuka", text: "Apa yang belum selesai?" },
      { kind: "paragraph", text: "Arsip ini tidak menyebut jumlah peserta, kurikulum, atau status operasional APEC hari ini. Halaman ini tidak menambahkan angka atau klaim yang tidak diterbitkan." },
    ],
    anchors: [
      { href: "#ruang", label: "Ruang belajar, pelatihan kerja, pemberdayaan" },
      { href: "#radio", label: "Radio komunitas sebagai penunjang" },
      { href: "#terbuka", label: "Apa yang belum selesai?" },
    ],
    highlight: {
      image: "/assets/img/school-two-storey.jpg",
      alt: "Bangunan pusat pelatihan di Aceh.",
      kicker: "Pendidikan & Dream School",
    },
  },
  {
    slug: "aceh-pemberdayaan-ekonomi",
    title: "Aceh, Pemberdayaan Ekonomi",
    kicker: "Catatan lapangan · Pemberdayaan Masyarakat",
    deck: "Peralatan usaha, pelatihan keramik, dan bengkel rumah kayu membantu warga membangun kembali penghidupan.",
    date: "2025-09-24",
    dateLabel: "24 September 2025",
    categorySlug: "pemberdayaan-masyarakat",
    lead: {
      src: "/assets/img/pottery.jpg",
      alt: "Warga berlatih membuat keramik.",
      caption: "Pelatihan keramik untuk usaha warga.",
    },
    body: [
      { kind: "lead", text: "Setelah bencana, pemulihan ekonomi keluarga berjalan lewat beberapa jalur: fasilitas usaha, produksi keramik, dan bengkel material rumah kayu." },
      { kind: "heading", id: "usaha", text: "Fasilitas usaha" },
      { kind: "paragraph", text: "Dengan dukungan BRI, YND memberikan fasilitas usaha bagi para janda penyintas bencana untuk bangkit kembali. Bantuan berupa peralatan usaha — mulai dari gerobak es, perlengkapan berjualan makanan, hingga kebutuhan berdagang pakaian — mendorong para janda agar mandiri secara ekonomi dan mampu menata kembali kehidupan keluarganya." },
      { kind: "heading", id: "keramik", text: "Pabrik batu bata dan keramik" },
      { kind: "paragraph", text: "YND juga menginisiasi pabrik pembuatan batu bata dan keramik sebagai upaya membangkitkan kembali ekonomi masyarakat pascabencana. Ahli pembuat bata dan keramik dari Plered, Purwakarta — daerah yang dikenal dengan tradisi kerajinan keramiknya — tinggal beberapa bulan di Aceh untuk melatih warga, dari teknik dasar hingga keterampilan produksi yang lebih maju." },
      { kind: "figure", src: "/assets/img/training-wood.jpg", alt: "Pelatihan pertukangan kayu di Aceh.", caption: "Pelatihan pertukangan kayu di Aceh." },
      { kind: "heading", id: "kayu", text: "Bengkel material rumah kayu di Cilalawi" },
      { kind: "paragraph", text: "Sebagai wilayah yang rawan gempa, Aceh membutuhkan hunian yang aman sekaligus mudah dibangun. YND merespons kebutuhan ini dengan membangun Bengkel Material Rumah Kayu, memanfaatkan kayu berkualitas yang mudah didapat di daerah tersebut. Rumah kayu dinilai lebih fleksibel dan tahan terhadap guncangan gempa dibandingkan bangunan permanen dari beton." },
      { kind: "paragraph", text: "Bengkel ini juga menjadi pusat pelatihan keterampilan pertukangan bagi warga. Masyarakat tidak sekadar memperoleh rumah yang layak huni, tetapi juga bekal keterampilan kerja yang bisa menopang ekonomi mereka dalam jangka panjang." },
      { kind: "heading", id: "terbuka", text: "Apa yang belum selesai?" },
      { kind: "paragraph", text: "Arsip ini tidak menyebut jumlah penerima fasilitas, kapasitas produksi, atau kelangsungan usaha setelah pendampingan berakhir. Angka dan klaim tambahan tidak dimasukkan ke halaman ini." },
    ],
    anchors: [
      { href: "#usaha", label: "Fasilitas usaha" },
      { href: "#keramik", label: "Pabrik batu bata dan keramik" },
      { href: "#kayu", label: "Bengkel material rumah kayu di Cilalawi" },
      { href: "#terbuka", label: "Apa yang belum selesai?" },
    ],
    highlight: {
      image: "/assets/img/training-wood.jpg",
      alt: "Pelatihan pertukangan kayu di Aceh.",
      kicker: "Pemberdayaan Masyarakat",
    },
  },
];

export const noteBySlug = Object.fromEntries(notes.map((note) => [note.slug, note]));