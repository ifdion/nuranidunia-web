/**
 * Homepage copy in the four site languages: Indonesian (default, `/`),
 * English (`/en/`), Spanish (`/es/`), and Simplified Chinese (`/zh/`).
 *
 * The Indonesian records come from `home.ts` so the default edition and the
 * other pages that share that data stay identical. Interior pages remain
 * Indonesian-only; the language picker only offers translations on routes
 * that actually exist.
 */
import {
  fieldNotes as idFieldNotes,
  newsLead as idNewsLead,
  levels as idLevels,
  themes as idThemes,
  milestones as idMilestones,
  figures as idFigures,
  partners as idPartners,
  partnerCategories as idPartnerCategories,
  publications as idPublications,
  type Level,
  type Theme,
} from "./home";
import { searchItems as baseSearchItems, type SearchItem } from "./search";
import type { CardItem, LinkItem, NewsItem } from "../lib/types";

export type Locale = "id" | "en" | "es" | "zh";

export const locales: Locale[] = ["id", "en", "es", "zh"];

export const localePaths: Record<Locale, string> = {
  id: "/",
  en: "/en/",
  es: "/es/",
  zh: "/zh/",
};

export const localeLabels: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
  es: "Español",
  zh: "中文",
};

export function isLocale(value: string | undefined): value is Locale {
  return value === "id" || value === "en" || value === "es" || value === "zh";
}

/** Replace `{name}` placeholders in a copy template. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type FieldNote = {
  image: string;
  visual: string;
  href: string;
  alt: string;
  title: string;
  note: string;
  meta: string;
  priority: boolean;
};

export type NewsLead = {
  href: string;
  kicker: string;
  title: string;
  deck: string;
};

export type Milestone = { year: string; title: string; body: string };

export type Figure = { value: string; label: string; type: string };

export type HomePartner = { file: string; name: string };

export type HomePublication = {
  year: string;
  type: string;
  title: string;
  href: string | null;
  action: string;
};

export type Feature = { image: string; alt: string; caption: string };

export type Region = { name: string; places: string[]; count: number };

export type HomeCopy = {
  htmlLang: string;
  title: string;
  description: string;
  skip: string;
  nav: {
    links: { href: string; label: string; dropdown?: boolean }[];
    brandAria: string;
    menuLabel: string;
    menuCloseLabel: string;
    navAria: string;
    searchAria: string;
    donate: string;
  };
  language: {
    aria: string;
    availableTitle: string;
  };
  search: {
    title: string;
    close: string;
    placeholder: string;
    inputAria: string;
    empty: string;
    foot: string;
    items: SearchItem[];
  };
  hero: {
    title: string;
    deck: string;
    primaryCta: string;
    secondaryCta: string;
    notesAria: string;
    fieldNotePill: string;
    slidePosition: string;
    openNote: string;
    dotAria: string;
    dotsAria: string;
    prevAria: string;
    nextAria: string;
    /** HeroNotes: label for the button that stops automatic slide advance. */
    pauseAuto: string;
    /** HeroNotes: label for the button that resumes automatic slide advance. */
    playAuto: string;
    fieldNotes: FieldNote[];
  };
  news: {
    title: string;
    allCta: string;
    pill: string;
    leadImageAlt: string;
    leadMeta: string;
    open: string;
    lead: NewsLead;
    fieldNotes: FieldNote[];
  };
  levels: {
    title: string;
    tag: string;
    intro: string;
    levelLabel: string;
    items: Level[];
  };
  programs: {
    title: string;
    all: string;
    items: Theme[];
  };
  feature: {
    title: string;
    tag: string;
    intro: string;
    heading: string;
    body: string;
    facts: { term: string; detail: string }[];
    cta: string;
    prevAria: string;
    nextAria: string;
    credit: string;
    items: Feature[];
  };
  timeline: {
    title: string;
    intro: string;
    showLabel: string;
    cta: string;
    items: Milestone[];
  };
  figures: {
    title: string;
    intro: string;
    cta: string;
    source: string;
    items: Figure[];
  };
  partners: {
    title: string;
    intro: string;
    logoAlt: string;
    allCta: string;
    categories: string[];
    items: HomePartner[];
  };
  map: {
    title: string;
    tag: string;
    intro: string;
    caption: string;
    mapTitle: string;
    mapDescription: string;
    placeCount: string;
    regions: Region[];
  };
  publications: {
    title: string;
    allCta: string;
    detail: string;
    download: string;
    archiveNote: string;
    items: HomePublication[];
  };
  support: {
    title: string;
    tag: string;
    intro: string;
    accountNames: { idr: string; usd: string };
    swiftLine: string;
    copy: string;
    copied: string;
    copyManual: string;
    qrAria: string;
    qrCaption: string;
  };
  footer: {
    columns: { title: string; links: [string, string][] }[];
    brandText: string;
    locationTitle: string;
    contactTitle: string;
    certification: string;
    copyright: string;
    credit: string;
    privacy: string;
    terms: string;
  };
};

const sharedFeatures = [
  "/assets/img/community-meeting.jpg",
  "/assets/img/pottery.jpg",
  "/assets/img/training-wood.jpg",
];

const idFields: FieldNote[] = idFieldNotes.map((item) => ({ ...item }));
const idSearch = baseSearchItems;

function searchItems(
  rows: [string, string][],
  kindPage: string,
  kindSection: string,
): SearchItem[] {
  return baseSearchItems.map((base, index) => {
    const [query, label] = rows[index];
    const isSection = base.kind === "Bagian";
    return {
      query,
      href: base.href,
      label,
      kind: isSection ? kindSection : kindPage,
    };
  });
}

