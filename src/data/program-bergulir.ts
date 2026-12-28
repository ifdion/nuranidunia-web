/**
 * Program Bergulir (Terkini) — sample programme content from the site-update
 * deck "update website YND_271226" (slides 4–20, 27 December 2026).
 *
 * The six records mirror the deck order and copy; editorial headings and
 * anchor ids are added only to structure the article template. Photographs are
 * reused from the bundled foundation set as illustrative imagery — captions
 * and alt text describe the photograph, not an outcome claim. Treat this
 * module as sample content to be reviewed before publication.
 */
import type { ArticleBlock } from "../lib/types";

export type ProgramBergulir = {
  slug: string;
  /** Position in the deck list (1–6). */
  number: number;
  /** Short label used in the programme list (slide 4). */
  listTitle: string;
  /** Article title used on detail pages. */
  title: string;
  kicker: string;
  category: string;
  summary: string;
  place: string;
  partners: string[];
  /** Full-bleed lead photograph path. */
  image: string;
  alt: string;
  body: ArticleBlock[];
  anchors: { href: string; label: string }[];
  link?: { href: string; label: string };
};

export const programs: ProgramBergulir[] = [
  {
    slug: "kebun-pangan-perempuan",
    number: 1,
    listTitle: "Kebun Pangan Perempuan (KPP)",
    title: "Kebun Pangan Perempuan: Menanam Pangan, Menumbuhkan Kemandirian",
    kicker: "Program Bergulir (Terkini) · 1",
    category: "Pemberdayaan Perempuan",
    summary:
      "Yayasan Nurani Dunia bersama Kemen PPPA mengajak perempuan mengoptimalkan pekarangan rumah menjadi kebun produktif yang menghasilkan sayuran segar dan sehat.",
    place: "Kampung Ilmu, Purwakarta",
    partners: ["Yayasan Nurani Dunia", "Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (Kemen PPPA)"],
    image: "/assets/img/microenterprise.jpg",
    alt: "Anak-anak membaca buku di taman bacaan komunitas dengan tanaman di sekitarnya.",
    body: [
      {
        kind: "lead",
        text: "Sebagai bagian dari upaya memperkuat pemberdayaan perempuan dan ketahanan pangan keluarga, Yayasan Nurani Dunia bekerja sama dengan Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (Kemen PPPA) mengembangkan Program Kebun Pangan Perempuan (KPP). Program ini mengajak perempuan untuk mengoptimalkan pekarangan rumah menjadi kebun produktif yang menghasilkan sayuran segar dan sehat.",
      },
      {
        kind: "paragraph",
        text: "Tidak hanya membekali peserta dengan keterampilan bercocok tanam, KPP juga mendorong perempuan agar mampu mengelola sumber daya, membangun kerja sama komunitas, serta mengembangkan peluang ekonomi keluarga. Melalui pendekatan belajar dan praktik langsung, perempuan didorong untuk menjadi pelaku utama dalam membangun ketahanan pangan dan kemandirian keluarga.",
      },
      { kind: "heading", id: "pemberdayaan-perempuan", text: "Bukan Sekadar Berkebun, tetapi Memberdayakan Perempuan" },
      {
        kind: "paragraph",
        text: "Kebun Pangan Perempuan memiliki tiga fokus utama: memperkuat ketahanan pangan keluarga, membangun kolaborasi antarperempuan dan kelompok tani, serta membuka peluang kemandirian ekonomi melalui pengembangan produk pertanian organik bernilai tambah.",
      },
      {
        kind: "paragraph",
        text: "Lebih dari sekadar meningkatkan hasil panen, keberhasilan program ini juga diukur dari meningkatnya kemampuan perempuan dalam mengambil keputusan, mengelola aset, membangun kerja sama, dan berperan aktif dalam kehidupan keluarga maupun komunitas.",
      },
      { kind: "heading", id: "belajar-bersama", text: "Belajar, Mempraktikkan, dan Mengelola Kebun Bersama" },
      {
        kind: "paragraph",
        text: "Peserta mendapatkan pembelajaran praktis mulai dari pemilihan benih unggul, teknik penyemaian, pembuatan media tanam, pengendalian hama secara alami, perawatan tanaman, hingga penanganan hasil panen. Seluruh proses dilakukan melalui demonstrasi dan praktik langsung agar keterampilan yang diperoleh dapat diterapkan secara mandiri maupun bersama kelompok.",
      },
      { kind: "heading", id: "sumber-kemandirian", text: "Dari Pekarangan Menjadi Sumber Kemandirian" },
      {
        kind: "paragraph",
        text: "Kebun Pangan Perempuan bukan hanya tentang menghasilkan sayuran untuk konsumsi keluarga. Program ini juga membuka kesempatan bagi perempuan untuk mengembangkan kebun bersama, memperkuat jejaring komunitas, dan menciptakan peluang ekonomi dari hasil pertanian.",
      },
      { kind: "paragraph", text: "Dari pekarangan, tumbuh pangan. Dari perempuan, tumbuh kemandirian." },
      {
        kind: "paragraph",
        text: "Melalui kolaborasi ini, Yayasan Nurani Dunia dan Kementerian Pemberdayaan Perempuan dan Perlindungan Anak mendorong terwujudnya perempuan yang berdaya, keluarga yang mandiri, serta komunitas yang lebih tangguh.",
      },
      {
        kind: "paragraph",
        text: "Karena kebun bukan sekadar tempat menanam, melainkan ruang belajar, ruang pemberdayaan, dan sumber kemandirian keluarga.",
      },
    ],
    anchors: [
      { href: "#pemberdayaan-perempuan", label: "Bukan Sekadar Berkebun, tetapi Memberdayakan Perempuan" },
      { href: "#belajar-bersama", label: "Belajar, Mempraktikkan, dan Mengelola Kebun Bersama" },
      { href: "#sumber-kemandirian", label: "Dari Pekarangan Menjadi Sumber Kemandirian" },
    ],
    link: { href: "https://kebunpanganperempuan.id/", label: "Kunjungi kebunpanganperempuan.id" },
  },
  {
    slug: "tobong-biomassa",
    number: 2,
    listTitle: "Tobong Biomassa (tungku pembakar sampah)",
    title: "Tobong Biomassa Kampung Ilmu: Dari Sampah Biomassa ke Energi Panas",
    kicker: "Program Bergulir (Terkini) · 2",
    category: "Lingkungan & Energi",
    summary:
      "Fasilitas pengolahan sampah biomassa dengan sistem pembakaran terkendali (gasifikasi) yang dirancang untuk mengurangi volume limbah sekaligus memanfaatkan energi panas yang dihasilkan.",
    place: "Kampung Ilmu Purwakarta & Kampung Ilmu SerayuNetwork, Banjarnegara",
    partners: ["Tim Perhimpunan Alumni Jerman", "Ibnu Asngadi", "M. Toriq (Fakultas Teknik Universitas Indonesia)"],
    image: "/assets/img/tobong-biomassa.jpg",
    alt: "Tiga orang melihat papan informasi Tobong Biomassa di samping instalasi tungku.",
    body: [
      {
        kind: "lead",
        text: "Kampung Ilmu terus menghadirkan inovasi untuk menciptakan lingkungan yang lebih bersih dan produktif. Salah satunya melalui pembangunan Tobong Biomassa, fasilitas pengolahan sampah biomassa dengan sistem pembakaran terkendali (gasifikasi) yang dirancang untuk mengurangi volume limbah sekaligus memanfaatkan energi panas yang dihasilkan.",
      },
      {
        kind: "paragraph",
        text: "Tobong biomassa merupakan tungku pembakaran tertutup yang dirancang dengan sistem pengendalian dan penyaringan polutan pada gas buang. Inovasi ini dikembangkan melalui kolaborasi Tim Perhimpunan Alumni Jerman, bersama Ibnu Asngadi, praktisi mesin, dan M. Toriq mahasiswa master dari Fakultas Teknik Universitas Indonesia (UI).",
      },
      { kind: "heading", id: "energi-panas", text: "Energi Panas untuk Mendukung Produktivitas" },
      {
        kind: "paragraph",
        text: "Menariknya, energi panas dari proses pembakaran tidak dibiarkan terbuang begitu saja, tetapi direncanakan untuk dimanfaatkan sesuai kebutuhan di masing-masing lokasi.",
      },
      {
        kind: "paragraph",
        text: "Di Kampung Ilmu, energi panas tersebut direncanakan membantu proses pengeringan hasil pertanian, seperti jagung dan gabah padi. Panas yang dihasilkan dari sampah biomassa diambil oleh heat exchanger sebagai sumber panas. Sementara itu, program Tobong Biomassa juga dikembangkan di Kampung Ilmu SerayuNetwork, dengan pemanfaatan energi panas untuk proses pembakaran batu bata.",
      },
      {
        kind: "paragraph",
        text: "Batu bata yang diproduksi di SerayuNetwork memiliki keunikan tersendiri karena melibatkan perempuan sebagai pelaku produksi dan memanfaatkan endapan lumpur atau sedimen dari Waduk Mrica, Banjarnegara, Jawa Tengah, sebagai bahan baku. Sedimen waduk ini berpotensi dimanfaatkan sebagai bahan campuran pembuatan batu bata, dengan komposisi yang telah teruji agar kekuatan dan ketahanannya memenuhi standar konstruksi. Dengan pendekatan ini, energi panas dari pengolahan sampah diharapkan dapat mendukung kegiatan produktif masyarakat sekaligus membuka peluang pemanfaatan material lokal.",
      },
      { kind: "heading", id: "keamanan-lingkungan", text: "Keamanan dan Standar Lingkungan Tetap Menjadi Prioritas" },
      {
        kind: "paragraph",
        text: "Meski memiliki potensi manfaat, pengoperasian Tobong Biomassa masih memerlukan serangkaian uji coba dan penyempurnaan teknis. Beberapa aspek penting yang harus dipastikan meliputi tidak adanya kebocoran asap, kestabilan suhu pembakaran sesuai persyaratan, serta pemenuhan baku mutu emisi udara. Pengujian juga perlu mencakup partikulat dan gas berbahaya lainnya.",
      },
      {
        kind: "paragraph",
        text: "Selain itu, diperlukan operator terlatih dan penanggung jawab yang mengatur pasokan serta pemilahan sampah, pengoperasian tungku, pengelolaan abu sisa pembakaran, hingga monitoring dan pelaporan berkala.",
      },
      {
        kind: "paragraph",
        text: "Kampung Ilmu Purwakarta dan Kampung Ilmu SerayuNetwork ingin mengembangkan pendekatan pengelolaan sampah yang tidak hanya berorientasi pada pengurangan limbah, tetapi juga mengoptimalkan energi yang dihasilkan untuk mendukung kegiatan ekonomi masyarakat.",
      },
      {
        kind: "figure",
        src: "/assets/img/tobong-biomassa-visit.jpg",
        alt: "Rombongan tamu berfoto bersama di depan instalasi Tobong Biomassa.",
        caption: "Kunjungan ke instalasi Tobong Biomassa Kampung Ilmu.",
      },
      {
        kind: "paragraph",
        text: "Dari sampah menjadi energi, dari energi menjadi manfaat. Inilah semangat inovasi Kampung Ilmu Purwakarta dan Kampung Ilmu SerayuNetwork: menghadirkan solusi yang produktif, memperkuat potensi lokal, serta tetap mengutamakan keselamatan, tanggung jawab lingkungan, dan keberlanjutan.",
      },
    ],
    anchors: [
      { href: "#energi-panas", label: "Energi Panas untuk Mendukung Produktivitas" },
      { href: "#keamanan-lingkungan", label: "Keamanan dan Standar Lingkungan Tetap Menjadi Prioritas" },
    ],
  },
  {
    slug: "kelas-literasi-digital",
    number: 3,
    listTitle: "Kelas Literasi Digital",
    title: "Kelas Literasi Digital Kampung Ilmu",
    kicker: "Program Bergulir (Terkini) · 3",
    category: "Pendidikan Digital",
    summary:
      "Kelas untuk peserta dari SD, SMP, SMK, hingga PKBM Paket B dan Paket C: mengenal komputer, Microsoft Office, AI untuk kuis interaktif, Bahasa Inggris dasar, dan proyek bisnis berbasis digital.",
    place: "Kampung Ilmu, Purwakarta",
    partners: ["Kampung Ilmu"],
    image: "/assets/img/literasi-digital-sd.jpg",
    alt: "Peserta Kelas Literasi Digital dari jenjang SD belajar menggunakan laptop.",
    body: [
      {
        kind: "lead",
        text: "Kelas Literasi Digital Kampung Ilmu telah berlangsung dan diikuti peserta dari berbagai jenjang pendidikan, mulai dari SD, SMP, SMK, hingga PKBM Paket B dan Paket C.",
      },
      {
        kind: "paragraph",
        text: "Di kelas ini, peserta tidak hanya belajar mengenal komputer dan memperlancar penggunaannya, tetapi juga berlatih menggunakan berbagai perangkat lunak, terutama Microsoft Office (Word, Excel, dan PowerPoint). Pembelajaran dilakukan secara bertahap melalui penjelasan dan praktik langsung agar peserta semakin terampil dan percaya diri menggunakan komputer.",
      },
      { kind: "heading", id: "belajar-seru", text: "Belajar pun semakin seru!" },
      {
        kind: "paragraph",
        text: "Peserta diajak menggunakan AI untuk membuat kuis interaktif pilihan ganda sebagai sarana berlatih, menambah wawasan, dan menguji kemampuan. Mereka juga belajar Bahasa Inggris Dasar, terutama kosakata tentang angka dan dunia komputer.",
      },
      {
        kind: "paragraph",
        text: "Pembelajaran untuk siswa SMK lebih diarahkan pada praktik berbasis proyek. Secara berkelompok, siswa lintas angkatan dan lintas jurusan diajak berdiskusi memilih ide bisnis, menganalisis peluangnya, hingga merancang proposal proyek bisnis dengan memanfaatkan teknologi digital dan AI. Kegiatan ini melatih kreativitas, kemampuan berpikir kritis, kerja sama, komunikasi, dan jiwa kewirausahaan.",
      },
      { kind: "heading", id: "cepat-tepat", text: "Setiap sesi ditutup dengan permainan Cepat Tepat" },
      {
        kind: "gallery",
        figures: [
          { src: "literasi-digital-sd.jpg", alt: "Peserta Kelas Literasi Digital dari jenjang SD belajar menggunakan laptop.", caption: "Kelas Literasi Digital siswa SD" },
          { src: "literasi-digital-pkbm.jpg", alt: "Peserta PKBM Paket B dan Paket C belajar menggunakan laptop.", caption: "Kelas Literasi Digital siswa PKBM" },
        ],
      },
      {
        kind: "paragraph",
        text: "Setiap sesi ditutup dengan permainan Cepat Tepat. Peserta berlomba menjawab pertanyaan dengan benar dan cepat. Siapa yang paling cepat memberikan jawaban tepat, boleh pulang lebih awal.",
      },
      {
        kind: "paragraph",
        text: "Melalui pembelajaran yang praktis, interaktif, dan menyenangkan, Kampung Ilmu berharap peserta semakin lancar menggunakan komputer, mampu memanfaatkan teknologi dan AI, serta memiliki keterampilan yang berguna untuk pendidikan, pekerjaan, maupun merintis usaha.",
      },
    ],
    anchors: [
      { href: "#belajar-seru", label: "Belajar pun semakin seru!" },
      { href: "#cepat-tepat", label: "Setiap sesi ditutup dengan permainan Cepat Tepat" },
    ],
  },
  {
    slug: "pusat-nutrisi",
    number: 4,
    listTitle: "Pusat Nutrisi (Kelas memasak)",
    title: "Pusat Nutrisi Kampung Ilmu: Dari Dapur Produksi Menjadi Pusat Pemberdayaan",
    kicker: "Program Bergulir (Terkini) · 4",
    category: "Kesehatan & Gizi",
    summary:
      "Dapur yang tak beroperasi memasak untuk program MBG kini menjadi pusat edukasi gizi dan keterampilan mengolah makanan sehat, lezat, serta terjangkau untuk keluarga.",
    place: "Kampung Ilmu, Purwakarta",
    partners: ["Kampung Ilmu"],
    image: "/assets/img/garden.jpg",
    alt: "Dua perempuan memegang sayuran hijau segar di dapur.",
    body: [
      {
        kind: "lead",
        text: "Dapur yang tak beroperasi memasak untuk program MBG, kini bisa menjadi tempat belajar memasak sehat bagi keluarga. Melalui Pusat Nutrisi, fasilitas dapur MBG dapat dihidupkan kembali sebagai pusat edukasi gizi dan keterampilan mengolah makanan sehat, lezat, serta terjangkau untuk keluarga.",
      },
      {
        kind: "paragraph",
        text: "Kesehatan dan kualitas hidup masyarakat berawal dari pemenuhan nutrisi yang baik. Asupan makanan bergizi memiliki peran penting dalam mendukung pertumbuhan anak, menjaga kesehatan keluarga, serta meningkatkan kemampuan belajar dan produktivitas.",
      },
      {
        kind: "paragraph",
        text: "Menyadari pentingnya hal tersebut, Pusat Nutrisi Kampung Ilmu hadir sebagai ruang edukasi dan pembelajaran masyarakat untuk meningkatkan pengetahuan serta kesadaran tentang pentingnya gizi seimbang dalam kehidupan sehari-hari.",
      },
      { kind: "heading", id: "mengapa-pusat-nutrisi", text: "Mengapa Pusat Nutrisi Dibutuhkan?" },
      {
        kind: "paragraph",
        text: "1. Membangun kebiasaan makan sehat dari rumah. Pemenuhan gizi anak tidak cukup hanya mengandalkan makanan bergizi di sekolah. Pengetahuan tentang gizi perlu sampai ke dapur keluarga, terutama kepada para ibu yang berperan penting dalam menentukan menu sehari-hari.",
      },
      {
        kind: "paragraph",
        text: "2. Belajar gizi melalui praktik langsung. Pusat Nutrisi menjadi tempat ibu-ibu dan anggota keluarga belajar memasak secara langsung, mulai dari menyusun menu seimbang menggunakan bahan pangan lokal yang terjangkau; mengenali kebutuhan dan porsi makan sesuai usia dan kondisi keluarga; mengolah makanan agar kandungan gizinya tetap terjaga; hingga mengurangi penggunaan gula, garam, dan minyak tanpa mengurangi kelezatan masakan.",
      },
      {
        kind: "paragraph",
        text: "3. Mendukung pencegahan stunting sejak dini. Edukasi gizi perlu dimulai sejak masa kehamilan, dilanjutkan dengan pemberian ASI, MPASI yang tepat, hingga pembentukan kebiasaan makan sehat pada anak. Pusat Nutrisi dapat menjadi tempat edukasi, konsultasi gizi dasar, kelas MPASI, serta kegiatan pemantauan pertumbuhan anak bersama kader kesehatan dan Posyandu.",
      },
      {
        kind: "paragraph",
        text: "4. Menghidupkan kembali aset menjadi pusat kegiatan masyarakat. Bangunan, kompor, dan peralatan dapur MBG dapat dimanfaatkan untuk kelas memasak, demonstrasi pengolahan pangan, edukasi gizi, kegiatan Posyandu, hingga pengembangan usaha kuliner sehat. Tempat ini juga menjadi ruang bagi masyarakat untuk berbagi resep, pengalaman, dan pengetahuan.",
      },
      {
        kind: "paragraph",
        text: "5. Menciptakan kemandirian gizi keluarga. Berbeda dengan program penyediaan makanan yang bergantung pada anggaran operasional, Pusat Nutrisi membangun keterampilan yang dapat diterapkan setiap hari. Keluarga belajar menyajikan makanan sehat, lezat, dan ekonomis.",
      },
      { kind: "heading", id: "dari-dapur-produksi", text: "Dari Dapur Produksi Menjadi Pusat Pemberdayaan" },
      {
        kind: "paragraph",
        text: "Pusat Nutrisi bukan sekadar tempat belajar memasak, melainkan investasi pengetahuan dan keterampilan bagi keluarga. Dengan melibatkan ibu-ibu, kader Posyandu, tenaga kesehatan, komunitas, dan pelaku usaha pangan lokal, fasilitas yang sebelumnya berpotensi terbengkalai dapat menjadi pusat pemberdayaan masyarakat.",
      },
      {
        kind: "paragraph",
        text: "MBG membantu menyediakan makanan bergizi. Pusat Nutrisi membantu keluarga memahami dan menerapkan pola makan bergizi secara mandiri, setiap hari, sepanjang hayat. Karena keluarga yang memahami gizi akan mampu membangun generasi yang lebih sehat, kuat, dan berkualitas.",
      },
      { kind: "heading", id: "belajar-pangan-bergizi", text: "Belajar Memilih dan Mengolah Pangan Bergizi" },
      {
        kind: "paragraph",
        text: "Melalui berbagai kegiatan edukasi, Pusat Nutrisi mengajak masyarakat mengenal beragam bahan pangan lokal yang kaya nutrisi, memahami kebutuhan gizi sesuai usia, serta mempelajari cara memilih, mengolah, dan menyajikan makanan sehat bagi keluarga.",
      },
      {
        kind: "paragraph",
        text: "Pengetahuan tentang gizi tidak harus rumit atau mahal. Dengan memanfaatkan bahan pangan yang tersedia di sekitar, setiap keluarga dapat belajar menyusun menu sehat, beragam, bergizi seimbang, dan terjangkau.",
      },
      { kind: "heading", id: "gizi-ibu-anak", text: "Gizi Baik untuk Ibu dan Anak" },
      {
        kind: "paragraph",
        text: "Perhatian khusus diberikan pada pemenuhan nutrisi ibu dan anak, terutama pada masa kehamilan, menyusui, bayi, dan balita. Edukasi mengenai pentingnya gizi pada masa 1.000 Hari Pertama Kehidupan (HPK) menjadi bagian penting dalam mendukung tumbuh kembang anak serta upaya pencegahan stunting.",
      },
      {
        kind: "paragraph",
        text: "Melalui peningkatan pengetahuan dan kesadaran keluarga, diharapkan masyarakat semakin memahami bahwa pemenuhan gizi merupakan investasi penting bagi kesehatan generasi masa depan.",
      },
      { kind: "heading", id: "kebiasaan-sehat", text: "Dari Pengetahuan Menjadi Kebiasaan Sehat" },
      {
        kind: "paragraph",
        text: "Pusat Nutrisi Kampung Ilmu mendorong perubahan pola pikir dan kebiasaan masyarakat dalam memenuhi kebutuhan pangan dan gizi keluarga. Melalui edukasi, praktik pengolahan makanan, serta kolaborasi dengan tenaga ahli dan berbagai pihak, pengetahuan tentang nutrisi diharapkan dapat diterapkan secara nyata dalam kehidupan sehari-hari.",
      },
    ],
    anchors: [
      { href: "#mengapa-pusat-nutrisi", label: "Mengapa Pusat Nutrisi Dibutuhkan?" },
      { href: "#dari-dapur-produksi", label: "Dari Dapur Produksi Menjadi Pusat Pemberdayaan" },
      { href: "#belajar-pangan-bergizi", label: "Belajar Memilih dan Mengolah Pangan Bergizi" },
      { href: "#gizi-ibu-anak", label: "Gizi Baik untuk Ibu dan Anak" },
      { href: "#kebiasaan-sehat", label: "Dari Pengetahuan Menjadi Kebiasaan Sehat" },
    ],
  },
  {
    slug: "rumah-sprin-kampung-ilmu",
    number: 5,
    listTitle: "Rumah SPRIN Kampung Ilmu (Selamatkan Perempuan Indonesi)",
    title: "Rumah Perempuan Indonesia: Ruang Bertumbuh, Belajar, dan Berdaya bagi Perempuan",
    kicker: "Program Bergulir (Terkini) · 5",
    category: "Pemberdayaan Perempuan",
    summary:
      "Rumah Perempuan Indonesia melalui program Selamatkan Perempuan Indonesia (SPRIN) hadir di Kampung Ilmu, Purwakarta, sebagai ruang edukasi, konsultasi, pendampingan, dan pemberdayaan perempuan.",
    place: "Kampung Ilmu, Purwakarta",
    partners: ["Yayasan Nurani Dunia", "PP POGI", "PASOGI", "FKUI", "Kemen PPPA"],
    image: "/assets/img/rumah-perempuan-indonesia.jpg",
    alt: "Sebelas orang berfoto di balkon depan papan nama Rumah Perempuan Indonesia.",
    body: [
      {
        kind: "lead",
        text: "Perempuan yang sehat, berpengetahuan, mandiri, dan berdaya merupakan salah satu fondasi penting bagi terwujudnya keluarga dan masyarakat yang berkualitas. Berangkat dari semangat tersebut, Rumah Perempuan Indonesia melalui program Selamatkan Perempuan Indonesia (SPRIN) hadir di Kampung Ilmu, Purwakarta, sebagai ruang edukasi, konsultasi, pendampingan, dan pemberdayaan perempuan.",
      },
      {
        kind: "paragraph",
        text: "Program ini merupakan inisiatif kolaboratif antara Yayasan Nurani Dunia, PP POGI, PASOGI, FKUI, serta berbagai pemangku kepentingan yang memiliki kepedulian terhadap peningkatan kualitas hidup perempuan Indonesia.",
      },
      { kind: "heading", id: "mengapa-rumah-perempuan", text: "Mengapa Rumah Perempuan Indonesia?" },
      {
        kind: "paragraph",
        text: "Masih banyak perempuan yang menghadapi keterbatasan akses terhadap informasi kesehatan, pendidikan, keterampilan, maupun kesempatan untuk mengembangkan potensi dirinya. Rumah Perempuan Indonesia hadir untuk menjawab kebutuhan tersebut melalui pendekatan yang terbuka, inklusif, dan berkelanjutan.",
      },
      {
        kind: "paragraph",
        text: "Di sini, perempuan dapat memperoleh pengetahuan, bertukar pengalaman, membangun jejaring, serta mendapatkan dukungan untuk menjadi pribadi yang lebih sehat, mandiri, dan percaya diri.",
      },
      {
        kind: "figure",
        src: "/assets/img/peresmian-rumah-perempuan.jpg",
        alt: "Peresmian Rumah Perempuan Indonesia ditandai dengan pemotongan pita.",
        caption: "Peresmian Rumah Perempuan Indonesia di Kampung Ilmu, Purwakarta.",
      },
      { kind: "heading", id: "kegiatan", text: "Apa Saja Kegiatannya?" },
      { kind: "paragraph", text: "Rumah Perempuan Indonesia dikembangkan sebagai pusat kegiatan dengan beberapa fokus utama:" },
      {
        kind: "paragraph",
        text: "1. Edukasi Kesehatan Perempuan. Meningkatkan pengetahuan perempuan mengenai kesehatan reproduksi, kesehatan ibu dan anak, pencegahan penyakit, serta pentingnya menjaga kesehatan diri dan keluarga.",
      },
      {
        kind: "paragraph",
        text: "2. Konsultasi dan Pendampingan. Menyediakan ruang konsultasi, informasi, dan pendampingan dengan melibatkan tenaga ahli serta pihak-pihak yang kompeten sesuai kebutuhan perempuan.",
      },
      {
        kind: "paragraph",
        text: "3. Pendidikan dan Peningkatan Keterampilan. Mendorong perempuan untuk terus belajar, mengembangkan kemampuan, serta meningkatkan keterampilan yang dapat menunjang kehidupan sehari-hari maupun kemandirian ekonomi.",
      },
      {
        kind: "paragraph",
        text: "4. Penguatan Komunitas Perempuan. Membangun komunitas yang memungkinkan perempuan saling berbagi pengetahuan, pengalaman, inspirasi, dan dukungan untuk menghadapi berbagai tantangan kehidupan.",
      },
      { kind: "heading", id: "kolaborasi", text: "Kolaborasi untuk Perempuan Indonesia" },
      {
        kind: "paragraph",
        text: "Rumah Perempuan Indonesia tumbuh melalui kolaborasi berbagai pihak, antara lain Pengurus Pusat Perkumpulan Obstetri dan Ginekologi Indonesia (PP POGI), PASOGI, Fakultas Kedokteran Universitas Indonesia (FKUI), Yayasan Nurani Dunia melalui Kampung Ilmu, serta dukungan Kementerian Pemberdayaan Perempuan dan Perlindungan Anak dan para pemangku kepentingan lainnya.",
      },
      {
        kind: "paragraph",
        text: "Kolaborasi ini menjadi kekuatan untuk menghadirkan program yang tidak hanya memberikan pengetahuan, tetapi juga membuka kesempatan bagi perempuan untuk berkembang dan mengambil peran lebih besar dalam keluarga maupun masyarakat.",
      },
    ],
    anchors: [
      { href: "#mengapa-rumah-perempuan", label: "Mengapa Rumah Perempuan Indonesia?" },
      { href: "#kegiatan", label: "Apa Saja Kegiatannya?" },
      { href: "#kolaborasi", label: "Kolaborasi untuk Perempuan Indonesia" },
    ],
  },
  {
    slug: "kebun-vertikal",
    number: 6,
    listTitle: "Kebun Vertikal (Verical Farming)",
    title: "Kebun Vertikal: Berkebun di Lahan Terbatas, Menghijaukan Lingkungan",
    kicker: "Program Bergulir (Terkini) · 6",
    category: "Pangan & Lingkungan",
    summary:
      "Program Kebun Vertikal (Urban Vertical Farming) mengajak masyarakat perkotaan, khususnya warga rumah susun, memanfaatkan ruang terbatas menjadi lingkungan yang lebih hijau, sehat, dan produktif.",
    place: "Rumah Susun Tanah Abang, Jakarta & Kampung Ilmu, Purwakarta",
    partners: ["Yayasan Nurani Dunia", "Kementerian Pemberdayaan Perempuan dan Perlindungan Anak (Kemen PPPA)"],
    image: "/assets/img/kebun-vertikal.jpg",
    alt: "Warga melihat instalasi kebun vertikal dari botol plastik bekas di Kampung Ilmu.",
    body: [
      {
        kind: "lead",
        text: "Keterbatasan lahan bukan alasan untuk berhenti berkebun. Dengan kreativitas dan teknik yang tepat, dinding, pagar, balkon, hingga sudut-sudut bangunan dapat disulap menjadi kebun produktif yang menghasilkan sayuran dan tanaman pangan bagi keluarga.",
      },
      {
        kind: "paragraph",
        text: "Melalui program Kebun Vertikal (Urban Vertical Farming), Yayasan Nurani Dunia mengajak masyarakat perkotaan, khususnya warga rumah susun, untuk memanfaatkan ruang terbatas menjadi lingkungan yang lebih hijau, sehat, dan produktif.",
      },
      { kind: "heading", id: "lahan-terbatas", text: "Berkebun di Lahan Terbatas" },
      {
        kind: "paragraph",
        text: "Program ini mengembangkan cara bercocok tanam secara vertikal dengan memanfaatkan rak bertingkat, dinding, pagar, serta wadah tanam dari berbagai bahan, termasuk botol plastik bekas. Selain menghemat ruang, metode ini juga menjadi salah satu cara kreatif mengurangi sampah plastik dan memanfaatkan barang bekas.",
      },
      {
        kind: "paragraph",
        text: "Warga diajak belajar mulai dari menyiapkan media tanam, pembibitan, penanaman, perawatan hingga panen. Berbagai sayuran dan tanaman pangan dapat dibudidayakan untuk memenuhi sebagian kebutuhan konsumsi keluarga.",
      },
      { kind: "heading", id: "gerakan-warga", text: "Dari Kebun Bersama Menjadi Gerakan Warga" },
      {
        kind: "paragraph",
        text: "Salah satu penerapan program ini dimulai di lingkungan Rumah Susun Tanah Abang, Jakarta. Bersama para aktivis Yayasan Nurani Dunia, warga diajak mengenal konsep urban farming, membentuk kelompok berkebun, menata lokasi kebun komunitas, serta mengikuti pelatihan pembuatan media tanam dan pembibitan. Kegiatan dilanjutkan dengan pengelolaan kebun bersama di sejumlah titik lingkungan rusun.",
      },
      {
        kind: "paragraph",
        text: "Praktik berkebun yang telah dikembangkan kemudian diperluas ke unit-unit hunian melalui pembuatan kebun vertikal sederhana di balkon, jendela, maupun area yang memungkinkan.",
      },
      { kind: "heading", id: "menghijaukan-lingkungan", text: "Menghijaukan Lingkungan, Memperkuat Kebersamaan" },
      {
        kind: "paragraph",
        text: "Lebih dari sekadar menghasilkan sayuran segar, Kebun Vertikal juga mendorong ketahanan pangan keluarga, membantu menghemat pengeluaran rumah tangga, serta meningkatkan kepedulian terhadap lingkungan. Kegiatan berkebun bersama menjadi sarana warga untuk saling belajar, bekerja sama, dan mempererat hubungan antarwarga.",
      },
    ],
    anchors: [
      { href: "#lahan-terbatas", label: "Berkebun di Lahan Terbatas" },
      { href: "#gerakan-warga", label: "Dari Kebun Bersama Menjadi Gerakan Warga" },
      { href: "#menghijaukan-lingkungan", label: "Menghijaukan Lingkungan, Memperkuat Kebersamaan" },
    ],
  },
];

export const programBySlug = Object.fromEntries(
  programs.map((program) => [program.slug, program]),
) as Record<string, ProgramBergulir>;
