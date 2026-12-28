/**
 * Vocabulary and rows for /arsip-program/ — the complete programme index
 * (wireframe/program-arsip.html): every published post, filterable by level,
 * theme, partner, year, and region.
 *
 * Theme, year, and region follow the published posts. Level and partner are
 * SAMPLE layout placements (the wireframe's [slots]): the foundation has not
 * published a per-post level or partner classification, so L1 and L5 stay
 * empty and the page says so. Never present these two columns as official.
 */
import { posts, categories } from "./programs";
import type { Post, Category } from "./programs";
import { levels } from "./home";
import type { Level } from "./home";
import { placeRegion, placeRegions } from "./places";
import { programs as rollingPrograms } from "./program-bergulir";

export type ArchiveRow = {
  post: Post;
  href: string;
  /** Sample engagement level, L1–L5. */
  level: string;
  /** Sample partner role label, not an organisation name. */
  partner: string;
  year: string;
  region: string;
  categorySlug: string;
  categoryName: string;
  /** Program Bergulir record: keeps its own article URL and filter metadata. */
  programBergulir?: boolean;
  /** Display place when it is more specific than the canonical `post.place` filter token. */
  placeLabel?: string;
};

/** Sample level per category; L1 (mitra-led) and L5 (systemic) have no rows. */
const sampleLevel: Record<string, string> = {
  "penanganan-bencana-alam": "L3",
  "penanganan-konflik-sosial": "L2",
  "pendidikan-dream-school": "L3",
  "pemberdayaan-masyarakat": "L4",
  "kesehatan-akses-air-bersih": "L3",
  "membangun-komunitas": "L4",
};

/** Sample partner role per category — roles, not named organisations. */
const samplePartner: Record<string, string> = {
  "penanganan-bencana-alam": "Mitra lokal",
  "penanganan-konflik-sosial": "Koalisi masyarakat",
  "pendidikan-dream-school": "Mitra lokal",
  "pemberdayaan-masyarakat": "Pengelola unit",
  "kesehatan-akses-air-bersih": "Mitra lokal",
  "membangun-komunitas": "Pengelola unit",
};

const postRows: ArchiveRow[] = [...posts]
  .sort((a, b) => (a.iso < b.iso ? 1 : -1))
  .map((post) => {
    const category = categories.find((item) => item.slug === post.category)!;
    return {
      post,
      href: `/program/${post.category}/${post.slug}/`,
      level: sampleLevel[post.category] ?? "L3",
      partner: samplePartner[post.category] ?? "Mitra lokal",
      year: post.iso.slice(0, 4),
      region: placeRegion[post.place] ?? "Sumatra & Kalimantan",
      categorySlug: category.slug,
      categoryName: category.name,
    };
  });

const categorySlugFor = (name: string) => name
  .toLowerCase()
  .replace(/&/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const rollingCategories: Category[] = [...new Set(rollingPrograms.map((program) => program.category))].map((name) => ({
  slug: categorySlugFor(name),
  name,
  code: "PB",
  description: "",
}));

const rollingMeta: Record<string, { level: string; partner: string }> = {
  "kebun-pangan-perempuan": { level: "L4", partner: "Mitra lokal" },
  "tobong-biomassa": { level: "L4", partner: "Mitra lokal" },
  "kelas-literasi-digital": { level: "L3", partner: "Pengelola unit" },
  "pusat-nutrisi": { level: "L3", partner: "Pengelola unit" },
  "rumah-sprin-kampung-ilmu": { level: "L4", partner: "Mitra lokal" },
  "kebun-vertikal": { level: "L4", partner: "Mitra lokal" },
};

const knownPlaces = [...new Set(posts.map((post) => post.place))];
const rollingRows: ArchiveRow[] = rollingPrograms.map((program, index) => {
  const categorySlug = categorySlugFor(program.category);
  const meta = rollingMeta[program.slug] ?? { level: "L4", partner: "Mitra lokal" };
  const canonicalPlace = knownPlaces
    .filter((place) => program.place.includes(place))
    .sort((a, b) => program.place.indexOf(a) - program.place.indexOf(b))[0] ?? "Purwakarta";
  return {
    post: {
      id: -(index + 1),
      slug: program.slug,
      title: program.title,
      date: "27 Desember 2026",
      iso: "2026-12-27",
      place: canonicalPlace,
      category: categorySlug,
      categories: [],
      excerpt: program.summary,
      paragraphs: [],
      image: program.image,
      alt: program.alt,
    },
    href: `/program-bergulir/${program.slug}/`,
    level: meta.level,
    partner: meta.partner,
    year: "2026",
    region: placeRegion[canonicalPlace] ?? "Jawa",
    categorySlug,
    categoryName: program.category,
    programBergulir: true,
    placeLabel: program.place,
  };
});

export const archiveRows: ArchiveRow[] = [...rollingRows, ...postRows]
  .sort((a, b) => (a.post.iso < b.post.iso ? 1 : -1));

export const archiveLevels = levels;
export const archiveCategories = [...categories, ...rollingCategories];
export const archiveRegions = placeRegions;

/** Year vocabulary from the wireframe; empty years explain themselves. */
export const archiveYears = ["2026", "2025", "2024", "2023", "Sebelum 2023"];

export const archivePartners = [...new Set(archiveRows.map((row) => row.partner))];

/** Wider place labels used by the records, beside the four region groups. */
export const archivePlaces = [...new Set(archiveRows.map((row) => row.post.place))].sort();

/** Everything the filter selects need, bundled so it travels as one prop. */
export type ArchiveVocabulary = {
  levels: Level[];
  categories: Category[];
  partners: string[];
  years: string[];
  regions: { name: string; places: string[] }[];
  places: string[];
  total: number;
};

export const archiveVocabulary: ArchiveVocabulary = {
  levels,
  categories: archiveCategories,
  partners: archivePartners,
  years: archiveYears,
  regions: placeRegions.map(({ name, places }) => ({ name, places })),
  places: archivePlaces,
  total: archiveRows.length,
};
