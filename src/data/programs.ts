/**
 * Programme records and their shared vocabulary.
 *
 * `posts` comes from data/programs.json (read from the foundation's WordPress
 * REST API). Category names, sub-programmes, place groups, and the layout
 * samples are the same editorial values the static mockup used, kept here so the
 * record template can be one dynamic route.
 */
import source from "./programs.json";
import type { CardItem } from "../lib/types";

export type Post = {
  id: number;
  slug: string;
  title: string;
  date: string;
  iso: string;
  place: string;
  category: string;
  categories: number[];
  excerpt: string;
  paragraphs: string[];
  image: string;
  alt: string;
};

export type Category = {
  slug: string;
  name: string;
  code: string;
  description: string;
};

export const posts = source.posts as Post[];

export const categories: Category[] = [
  {
    slug: "penanganan-bencana-alam",
    name: "Penanganan Bencana Alam",
    code: "2A",
    description: "Bantuan darurat, lalu rehabilitasi dan rekonstruksi partisipatif.",
  },
  {
    slug: "penanganan-konflik-sosial",
    name: "Rekonsiliasi Konflik Sosial",
    code: "2B",
    description: "Sekolah, pusat komunitas, dan program lintas agama di Poso dan Maluku.",
  },
  {
    slug: "pendidikan-dream-school",
    name: "Pendidikan & Dream School",
    code: "2B",
    description: "Sekolah dibangun kembali, dengan perpustakaan, laboratorium, dan lapangan.",
  },
  {
    slug: "pemberdayaan-masyarakat",
    name: "Pemberdayaan Masyarakat",
    code: "3B",
    description: "Seribu Perahu Kemanusiaan, peternakan, dan pertanian organik.",
  },
  {
    slug: "kesehatan-akses-air-bersih",
    name: "Kesehatan & Akses Air Bersih",
    code: "2B",
    description: "Air bersih dan layanan kesehatan berbasis komunitas.",
  },
  {
    slug: "membangun-komunitas",
    name: "Membangun Komunitas",
    code: "2C",
    description: "Pertanian, peternakan, literasi, seni budaya, dan ruang warga.",
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((category) => [category.slug, category]),
) as Record<string, Category>;

const categorySlugById: Record<number, string> = {
  16: "penanganan-bencana-alam",
  19: "penanganan-konflik-sosial",
  17: "pendidikan-dream-school",
  15: "pemberdayaan-masyarakat",
  10: "kesehatan-akses-air-bersih",
  13: "membangun-komunitas",
};

export function postsIn(slug: string): Post[] {
  return posts.filter((post) => post.categories.some((id) => categorySlugById[id] === slug));
}

export function otherPrograms(post: Post, limit = 2): Post[] {
  return postsIn(post.category)
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, limit);
}

/** Programme URL for a record; another category's record points at the category. */
export function postUrl(post: Post, fromCategory?: string): string {
  if (!fromCategory || post.category === fromCategory) {
    return `/program/${post.category}/${post.slug}/`;
  }
  return `/program/${fromCategory}/`;
}

/** Sub-programmes shown as a schematic rail; illustrative, not published child programmes. */
export const subPrograms: Record<string, CardItem[]> = {
  "penanganan-bencana-alam": [
    { title: "Respons darurat", body: "Logistik, evakuasi, dan kebutuhan dasar pada hari-hari pertama." },
    { title: "Rehabilitasi", body: "Perbaikan rumah dan fasilitas agar warga dapat kembali tinggal." },
    { title: "Rekonstruksi", body: "Pembangunan ulang sekolah, air bersih, dan ruang warga." },
  ],
  "penanganan-konflik-sosial": [
    { title: "Dialog lintas kelompok", body: "Pertemuan warga, tokoh agama, dan pemerintah lokal." },
    { title: "Sekolah Perdamaian", body: "Ruang belajar bersama untuk anak dari kelompok berbeda." },
    { title: "Pusat komunitas", body: "Ruang kegiatan yang dikelola warga setelah program." },
  ],
  "pendidikan-dream-school": [
    { title: "Ruang kelas", body: "Ruang belajar yang aman, dengan perabot dan buku." },
    { title: "Perpustakaan", body: "Koleksi bacaan dan ruang baca untuk warga sekolah." },
    { title: "Laboratorium", body: "Praktik sains dan keterampilan dengan peralatan dasar." },
  ],
  "pemberdayaan-masyarakat": [
    { title: "Pelatihan keterampilan", body: "Kerajinan, pertanian, dan keterampilan kerja harian." },
    { title: "Modal & peralatan usaha", body: "Peralatan produksi untuk memulai atau memulihkan usaha." },
    { title: "Akses pasar", body: "Jaringan pembeli, kemasan, dan penjualan produk warga." },
  ],
  "kesehatan-akses-air-bersih": [
    { title: "Air bersih", body: "Penampungan, jaringan, dan pemeliharaan sumber air." },
    { title: "Layanan kesehatan dasar", body: "Posyandu, pemeriksaan, dan rujukan warga." },
    { title: "Edukasi kesehatan", body: "Kebiasaan hidup bersih dan gizi keluarga." },
  ],
  "membangun-komunitas": [
    { title: "Ruang warga", body: "Tempat berkumpul, belajar, dan mengatur kegiatan bersama." },
    { title: "Literasi & belajar", body: "Kelas membaca, diskusi, dan pendampingan belajar." },
    { title: "Seni & budaya", body: "Kegiatan budaya yang merawat ingatan dan pertemuan warga." },
  ],
};

