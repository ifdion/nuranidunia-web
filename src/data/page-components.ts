/**
 * Build-time audit of the page templates: the direct children of each page's
 * PageLayout or HomeLayout, mapped to the pages that use them. Derived from the page
 * sources (raw glob) so the list cannot drift from the code.
 *
 * Depth tracking, not indentation: slot content may be indented loosely, so
 * a tag-balance walk decides what is a direct child. HTML-capable prop strings
 * in the templates are balanced fragments, so they net out to zero.
 */
import { catalog } from "./component-catalog";
import { posts, categories } from "./programs";
import { notes } from "./kabar";
import { placePageList } from "./place-pages";

const sources = import.meta.glob("../pages/**/*.astro", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const componentSources = import.meta.glob("../components/**/*.astro", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const layoutSources = import.meta.glob("../layouts/**/*.astro", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const VOID = new Set([
  "img", "br", "hr", "input", "meta", "link", "source",
  "area", "base", "col", "embed", "track", "wbr",
]);

export type PageRef = {
  /** URL path, or route pattern for dynamic routes. */
  route: string;
  /** One template rendering many pages. */
  dynamic?: boolean;
  count?: number;
  example?: string;
};

export type TopLevelComponent = {
  name: string;
  pages: PageRef[];
};

function routeOf(key: string): string {
  return key
    .replace(/^\.\.\/pages/, "")
    .replace(/\/index\.astro$/, "/")
    .replace(/\.astro$/, "/");
}

function describe(route: string): PageRef {
  const firstPost = posts[0];
  const firstCategory = categories[0];
  if (route.includes("[kategori]/[slug]")) {
    return {
      route,
      dynamic: true,
      count: posts.length,
      example: firstPost ? `/program/${firstPost.category}/${firstPost.slug}/` : undefined,
    };
  }
  if (route.includes("[kategori]")) {
    return {
      route,
      dynamic: true,
      count: categories.length,
      example: firstCategory ? `/program/${firstCategory.slug}/` : undefined,
    };
  }
  if (route.includes("kabar/[slug]")) {
    return {
      route,
      dynamic: true,
      count: notes.length,
      example: notes[0] ? `/kabar/${notes[0].slug}/` : undefined,
    };
  }
  if (route.includes("[tempat]")) {
    return {
      route,
      dynamic: true,
      count: placePageList.length,
      example: `/wilayah/${placePageList[0].slug}/`,
    };
  }
  return { route };
}

/** Direct content children passed to PageLayout or HomeLayout. */
function childrenOf(source: string, homepage = false): { components: string[]; raw: string[] } {
  const lines = source.split("\n");
  let start = lines.findIndex((line) => homepage
    ? /<HomeLayout\b/.test(line)
    : /<PageLayout\b/.test(line));
  const components: string[] = [];
  const raw: string[] = [];
  if (start === -1) return { components, raw };
  while (start < lines.length && !/>\s*$/.test(lines[start])) start++;

  let depth = 1; // inside PageLayout or HomeLayout
  for (let i = start + 1; i < lines.length && depth > 0; i++) {
    const line = lines[i];
    const tags = line.match(/<\/?[A-Za-z][A-Za-z0-9-]*/g) ?? [];
    const isOpener = (tag: string) =>
      !tag.startsWith("</") && !VOID.has(tag.slice(1).toLowerCase());

    if (depth === 1) {
      const first = tags.find(isOpener);
      if (first) {
        const name = first.slice(1);
        (/^[A-Z]/.test(name) ? components : raw).push(name);
      }
    }

    const opens = tags.filter(isOpener).length;
    const closes = tags.filter((tag) => tag.startsWith("</")).length;
    const selfClosed = (line.match(/(?<!<)\/>/g) ?? []).length;
    depth += opens - closes - selfClosed;
  }
  return { components: [...new Set(components)], raw };
}

const byName = new Map<string, PageRef[]>();
/** Every component (including shared ones), mapped to pages that render it. */
const pagesByComponent = new Map<string, PageRef[]>();
/** Literal `variant` values a component receives on each page (`__default` when omitted). */
const variantsByComponent = new Map<string, Map<string, Set<string>>>();

const componentNameByFile = new Map(
  catalog.map((entry) => [`../components/${entry.file}`, entry.name]),
);
const catalogNames = new Set(catalog.map((entry) => entry.name));

function resolveImport(fromKey: string, specifier: string): string {
  const parts = fromKey.split("/").slice(0, -1);
  for (const segment of specifier.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") parts.pop();
    else parts.push(segment);
  }
  return parts.join("/");
}

/** Catalog components imported by each .astro file. */
const importsOf = new Map<string, string[]>();
for (const [key, source] of [...Object.entries(componentSources), ...Object.entries(layoutSources)]) {
  const names: string[] = [];
  for (const match of source.matchAll(/import\s+\w+\s+from\s+["'](\.[^"']+\.astro)["']/g)) {
    const name = componentNameByFile.get(resolveImport(key, match[1]));
    if (name) names.push(name);
  }
  importsOf.set(key, names);
}

function importedComponents(key: string): string[] {
  return importsOf.get(key) ?? [];
}

function layoutImportsFor(homepage: boolean): string[] {
  const key = homepage ? "../layouts/HomeLayout.astro" : "../layouts/PageLayout.astro";
  return importsOf.get(key) ?? [];
}

/** Interior pages and homepage, with their top-level content components. */
export const auditedPages: { route: string; components: string[] }[] = [];
/** Raw (non-component) top-level children — should stay empty. */
export const rawChildren: { route: string; tag: string }[] = [];

for (const [key, source] of Object.entries(sources).sort()) {
  const route = routeOf(key);
  const homepage = route === "/";
  const { components, raw } = childrenOf(source, homepage);
  if (components.length === 0 && raw.length === 0) continue;
  auditedPages.push({ route, components });
  for (const tag of raw) rawChildren.push({ route, tag });

  // Components rendered anywhere on this page: direct children, layout
  // imports, and everything they import transitively.
  const rendered = new Set<string>([
    ...components,
    ...layoutImportsFor(homepage),
  ]);
  const queue = [...rendered];
  while (queue.length > 0) {
    const name = queue.pop()!;
    const entry = catalog.find((item) => item.name === name);
    if (!entry) continue;
    const key = `../components/${entry.file}`;
    for (const child of importedComponents(key)) {
      if (rendered.has(child)) continue;
      rendered.add(child);
      queue.push(child);
    }
  }

  const ref = describe(route);
  for (const name of components) {
    const list = byName.get(name) ?? [];
    list.push(ref);
    byName.set(name, list);
  }
  for (const name of rendered) {
    const list = pagesByComponent.get(name) ?? [];
    list.push(ref);
    pagesByComponent.set(name, list);
  }

  // Literal variant props passed to components in this page template.
  for (const match of source.matchAll(/<([A-Z][A-Za-z0-9]*)\b([^>]*)>/g)) {
    const [, name, attrs] = match;
    if (!catalogNames.has(name)) continue;
    const variant = attrs.match(/\bvariant\s*=\s*["']([^"']+)["']/);
    const value = variant ? variant[1] : "__default";
    const byRoute = variantsByComponent.get(name) ?? new Map<string, Set<string>>();
    const set = byRoute.get(route) ?? new Set<string>();
    set.add(value);
    byRoute.set(route, set);
    variantsByComponent.set(name, byRoute);
  }
}

/** Pages that render a component (directly, through a layout, or nested). */
export function pagesOfComponent(name: string): PageRef[] {
  return pagesByComponent.get(name) ?? [];
}

/** Pages that pass a literal `variant` prop to a component, or undefined when none do. */
export function pagesWithVariant(name: string, variant: string): PageRef[] | undefined {
  const byRoute = variantsByComponent.get(name);
  if (!byRoute) return undefined;
  const matched = pagesOfComponent(name).filter((page) => byRoute.get(page.route)?.has(variant));
  return matched.length > 0 ? matched : undefined;
}

const catalogOrder = new Map(catalog.map((entry, index) => [entry.name, index]));
export const catalogByName = new Map(catalog.map((entry) => [entry.name, entry]));

/** Top-level components in catalog order, each with the pages using it. */
export const topLevel: TopLevelComponent[] = [...byName.entries()]
  .map(([name, pages]) => ({ name, pages }))
  .sort(
    (a, b) =>
      (catalogOrder.get(a.name) ?? Number.MAX_SAFE_INTEGER) -
      (catalogOrder.get(b.name) ?? Number.MAX_SAFE_INTEGER),
  );

/** Showcase grouping: page-level content (including homepage), then the rest. */
export const showcaseGroups = ["Top level", "Shared"] as const;
export type ShowcaseGroup = (typeof showcaseGroups)[number];
export const showcaseGroupOf = (name: string): ShowcaseGroup =>
  byName.has(name) ? "Top level" : "Shared";
/** Catalog entries of one showcase group, in catalog order. */
export const showcaseEntriesOf = (group: ShowcaseGroup) =>
  catalog.filter((entry) => showcaseGroupOf(entry.name) === group);
