/**
 * Authored place pages for src/pages/wilayah/[tempat].astro.
 * Add a complete record here when a place's editorial content is ready.
 */
import type { LinkItem, PageMeta } from "../lib/types";

type PlaceLinks = {
  subTitle: string;
  foot: [string, string];
  items: LinkItem[];
};

export type PlacePage = {
  name: string;
  slug: string;
  deck: string;
  mapContent: [string, string];
  meta: PageMeta[];
  lead: { src: string; alt: string; caption: string };
  programs: PlaceLinks;
  stories: PlaceLinks;
  supportProse: string[];
};

/** Sample place pages, using locations and programmes recorded in the archive. */
export const placePageList: PlacePage[] = [
  {
    name: "Banda Aceh",
    slug: "banda-aceh",
    deck: "Tempat yang tercatat dalam program yayasan di Aceh.",
    mapContent: [
      "Banda Aceh merupakan salah satu tempat di Aceh yang tercatat dalam program Yayasan Nurani Dunia. Halaman ini menghubungkan lokasi tersebut dengan catatan pendidikan dan cerita bantuan di tingkat Aceh.",
      "Catatan yang tersedia mencakup pembangunan kembali sekolah serta penyaluran logistik bagi penyintas tsunami. Pemetaan kegiatan per kota belum diterbitkan, sehingga tautan program dan cerita tetap merujuk pada cakupan Aceh.",
    ],
    meta: [
      { term: "Jenis", detail: "Tempat" },
      { term: "Program", detail: "Pendidikan &amp; Dream School" },
      { term: "Cerita", detail: "1" },
    ],
    lead: {
      src: "/assets/img/hero-aceh.jpg",
      alt: "Upacara bendera di depan bangunan yang rusak di Aceh.",
      caption: "Aceh, 2005 — upacara bendera di depan bangunan yang rusak.",
    },
    programs: {
      subTitle: "Tautan mengarah ke program tingkat Aceh.",
      foot: [
        "Pemetaan kegiatan per kota belum diterbitkan; tautan menuju program.",
        "Contoh halaman untuk varian tempat.",
      ],
      items: [
        {
          href: "/program/pendidikan-dream-school/",
          title: "Pendidikan & Dream School",
          body:
            "Sekolah dibangun kembali, dengan perpustakaan, laboratorium, dan lapangan — Aceh sampai Papua.",
        },
      ],
    },
    stories: {
      subTitle: "Tautan mengarah ke cerita tingkat Aceh.",
      foot: [
        "Pemetaan kegiatan per kota belum diterbitkan; tautan menuju kabar.",
        "Contoh halaman untuk varian tempat.",
      ],
      items: [
        {
          href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
          title: "Posko Solidaritas untuk Aceh",
          body:
            "Relawan mengumpulkan bantuan di Jakarta; dari posko itu logistik bergerak ke penyintas Aceh.",
        },
      ],
    },
    supportProse: [
      "Bantuan untuk kerja di Aceh disalurkan melalui rekening resmi yayasan. Konfirmasi transfer agar donasi tercatat.",
    ],
  },
  {
    name: "Jakarta",
    slug: "jakarta",
    deck: "Tempat yang tercatat dalam program pemberdayaan dan komunitas yayasan.",
    mapContent: [
      "Jakarta tercatat dalam program pemberdayaan masyarakat dan penguatan komunitas Yayasan Nurani Dunia. Kegiatannya antara lain Kantin Sehat dan Jejaring Komunitas Proklamasi, yang melibatkan warga dalam kerja bersama.",
      "Arsip yayasan juga memuat catatan bantuan bagi korban banjir Jakarta dan kegiatan membangun kembali bersama warga. Rekaman program di halaman ini menjadi pintu masuk untuk membaca kegiatan yang tercatat di Jakarta.",
    ],
    meta: [
      { term: "Jenis", detail: "Tempat" },
      { term: "Program", detail: "Pemberdayaan Masyarakat &amp; Membangun Komunitas" },
    ],
    lead: {
      src: "/assets/img/community-meeting.jpg",
      alt: "Pertemuan warga dan pendamping.",
      caption: "Ilustrasi kegiatan komunitas.",
    },
    programs: {
      subTitle: "Program yang mencatat Jakarta sebagai tempat kegiatan.",
      foot: ["Tautan menuju rekaman program dalam arsip yayasan.", "Contoh halaman untuk varian tempat."],
      items: [
        {
          href: "/program/pemberdayaan-masyarakat/kantin-sehat-untuk-jakarta-cerdas-dan-berkelanjutan-podcast-senja-bappeda-jakarta/",
          title: "Kantin Sehat untuk Jakarta Cerdas dan Berkelanjutan",
          body: "Kantin sehat sebagai bagian dari pembangunan kota yang berkelanjutan.",
        },
        {
          href: "/program/membangun-komunitas/jejaring-komunitas-proklamasi/",
          title: "Jejaring Komunitas Proklamasi",
          body: "Warga bersinergi dan melakukan aksi bersama untuk mengatasi masalah yang mereka hadapi.",
        },
      ],
    },
    stories: {
      subTitle: "Catatan kegiatan yayasan di Jakarta.",
      foot: ["Tautan menuju rekaman dalam arsip program.", "Contoh halaman untuk varian tempat."],
      items: [
        {
          href: "/program/membangun-komunitas/kiprah-ynd-di-jakarta/",
          title: "Kiprah YND di Jakarta",
          body: "Catatan aksi yayasan di Jakarta, dari bantuan banjir hingga kerja bersama warga.",
        },
      ],
    },
    supportProse: [
      "Dukung kegiatan yayasan melalui rekening resmi. Konfirmasi transfer agar donasi tercatat.",
    ],
  },
];
