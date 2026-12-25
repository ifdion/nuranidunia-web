/**
 * Prop-data type contracts shared between components and the content data
 * modules. They live in plain TypeScript rather than in .astro files so data
 * modules can import them in any editor — resolving types out of .astro
 * modules needs the Astro toolchain (astro check) or an editor that loads the
 * Astro TS plugin for .ts files.
 */

/** Navigation section marked active on interior pages. */
export type Section = "tentang" | "program" | "wilayah" | "laporan" | "kabar" | "mitra";

/**
 * Shared content contract for Quotes variants. `body` is the HTML quote;
 * `title` is the Vision heading, `subTitle` is the Pullquote attribution or
 * the Vision note.
 */
export interface QuoteItem {
  title?: string;
  subTitle?: string;
  body: string;
}

/** Shared item contract for every Cards variant. Only title is required. */
export interface CardItem {
  title: string;
  /** History/Timeline: year or period label. */
  subTitle?: string;
  /** Trusted HTML for Steps, History, Levels, and Timeline; plain text for the other variants. */
  body?: string;
  /** Partner logo filename for Images/PartnerWall, or image URL for History. */
  file?: string;
  /** PartnerWall/History: alt text override for the image in `file`. */
  alt?: string;
  /** ProgramStack: URL of the programme sheet link. */
  href?: string;
  /** Levels: short role badge under the title. */
  role?: string;
}

/** ContactGrid content; detail and form note support trusted HTML. */
export type ContactGridContent = {
  details: {
    title: string;
    items: { term: string; detail: string }[];
    note: string;
  };
  form: {
    title: string;
    intro: string;
    recipient: string;
    labels: { name: string; email: string; topic: string; message: string };
    topics: string[];
    messageHint: string;
    consentLabel: string;
    submitLabel: string;
    note: string;
  };
};

/** PageHead fact-list row; `detail` is HTML (links, <time>) — escape data. */
export type PageMeta = { term: string; detail: string };

/** Shared item contract for every Links variant. Only title is required. */
export interface LinkItem {
  title: string;
  /** Documents: year. Pages: unused. Plain text. */
  subTitle?: string;
  /** Documents: type label (plain text). Pages: description (HTML) — escape data. */
  body?: string;
  /** Documents: URL of the document file. */
  file?: string;
  /** Pages/Compact: URL of the linked page or document. */
  href?: string;
  /** Documents: download or archive label. */
  action?: string;
  /** Compact: thumbnail image URL; defaults to the homepage publication image. */
  image?: string;
  /** Compact: alt text for the thumbnail. */
  alt?: string;
}

/** Shared data for every NewsSection variant; optional fields are omitted when absent. */
export interface NewsItem {
  title: string;
  href?: string;
  image?: string;
  alt?: string;
  kicker?: string;
  linkLabel?: string;
  date?: string;
  dateLabel?: string;
  /** Compact: lead deck or card summary. */
  deck?: string;
  /** Compact: short mono meta line (place · date). */
  meta?: string;
}

export type NewsVariant = "highlights" | "feed" | "press" | "compact";

/** Hero variant CTA link; style falls back to white for the first item, outline-light afterwards. */
export type HeroCta = {
  href: string;
  label: string;
  style?: "white" | "outline-light";
};

/** Hero variant field-note image/card entry. */
export type HeroImage = {
  /** Card image source. */
  src: string;
  alt?: string;
  /** Background visual source; defaults to src. */
  visual?: string;
  href?: string;
  title?: string;
  note?: string;
  meta?: string;
};

/** Article body blocks: the shapes used by kabar notes and programme records. */
export type ArticleBlock =
  | { kind: "lead"; text: string }
  | { kind: "heading"; id?: string; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "meta"; text: string }
  | { kind: "figure"; src: string; alt: string; caption: string; credit?: string }
  | {
      kind: "gallery";
      figures: { src: string; alt: string; caption: string }[];
    }
  | { kind: "quote"; text: string; source: string };

/** Article rail: a note rail (anchors + kicker) or a summary rail. */
export type ArticleRail =
  | {
      kind: "note";
      anchors: { href: string; label: string }[];
      kicker: string;
    }
  | {
      kind: "summary";
      title: string;
      /** detail is HTML (links, time); escape data-derived text. */
      facts: { term: string; detail: string }[];
      note: string;
      links: { href: string; label: string }[];
    };

/** Partner logo wall entry; entries without `file` render the text variant. */
export type Partner = { name: string; file?: string };


/** Official bank account card: rupiah, dollar, SWIFT, account holder. */
export type Bank = {
  name: string;
  rupiah: string;
  dolar: string;
  swift: string;
  holder: string;
};
