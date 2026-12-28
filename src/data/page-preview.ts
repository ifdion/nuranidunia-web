/**
 * Every generated content page, grouped by locale and section for the
 * /dev/preview/ contact sheet. Preview-only routes (/dev/components/ and
 * /dev/design-token/) are intentionally excluded.
 *
 * Routes are derived from the same data the pages render from, so the board
 * stays in sync with the live route set.
 */
import { locales, localizedPath, localeLabels, type Locale } from "../lib/i18n";
import {
  aboutPageCopy,
  visiMisiCopy,
  sejarahCopy,
  tataKelolaCopy,
  kontakCopy,
} from "./i18n/about-data";
import {
  getLocalizedCategories,
  getLocalizedPosts,
  programIndexCopy,
  arsipPageCopy,
} from "./i18n/programs-data";
import {
  getLocalizedNotes,
  getLocalizedPlacePages,
  laporanCopy,
  mitraCopy,
  dukungCopy,
  kabarHubCopy,
  wilayahHubCopy,
} from "./i18n/pages-data";
import { legalPageCopy } from "./i18n/legal-pages";

export type PreviewPage = {
  href: string;
  title: string;
  locale: Locale;
};

export type PreviewSection = {
  id: string;
  label: string;
  pages: PreviewPage[];
};

export type LocalePreview = {
  locale: Locale;
  label: string;
  short: string;
  sections: PreviewSection[];
  count: number;
};

type Labels = Record<
  | "home"
  | "about"
  | "program"
  | "programRecords"
  | "archive"
  | "regions"
  | "news"
  | "reports"
  | "partners"
  | "support"
  | "legal"
  | "pages",
  string
>;

const labels: Record<Locale, Labels> = {
  id: {
    home: "Beranda",
    about: "Tentang",
    program: "Program",
    programRecords: "Catatan program",
    archive: "Arsip",
    regions: "Wilayah",
    news: "Kabar",
    reports: "Laporan",
    partners: "Mitra",
    support: "Dukung",
    legal: "Legal",
    pages: "halaman",
  },
  en: {
    home: "Home",
    about: "About",
    program: "Programmes",
    programRecords: "Programme records",
    archive: "Archive",
    regions: "Regions",
    news: "News",
    reports: "Reports",
    partners: "Partners",
    support: "Support",
    legal: "Legal",
    pages: "pages",
  },
  es: {
    home: "Inicio",
    about: "Acerca de",
    program: "Programas",
    programRecords: "Registros de programas",
    archive: "Archivo",
    regions: "Regiones",
    news: "Noticias",
    reports: "Informes",
    partners: "Socios",
    support: "Apoyar",
    legal: "Legal",
    pages: "páginas",
  },
  zh: {
    home: "首页",
    about: "关于",
    program: "项目",
    programRecords: "项目记录",
    archive: "档案",
    regions: "地区",
    news: "新闻",
    reports: "报告",
    partners: "伙伴",
    support: "支持",
    legal: "法律",
    pages: "页面",
  },
};

const shortLabels: Record<Locale, string> = {
  id: "ID",
  en: "EN",
  es: "ES",
  zh: "中文",
};

function buildLocale(locale: Locale): LocalePreview {
  const copy = labels[locale];
  const categories = getLocalizedCategories(locale);
  const posts = getLocalizedPosts(locale);
  const notes = getLocalizedNotes(locale);
  const places = getLocalizedPlacePages(locale);

  const page = (path: string, title: string): PreviewPage => ({
    href: localizedPath(locale, path),
    title,
    locale,
  });

  const sections: PreviewSection[] = [
    {
      id: "home",
      label: copy.home,
      pages: [page("/", copy.home)],
    },
    {
      id: "about",
      label: copy.about,
      pages: [
        page("/tentang/", aboutPageCopy[locale].head.title),
        page("/tentang/visi-misi/", visiMisiCopy[locale].head.title),
        page("/tentang/sejarah/", sejarahCopy[locale].head.title),
        page("/tentang/tata-kelola/", tataKelolaCopy[locale].head.title),
        page("/tentang/kontak/", kontakCopy[locale].head.title),
      ],
    },
    {
      id: "program",
      label: copy.program,
      pages: [
        page("/program/", programIndexCopy[locale].head.title),
        ...categories.map((category) => page(`/program/${category.slug}/`, category.name)),
      ],
    },
    {
      id: "program-records",
      label: copy.programRecords,
      pages: posts.map((post) =>
        page(`/program/${post.category}/${post.slug}/`, post.title),
      ),
    },
    {
      id: "archive",
      label: copy.archive,
      pages: [page("/arsip-program/", arsipPageCopy[locale].headTitle)],
    },
    {
      id: "regions",
      label: copy.regions,
      pages: [
        page("/wilayah/", wilayahHubCopy[locale].head.title),
        ...places.map((place) => page(`/wilayah/${place.slug}/`, place.name)),
      ],
    },
    {
      id: "news",
      label: copy.news,
      pages: [
        page(
          "/kabar/",
          kabarHubCopy[locale].trail[kabarHubCopy[locale].trail.length - 1]?.label ??
            copy.news,
        ),
        ...notes.map((note) => page(`/kabar/${note.slug}/`, note.title)),
      ],
    },
    {
      id: "reports",
      label: copy.reports,
      pages: [page("/laporan/", laporanCopy[locale].head.title)],
    },
    {
      id: "partners",
      label: copy.partners,
      pages: [page("/mitra/", mitraCopy[locale].head.title)],
    },
    {
      id: "support",
      label: copy.support,
      pages: [page("/dukung/", dukungCopy[locale].head.title)],
    },
    {
      id: "legal",
      label: copy.legal,
      pages: [
        page("/kebijakan-privasi/", legalPageCopy[locale].privacy.headTitle),
        page("/ketentuan-penggunaan/", legalPageCopy[locale].terms.headTitle),
      ],
    },
  ];

  const count = sections.reduce((total, section) => total + section.pages.length, 0);
  return {
    locale,
    label: localeLabels[locale],
    short: shortLabels[locale],
    sections,
    count,
  };
}

export const localePreviews: LocalePreview[] = locales.map(buildLocale);

export const totalPreviewPages = localePreviews.reduce(
  (total, locale) => total + locale.count,
  0,
);
