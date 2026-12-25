import type { LinkItem } from "./types";

/** Map legacy page-link data to the shared Links item contract. */
export function linkPages(items: { href: string; title: string; description: string }[]): LinkItem[] {
  return items.map(({ href, title, description }) => ({ title, href, body: description }));
}

/** Map legacy publication data to the shared Links item contract. */
export function linkDocuments(
  items: { year: string; type: string; title: string; href: string | null; action: string }[],
): LinkItem[] {
  return items.map(({ year, type, title, href, action }) => ({
    title,
    subTitle: year,
    body: type,
    file: href ?? undefined,
    action,
  }));
}