const indonesian: HomeCopy = {
  htmlLang: "id",
  title: "People to people aid — Yayasan Nurani Dunia",
  description:
    "Yayasan Nurani Dunia — lembaga sosial nirlaba dan nonpartisan. Sejak 1999, dari Aceh sampai Nabire.",
  skip: "Langsung ke isi",
  nav: {
    links: [
      { href: "/", label: "Beranda" },
      { href: "/tentang/", label: "Tentang Kami", dropdown: true },
      { href: "/program/", label: "Program", dropdown: true },
      { href: "/kabar/", label: "Berita & Publikasi", dropdown: true },
      { href: "/wilayah/", label: "Wilayah" },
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
    placeholder: "Program, tempat, laporan, kabar…",
    inputAria: "Kata pencarian",
    empty: "Tidak ada hasil. Coba kata yang lebih umum.",
    foot: "Esc untuk menutup · Enter membuka hasil pertama",
    items: idSearch,
  },
  hero: {
    title: "People to people aid",
    deck: "<strong>Yayasan Nurani Dunia</strong> adalah lembaga sosial nirlaba dan nonpartisan yang bekerja bersama warga di daerah bencana dan konflik — membangun kembali sekolah, air bersih, rumah, dan usaha yang menghidupkan kehidupan.",
    primaryCta: "Telusuri Program",
    secondaryCta: "Kabar terbaru yayasan",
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
    fieldNotes: idFields,
  },
  news: {
    title: "Kabar",
    allCta: "Lihat Semua Kabar",
    pill: "Catatan lapangan",
    leadImageAlt: "Serah terima bantuan bersama warga di Aceh.",
    leadMeta: "Aceh · 24 September 2025",
    open: "Buka {title}",
    lead: { ...idNewsLead },
    fieldNotes: idFields,
  },
  levels: {
    title: "Lima level keterlibatan",
    tag: "Cara kami bekerja",
    intro:
      "Lima level menjelaskan bagaimana yayasan terlibat — dari mendukung program mitra hingga memimpin solusi sistemik terpadu. Level mengukur peran Nurani Dunia, bukan mutu program.",
    levelLabel: "Level {n}",
    items: idLevels,
  },
  programs: {
    title: "Enam Program Lintas Level",
    all: "Lihat semua program",
    items: idThemes,
  },
  feature: {
    title: "Grassroot Movement",
    tag: "Usaha warga",
    intro:
      "Peralatan usaha, pelatihan, dan akses pasar membantu warga membangun kembali penghidupan setelah bencana.",
    heading: "Usaha yang kembali menghidupkan ekonomi keluarga.",
    body: "Setelah bencana, YND memfasilitasi peralatan usaha dan pelatihan. Hari ini produk warga tercatat dalam lini Produk & Jasa yayasan — dari susu kambing sampai ikan patin, dari bibit tanaman sampai telur ayam kampung.",
    facts: [
      { term: "Produk", detail: "Susu kambing · telur · bibit" },
      { term: "Dikelola", detail: "Warga dan kelompok tani" },
      { term: "Jalur", detail: "Kewirausahaan sosial" },
    ],
    cta: "Lihat Selengkapnya",
    prevAria: "Foto sebelumnya",
    nextAria: "Foto berikutnya",
    credit: "Foto: Yayasan Nurani Dunia",
    items: [
      {
        image: sharedFeatures[0],
        alt: "Warga berdiskusi dalam kegiatan pelatihan komunitas.",
        caption: "Pelatihan dan penguatan kelompok warga.",
      },
      {
        image: sharedFeatures[1],
        alt: "Warga berlatih membuat keramik.",
        caption: "Pelatihan keramik untuk usaha warga.",
      },
      {
        image: sharedFeatures[2],
        alt: "Warga mengikuti pelatihan pertukangan kayu.",
        caption: "Pelatihan kerja untuk usaha warga.",
      },
    ],
  },
  timeline: {
    title: "Sejarah Yayasan Nurani Dunia",
    intro:
      "Perjalanan kerja kemanusiaan bersama warga — dari gerakan solidaritas pada 1999 hingga pendampingan yang terus bertumbuh.",
    showLabel: "Tampilkan {title}, {year}",
    cta: "Lihat Selengkapnya",
    items: idMilestones,
  },
  figures: {
    title: "Hasil kerja kami",
    intro:
      "Catatan kegiatan yang telah diterbitkan yayasan. Setiap angka memiliki jenis dan periode pencatatannya sendiri.",
    cta: "Lihat Laporan Lengkap",
    source: "Angka kegiatan, bukan klaim dampak.<br />Sumber: Yayasan Nurani Dunia.",
    items: idFigures,
  },
  partners: {
    title: "Mitra kami",
    intro:
      "Pemerintah, korporasi, perguruan tinggi, lembaga, dan individu yang pernah bekerja bersama Nurani Dunia.",
    logoAlt: "Logo {name}",
    allCta: "Semua Mitra",
    categories: idPartnerCategories,
    items: idPartners,
  },
  map: {
    title: "Dari Aceh sampai Nabire",
    tag: "Sebaran program",
    intro:
      "Peta skematis 33 tempat yang tercatat dalam data program yayasan; bukan batas administratif.",
    caption: "Titik tempat mengikuti catatan program yang tersedia.",
    mapTitle: "Peta wilayah kerja Yayasan Nurani Dunia",
    mapDescription:
      "Peta Indonesia dengan titik-titik tempat yang tercatat dalam program yayasan, dari Banda Aceh sampai Nabire.",
    placeCount: "{count} tempat",
    regions: [
      {
        name: "Sumatra & Kalimantan",
        places: ["Banda Aceh", "Lhokseumawe", "Padang", "Padang Pariaman", "Kota Bengkulu", "Banjarbaru", "Penajam Paser Utara"],
        count: 7,
      },
      {
        name: "Jawa",
        places: [
          "Jakarta", "Tangerang Selatan", "Lebak", "Bandung", "Cikarang", "Purwakarta",
          "Tasikmalaya", "Yogyakarta", "Klaten", "Banjarnegara", "Wonosobo", "Pasuruan", "Bangkalan",
        ],
        count: 13,
      },
      {
        name: "Sulawesi & Nusa Tenggara",
        places: ["Palu", "Poso", "Baubau", "Mataram", "Kupang"],
        count: 5,
      },
      {
        name: "Maluku & Papua",
        places: ["Ambon", "Ternate", "Galela", "Tobelo", "Bacan", "Jailolo", "Tual", "Nabire"],
        count: 8,
      },
    ],
  },
  publications: {
    title: "Publikasi & laporan",
    allCta: "Lihat Semua Publikasi",
    detail: "Lihat Detail",
    download: "Unduh",
    archiveNote: "Arsip menyusul",
    items: idPublications,
  },
  support: {
    title: "Dukung lewat rekening resmi",
    tag: "Donasi",
    intro:
      "Nomor di bawah adalah contoh rekening untuk kebutuhan mockup, dalam rupiah dan dolar AS. Gunakan kanal resmi yayasan sebelum melakukan transfer.",
    accountNames: { idr: "Rupiah", usd: "Dolar AS" },
    swiftLine: "SWIFT: {swift} · {name}",
    copy: "Salin nomor",
    copied: "Nomor rekening disalin.",
    copyManual: "Salin manual: {value}",
    qrAria: "Ilustrasi QR, belum terhubung ke kanal pembayaran",
    qrCaption: "Ilustrasi QR — kanal pembayaran menyusul.",
  },
  footer: {
    columns: [
      {
        title: "Tentang",
        links: [
          ["Tentang Kami", "/tentang/"],
          ["Visi & Misi", "/tentang/visi-misi/"],
          ["Sejarah", "/tentang/sejarah/"],
          ["Tata Kelola", "/tentang/tata-kelola/"],
          ["Kontak", "/tentang/kontak/"],
        ],
      },
      {
        title: "Program",
        links: [
          ["Lima Level Keterlibatan", "/program/"],
          ["Semua Program", "/arsip-program/"],
          ["Wilayah Kerja", "/wilayah/"],
        ],
      },
      {
        title: "Terhubung",
        links: [
          ["Kabar", "/kabar/"],
          ["Mitra", "/mitra/"],
          ["Publikasi & Laporan", "/laporan/"],
          ["Dukung", "/dukung/"],
        ],
      },
    ],
    brandText: "Lembaga sosial nirlaba dan nonpartisan. Jakarta,<br /> sejak 1999.",
    locationTitle: "Lokasi",
    contactTitle: "Kontak",
    certification:
      "Yayasan Nurani Dunia tercatat dalam jaringan NGOsource. Kunjungi profil mitra untuk informasi selengkapnya.",
    copyright: "© 2026 Yayasan Nurani Dunia",
    credit: "Data & foto: Yayasan Nurani Dunia",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
};

const english: HomeCopy = {
  htmlLang: "en",
  title: "People to people aid — Yayasan Nurani Dunia",
  description:
    "Yayasan Nurani Dunia — a non-profit, non-partisan social foundation. Since 1999, from Aceh to Nabire.",
  skip: "Skip to content",
  nav: {
    links: [
      { href: "/en/", label: "Home" },
      { href: "/tentang/", label: "About Us", dropdown: true },
      { href: "/program/", label: "Programmes", dropdown: true },
      { href: "/kabar/", label: "News & Publications", dropdown: true },
      { href: "/wilayah/", label: "Regions" },
      { href: "/mitra/", label: "Partners" },
    ],
    brandAria: "Yayasan Nurani Dunia — home",
    menuLabel: "Menu",
    menuCloseLabel: "Close",
    navAria: "Main navigation",
    searchAria: "Search the site",
    donate: "Support Us",
  },
  language: {
    aria: "Choose language",
    availableTitle: "Choose language",
  },
  search: {
    title: "Search the site",
    close: "Close",
    placeholder: "Programmes, places, reports, news…",
    inputAria: "Search term",
    empty: "No results. Try a more general word.",
    foot: "Esc to close · Enter opens the first result",
    items: searchItems(
      [
        ["Home Foundation, programmes, regions, news, support", "Home"],
        ["About Nurani Dunia Background, principles, and foundation pages", "About Nurani Dunia"],
        ["Vision & mission Direction of change, six missions, five values, principles of participation", "Vision & mission"],
        ["History 1999, Indonesia Menangis, Aceh, Poso, bridges", "History"],
        ["Governance Trustees, supervisors, officers, implementers", "Governance"],
        ["Contact Office, phone, email, bank accounts", "Contact"],
        ["Programmes Six categories, programmes from the WordPress archive, and the type and nature lens", "Programmes"],
        ["Programme archive All published posts, filter by level, theme, partner, year, region", "Programme archive"],
        ["Five levels of engagement L1 partner support through L5 integrated systemic solutions", "Five levels of engagement"],
        ["Disaster Relief Emergency aid, rehabilitation, and participatory reconstruction", "Disaster Relief"],
        ["Social Conflict Reconciliation Peace Schools and cross-group programmes", "Social Conflict Reconciliation"],
        ["Education & Dream School Schools, libraries, and scholarships", "Education & Dream School"],
        ["Community Empowerment Community enterprises, work skills, and food", "Community Empowerment"],
        ["Health & Clean Water Access Clean water networks and health facilities", "Health & Clean Water Access"],
        ["Community Building Proklamasi Community, Kampung Ilmu, and Serayu Network", "Community Building"],
        ["Solidarity Post for Aceh Emergency relief programme for Aceh survivors", "Solidarity Post for Aceh"],
        ["Meunasah Manyang Training Centre Training and empowerment centre in Aceh", "Meunasah Manyang Training Centre"],
        ["Aceh, Economic Empowerment Business equipment, pottery, and a wooden house workshop", "Aceh, Economic Empowerment"],
        ["Engagement matrix A 3 × 3 classification tool used across the site", "Engagement matrix"],
        ["Where we work Four regional groups, 33 recorded places", "Where we work"],
        ["Banda Aceh Place: programmes and stories in Aceh", "Banda Aceh"],
        ["Reports & publications Labelled figures, accountability report, books, media", "Reports & publications"],
        ["News The latest field notes from programmes and communities", "News"],
        ["Solidarity Post for Aceh Volunteers collect aid in Jakarta for Aceh survivors", "Solidarity Post for Aceh"],
        ["Meunasah Manyang Training Centre A place for learning, work training, and empowerment in Aceh", "Meunasah Manyang Training Centre"],
        ["Aceh, Economic Empowerment Business equipment, pottery, and a wooden house workshop", "Aceh, Economic Empowerment"],
        ["Partners Government bodies, businesses, universities, NGOs, international partners", "Partners"],
        ["Support Official accounts, confirmation steps, other ways to help", "Support"],
      ],
      "Page",
      "Section",
    ),
  },
  hero: {
    title: "People to people aid",
    deck: "<strong>Yayasan Nurani Dunia</strong> is a non-profit, non-partisan social foundation working alongside communities in disaster- and conflict-affected areas — rebuilding schools, clean water, homes, and enterprises that sustain life.",
    primaryCta: "Explore Programmes",
    secondaryCta: "Latest foundation news",
    notesAria: "Field notes",
    fieldNotePill: "Field note",
    slidePosition: "{n} of {total}",
    openNote: "Open {title}",
    dotAria: "Note {n}: {title}",
    dotsAria: "Choose a note",
    prevAria: "Previous note",
    nextAria: "Next note",
    pauseAuto: "Pause automatic slide advance",
    playAuto: "Resume automatic slide advance",
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "Training centre building in Aceh.",
        title: "Meunasah Manyang Training Centre, Aceh",
        note: "The Aceh Peace and Empowerment Center serves as a space for learning, vocational training, and community empowerment.",
        meta: "Aceh · 24 September 2025",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "Woodworking training in Aceh.",
        title: "Aceh, Economic Empowerment",
        note: "Business equipment and pottery training help residents rebuild their livelihoods after the disaster.",
        meta: "Aceh · 24 September 2025",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "Flag ceremony in front of a damaged building in Aceh.",
        title: "Solidarity Post for Aceh: A Commitment That Lives On",
        note: "Volunteers collect aid in a former showroom building in Jakarta; from that post, humanitarian logistics move to survivors.",
        meta: "Aceh · 24 September 2025",
        priority: false,
      },
    ],
  },
  news: {
    title: "News",
    allCta: "View All News",
    pill: "Field note",
    leadImageAlt: "Aid handover with residents in Aceh.",
    leadMeta: "Aceh · 24 September 2025",
    open: "Open {title}",
    lead: {
      href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
      kicker: "24 September 2025 · Disaster Relief",
      title: "Solidarity Post for Aceh: A Commitment That Lives On",
      deck: "Volunteers collect aid in a former showroom building in Jakarta. From that post, humanitarian logistics move to survivors in Aceh.",
    },
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "Training centre building in Aceh.",
        title: "Meunasah Manyang Training Centre, Aceh",
        note: "The Aceh Peace and Empowerment Center serves as a space for learning, vocational training, and community empowerment.",
        meta: "Aceh · 24 September 2025",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "Woodworking training in Aceh.",
        title: "Aceh, Economic Empowerment",
        note: "Business equipment and pottery training help residents rebuild their livelihoods after the disaster.",
        meta: "Aceh · 24 September 2025",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "Flag ceremony in front of a damaged building in Aceh.",
        title: "Solidarity Post for Aceh: A Commitment That Lives On",
        note: "Volunteers collect aid in a former showroom building in Jakarta; from that post, humanitarian logistics move to survivors.",
        meta: "Aceh · 24 September 2025",
        priority: false,
      },
    ],
  },
  levels: {
    title: "Five levels of engagement",
    tag: "How we work",
    intro:
      "Five levels describe how the foundation engages — from supporting partner programmes to leading integrated systemic solutions. The levels measure Nurani Dunia's role, not the quality of a programme.",
    levelLabel: "Level {n}",
    items: [
      {
        code: "L1",
        title: "Partner support",
        meta: "Partner programme · supported by the foundation",
        role: "Partner leads",
        body: [
          "The programme is owned and run by a partner — a government body, university, NGO, company, or community organisation. Nurani Dunia contributes funding, technical assistance, facilitation, data, or staff assignments.",
          "The foundation's role is stated as support, not implementation. Partner results are not counted in the foundation's impact figures; programme pages name the partner and its attribution line.",
        ],
        attribution: "Run by implementing partners · Supported by Nurani Dunia",
      },
      {
        code: "L2",
        title: "Advocacy",
        meta: "Changing decisions, rules & their implementation",
        role: "Nurani Dunia leads",
        body: [
          "The foundation brings community concerns into public space and policy processes through research, campaigns, and dialogue with authorities.",
          "The focus is on changing decisions, rules, and their implementation. Advocacy alone remains L2; L5 requires combining other approaches.",
        ],
      },
      {
        code: "L3",
        title: "Service delivery",
        meta: "Meeting needs & strengthening services",
        role: "Nurani Dunia leads",
        body: [
          "Services are delivered directly with communities: education, health, clean water access, disaster response, and daily accompaniment.",
          "This level meets real needs while strengthening existing services and groups rather than replacing them. A handover plan is required.",
        ],
      },
      {
        code: "L4",
        title: "Enterprise support",
        meta: "Building capacity & business sustainability",
        role: "Nurani Dunia leads",
        body: [
          "Accompaniment helps residents or business units develop products, services, skills, market access, and business management.",
          "Enterprise strengthens independence and programme sustainability. The unit, model, stage, and benefits returning to the programme must be explained; the foundation's role is labelled as supporter or owner.",
        ],
      },
      {
        code: "L5",
        title: "Integrated systemic solutions",
        meta: "Combining at least two of L2–L4",
        role: "Leading with partners",
        body: [
          "Advocacy, services, and enterprise support are designed as one mutually reinforcing intervention, not a collection of activities.",
          "Rules, capacity, and financing change together, and results are then handed over. Without evidence of systemic change and an owner after the programme, this is not L5.",
        ],
      },
    ],
  },
  programs: {
    title: "Six Programmes Across Levels",
    all: "View all programmes",
    items: [
      { code: "01", name: "Disaster Relief", href: "/program/penanganan-bencana-alam/" },
      { code: "02", name: "Social Conflict Reconciliation", href: "/program/penanganan-konflik-sosial/" },
      { code: "03", name: "Education & Dream School", href: "/program/pendidikan-dream-school/" },
      { code: "04", name: "Community Empowerment", href: "/program/pemberdayaan-masyarakat/" },
      { code: "05", name: "Health & Clean Water Access", href: "/program/kesehatan-akses-air-bersih/" },
      { code: "06", name: "Community Building", href: "/program/membangun-komunitas/" },
    ],
  },
  feature: {
    title: "Grassroot Movement",
    tag: "Community enterprise",
    intro:
      "Business equipment, training, and market access help residents rebuild their livelihoods after disaster.",
    heading: "Enterprises that bring family incomes back to life.",
    body: "After disasters, YND provides business equipment and training. Today, residents' products are listed in the foundation's Products & Services line — from goat milk to catfish, from plant seedlings to free-range eggs.",
    facts: [
      { term: "Product", detail: "Goat milk · eggs · seedlings" },
      { term: "Managed by", detail: "Residents and farmers' groups" },
      { term: "Pathway", detail: "Social entrepreneurship" },
    ],
    cta: "Learn More",
    prevAria: "Previous photo",
    nextAria: "Next photo",
    credit: "Photo: Yayasan Nurani Dunia",
    items: [
      {
        image: sharedFeatures[0],
        alt: "Residents talking during a community training session.",
        caption: "Training and strengthening community groups.",
      },
      {
        image: sharedFeatures[1],
        alt: "Residents practising pottery making.",
        caption: "Pottery training for community enterprises.",
      },
      {
        image: sharedFeatures[2],
        alt: "Residents attending woodworking training.",
        caption: "Vocational training for community enterprises.",
      },
    ],
  },
  timeline: {
    title: "History of Yayasan Nurani Dunia",
    intro:
      "A journey of humanitarian work alongside communities — from the solidarity movement of 1999 to a companionship that keeps growing.",
    showLabel: "Show {title}, {year}",
    cta: "Learn More",
    items: [
      {
        year: "1999",
        title: "The foundation is established",
        body: "Imam Budidarmawan Prasodjo founded it with academics, journalists, and activists. The <em>Indonesia Menangis</em> campaign brought the plight of refugees into the public sphere.",
      },
      {
        year: "2002",
        title: "Peace School",
        body: "In North Maluku, Muslim and Christian residents built a school together. The same model continued in Matako Village, Poso.",
      },
      {
        year: "2004",
        title: "Aceh Response",
        body: "The earthquake and tsunami mobilised a solidarity post; emergency relief continued into rehabilitation and reconstruction.",
      },
      {
        year: "2011",
        title: "Suspension bridges",
        body: "Together with Toni Ruttimann, YND supported the construction of bridges for villages cut off from access.",
      },
    ],
  },
  figures: {
    title: "Our work in figures",
    intro:
      "Published records of the foundation's activities. Every figure carries its own type and reporting period.",
    cta: "View the Full Report",
    source: "Activity figures, not impact claims.<br />Source: Yayasan Nurani Dunia.",
    items: [
      { value: "24", label: "Schools built or renovated", type: "Activity · through 2025" },
      { value: "11", label: "Community libraries", type: "Activity · through 2025" },
      { value: "87", label: "Permanent homes", type: "Activity · through 2025" },
      { value: "134", label: "Suspension bridges", type: "Activity · through 9 Sep 2025" },
    ],
  },
  partners: {
    title: "Our partners",
    intro:
      "Government bodies, companies, universities, institutions, and individuals who have worked with Nurani Dunia.",
    logoAlt: "Logo {name}",
    allCta: "All Partners",
    categories: ["Government", "Corporations", "Universities", "Institutions", "Individuals"],
    items: [
      { file: "pwc.png", name: "PwC" },
      { file: "pln.png", name: "PLN" },
      { file: "pupuk.png", name: "Pupuk Indonesia" },
      { file: "samudera.png", name: "Samudera Indonesia" },
      { file: "taspen.jpg", name: "Taspen" },
      { file: "ptpn8.png", name: "PTPN VIII" },
      { file: "primacom.png", name: "Primacom" },
      { file: "propcon.png", name: "Propcon" },
      { file: "ppi.png", name: "Indonesia Trading Company" },
      { file: "binamarga.png", name: "Bina Marga" },
      { file: "jabar.png", name: "West Java Provincial Government" },
      { file: "purwakarta.png", name: "Purwakarta Regency Government" },
    ],
  },
  map: {
    title: "From Aceh to Nabire",
    tag: "Programme footprint",
    intro:
      "A schematic map of 33 places recorded in the foundation's programme data; not administrative boundaries.",
    caption: "Place markers follow the programme records available.",
    mapTitle: "Yayasan Nurani Dunia programme area map",
    mapDescription:
      "Map of Indonesia with dots for places recorded in the foundation's programmes, from Banda Aceh to Nabire.",
    placeCount: "{count} places",
    regions: [
      {
        name: "Sumatra & Kalimantan",
        places: ["Banda Aceh", "Lhokseumawe", "Padang", "Padang Pariaman", "Kota Bengkulu", "Banjarbaru", "Penajam Paser Utara"],
        count: 7,
      },
      {
        name: "Java",
        places: [
          "Jakarta", "Tangerang Selatan", "Lebak", "Bandung", "Cikarang", "Purwakarta",
          "Tasikmalaya", "Yogyakarta", "Klaten", "Banjarnegara", "Wonosobo", "Pasuruan", "Bangkalan",
        ],
        count: 13,
      },
      {
        name: "Sulawesi & Nusa Tenggara",
        places: ["Palu", "Poso", "Baubau", "Mataram", "Kupang"],
        count: 5,
      },
      {
        name: "Maluku & Papua",
        places: ["Ambon", "Ternate", "Galela", "Tobelo", "Bacan", "Jailolo", "Tual", "Nabire"],
        count: 8,
      },
    ],
  },
  publications: {
    title: "Publications & reports",
    allCta: "View All Publications",
    detail: "View Details",
    download: "Download",
    archiveNote: "Archive coming soon",
    items: [
      {
        year: "2026",
        type: "Report",
        title: "Accountability Report",
        href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf",
        action: "Download PDF · 0.7 MB",
      },
      { year: "2025", type: "Book", title: "Proklamasi Community", href: null, action: "Book · archive coming soon" },
      {
        year: "2025",
        type: "Media",
        title: "Video series & public service announcements",
        href: null,
        action: "Media · archive coming soon",
      },
    ],
  },
  support: {
    title: "Support through official accounts",
    tag: "Donation",
    intro:
      "The numbers below are sample accounts for mockup purposes, in Indonesian rupiah and US dollars. Use the foundation's official channels before making a transfer.",
    accountNames: { idr: "Indonesian rupiah", usd: "US dollar" },
    swiftLine: "SWIFT: {swift} · {name}",
    copy: "Copy number",
    copied: "Account number copied.",
    copyManual: "Copy manually: {value}",
    qrAria: "QR illustration, not yet connected to a payment channel",
    qrCaption: "QR illustration — payment channel coming soon.",
  },
  footer: {
    columns: [
      {
        title: "About",
        links: [
          ["About Us", "/tentang/"],
          ["Vision & Mission", "/tentang/visi-misi/"],
          ["History", "/tentang/sejarah/"],
          ["Governance", "/tentang/tata-kelola/"],
          ["Contact", "/tentang/kontak/"],
        ],
      },
      {
        title: "Programmes",
        links: [
          ["Five Levels of Engagement", "/program/"],
          ["All Programmes", "/arsip-program/"],
          ["Where We Work", "/wilayah/"],
        ],
      },
      {
        title: "Connect",
        links: [
          ["News", "/kabar/"],
          ["Partners", "/mitra/"],
          ["Publications & Reports", "/laporan/"],
          ["Support", "/dukung/"],
        ],
      },
    ],
    brandText: "A non-profit, non-partisan social foundation. Jakarta,<br /> since 1999.",
    locationTitle: "Location",
    contactTitle: "Contact",
    certification:
      "Yayasan Nurani Dunia is listed in the NGOsource network. Visit the partner profile for more information.",
    copyright: "© 2026 Yayasan Nurani Dunia",
    credit: "Data & photos: Yayasan Nurani Dunia",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
  },
};

