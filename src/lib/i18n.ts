/**
 * Site locales and URL helpers.
 *
 * Indonesian is served at the root. English, Spanish, and Simplified Chinese
 * editions live under `/en/`, `/es/`, and `/zh/` with the same slugs and
 * trailing slash. Component preview routes (`/components/`) are not localized.
 */

export type Locale = "id" | "en" | "es" | "zh";

export const locales: Locale[] = ["id", "en", "es", "zh"];

/** Locales that live under a path prefix (everything except Indonesian). */
export const prefixedLocales = ["en", "es", "zh"] as const;

export const localePrefix: Record<Locale, string> = {
  id: "",
  en: "/en",
  es: "/es",
  zh: "/zh",
};

export const htmlLang: Record<Locale, string> = {
  id: "id",
  en: "en",
  es: "es",
  zh: "zh-CN",
};

export const localeLabels: Record<Locale, string> = {
  id: "Bahasa Indonesia",
  en: "English",
  es: "Español",
  zh: "中文",
};

/** Resolve the locale of a pathname such as `/en/program/`. */
export function localeFromPath(pathname: string): Locale {
  const match = pathname.match(/^\/(en|es|zh)(?=\/|$)/);
  return (match ? match[1] : "id") as Locale;
}

/** Remove a locale prefix from a pathname (`/en/tentang/` → `/tentang/`). */
export function stripLocale(pathname: string): string {
  const stripped = pathname.replace(/^\/(?:en|es|zh)(?=\/|$)/, "");
  if (!stripped || stripped === "") return "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

const STATIC_PREFIXES = ["/assets/", "/fonts/", "/components/"];

function isLocalizablePath(href: string): boolean {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  if (STATIC_PREFIXES.some((prefix) => href.startsWith(prefix))) return false;
  if (/^\/(?:en|es|zh)(?=\/|$)/.test(href)) return false;
  return true;
}

/** Add the locale prefix to a root-absolute internal URL. */
export function localeHref(locale: Locale, href: string): string {
  if (locale === "id" || !isLocalizablePath(href)) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  const path = match ? match[1] : href;
  const rest = match ? match[2] : "";
  if (path === "/") return `${localePrefix[locale]}/${rest}`;
  return `${localePrefix[locale]}${path}${rest}`;
}

/** Full path for a locale edition of a canonical (unprefixed) path. */
export function localizedPath(locale: Locale, canonicalPath: string): string {
  return localeHref(locale, canonicalPath);
}

/** Rewrite root-absolute `href` attributes inside trusted HTML strings. */
export function localizeHtml(locale: Locale, html: string): string {
  if (locale === "id" || !html) return html;
  return html.replace(/(href=)(["'])(\/(?!\/)[^"']*)\2/g, (_match, attr, quote, href) => {
    return `${attr}${quote}${localeHref(locale, href)}${quote}`;
  });
}

/** Locale-formatted publication date from an ISO date (`2025-09-24`). */
export function formatDate(locale: Locale, iso: string): string {
  if (!iso) return "";
  const tags: Record<Locale, string> = {
    id: "id-ID",
    en: "en-GB",
    es: "es-ES",
    zh: "zh-CN",
  };
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(tags[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
