/**
 * Per-category copy for the programme category hub template
 * (`pages/program/[kategori]/index.astro`). Program counts and card lists come
 * from `programs.ts`; everything else that differed between the six static
 * hubs lives here.
 */

export type CategoryPage = {
  lead: { src: string; alt: string; caption: string };
  /** Prose paragraphs beside the summary rail. */
  intro: string[];
  /** Engagement type and nature shown in the rail (illustrative cell). */
  tipe: string;
  sifat: string;
  /** Distinct places recorded for the category (page-meta "Tempat"). */
  places: number;
  streams: { title: string; body: string }[];
};

const LAYANAN = "Penyediaan layanan sosial & kesehatan";

export const categoryPages: Record<string, CategoryPage> = {
  "penanganan-bencana-alam": {
    lead: {
      src: "/assets/img/aid-boxes.jpg",
      alt: "Bantuan logistik untuk penyintas bencana.",
      caption: "Bantuan logistik untuk penyintas.",
    },
    intro: [
      "Indonesia berada di pertemuan tiga lempeng tektonik, dengan 127 gunung api aktif. Gempa, tsunami, letusan, dan bencana sosial datang silih berganti — dari Aceh dan Nias sampai Palu, Lombok, Cianjur, dan Maluku.",
      "YND bekerja dalam tiga fase: kesiapsiagaan sebelum bencana, respon cepat saat bencana, lalu rehabilitasi dan rekonstruksi yang dikelola warga.",
    ],
    tipe: LAYANAN,
    sifat: "Penanganan kasus mendesak",
    places: 11,
    streams: [
      { title: "Pra-bencana", body: "Kesiapsiagaan dan edukasi warga sebelum peristiwa terjadi." },
      { title: "Respon darurat", body: "Logistik, hunian darurat, dan kebutuhan dasar pada hari-hari pertama." },
      { title: "Rehabilitasi & rekonstruksi", body: "Sekolah, rumah, dan fasilitas warga dibangun kembali bersama komunitas." },
    ],
  },
  "penanganan-konflik-sosial": {
    lead: {
      src: "/assets/img/peace-banner.jpg",
      alt: "Warga memegang spanduk “Kita Semua Bersaudara”.",
      caption: "Kampanye damai bersama warga.",
    },
    intro: [
      "Konflik sosial setelah 1998 memaksa ratusan ribu orang mengungsi di Maluku, Sulawesi, dan Kalimantan. YND lahir pada 1999 dengan semangat “Kita Semua Bersaudara”.",
      "Bantuan disalurkan lintas kelompok: kedua pihak yang bertikai dilibatkan, sehingga distribusi menjadi jalan untuk membuka kembali interaksi. Sekolah Perdamaian di Maluku Utara dan Poso dibangun gotong royong oleh warga Muslim dan Kristen.",
    ],
    tipe: LAYANAN,
    sifat: "Penanganan tematik terencana",
    places: 5,
    streams: [
      { title: "Bantuan lintas kelompok", body: "Distribusi melibatkan kedua pihak yang bertikai agar bantuan menjadi jembatan." },
      { title: "Sekolah Perdamaian", body: "Warga Muslim dan Kristen membangun sekolah gotong royong di Maluku Utara dan Poso." },
      { title: "Ruang dialog", body: "Fasilitas publik menjadi tempat bertemu, bekerja, dan merawat kembali kepercayaan." },
    ],
  },
  "pendidikan-dream-school": {
    lead: {
      src: "/assets/img/school-cisarua.jpg",
      alt: "Bangunan sekolah dengan halaman dan pohon.",
      caption: "SDN 02 Cisarua, Purwakarta.",
    },
    intro: [
      "Bagi YND, sekolah bukan sekadar bangunan. Sekolah adalah rumah bersama yang aman, membanggakan, dan memberi harapan.",
      "Sekolah dibangun tahan gempa dengan perpustakaan, laboratorium komputer, lapangan, dan kebun sekolah. Pembangunannya melibatkan warga, guru, dan siswa; hingga 2025 yayasan mencatat 24 sekolah, 11 perpustakaan komunitas, dan 10 perpustakaan kampus.",
    ],
    tipe: LAYANAN,
    sifat: "Penanganan tematik terencana",
    places: 5,
    streams: [
      { title: "The Dream School", body: "Sekolah tahan gempa dengan perpustakaan, laboratorium komputer, lapangan, dan kebun." },
      { title: "Sekolah Perdamaian", body: "Sekolah dibangun bersama warga lintas kelompok, dari Maluku Utara sampai Poso." },
      { title: "Literasi & beasiswa", body: "Perpustakaan komunitas, Nation Building Corner, dan beasiswa bersama Bank Mandiri." },
    ],
  },
  "pemberdayaan-masyarakat": {
    lead: {
      src: "/assets/img/pottery.jpg",
      alt: "Warga berlatih membuat keramik.",
      caption: "Pelatihan keramik warga.",
    },
    intro: [
      "Kemandirian adalah kunci keberlanjutan. Program pemberdayaan dirancang agar warga menjadi pelaku perubahan, bukan hanya penerima bantuan.",
      "YND memfasilitasi perahu bagi nelayan, pelatihan pertukangan, pembuatan batu bata dan genting, usaha kecil bagi janda penyintas, mesin pencacah pakan, dan Kebun Gizi Organik Keluarga.",
    ],
    tipe: "Kewirausahaan sosial",
    sifat: "Penanganan tematik terencana",
    places: 4,
    streams: [
      { title: "Usaha warga", body: "Peralatan dan modal awal untuk usaha kecil, termasuk bagi janda penyintas bencana." },
      { title: "Keterampilan kerja", body: "Pelatihan pertukangan kayu, keramik, batu bata, dan genting bersama warga." },
      { title: "Pangan & peternakan", body: "Kebun gizi organik, ayam kampung, perahu nelayan, dan pakan ternak." },
    ],
  },
  "kesehatan-akses-air-bersih": {
    lead: {
      src: "/assets/img/water-tank.jpg",
      alt: "Bak penampung air bersih di permukiman warga.",
      caption: "Bak penampung air bersih.",
    },
    intro: [
      "Akses air bersih dan layanan kesehatan adalah hak dasar. YND membangun jaringan air bersih dan fasilitas kesehatan berbasis komunitas.",
      "Di Madura, Sumatera Barat, Jawa Tengah, dan Jawa Barat, warga bergotong royong membangun bendungan, pipa, bak penampungan, dan rumah pompa. Fasilitas kesehatan seperti puskesmas di Badui dan Desa Pasanggrahan dibangun bersama mitra.",
    ],
    tipe: LAYANAN,
    sifat: "Penanganan tematik terencana",
    places: 5,
    streams: [
      { title: "Jaringan air bersih", body: "Bendungan, pipa, bak penampungan, dan rumah pompa yang dikelola warga." },
      { title: "Fasilitas kesehatan", body: "Puskesmas dan layanan medis darurat di wilayah bencana." },
      { title: "Mata air", body: "Penanaman pohon di sekitar sumber air untuk menjaga kelestarian." },
    ],
  },
  "membangun-komunitas": {
    lead: {
      src: "/assets/img/community-meeting.jpg",
      alt: "Warga dan relawan duduk bersama di sebuah aula.",
      caption: "Pertemuan warga dan relawan.",
    },
    intro: [
      "Perubahan besar dimulai dari komunitas yang berdaya. YND menginisiasi warga lokal agar berjejaring dan mandiri.",
      "Di Jakarta, Komunitas Proklamasi berubah dari wilayah rawan menjadi ruang olahraga, seni, pendidikan, dan pelestarian lingkungan. Di Tegalwaru, Kampung Ilmu tumbuh dari SDN 02 Cisarua; di Jawa Tengah, Kampung Ilmu Serayu Network bekerja di lima kecamatan.",
    ],
    tipe: LAYANAN,
    sifat: "Penanganan sistemik-integratif",
    places: 3,
    streams: [
      { title: "Komunitas Proklamasi", body: "Ruang warga untuk olahraga, seni, pendidikan, dan pelestarian lingkungan." },
      { title: "Kampung Ilmu", body: "Jejaring sekolah dan unit usaha di Tegalwaru, Purwakarta." },
      { title: "Serayu Network", body: "Konservasi DAS Serayu bersama petani di lima kecamatan." },
    ],
  },
};