const spanish: HomeCopy = {
  htmlLang: "es",
  title: "Ayuda de persona a persona — Yayasan Nurani Dunia",
  description:
    "Yayasan Nurani Dunia — fundación social sin ánimo de lucro y apartidista. Desde 1999, de Aceh a Nabire.",
  skip: "Ir al contenido",
  nav: {
    links: [
      { href: "/es/", label: "Inicio" },
      { href: "/tentang/", label: "Sobre nosotros", dropdown: true },
      { href: "/program/", label: "Programas", dropdown: true },
      { href: "/kabar/", label: "Noticias y publicaciones", dropdown: true },
      { href: "/wilayah/", label: "Regiones" },
      { href: "/mitra/", label: "Socios" },
    ],
    brandAria: "Yayasan Nurani Dunia — inicio",
    menuLabel: "Menú",
    menuCloseLabel: "Cerrar",
    navAria: "Navegación principal",
    searchAria: "Buscar en el sitio",
    donate: "Apóyanos",
  },
  language: {
    aria: "Elegir idioma",
    availableTitle: "Elegir idioma",
  },
  search: {
    title: "Buscar en el sitio",
    close: "Cerrar",
    placeholder: "Programas, lugares, informes, noticias…",
    inputAria: "Término de búsqueda",
    empty: "Sin resultados. Prueba con una palabra más general.",
    foot: "Esc para cerrar · Enter abre el primer resultado",
    items: searchItems(
      [
        ["Inicio Fundación, programas, regiones, noticias, apoyo", "Inicio"],
        ["Sobre Nurani Dunia Antecedentes, principios y páginas de la fundación", "Sobre Nurani Dunia"],
        ["Visión y misión Dirección del cambio, seis misiones, cinco valores, principios de participación", "Visión y misión"],
        ["Historia 1999, Indonesia Menangis, Aceh, Poso, puentes", "Historia"],
        ["Gobernanza Patronos, supervisores, directivos, ejecutores", "Gobernanza"],
        ["Contacto Oficina, teléfono, correo electrónico, cuentas bancarias", "Contacto"],
        ["Programas Seis categorías, programas del archivo de WordPress y la lente de tipo y naturaleza", "Programas"],
        ["Archivo de programas Todas las entradas publicadas, filtrar por nivel, tema, socio, año, región", "Archivo de programas"],
        ["Cinco niveles de participación Del apoyo a socios L1 a las soluciones sistémicas integradas L5", "Cinco niveles de participación"],
        ["Gestión de Desastres Naturales Ayuda de emergencia, rehabilitación y reconstrucción participativa", "Gestión de Desastres Naturales"],
        ["Reconciliación de Conflictos Sociales Escuelas de Paz y programas entre grupos", "Reconciliación de Conflictos Sociales"],
        ["Educación y Dream School Escuelas, bibliotecas y becas", "Educación y Dream School"],
        ["Empoderamiento Comunitario Emprendimientos vecinales, habilidades laborales y alimentación", "Empoderamiento Comunitario"],
        ["Salud y Acceso a Agua Limpia Redes de agua limpia e instalaciones de salud", "Salud y Acceso a Agua Limpia"],
        ["Construcción de Comunidad Comunidad Proklamasi, Kampung Ilmu y Serayu Network", "Construcción de Comunidad"],
        ["Puesto de Solidaridad por Aceh Programa de ayuda de emergencia para los supervivientes de Aceh", "Puesto de Solidaridad por Aceh"],
        ["Centro de Formación Meunasah Manyang Centro de formación y empoderamiento en Aceh", "Centro de Formación Meunasah Manyang"],
        ["Aceh, Empoderamiento Económico Equipos de trabajo, cerámica y taller de casas de madera", "Aceh, Empoderamiento Económico"],
        ["Matriz de participación Herramienta de clasificación 3 × 3 utilizada en todo el sitio", "Matriz de participación"],
        ["Zonas de trabajo Cuatro grupos regionales, 33 lugares registrados", "Zonas de trabajo"],
        ["Banda Aceh Lugar: programas y historias en Aceh", "Banda Aceh"],
        ["Informes y publicaciones Cifras etiquetadas, informe de rendición de cuentas, libros, medios", "Informes y publicaciones"],
        ["Noticias Las últimas notas de campo de programas y comunidades", "Noticias"],
        ["Puesto de Solidaridad por Aceh Voluntarios reúnen ayuda en Yakarta para los supervivientes de Aceh", "Puesto de Solidaridad por Aceh"],
        ["Centro de Formación Meunasah Manyang Un espacio de aprendizaje, formación laboral y empoderamiento en Aceh", "Centro de Formación Meunasah Manyang"],
        ["Aceh, Empoderamiento Económico Equipos de trabajo, cerámica y taller de casas de madera", "Aceh, Empoderamiento Económico"],
        ["Socios Organismos públicos, empresas, universidades, ONG, socios internacionales", "Socios"],
        ["Apoyar Cuentas oficiales, pasos de confirmación, otras formas de ayudar", "Apoyar"],
      ],
      "Página",
      "Sección",
    ),
  },
  hero: {
    title: "Ayuda de persona a persona",
    deck: "<strong>Yayasan Nurani Dunia</strong> es una fundación social sin ánimo de lucro y apartidista que trabaja junto a las comunidades en zonas afectadas por desastres y conflictos: reconstruye escuelas, acceso a agua limpia, viviendas y emprendimientos que devuelven la vida.",
    primaryCta: "Explorar programas",
    secondaryCta: "Últimas noticias de la fundación",
    notesAria: "Notas de campo",
    fieldNotePill: "Nota de campo",
    slidePosition: "{n} de {total}",
    openNote: "Abrir {title}",
    dotAria: "Nota {n}: {title}",
    dotsAria: "Elegir una nota",
    prevAria: "Nota anterior",
    nextAria: "Nota siguiente",
    pauseAuto: "Pausar el avance automático",
    playAuto: "Reanudar el avance automático",
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "Edificio del centro de formación en Aceh.",
        title: "Centro de Formación Meunasah Manyang, Aceh",
        note: "El Aceh Peace and Empowerment Center es un espacio de aprendizaje, formación laboral y empoderamiento comunitario.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "Formación en carpintería en Aceh.",
        title: "Aceh, Empoderamiento Económico",
        note: "Equipos de trabajo y formación en cerámica ayudan a los vecinos a reconstruir sus medios de vida tras el desastre.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "Ceremonia de bandera frente a un edificio dañado en Aceh.",
        title: "Puesto de Solidaridad por Aceh: un compromiso que sigue vivo",
        note: "Los voluntarios reúnen ayuda en un antiguo edificio de exposiciones en Yakarta; desde ese puesto, la logística humanitaria llega a los supervivientes.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: false,
      },
    ],
  },
  news: {
    title: "Noticias",
    allCta: "Ver todas las noticias",
    pill: "Nota de campo",
    leadImageAlt: "Entrega de ayuda junto a vecinos en Aceh.",
    leadMeta: "Aceh · 24 de septiembre de 2025",
    open: "Abrir {title}",
    lead: {
      href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
      kicker: "24 de septiembre de 2025 · Gestión de Desastres Naturales",
      title: "Puesto de Solidaridad por Aceh: un compromiso que sigue vivo",
      deck: "Los voluntarios reúnen ayuda en un antiguo edificio de exposiciones en Yakarta. Desde ese puesto, la logística humanitaria se dirige a los supervivientes de Aceh.",
    },
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "Edificio del centro de formación en Aceh.",
        title: "Centro de Formación Meunasah Manyang, Aceh",
        note: "El Aceh Peace and Empowerment Center es un espacio de aprendizaje, formación laboral y empoderamiento comunitario.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "Formación en carpintería en Aceh.",
        title: "Aceh, Empoderamiento Económico",
        note: "Equipos de trabajo y formación en cerámica ayudan a los vecinos a reconstruir sus medios de vida tras el desastre.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "Ceremonia de bandera frente a un edificio dañado en Aceh.",
        title: "Puesto de Solidaridad por Aceh: un compromiso que sigue vivo",
        note: "Los voluntarios reúnen ayuda en un antiguo edificio de exposiciones en Yakarta; desde ese puesto, la logística humanitaria llega a los supervivientes.",
        meta: "Aceh · 24 de septiembre de 2025",
        priority: false,
      },
    ],
  },
  levels: {
    title: "Cinco niveles de participación",
    tag: "Cómo trabajamos",
    intro:
      "Los cinco niveles describen cómo se involucra la fundación, desde el apoyo a programas de socios hasta el liderazgo de soluciones sistémicas integradas. Los niveles miden el papel de Nurani Dunia, no la calidad del programa.",
    levelLabel: "Nivel {n}",
    items: [
      {
        code: "L1",
        title: "Apoyo a socios",
        meta: "Programa de socio · con apoyo de la fundación",
        role: "Liderado por el socio",
        body: [
          "El programa es propiedad de un socio y lo ejecuta él: un organismo público, una universidad, una ONG, una empresa o una organización comunitaria. Nurani Dunia aporta fondos, asistencia técnica, facilitación, datos o personal.",
          "El papel de la fundación se declara como apoyo, no como ejecución. Los resultados del socio no se incluyen en las cifras de impacto de la fundación; las páginas del programa nombran al socio y su línea de atribución.",
        ],
        attribution: "Ejecutado por socios implementadores · Con el apoyo de Nurani Dunia",
      },
      {
        code: "L2",
        title: "Incidencia",
        meta: "Cambiar decisiones, normas y su aplicación",
        role: "Nurani Dunia lidera",
        body: [
          "La fundación lleva las preocupaciones de las comunidades al espacio público y a los procesos de políticas mediante investigación, campañas y diálogo con las autoridades.",
          "El foco está en cambiar decisiones, normas y su aplicación. La incidencia por sí sola sigue siendo L2; L5 exige combinar otros enfoques.",
        ],
      },
      {
        code: "L3",
        title: "Prestación de servicios",
        meta: "Atender necesidades y fortalecer servicios",
        role: "Nurani Dunia lidera",
        body: [
          "Los servicios se prestan directamente con las comunidades: educación, salud, acceso a agua limpia, respuesta ante desastres y acompañamiento diario.",
          "Este nivel atiende necesidades reales y a la vez fortalece servicios y grupos existentes en lugar de sustituirlos. Se requiere un plan de traspaso.",
        ],
      },
      {
        code: "L4",
        title: "Apoyo al emprendimiento",
        meta: "Desarrollar capacidades y sostenibilidad empresarial",
        role: "Nurani Dunia lidera",
        body: [
          "El acompañamiento ayuda a los vecinos o a unidades de negocio a desarrollar productos, servicios, habilidades, acceso a mercados y gestión empresarial.",
          "El emprendimiento fortalece la autonomía y la sostenibilidad del programa. Deben explicarse la unidad, el modelo, la etapa y los beneficios que retornan al programa; el papel de la fundación se etiqueta como apoyo o titularidad.",
        ],
      },
      {
        code: "L5",
        title: "Soluciones sistémicas integradas",
        meta: "Combina al menos dos de L2–L4",
        role: "Liderazgo junto a socios",
        body: [
          "Incidencia, servicios y apoyo al emprendimiento se diseñan como una sola intervención que se refuerza mutuamente, no como una colección de actividades.",
          "Las normas, la capacidad y el financiamiento cambian a la vez y luego se traspasan los resultados. Sin pruebas de cambio sistémico y un titular tras el programa, esto no es L5.",
        ],
      },
    ],
  },
  programs: {
    title: "Seis programas que cruzan niveles",
    all: "Ver todos los programas",
    items: [
      { code: "01", name: "Gestión de Desastres Naturales", href: "/program/penanganan-bencana-alam/" },
      { code: "02", name: "Reconciliación de Conflictos Sociales", href: "/program/penanganan-konflik-sosial/" },
      { code: "03", name: "Educación y Dream School", href: "/program/pendidikan-dream-school/" },
      { code: "04", name: "Empoderamiento Comunitario", href: "/program/pemberdayaan-masyarakat/" },
      { code: "05", name: "Salud y Acceso a Agua Limpia", href: "/program/kesehatan-akses-air-bersih/" },
      { code: "06", name: "Construcción de Comunidad", href: "/program/membangun-komunitas/" },
    ],
  },
  feature: {
    title: "Grassroot Movement",
    tag: "Emprendimiento comunitario",
    intro:
      "Equipos de trabajo, formación y acceso a mercados ayudan a los vecinos a reconstruir sus medios de vida tras el desastre.",
    heading: "Emprendimientos que reactivan la economía familiar.",
    body: "Tras los desastres, YND facilita equipos de trabajo y formación. Hoy los productos de los vecinos forman parte de la línea de Productos y Servicios de la fundación: desde leche de cabra hasta bagre, desde plántulas hasta huevos de gallina de corral.",
    facts: [
      { term: "Producto", detail: "Leche de cabra · huevos · plántulas" },
      { term: "Gestionado por", detail: "Vecinos y grupos de agricultores" },
      { term: "Vía", detail: "Emprendimiento social" },
    ],
    cta: "Ver más",
    prevAria: "Foto anterior",
    nextAria: "Foto siguiente",
    credit: "Foto: Yayasan Nurani Dunia",
    items: [
      {
        image: sharedFeatures[0],
        alt: "Vecinos conversando durante una actividad de formación comunitaria.",
        caption: "Formación y fortalecimiento de grupos vecinales.",
      },
      {
        image: sharedFeatures[1],
        alt: "Vecinos practicando la elaboración de cerámica.",
        caption: "Formación en cerámica para emprendimientos vecinales.",
      },
      {
        image: sharedFeatures[2],
        alt: "Vecinos en una formación de carpintería.",
        caption: "Formación laboral para emprendimientos vecinales.",
      },
    ],
  },
  timeline: {
    title: "Historia de Yayasan Nurani Dunia",
    intro:
      "Un recorrido de trabajo humanitario junto a las comunidades: del movimiento de solidaridad de 1999 a un acompañamiento que sigue creciendo.",
    showLabel: "Mostrar {title}, {year}",
    cta: "Ver más",
    items: [
      {
        year: "1999",
        title: "Se funda la fundación",
        body: "Imam Budidarmawan Prasodjo la inició junto a académicos, periodistas y activistas. La campaña <em>Indonesia Menangis</em> llevó el problema de los refugiados al espacio público.",
      },
      {
        year: "2002",
        title: "Escuela de la Paz",
        body: "En Maluku del Norte, vecinos musulmanes y cristianos construyeron juntos una escuela. El mismo modelo continuó en el pueblo de Matako, Poso.",
      },
      {
        year: "2004",
        title: "Respuesta en Aceh",
        body: "El terremoto y el tsunami movilizaron un puesto de solidaridad; la ayuda de emergencia continuó con la rehabilitación y la reconstrucción.",
      },
      {
        year: "2011",
        title: "Puentes colgantes",
        body: "Junto a Toni Ruttimann, YND acompañó la construcción de puentes para pueblos que habían perdido el acceso.",
      },
    ],
  },
  figures: {
    title: "Nuestro trabajo en cifras",
    intro:
      "Registros publicados de las actividades de la fundación. Cada cifra tiene su propio tipo y período de registro.",
    cta: "Ver el informe completo",
    source: "Cifras de actividad, no declaraciones de impacto.<br />Fuente: Yayasan Nurani Dunia.",
    items: [
      { value: "24", label: "Escuelas construidas o renovadas", type: "Actividad · hasta 2025" },
      { value: "11", label: "Bibliotecas comunitarias", type: "Actividad · hasta 2025" },
      { value: "87", label: "Viviendas permanentes", type: "Actividad · hasta 2025" },
      { value: "134", label: "Puentes colgantes", type: "Actividad · hasta el 9 sep 2025" },
    ],
  },
  partners: {
    title: "Nuestros socios",
    intro:
      "Gobiernos, empresas, universidades, instituciones y personas que han trabajado junto a Nurani Dunia.",
    logoAlt: "Logotipo de {name}",
    allCta: "Todos los socios",
    categories: ["Gobierno", "Empresas", "Universidades", "Instituciones", "Personas"],
    items: [
      { file: "pwc.png", name: "PwC" },
      { file: "pln.png", name: "PLN" },
      { file: "pupuk.png", name: "Pupuk Indonesia" },
      { file: "samudera.png", name: "Samudera Indonesia" },
      { file: "taspen.jpg", name: "Taspen" },
      { file: "ptpn8.png", name: "PTPN VIII" },
      { file: "primacom.png", name: "Primacom" },
      { file: "propcon.png", name: "Propcon" },
      { file: "ppi.png", name: "Empresa Comercial de Indonesia" },
      { file: "binamarga.png", name: "Bina Marga" },
      { file: "jabar.png", name: "Gobierno Provincial de Java Occidental" },
      { file: "purwakarta.png", name: "Gobierno del Distrito de Purwakarta" },
    ],
  },
  map: {
    title: "De Aceh a Nabire",
    tag: "Alcance de los programas",
    intro:
      "Mapa esquemático de los 33 lugares registrados en los datos de programas de la fundación; no representa límites administrativos.",
    caption: "Los puntos de los lugares siguen los registros de programas disponibles.",
    mapTitle: "Mapa de la zona de trabajo de Yayasan Nurani Dunia",
    mapDescription:
      "Mapa de Indonesia con puntos para los lugares registrados en los programas de la fundación, de Banda Aceh a Nabire.",
    placeCount: "{count} lugares",
    regions: [
      {
        name: "Sumatra y Kalimantan",
        places: ["Banda Aceh", "Lhokseumawe", "Padang", "Padang Pariaman", "Kota Bengkulu", "Banjarbaru", "Penajam Paser Utara"],
        count: 7,
      },
      {
        name: "Java",
        places: [
          "Yakarta", "Tangerang Selatan", "Lebak", "Bandung", "Cikarang", "Purwakarta",
          "Tasikmalaya", "Yogyakarta", "Klaten", "Banjarnegara", "Wonosobo", "Pasuruan", "Bangkalan",
        ],
        count: 13,
      },
      {
        name: "Sulawesi y Nusa Tenggara",
        places: ["Palu", "Poso", "Baubau", "Mataram", "Kupang"],
        count: 5,
      },
      {
        name: "Maluku y Papúa",
        places: ["Ambon", "Ternate", "Galela", "Tobelo", "Bacan", "Jailolo", "Tual", "Nabire"],
        count: 8,
      },
    ],
  },
  publications: {
    title: "Publicaciones e informes",
    allCta: "Ver todas las publicaciones",
    detail: "Ver detalles",
    download: "Descargar",
    archiveNote: "Archivo próximamente",
    items: [
      {
        year: "2026",
        type: "Informe",
        title: "Informe de rendición de cuentas",
        href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf",
        action: "Descargar PDF · 0,7 MB",
      },
      { year: "2025", type: "Libro", title: "Comunidad Proklamasi", href: null, action: "Libro · archivo próximamente" },
      {
        year: "2025",
        type: "Medios",
        title: "Serie de videos y anuncios de servicio público",
        href: null,
        action: "Medios · archivo próximamente",
      },
    ],
  },
  support: {
    title: "Apoya mediante cuentas oficiales",
    tag: "Donación",
    intro:
      "Los números siguientes son cuentas de ejemplo para esta maqueta, en rupias indonesias y dólares estadounidenses. Utilice los canales oficiales de la fundación antes de transferir.",
    accountNames: { idr: "Rupia indonesia", usd: "Dólar estadounidense" },
    swiftLine: "SWIFT: {swift} · {name}",
    copy: "Copiar número",
    copied: "Número de cuenta copiado.",
    copyManual: "Copiar manualmente: {value}",
    qrAria: "Ilustración de QR, aún no conectada a un canal de pago",
    qrCaption: "Ilustración de QR: canal de pago próximamente.",
  },
  footer: {
    columns: [
      {
        title: "Acerca de",
        links: [
          ["Sobre nosotros", "/tentang/"],
          ["Visión y misión", "/tentang/visi-misi/"],
          ["Historia", "/tentang/sejarah/"],
          ["Gobernanza", "/tentang/tata-kelola/"],
          ["Contacto", "/tentang/kontak/"],
        ],
      },
      {
        title: "Programas",
        links: [
          ["Cinco niveles de participación", "/program/"],
          ["Todos los programas", "/arsip-program/"],
          ["Zonas de trabajo", "/wilayah/"],
        ],
      },
      {
        title: "Conéctate",
        links: [
          ["Noticias", "/kabar/"],
          ["Socios", "/mitra/"],
          ["Publicaciones e informes", "/laporan/"],
          ["Apoyar", "/dukung/"],
        ],
      },
    ],
    brandText: "Fundación social sin ánimo de lucro y apartidista. Yakarta,<br /> desde 1999.",
    locationTitle: "Ubicación",
    contactTitle: "Contacto",
    certification:
      "Yayasan Nurani Dunia figura en la red de NGOsource. Visite el perfil del socio para más información.",
    copyright: "© 2026 Yayasan Nurani Dunia",
    credit: "Datos y fotos: Yayasan Nurani Dunia",
    privacy: "Política de privacidad",
    terms: "Términos de uso",
  },
};