export type ArticleSample = {
  paragraph: string;
  gallery: { src: string; alt: string; caption: string }[];
};

/** Sample layout copy for records whose archive text is a single paragraph. */
export const articleSamples: Record<string, ArticleSample> = {
  "penanganan-bencana-alam": {
    paragraph:
      "Kerja kebencanaan tidak berhenti pada hari-hari pertama. Setelah logistik darurat sampai, perhatian bergeser ke rumah, sekolah, dan fasilitas warga yang harus berdiri kembali. YND menjalankan tiga fase itu sebagai satu rangkaian: kesiapsiagaan sebelum peristiwa, respon cepat saat bencana, lalu rehabilitasi dan rekonstruksi yang dikelola bersama warga. Di lapangan, keputusan tentang apa yang dibangun dan siapa yang mengerjakan diambil bersama kelompok warga, agar bangunan yang selesai punya pemilik dan rencana perawatan setelah pendampingan berakhir.",
    gallery: [
      { src: "aid-convoy.jpg", alt: "Truk bantuan bergerak menuju lokasi bencana.", caption: "Truk bantuan bergerak menuju lokasi bencana." },
      { src: "aid-boxes.jpg", alt: "Bantuan logistik disiapkan untuk penyintas.", caption: "Bantuan logistik disiapkan untuk penyintas." },
      { src: "rebuilding-house.jpg", alt: "Pembangunan kembali rumah warga.", caption: "Pembangunan kembali rumah warga." },
    ],
  },
  "penanganan-konflik-sosial": {
    paragraph:
      "Bantuan lintas kelompok dipakai sebagai pintu masuk, bukan tujuan akhir. Ketika distribusi melibatkan kedua pihak yang pernah bertikai, warga bertemu kembali dalam pekerjaan yang sama: menyusun logistik, memperbaiki sekolah, atau merawat ruang publik. Dari kebiasaan bekerja bersama itulah kepercayaan dirawat perlahan. Sekolah Perdamaian di Maluku Utara dan Poso dibangun dengan cara ini — gotong royong warga Muslim dan Kristen — dan sampai hari ini menjadi ruang belajar anak-anak dari latar belakang yang berbeda.",
    gallery: [
      { src: "peace-banner.jpg", alt: "Warga memegang spanduk “Kita Semua Bersaudara”.", caption: "Warga memegang spanduk “Kita Semua Bersaudara”." },
      { src: "peace-supplies.jpg", alt: "Perlengkapan sekolah dan olahraga untuk kegiatan anak.", caption: "Perlengkapan sekolah dan olahraga untuk kegiatan anak." },
      { src: "community-meeting.jpg", alt: "Pertemuan warga dan pendamping.", caption: "Pertemuan warga dan pendamping." },
    ],
  },
  "pendidikan-dream-school": {
    paragraph:
      "Sekolah yang dibangun kembali harus aman, membanggakan, dan bisa dipakai lama. Karena itu YND membangun sekolah tahan gempa dengan perpustakaan, laboratorium komputer, lapangan, dan kebun sekolah, dengan warga, guru, dan siswa dilibatkan sejak perencanaan. Di luar bangunan, program literasi berjalan lewat perpustakaan komunitas dan Nation Building Corner, sementara beasiswa membantu siswa yang lolos seleksi tetapi terhambat biaya. Sepanjang perjalanan program, yayasan mencatat capaian bangunan dan layanan sebagai angka kegiatan, bukan klaim dampak jangka panjang.",
    gallery: [
      { src: "school-dream.jpg", alt: "Sekolah dua lantai yang dibangun kembali bersama warga.", caption: "Sekolah dua lantai yang dibangun kembali bersama warga." },
      { src: "library.jpg", alt: "Ruang baca perpustakaan komunitas.", caption: "Ruang baca perpustakaan komunitas." },
      { src: "scholarship.jpg", alt: "Penyerahan beasiswa bersama Bank Mandiri.", caption: "Penyerahan beasiswa bersama Bank Mandiri." },
    ],
  },
  "pemberdayaan-masyarakat": {
    paragraph:
      "Kemandirian dibangun dari alat kerja, keterampilan, dan pasar yang paling dekat dengan warga. YND memfasilitasi peralatan usaha, pelatihan pertukangan, pembuatan batu bata dan genting, hingga kebun gizi organik keluarga. Pendampingan tidak berhenti saat bantuan diberikan: kelompok usaha didampingi agar pencatatan sederhana, pembagian hasil, dan perawatan alat bisa berjalan tanpa pendamping. Bagi warga, perubahan yang paling terasa biasanya bukan angka, melainkan kemampuan memutuskan sendiri apa yang dikerjakan minggu depan.",
    gallery: [
      { src: "pottery.jpg", alt: "Warga berlatih membuat keramik.", caption: "Warga berlatih membuat keramik." },
      { src: "training-wood.jpg", alt: "Pelatihan pertukangan kayu.", caption: "Pelatihan pertukangan kayu." },
      { src: "vocational.jpg", alt: "Pelatihan komputer di ruang kelas.", caption: "Pelatihan komputer di ruang kelas." },
    ],
  },
  "kesehatan-akses-air-bersih": {
    paragraph:
      "Akses air bersih dan layanan kesehatan dasar adalah syarat agar program lain bisa berjalan. YND membangun jaringan air, penampungan, dan fasilitas kesehatan bersama warga, lalu menyerahkan pengelolaannya kepada kelompok setempat. Sebelum pembangunan, warga memetakan titik yang paling sering dipakai dan masalah yang paling sering muncul — dari sumber air yang mengering sampai jarak ke layanan terdekat. Pemetaan itu menjadi dasar bentuk bangunan, jadwal perawatan, dan pembagian peran yang disepakati bersama.",
    gallery: [
      { src: "water-tank.jpg", alt: "Bak penampung air bersih di permukiman warga.", caption: "Bak penampung air bersih di permukiman warga." },
      { src: "garden.jpg", alt: "Dua siswa memegang sayuran hijau di kantin sekolah.", caption: "Dua siswa memegang sayuran hijau di kantin sekolah." },
      { src: "community-meeting.jpg", alt: "Pertemuan warga dan pendamping.", caption: "Pertemuan warga dan pendamping." },
    ],
  },
  "membangun-komunitas": {
    paragraph:
      "Komunitas tumbuh dari ruang yang bisa dipakai bersama. YND mendampingi taman bacaan, ruang belajar, dan jaringan warga yang mengelola kegiatannya sendiri — dari Komunitas Proklamasi di Jakarta sampai Kampung Ilmu dan Serayu Network. Kegiatan yang paling bertahan biasanya sederhana: kelas membaca sore, pelatihan menulis, atau pertemuan bulanan yang mencatat kebutuhan warga. Peran yayasan adalah menjaga ruang itu tetap terbuka dan memastikan ada orang yang bertanggung jawab ketika pendampingan berakhir.",
    gallery: [
      { src: "library.jpg", alt: "Ruang baca perpustakaan komunitas.", caption: "Ruang baca perpustakaan komunitas." },
      { src: "books.jpg", alt: "Pembagian tas sekolah kepada siswa.", caption: "Pembagian tas sekolah kepada siswa." },
      { src: "poetry.jpg", alt: "Siswa mendengarkan pembacaan di aula.", caption: "Siswa mendengarkan pembacaan di aula." },
    ],
  },
};

export const articleQuote = {
  text: "Kami tidak hanya menghadirkan pemulihan, tetapi juga membuka <em>kesempatan baru</em> menuju masa depan yang lebih tangguh, adil, dan penuh harapan.",
  source: "Tentang Kami, Yayasan Nurani Dunia",
};
