/**
 * Berita Terbaru — sample news content from the site-update deck
 * "update website YND_271226" (slides 20–31, 27 December 2026).
 *
 * The four records follow the deck's Berita Terbaru list and carry the full
 * article copy from slides 21–31. Photographs on slides 23–25, 7, 10 and 17
 * are copied into public/assets/img and used here.
 */
import type { ArticleBlock } from "../lib/types";

export type BeritaItem = {
  slug: string;
  /** Deck order (1–4). */
  order: number;
  title: string;
  kicker: string;
  category: string;
  /** ISO date used for the <time> attribute and sorting. */
  date: string;
  dateLabel: string;
  place: string;
  summary: string;
  image: string;
  alt: string;
  body: ArticleBlock[];
  anchors: { href: string; label: string }[];
  /** True for the deck's full articles. */
  fullArticle?: boolean;
};

export const berita: BeritaItem[] = [
  {
    slug: "gilang-ramadhan-tim-yayasan-rawindra-kata-hara-kunjungi-kampung-ilmu",
    order: 1,
    title: "Gilang Ramadhan dan Tim Yayasan Rawindra Kata Hara Kunjungi Kampung Ilmu, Belajar dari Pengalaman Pemberdayaan Masyarakat",
    kicker: "Berita Terbaru · Kunjungan",
    category: "Kunjungan",
    date: "2026-12-20",
    dateLabel: "20–21 Desember 2026",
    place: "Kampung Ilmu, Purwakarta",
    summary:
      "Musisi Gilang Ramadhan bersama rekan dari Yayasan Rawindra Kata Hara berkunjung ke Kampung Ilmu untuk mendengar langsung cerita tentang proses membangun komunitas dan pemberdayaan masyarakat.",
    image: "/assets/img/kunjungan-gilang-ramadhan-1.jpg",
    alt: "Rombongan Gilang Ramadhan dan Yayasan Rawindra Kata Hara berfoto bersama di Kampung Ilmu.",
    fullArticle: true,
    body: [
      {
        kind: "lead",
        text: "Kampung Ilmu Purwakarta, 20–21 Desember 2026 – Bagaimana seni dan budaya dapat menjadi pintu masuk bagi perubahan dan pemberdayaan masyarakat? Pertanyaan inilah yang menjadi salah satu latar belakang kunjungan musisi Gilang Ramadhan bersama rekan dari Yayasan Rawindra Kata Hara. Turut serta dalam kunjungan tersebut Dr. Dwi Harya Yudistira, ahli serangga, serta Frenky Mahabar, aktivis tenun dari Sumba Timur. Yayasan Rawindra Kata Hara sendiri bergerak di bidang literasi budaya, buku, musik, dan film.",
      },
      { kind: "heading", id: "latar-belakang", text: "Latar belakang kunjungan" },
      {
        kind: "paragraph",
        text: "Kunjungan ini merupakan bagian dari upaya kaji tiru untuk mengembangkan inisiatif pemberdayaan masyarakat di Sumba Timur, Nusa Tenggara Timur, dengan pendekatan berbasis sekolah budaya. Gagasan tersebut mencakup pengembangan ekonomi pertanian, tata kelola keuangan, pengelolaan peternakan kambing, pengelolaan embung dan jaringan distribusi air, hingga pengembangan sekolah menengah kejuruan (SMK).",
      },
      { kind: "heading", id: "belajar-dari-komunitas", text: "Belajar dari proses membangun komunitas" },
      {
        kind: "paragraph",
        text: "Bagi para seniman yang selama ini lebih banyak berkecimpung di dunia seni-budaya, membangun sebuah komunitas dan menggerakkan perubahan sosial tentu bukan perkara sederhana. Dibutuhkan proses panjang, pemahaman terhadap kondisi masyarakat, kerja bersama, serta kesediaan untuk belajar dari berbagai pengalaman.",
      },
      {
        kind: "paragraph",
        text: "Karena itulah, mereka berkunjung ke sejumlah tempat, termasuk Kampung Ilmu, untuk mendengar langsung cerita tentang proses jatuh bangun membangun komunitas. Tidak hanya melihat hasil yang telah dicapai, mereka juga ingin memahami proses experiential learning atau pembelajaran melalui pengalaman nyata: bagaimana gagasan dirintis, tantangan dihadapi, masyarakat dilibatkan, dan perubahan perlahan dibangun.",
      },
      {
        kind: "gallery",
        figures: [
          {
            src: "kunjungan-gilang-ramadhan-2.jpg",
            alt: "Rombongan meninjau area dan instalasi Kampung Ilmu.",
            caption: "Kunjungan Gilang Ramadhan dan rekan di Kampung Ilmu.",
          },
          {
            src: "kebun-vertikal.jpg",
            alt: "Rombongan melihat kebun vertikal dari botol plastik bekas di Kampung Ilmu.",
            caption: "Melihat kebun vertikal di Kampung Ilmu.",
          },
        ],
      },
      { kind: "heading", id: "pertukaran-pengetahuan", text: "Pertukaran pengetahuan dan inspirasi" },
      {
        kind: "paragraph",
        text: "Pertemuan ini menjadi kesempatan berharga untuk bertukar pengetahuan dan inspirasi. Sebab, membangun masyarakat tidak cukup hanya dengan gagasan besar, tetapi membutuhkan kesabaran, konsistensi, kolaborasi, dan kemauan untuk terus belajar bersama.",
      },
      {
        kind: "paragraph",
        text: "Dari Kampung Ilmu, pengalaman menjadi pelajaran. Dari budaya, tumbuh gagasan untuk membangun komunitas yang lebih mandiri dan berdaya.",
      },
    ],
    anchors: [
      { href: "#latar-belakang", label: "Latar belakang kunjungan" },
      { href: "#belajar-dari-komunitas", label: "Belajar dari proses membangun komunitas" },
      { href: "#pertukaran-pengetahuan", label: "Pertukaran pengetahuan dan inspirasi" },
    ],
  },
  {
    slug: "pendampingan-program-kebun-vertikal-rumah-susun-tanah-abang",
    order: 2,
    title: "Pendampingan Program Kebun Vertikal di Rumah Susun Tanah Abang - Jakarta.",
    kicker: "Berita Terbaru · Kebun Vertikal",
    category: "Kebun Vertikal",
    date: "2026-11-01",
    dateLabel: "November–Desember 2026",
    place: "Rumah Susun Tanah Abang, Jakarta",
    summary:
      "Yayasan Nurani Dunia bersama KemenPPPA mendampingi warga Rumah Susun Tanah Abang, Jakarta, memanfaatkan ruang terbatas menjadi kebun vertikal yang lebih hijau, sehat, dan produktif.",
    image: "/assets/img/kebun-vertikal.jpg",
    alt: "Warga melihat instalasi kebun vertikal dari botol plastik bekas di Kampung Ilmu.",
    fullArticle: true,
    body: [
      {
        kind: "lead",
        text: "Keterbatasan lahan bukan alasan untuk berhenti berkebun. Dengan kreativitas dan teknik yang tepat, dinding, pagar, balkon, hingga sudut-sudut bangunan dapat disulap menjadi kebun produktif yang menghasilkan sayuran dan tanaman pangan bagi keluarga.",
      },
      {
        kind: "paragraph",
        text: "Melalui program Kebun Vertikal (Urban Vertical Farming), Yayasan Nurani Dunia (YND), dengan dukungan Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (KemenPPPA), mengajak masyarakat perkotaan, khususnya warga Rumah Susun Tanah Abang, Jakarta, untuk memanfaatkan ruang terbatas menjadi lingkungan yang lebih hijau, sehat, dan produktif.",
      },
      { kind: "heading", id: "lahan-terbatas", text: "Berkebun di Lahan Terbatas" },
      {
        kind: "paragraph",
        text: "Kebun Vertikal merupakan metode bercocok tanam dengan memanfaatkan ruang ke arah atas melalui rak bertingkat, dinding, pagar, maupun wadah tanam gantung. Berbagai bahan sederhana, termasuk botol plastik bekas, dapat diolah menjadi media tanam yang praktis dan ekonomis.",
      },
      {
        kind: "paragraph",
        text: "Warga diajak belajar mulai dari menyiapkan media tanam, pembibitan, penanaman, perawatan hingga panen. Berbagai sayuran dan tanaman pangan dapat dibudidayakan untuk memenuhi sebagian kebutuhan konsumsi keluarga.",
      },
      { kind: "heading", id: "pendampingan-warga", text: "YND Mendampingi Warga Rusun Tanah Abang" },
      {
        kind: "paragraph",
        text: "Dalam pelaksanaan program ini, Yayasan Nurani Dunia memberikan pendampingan kepada warga melalui serangkaian kegiatan, mulai dari pengenalan konsep Urban Vertical Farming, pembentukan kelompok warga peminat berkebun, hingga penataan dan persiapan lokasi kebun komunitas.",
      },
      {
        kind: "paragraph",
        text: "Pendampingan juga mencakup pelatihan pembuatan media tanam dari botol plastik bekas, pembibitan, serta praktik menanam dan merawat tanaman. Bersama warga, YND turut mendorong pengorganisasian kelompok agar kebun dapat dikelola dan dirawat secara berkelanjutan.",
      },
      {
        kind: "paragraph",
        text: "Kegiatan berkebun kemudian diterapkan di beberapa titik kebun komunitas yang dipilih warga. Selanjutnya, praktik ini diperluas ke unit-unit hunian melalui pembuatan kebun vertikal sederhana di balkon, jendela, maupun area yang memungkinkan. Dengan demikian, gerakan berkebun tidak hanya berkembang di ruang bersama, tetapi juga menjadi bagian dari kehidupan keluarga.",
      },
      { kind: "heading", id: "menghijaukan-lingkungan", text: "Menghijaukan Lingkungan, Memperkuat Kebersamaan" },
      {
        kind: "paragraph",
        text: "Dengan dukungan KemenPPPA, program ini diharapkan turut membuka ruang partisipasi dan pemberdayaan perempuan dalam pengelolaan lingkungan serta ketahanan pangan keluarga.",
      },
      {
        kind: "paragraph",
        text: "Lebih dari sekadar menghasilkan sayuran segar, Kebun Vertikal mendorong keluarga untuk memanfaatkan sumber daya di sekitarnya, menghemat pengeluaran rumah tangga, dan meningkatkan kepedulian terhadap lingkungan. Kegiatan berkebun bersama juga menjadi sarana warga untuk saling belajar, bekerja sama, dan mempererat hubungan antarwarga.",
      },
      {
        kind: "paragraph",
        text: "Dari ruang sempit tumbuh kebun yang bermanfaat. Lingkungan lebih hijau, pangan lebih mandiri, dan masyarakat semakin berdaya.",
      },
    ],
    anchors: [
      { href: "#lahan-terbatas", label: "Berkebun di Lahan Terbatas" },
      { href: "#pendampingan-warga", label: "YND Mendampingi Warga Rusun Tanah Abang" },
      { href: "#menghijaukan-lingkungan", label: "Menghijaukan Lingkungan, Memperkuat Kebersamaan" },
    ],
  },
  {
    slug: "peresmian-rumah-perempuan-indonesia",
    order: 3,
    title: "Rumah Perempuan Indonesia Diresmikan di Kampung Ilmu Purwakarta, Hadirkan Ruang Aman dan Pusat Kesehatan Perempuan",
    kicker: "Berita Terbaru · Rumah Perempuan Indonesia",
    category: "Rumah Perempuan Indonesia",
    date: "2026-12-12",
    dateLabel: "Sabtu, 12 Desember 2026",
    place: "Kampung Ilmu, Purwakarta",
    summary:
      "Rumah Perempuan Indonesia diresmikan di Kampung Ilmu, Purwakarta, sebagai ruang aman sekaligus pusat edukasi, konsultasi, dan pendampingan bagi perempuan.",
    image: "/assets/img/peresmian-rumah-perempuan.jpg",
    alt: "Pemotongan pita menandai peresmian Rumah Perempuan Indonesia di Kampung Ilmu.",
    fullArticle: true,
    body: [
      {
        kind: "lead",
        text: "Purwakarta, 12 Desember 2026 – Sebuah langkah penting dalam upaya meningkatkan kesehatan, pengetahuan, dan pemberdayaan perempuan hadir di Kampung Ilmu, Desa Cisarua, Kecamatan Tegalwaru, Kabupaten Purwakarta. Pada Sabtu (12/12), Rumah Perempuan Indonesia diresmikan sebagai ruang aman sekaligus pusat edukasi, konsultasi, dan pendampingan bagi perempuan.",
      },
      {
        kind: "paragraph",
        text: "Kehadiran Rumah Perempuan Indonesia merupakan wujud kolaborasi antara Pengurus Pusat Perkumpulan Obstetri dan Ginekologi Indonesia (PP POGI), Perkumpulan Ahli Obstetri dan Ginekologi Indonesia (PASOGI), Fakultas Kedokteran Universitas Indonesia (FKUI), Yayasan Nurani Dunia melalui Kampung Ilmu, serta Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (KemenPPPA). Upaya ini juga mendapat dukungan penguatan dari Kementerian Koordinator Bidang Pembangunan Manusia dan Kebudayaan (Kemenko PMK) serta Pemerintah Daerah Kabupaten Purwakarta.",
      },
      {
        kind: "figure",
        src: "/assets/img/rumah-perempuan-indonesia.jpg",
        alt: "Rombongan berfoto di balkon depan papan nama Rumah Perempuan Indonesia.",
        caption: "Rumah Perempuan Indonesia di Kampung Ilmu, Purwakarta.",
      },
      { kind: "heading", id: "ruang-aman", text: "Ruang aman dan pusat edukasi perempuan" },
      {
        kind: "paragraph",
        text: "Rumah Perempuan Indonesia dirancang bukan sekadar sebagai tempat berkumpul, melainkan sebagai ruang bagi perempuan untuk memperoleh informasi yang benar mengenai kesehatan, berbagi pengalaman, berkonsultasi, serta mendapatkan pendampingan sesuai kebutuhan. Melalui pendekatan edukasi dan pemberdayaan, perempuan diharapkan semakin memahami hak-haknya, mampu menjaga kesehatan diri dan keluarga, serta memiliki kepercayaan diri untuk berperan aktif di lingkungan masyarakat.",
      },
      { kind: "heading", id: "ruang-tumbuh", text: "Ruang untuk tumbuh dan saling menguatkan" },
      {
        kind: "paragraph",
        text: "Program ini juga menjadi pengembangan dari berbagai kegiatan pemberdayaan perempuan yang telah berlangsung di Kampung Ilmu. Pengetahuan dan keterampilan yang diperoleh melalui program edukasi diharapkan dapat diterapkan dalam kehidupan sehari-hari, sekaligus mendorong tumbuhnya jejaring dan komunitas perempuan yang saling mendukung.",
      },
      {
        kind: "paragraph",
        text: "Bagi Kampung Ilmu dan Yayasan Nurani Dunia, kehadiran Rumah Perempuan Indonesia merupakan bagian dari komitmen membangun masyarakat yang lebih sehat, mandiri, dan berdaya melalui pendidikan, pendampingan, serta kolaborasi lintas sektor.",
      },
      {
        kind: "paragraph",
        text: "Rumah Perempuan Indonesia bukan hanya sebuah tempat, tetapi ruang untuk tumbuh, saling menguatkan, dan membangun masa depan perempuan Indonesia yang lebih sehat, percaya diri, dan berdaya.",
      },
    ],
    anchors: [
      { href: "#ruang-aman", label: "Ruang aman dan pusat edukasi perempuan" },
      { href: "#ruang-tumbuh", label: "Ruang untuk tumbuh dan saling menguatkan" },
    ],
  },
  {
    slug: "pengabdian-masyarakat-fk-ui-dan-pogi",
    order: 4,
    title: "FKUI dan POGI Kembali Gelar Pengabdian Masyarakat di Kampung Ilmu: Penyuluhan Kesehatan, Pemeriksaan USG, dan Deteksi Dini Kanker Serviks",
    kicker: "Berita Terbaru · Kesehatan",
    category: "Kesehatan",
    date: "2026-12-12",
    dateLabel: "Sabtu, 12 Desember 2026",
    place: "Kampung Ilmu, Purwakarta",
    summary:
      "Pengabdian kepada Masyarakat tahun kedua FKUI bersama POGI di Kampung Ilmu: penyuluhan kesehatan, konsultasi medis, pemeriksaan USG, dan IVA untuk deteksi dini kanker serviks.",
    image: "/assets/img/rumah-perempuan-indonesia.jpg",
    alt: "Rombongan berfoto di balkon depan papan nama Rumah Perempuan Indonesia di Kampung Ilmu.",
    fullArticle: true,
    body: [
      {
        kind: "lead",
        text: "PURWAKARTA, Sabtu, 12 Desember 2026 – Meningkatkan kesehatan dan kualitas hidup perempuan menjadi fokus kegiatan Pengabdian kepada Masyarakat (Pengmas) tahun kedua yang diselenggarakan oleh Fakultas Kedokteran Universitas Indonesia (FKUI) bersama Perkumpulan Obstetri dan Ginekologi Indonesia (POGI) di Kampung Ilmu, Desa Cisarua, Kecamatan Tegalwaru, Purwakarta.",
      },
      {
        kind: "paragraph",
        text: "Kegiatan ini menghadirkan rangkaian penyuluhan kesehatan, konsultasi medis, dan pemeriksaan kesehatan bagi perempuan dari berbagai kelompok usia. Layanan yang diberikan meliputi konsultasi dan pemeriksaan USG bagi ibu hamil, konsultasi serta pemeriksaan USG bagi perempuan dengan gangguan menstruasi, hingga pemeriksaan IVA untuk deteksi dini kanker serviks.",
      },
      {
        kind: "paragraph",
        text: "Tidak hanya menyasar perempuan dewasa, kegiatan ini juga memberikan perhatian khusus kepada remaja putri untuk memahami kesehatan reproduksi, menjaga kesehatan diri, serta mempersiapkan masa depan melalui pengetahuan tentang perencanaan pernikahan dan kehamilan yang sehat dan aman.",
      },
      {
        kind: "heading",
        id: "talk-show",
        text: "Talk Show: Lindungi Hari Ini, Cegah Kanker Serviks di Masa Depan",
      },
      { kind: "heading", id: "kolaborasi", text: "Kolaborasi untuk Kesehatan Perempuan Indonesia" },
      {
        kind: "paragraph",
        text: "Pengabdian Masyarakat FKUI dan POGI ini merupakan bagian dari upaya membangun kepedulian bersama terhadap kesehatan perempuan, mulai dari pencegahan masalah kesehatan hingga peningkatan akses terhadap pemeriksaan dan konsultasi medis.",
      },
      {
        kind: "paragraph",
        text: "Kegiatan tahun kedua ini sekaligus memperkuat kolaborasi antara dunia akademis, organisasi profesi, pemerintah, dan masyarakat. Sejalan dengan pengembangan Rumah Perempuan Indonesia di Kampung Ilmu, upaya ini diharapkan tidak berhenti pada kegiatan penyuluhan dan pemeriksaan, tetapi berkembang menjadi pendampingan kesehatan perempuan yang berkelanjutan.",
      },
      {
        kind: "paragraph",
        text: "Karena perempuan yang sehat dan terlindungi adalah fondasi bagi keluarga yang kuat dan generasi Indonesia yang berkualitas.",
      },
    ],
    anchors: [
      { href: "#talk-show", label: "Talk Show: Lindungi Hari Ini, Cegah Kanker Serviks di Masa Depan" },
      { href: "#kolaborasi", label: "Kolaborasi untuk Kesehatan Perempuan Indonesia" },
    ],
  },
];

export const beritaBySlug = Object.fromEntries(
  berita.map((item) => [item.slug, item]),
) as Record<string, BeritaItem>;