const chinese: HomeCopy = {
  htmlLang: "zh-CN",
  title: "人对人的援助 — Yayasan Nurani Dunia",
  description:
    "Yayasan Nurani Dunia — 非营利、无党派的社会基金会。自 1999 年起，从亚齐到纳比雷。",
  skip: "跳到正文",
  nav: {
    links: [
      { href: "/zh/", label: "首页" },
      { href: "/tentang/", label: "关于我们", dropdown: true },
      { href: "/program/", label: "项目", dropdown: true },
      { href: "/kabar/", label: "新闻与出版物", dropdown: true },
      { href: "/wilayah/", label: "地区" },
      { href: "/mitra/", label: "合作伙伴" },
    ],
    brandAria: "Yayasan Nurani Dunia — 首页",
    menuLabel: "菜单",
    menuCloseLabel: "关闭",
    navAria: "主导航",
    searchAria: "站内搜索",
    donate: "支持我们",
  },
  language: {
    aria: "选择语言",
    availableTitle: "选择语言",
  },
  search: {
    title: "站内搜索",
    close: "关闭",
    placeholder: "项目、地点、报告、新闻……",
    inputAria: "搜索关键词",
    empty: "没有结果。请尝试更宽泛的关键词。",
    foot: "按 Esc 关闭 · 按 Enter 打开第一条结果",
    items: searchItems(
      [
        ["首页 基金会、项目、地区、新闻、支持", "首页"],
        ["关于 Nurani Dunia 背景、原则与基金会页面", "关于 Nurani Dunia"],
        ["愿景与使命 变革方向、六项使命、五大价值观、参与原则", "愿景与使命"],
        ["历史 1999、Indonesia Menangis、亚齐、波索、桥梁", "历史"],
        ["治理 理事会、监事会、管理层、执行团队", "治理"],
        ["联系方式 办公室、电话、电子邮箱、银行账户", "联系方式"],
        ["项目 六大类别、WordPress 档案中的项目，以及类型与性质视角", "项目"],
        ["项目档案 所有已发布文章，可按层级、主题、合作伙伴、年份、地区筛选", "项目档案"],
        ["五个参与层级 从 L1 合作伙伴支持到 L5 综合系统性解决方案", "五个参与层级"],
        ["自然灾害救助 紧急援助、恢复与参与式重建", "自然灾害救助"],
        ["社会冲突和解 和平学校与跨群体项目", "社会冲突和解"],
        ["教育与梦想学校 学校、图书馆与奖学金", "教育与梦想学校"],
        ["社区赋能 居民创业、职业技能与粮食", "社区赋能"],
        ["健康与清洁饮水 清洁饮水网络与医疗设施", "健康与清洁饮水"],
        ["社区建设 Proklamasi 社区、Kampung Ilmu 与 Serayu Network", "社区建设"],
        ["亚齐团结救助站 面向亚齐受灾群众的紧急援助项目", "亚齐团结救助站"],
        ["Meunasah Manyang 培训中心 亚齐的培训与赋能中心", "Meunasah Manyang 培训中心"],
        ["亚齐：经济赋权 创业设备、陶艺与木屋工坊", "亚齐：经济赋权"],
        ["参与矩阵 全站使用的 3 × 3 分类工具", "参与矩阵"],
        ["工作地区 四个区域组、33 个记录地点", "工作地区"],
        ["班达亚齐 地点：亚齐的项目与故事", "班达亚齐"],
        ["报告与出版物 标注来源的数字、问责报告、图书、媒体", "报告与出版物"],
        ["新闻 来自项目与社区的最新实地手记", "新闻"],
        ["亚齐团结救助站 志愿者在雅加达为亚齐受灾群众募集援助", "亚齐团结救助站"],
        ["Meunasah Manyang 培训中心 亚齐的学习、职业培训与赋能场所", "Meunasah Manyang 培训中心"],
        ["亚齐：经济赋权 创业设备、陶艺与木屋工坊", "亚齐：经济赋权"],
        ["合作伙伴 政府机构、企业、高校、非政府组织、国际伙伴", "合作伙伴"],
        ["支持 官方账户、确认步骤、其他帮助方式", "支持"],
      ],
      "页面",
      "章节",
    ),
  },
  hero: {
    title: "人对人的援助",
    deck: "<strong>Yayasan Nurani Dunia</strong> 是一个非营利、无党派的社会基金会，与受灾害和冲突影响的社区并肩工作——重建学校、清洁饮水、住房，以及让生活重焕生机的生计。",
    primaryCta: "浏览项目",
    secondaryCta: "基金会最新动态",
    notesAria: "实地手记",
    fieldNotePill: "实地手记",
    slidePosition: "第 {n} 条，共 {total} 条",
    openNote: "打开 {title}",
    dotAria: "手记 {n}：{title}",
    dotsAria: "选择手记",
    prevAria: "上一条手记",
    nextAria: "下一条手记",
    pauseAuto: "暂停自动播放",
    playAuto: "继续自动播放",
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "亚齐培训中心建筑。",
        title: "亚齐 Meunasah Manyang 培训中心",
        note: "亚齐和平与赋权中心成为学习、职业培训和社区赋能的场所。",
        meta: "亚齐 · 2025年9月24日",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "亚齐的木工培训。",
        title: "亚齐：经济赋权",
        note: "创业设备和陶艺培训帮助居民在灾后重建生计。",
        meta: "亚齐 · 2025年9月24日",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "亚齐一栋受损建筑前的升旗仪式。",
        title: "亚齐团结救助站：持续至今的承诺",
        note: "志愿者在雅加达一座旧展厅建筑内募集援助；人道物资从那里运往亚齐的受灾群众。",
        meta: "亚齐 · 2025年9月24日",
        priority: false,
      },
    ],
  },
  news: {
    title: "新闻",
    allCta: "查看全部新闻",
    pill: "实地手记",
    leadImageAlt: "在亚齐与居民一起移交援助物资。",
    leadMeta: "亚齐 · 2025年9月24日",
    open: "打开 {title}",
    lead: {
      href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
      kicker: "2025年9月24日 · 自然灾害救助",
      title: "亚齐团结救助站：持续至今的承诺",
      deck: "志愿者在雅加达一座旧展厅建筑内募集援助。人道物资从该救助站运往亚齐受灾群众。",
    },
    fieldNotes: [
      {
        image: "/assets/img/school-two-storey.jpg",
        visual: "/assets/img/hero-aceh.jpg",
        href: "/kabar/pusat-pelatihan-meunasah-manyang-aceh/",
        alt: "亚齐培训中心建筑。",
        title: "亚齐 Meunasah Manyang 培训中心",
        note: "亚齐和平与赋权中心成为学习、职业培训和社区赋能的场所。",
        meta: "亚齐 · 2025年9月24日",
        priority: true,
      },
      {
        image: "/assets/img/training-wood.jpg",
        visual: "/assets/img/school-two-storey.jpg",
        href: "/kabar/aceh-pemberdayaan-ekonomi/",
        alt: "亚齐的木工培训。",
        title: "亚齐：经济赋权",
        note: "创业设备和陶艺培训帮助居民在灾后重建生计。",
        meta: "亚齐 · 2025年9月24日",
        priority: false,
      },
      {
        image: "/assets/img/hero-aceh.jpg",
        visual: "/assets/img/training-wood.jpg",
        href: "/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/",
        alt: "亚齐一栋受损建筑前的升旗仪式。",
        title: "亚齐团结救助站：持续至今的承诺",
        note: "志愿者在雅加达一座旧展厅建筑内募集援助；人道物资从那里运往亚齐的受灾群众。",
        meta: "亚齐 · 2025年9月24日",
        priority: false,
      },
    ],
  },
  levels: {
    title: "五个参与层级",
    tag: "我们的工作方式",
    intro:
      "五个层级说明基金会如何参与——从支持合作伙伴的项目，到主导综合性系统解决方案。层级衡量的是 Nurani Dunia 的角色，而非项目的质量。",
    levelLabel: "层级 {n}",
    items: [
      {
        code: "L1",
        title: "合作伙伴支持",
        meta: "合作伙伴项目 · 基金会支持",
        role: "合作伙伴主导",
        body: [
          "项目由合作伙伴拥有并执行——政府机构、高校、非政府组织、企业或社区组织。Nurani Dunia 提供资金、技术援助、协调、数据或人员支持。",
          "基金会的角色定位为支持而非执行。合作伙伴的成果不计入基金会的影响力数字；项目页面会注明合作伙伴及其归属说明。",
        ],
        attribution: "由执行合作伙伴实施 · Nurani Dunia 支持",
      },
      {
        code: "L2",
        title: "倡导",
        meta: "改变决策、规则及其实施",
        role: "Nurani Dunia 主导",
        body: [
          "基金会通过研究、倡导活动以及与主管部门的对话，将社区关切带入公共领域和政策进程。",
          "关注点在于改变决策、规则及其实施。仅靠倡导仍属于 L2；L5 需要结合其他方式。",
        ],
      },
      {
        code: "L3",
        title: "提供服务",
        meta: "满足需求并强化服务",
        role: "Nurani Dunia 主导",
        body: [
          "服务与社区直接共同开展：教育、健康、清洁饮水、灾害响应和日常陪伴。",
          "这一层级在满足真实需求的同时强化现有服务和群体，而非取代它们。必须有移交计划。",
        ],
      },
      {
        code: "L4",
        title: "创业支持",
        meta: "建设能力与业务可持续性",
        role: "Nurani Dunia 主导",
        body: [
          "陪伴支持帮助居民或经营单位开发产品、服务、技能、市场渠道和经营管理能力。",
          "创业增强自主性和项目可持续性。必须说明经营单位、模式、阶段以及回馈项目的收益；基金会的角色标注为支持方或所有方。",
        ],
      },
      {
        code: "L5",
        title: "综合系统性解决方案",
        meta: "结合 L2–L4 中至少两项",
        role: "与合作伙伴共同主导",
        body: [
          "倡导、服务和创业支持被设计为相互强化的一体化干预，而不是一系列活动的集合。",
          "规则、能力和资金同步改变，随后将成果移交。若没有系统性变化的证据以及项目结束后的承接方，就不属于 L5。",
        ],
      },
    ],
  },
  programs: {
    title: "跨越层级的六大项目",
    all: "查看所有项目",
    items: [
      { code: "01", name: "自然灾害救助", href: "/program/penanganan-bencana-alam/" },
      { code: "02", name: "社会冲突和解", href: "/program/penanganan-konflik-sosial/" },
      { code: "03", name: "教育与梦想学校", href: "/program/pendidikan-dream-school/" },
      { code: "04", name: "社区赋能", href: "/program/pemberdayaan-masyarakat/" },
      { code: "05", name: "健康与清洁饮水", href: "/program/kesehatan-akses-air-bersih/" },
      { code: "06", name: "社区建设", href: "/program/membangun-komunitas/" },
    ],
  },
  feature: {
    title: "Grassroot Movement",
    tag: "社区创业",
    intro: "创业设备、培训和市场渠道帮助居民在灾后重建生计。",
    heading: "让家庭经济重焕生机的创业项目。",
    body: "灾后，YND 为居民提供创业设备和培训。如今，居民的产品已列入基金会的“产品与服务”系列——从山羊奶到巴丁鱼，从植物种苗到土鸡蛋。",
    facts: [
      { term: "产品", detail: "山羊奶 · 鸡蛋 · 种苗" },
      { term: "管理方", detail: "居民与农民小组" },
      { term: "路径", detail: "社会创业" },
    ],
    cta: "了解更多",
    prevAria: "上一张照片",
    nextAria: "下一张照片",
    credit: "摄影：Yayasan Nurani Dunia",
    items: [
      {
        image: sharedFeatures[0],
        alt: "居民在社区培训活动中交流讨论。",
        caption: "培训并强化居民小组。",
      },
      {
        image: sharedFeatures[1],
        alt: "居民练习制作陶器。",
        caption: "面向社区创业的陶艺培训。",
      },
      {
        image: sharedFeatures[2],
        alt: "居民参加木工培训。",
        caption: "面向社区创业的职业培训。",
      },
    ],
  },
  timeline: {
    title: "Yayasan Nurani Dunia 的历史",
    intro: "与社区同行的人道工作历程——从 1999 年的团结行动到不断成长的陪伴。",
    showLabel: "显示 {title}，{year}",
    cta: "了解更多",
    items: [
      {
        year: "1999",
        title: "基金会成立",
        body: "Imam Budidarmawan Prasodjo 与学者、记者和活动人士共同发起。运动 <em>Indonesia Menangis</em>（“印尼在哭泣”）将难民问题带入公众视野。",
      },
      {
        year: "2002",
        title: "和平学校",
        body: "在北马鲁古，穆斯林和基督徒居民共同建立了一所学校。同样的模式随后延续到波索的马塔科村。",
      },
      {
        year: "2004",
        title: "亚齐救援",
        body: "地震和海啸促成了团结救助站的成立；紧急援助随后延续为恢复与重建。",
      },
      {
        year: "2011",
        title: "吊桥",
        body: "YND 与 Toni Ruttimann 合作，为交通中断的村庄协助修建桥梁。",
      },
    ],
  },
  figures: {
    title: "我们的工作成果",
    intro: "基金会已发布的活动记录。每项数字都有其自身的类型和记录周期。",
    cta: "查看完整报告",
    source: "活动数字，而非影响声明。<br />来源：Yayasan Nurani Dunia。",
    items: [
      { value: "24", label: "新建或翻修的学校", type: "活动 · 截至 2025 年" },
      { value: "11", label: "社区图书馆", type: "活动 · 截至 2025 年" },
      { value: "87", label: "永久住房", type: "活动 · 截至 2025 年" },
      { value: "134", label: "吊桥", type: "活动 · 截至 2025 年 9 月 9 日" },
    ],
  },
  partners: {
    title: "我们的合作伙伴",
    intro: "曾与 Nurani Dunia 合作的政府机构、企业、高校、团体和个人。",
    logoAlt: "{name} 标志",
    allCta: "所有合作伙伴",
    categories: ["政府", "企业", "高校", "机构", "个人"],
    items: [
      { file: "pwc.png", name: "PwC" },
      { file: "pln.png", name: "PLN" },
      { file: "pupuk.png", name: "Pupuk Indonesia" },
      { file: "samudera.png", name: "Samudera Indonesia" },
      { file: "taspen.jpg", name: "Taspen" },
      { file: "ptpn8.png", name: "PTPN VIII" },
      { file: "primacom.png", name: "Primacom" },
      { file: "propcon.png", name: "Propcon" },
      { file: "ppi.png", name: "印度尼西亚贸易公司" },
      { file: "binamarga.png", name: "Bina Marga" },
      { file: "jabar.png", name: "西爪哇省政府" },
      { file: "purwakarta.png", name: "普哇加达县政府" },
    ],
  },
  map: {
    title: "从亚齐到纳比雷",
    tag: "项目分布",
    intro: "记录在基金会项目数据中的 33 个地点的示意图；并非行政边界。",
    caption: "地点标记依据现有项目记录。",
    mapTitle: "Yayasan Nurani Dunia 项目区域地图",
    mapDescription: "印度尼西亚地图，圆点标示基金会项目中记录的地点，从班达亚齐到纳比雷。",
    placeCount: "{count} 个地点",
    regions: [
      {
        name: "苏门答腊与加里曼丹",
        places: ["Banda Aceh", "Lhokseumawe", "Padang", "Padang Pariaman", "Kota Bengkulu", "Banjarbaru", "Penajam Paser Utara"],
        count: 7,
      },
      {
        name: "爪哇",
        places: [
          "Jakarta", "Tangerang Selatan", "Lebak", "Bandung", "Cikarang", "Purwakarta",
          "Tasikmalaya", "Yogyakarta", "Klaten", "Banjarnegara", "Wonosobo", "Pasuruan", "Bangkalan",
        ],
        count: 13,
      },
      {
        name: "苏拉威西与努沙登加拉",
        places: ["Palu", "Poso", "Baubau", "Mataram", "Kupang"],
        count: 5,
      },
      {
        name: "马鲁古与巴布亚",
        places: ["Ambon", "Ternate", "Galela", "Tobelo", "Bacan", "Jailolo", "Tual", "Nabire"],
        count: 8,
      },
    ],
  },
  publications: {
    title: "出版物与报告",
    allCta: "查看全部出版物",
    detail: "查看详情",
    download: "下载",
    archiveNote: "档案即将上线",
    items: [
      {
        year: "2026",
        type: "报告",
        title: "问责报告",
        href: "/assets/docs/laporan-pertanggungjawaban-2026.pdf",
        action: "下载 PDF · 0.7 MB",
      },
      { year: "2025", type: "图书", title: "Proklamasi 社区", href: null, action: "图书 · 档案即将上线" },
      {
        year: "2025",
        type: "媒体",
        title: "系列视频与公益广告",
        href: null,
        action: "媒体 · 档案即将上线",
      },
    ],
  },
  support: {
    title: "通过官方账户支持我们",
    tag: "捐赠",
    intro:
      "以下号码为模型演示用的示例账户，包含印尼盾和美元。转账前请使用基金会的官方渠道。",
    accountNames: { idr: "印尼盾", usd: "美元" },
    swiftLine: "SWIFT: {swift} · {name}",
    copy: "复制号码",
    copied: "已复制账户号码。",
    copyManual: "请手动复制：{value}",
    qrAria: "二维码示意图，尚未连接支付渠道",
    qrCaption: "二维码示意图——支付渠道即将上线。",
  },
  footer: {
    columns: [
      {
        title: "关于",
        links: [
          ["关于我们", "/tentang/"],
          ["愿景与使命", "/tentang/visi-misi/"],
          ["历史", "/tentang/sejarah/"],
          ["治理", "/tentang/tata-kelola/"],
          ["联系方式", "/tentang/kontak/"],
        ],
      },
      {
        title: "项目",
        links: [
          ["五个参与层级", "/program/"],
          ["所有项目", "/arsip-program/"],
          ["工作地区", "/wilayah/"],
        ],
      },
      {
        title: "连接",
        links: [
          ["新闻", "/kabar/"],
          ["合作伙伴", "/mitra/"],
          ["出版物与报告", "/laporan/"],
          ["支持我们", "/dukung/"],
        ],
      },
    ],
    brandText: "非营利、无党派的社会基金会。雅加达，<br />始于 1999 年。",
    locationTitle: "地址",
    contactTitle: "联系方式",
    certification: "Yayasan Nurani Dunia 已列入 NGOsource 网络。访问合作伙伴资料以了解更多信息。",
    copyright: "© 2026 Yayasan Nurani Dunia",
    credit: "数据与照片：Yayasan Nurani Dunia",
    privacy: "隐私政策",
    terms: "使用条款",
  },
};

