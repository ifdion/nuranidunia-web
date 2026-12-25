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

export const archiveRows: ArchiveRow[] = [...posts]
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

export const archiveLevels = levels;
export const archiveCategories = categories;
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
  categories,
  partners: archivePartners,
  years: archiveYears,
  regions: placeRegions.map(({ name, places }) => ({ name, places })),
  places: archivePlaces,
  total: archiveRows.length,
};