export const homeCopy: Record<Locale, HomeCopy> = {
  id: indonesian,
  en: english,
  es: spanish,
  zh: chinese,
};

export function getHomeCopy(locale: Locale = "id"): HomeCopy {
  return homeCopy[locale] ?? homeCopy.id;
}

/** Map the homepage news copy to the shared NewsSection compact items. */
export function homeNewsItems(copy: HomeCopy): NewsItem[] {
  const news = copy.news;
  return [
    {
      href: news.lead.href,
      image: "/assets/img/aid-handover.jpg",
      alt: news.leadImageAlt,
      kicker: news.pill,
      title: news.lead.title,
      deck: news.lead.deck,
      meta: news.leadMeta,
    },
    ...news.fieldNotes.map((item) => ({
      href: item.href,
      image: item.image,
      alt: item.alt,
      kicker: news.pill,
      title: item.title,
      deck: item.note,
      meta: item.meta,
    })),
  ];
}

/** Map the homepage programme themes to the shared Cards ProgramStack items. */
export function homeProgramItems(copy: HomeCopy): CardItem[] {
  return copy.programs.items.map(({ code, name, href }) => ({
    title: name,
    subTitle: code,
    href,
  }));
}

/** Map the homepage engagement levels to the shared Cards Levels items. */
export function homeLevelItems(copy: HomeCopy): CardItem[] {
  return copy.levels.items.map((level) => ({
    title: level.title,
    subTitle: level.meta,
    role: level.role,
    body: level.body.map((paragraph) => `<p>${paragraph}</p>`).join(""),
  }));
}

/** Map the homepage activity figures to the shared Cards Numbers items. */
export function homeFigureItems(copy: HomeCopy): CardItem[] {
  return copy.figures.items.map((figure) => ({
    title: figure.value,
    subTitle: figure.label,
    body: figure.type,
  }));
}

/** Map the homepage partner wall to the shared Cards PartnerWall items. */
export function homePartnerItems(copy: HomeCopy): CardItem[] {
  return copy.partners.items.map((partner) => ({
    title: partner.name,
    file: partner.file,
  }));
}

/** Map the homepage history milestones to the shared Cards Timeline items. */
export function homeTimelineItems(copy: HomeCopy): CardItem[] {
  return copy.timeline.items.map((milestone) => ({
    title: milestone.title,
    subTitle: milestone.year,
    body: milestone.body,
  }));
}

/** Map the homepage publications to the shared Links Compact items. */
export function homePublicationItems(copy: HomeCopy): LinkItem[] {
  return copy.publications.items.map((publication) => ({
    title: publication.title,
    subTitle: publication.year,
    body: publication.type,
    href: publication.href ?? undefined,
  }));
}
