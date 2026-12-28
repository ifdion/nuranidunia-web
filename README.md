# Mockup 1-1 — Yayasan Nurani Dunia (Astro)

Astro rebuild of [`mockup-1`](../mockup-1), the static visual mockup for the
homepage, About section, programme records, and section hubs. The site content is
the same; the difference is the home page:

- **`/` follows the supplied `Homepage 2.png` reference** (1440 × 11405):
  photographic blue hero with a field-note carousel, pill navigation, news
  cards, five engagement levels, the six-programme sheet grid, community
  feature, history timeline, figures, partner wall, dotted map, publications,
  account support block, and navy footer. See “Homepage design” below.
- Every other page keeps the content and visual system of `mockup-1`
  (root `DESIGN.md`, “Catatan Lapangan”).

Built with Astro 7 (static output, no client framework).

## Commands

```sh
pnpm install
pnpm dev          # http://localhost:4321
pnpm build        # static output in dist/
pnpm preview      # serve dist/
pnpm check        # astro check (TypeScript + template diagnostics)
pnpm check:components # find unused components and missing catalog examples
```

The project pins pnpm through the `packageManager` field in `package.json`
(pnpm 11); the lockfile is `pnpm-lock.yaml`.

The component audit follows explicit Astro imports from live pages, layouts,
and showcase helpers. Catalog demos alone do
not count as usage. Every retained component must have a catalog entry, a demo,
and a usage snippet.

### Sharing a preview

The dev server accepts hosts under `.trycloudflare.com` (see `astro.config.mjs`),
so a quick tunnel works without extra flags:

```sh
pnpm dev
cloudflared tunnel --url http://localhost:4321
```

The tunnel prints a public `https://…trycloudflare.com` URL. Quick tunnels are
ephemeral: they stop with the `cloudflared` process. Stop the dev server with
`astro dev stop`.

## Structure

```
public/assets/img|docs/     photographs, partner logos, report PDF
public/assets/design/       design-system patterns, contours, washes and doodles
src/fonts/                  self-hosted Spectral, Manrope, Fira Mono
src/styles/site.css         base resets + legacy interior rules (archive look)
src/styles/design-tokens.css  canonical tokens (:root) previewed at /dev/design-token/
src/styles/design-imagery.css pattern, backdrop, wash and illustration-card utilities
src/styles/home.css         Homepage 2 system: home-* primitives under body.home-page
                            (imports design-tokens.css + design-imagery.css)
src/styles/interior.css     DS03 interior layer: ds03-* classes + .ds03-page retunes
src/styles/showcase.css     /dev/components showcase chrome (design-token system)
src/scripts/site.js         menu, search, slideshow, copy, mailto form,
                            home hero/feature/history sync
src/data/                   content: home, places, programmes, kabar, search index
src/data/component-catalog.ts  registry behind the /dev/components showcase
src/layouts/HomeLayout.astro homepage-only shell, home navigation, footer, search
src/layouts/PageLayout.astro interior shell, wrap.page, breadcrumbs, pill navigation,
                             footer, interior.css; trail: Crumb[] is required
src/layouts/Showcase.astro  document shell for /dev/components (no site chrome)
src/components/             shared sections
src/pages/                  routes
```

### Components

Shared page chrome:

- `home/HomeHeader.astro` / `home/HomeFooter.astro` — navigation and colophon; the header
  marks the current section via the `active` prop.
- `SearchDialog.astro` — renders the index from `src/data/search.ts`.
  catalog and the archive, no longer used by `Section`.
- `map/IndonesiaMap.astro` — one schematic map asset, four variants: `overview`
  (labelled reference cities), `program` (muted cities, one highlighted
  place), `home` (dotted land, clickable place labels), and `ds03` (grey dotted land, cyan
  focus pill). Used on the homepage, the Wilayah hub, and all 26 programme
  records.

Shared building blocks (`src/components/shared/`), extracted from the repeated
page sections; interior pages and the home/program components compose these:

| Component | Pattern |
|---|---|
| `Breadcrumbs.astro` | `nav.ds03-crumbs` paper bar at the page foot (one HTML string) |
| `Illustration.astro` | design-system doodle card (`.illus-card` + `.wash-paper`) with localized label, 01–06 badge and optional caption |
| `PageHead.astro` | `header.ds03-head`: outline pills, h1, deck, intro, mono fact row; optional `leadImage` hero photo |
| `LeadImage.astro` | `figure.ds03-hero` (full-bleed) / `figure.ds03-figure` with caption + credit |
| `Section.astro` | `section.ds03-band` (+ `--paper`) + band head + optional band foot; optional `art` illustration and `pattern` tile/backdrop |

Design-system layer: `design-tokens.css` is the single source of tokens and is
imported by `home.css` (so every live layout, interior page, showcase and hero
preview shares it); `design-imagery.css` is imported alongside it and carries
the pattern/backdrop/wash utilities and the `.illus-card` frame. Existing
components use the tokens directly; `Section` accepts
illustration cards via `art`, and
`ProgramArchive` / `NewsSection` opt into pattern grounds. The
`/dev/components/` showcase chrome now uses the same pill bar and token palette
and links to `/dev/design-token/`.
| `ProseRail.astro` | `div.about-intro`: prose paragraphs + optional rail, both data props |
| `ClosingCta.astro` | `section.closing-cta` closing band with contour backdrop, tag, serif heading, HTML paragraph, pill actions |
| `LinkIndex.astro` | `div.ds03-links` link rows (serif title, HTML `body`, round arrow) |
| `Quotes.astro` | `blockquote.pullquote` or the titled `section.vision` statement |
| `ProgramCard.astro` / `ProgramList.astro` | `article.program` cards; empty-state note |
| `CategoryBlock.astro` | numbered category block on `/program/` |
| `Principles.astro` | `div.principles` value grid |
| `Steps.astro` | numbered `streams` / `ladder` steps (`columns={4}`) |
| `FigureGrid.astro` | `div.figures` activity figures (optional type line) |
| `PubList.astro` | `div.pub-list` (`loose` = homepage padding) |
| `BankAccounts.astro` | `div.banks` official accounts |
| `SupportGrid.astro` / `SupportAccounts.astro` | accounts + QR grid; section wrapper (`Compact` variant = homepage accounts/QR) |
| `PartnerLogos.astro` | flat partner logo wall |
| `PlaceGroups.astro` | `div.places` place lists with counts |
| `Article.astro` / `NoteRail.astro` | data-driven prose + paper rail (`side` slot); kabar note rail; article closing CTA uses `ClosingCta.astro` |

Pages compose content components rather than `Section` + a child by hand.
`shared/Cards.astro` unifies thirteen card sections behind `title`, `items`,
optional `side`/`foot`, and a required, case-sensitive `variant`.
All variants use the same `CardItem` interface (exported from `lib/types.ts`
and `Cards.astro`):

```ts
interface CardItem {
  title: string;
  subTitle?: string;
  body?: string;
  file?: string;
  alt?: string;
  href?: string;
}
```

| Cards variant | Field mapping | Used on |
|---|---|---|
| `Basic` | `title`, optional `body` (plain text) | tentang, visi-misi |
| `Numbered` | `title` is the statement; automatic numbering | visi-misi |
| `RoleGrid` | `title` is role name, `subTitle` English name, `body` description | tata-kelola |
| `Steps` | `title`, optional HTML `body`; `shape?`, `columns?` on Cards | dukung, category hubs |
| `Images` | `title` is partner name; optional `file` is logo filename | mitra |
| `Figures` | `title` is value, `subTitle` label, `body` type/period | laporan |
| `History` | `title` is milestone, `subTitle` year/period, `body` HTML description, optional `file` photo URL with `alt` | tentang/sejarah |
| `SubPrograms` | `title`, optional plain-text `body` description; numbered rail cards | programme records |
| `ProgramStack` | `title`, optional `subTitle` code, optional `href`; `moreLabel` on Cards | homepage |
| `Levels` | `title`, `subTitle` meta, HTML `body`; `intro`/`levelLabel` on Cards | homepage |
| `Numbers` | `title` value, `subTitle` label, `body` type/period; `intro`/`ctaLabel`/`source` on Cards | homepage |
| `PartnerWall` | `title` is partner name, optional `file` logo filename with `alt` override; `intro`/`categories`/`logoAlt`/`moreLabel` on Cards | homepage |
| `Timeline` | `title` is milestone, `subTitle` year, `body` HTML description; `intro`/`ctaLabel` on Cards | homepage |

For example: `<Cards variant="Basic" title="Lima nilai" items={nilai} />`.
`Cards` reuses `Section` for chrome and the existing lower-level grids where
those are also shared with the homepage. All variants have demos and usage
examples at `/dev/components/cards/`.

`shared/Links.astro` applies the same abstraction to link lists: required
`title` and a case-sensitive `variant` of `Documents`, `Pages`, or `Compact`,
with `items: LinkItem[]`, optional `side`/`foot`, and `paper?: boolean` for the
grey-green band. One shared interface (exported from `lib/types.ts` and
`Links.astro`) covers all three variants:

```ts
interface LinkItem {
  title: string;
  subTitle?: string;
  body?: string;
  file?: string;
  href?: string;
  action?: string;
  image?: string;
  alt?: string;
}
```

| Links variant | Field mapping | Used on |
|---|---|---|
| `Documents` | `title` is title, `subTitle` year, `body` type, `file` PDF URL, `action` label | laporan |
| `Pages` | `title` is title, `href` target, `body` HTML description | tentang, kabar notes, category hubs, Banda Aceh, related programs |
| `Compact` | `title` is title, `subTitle` year, `body` type, `href`/`file` document URL, optional `image`/`alt` thumbnail; `moreLabel`/`detailLabel`/`downloadLabel`/`archiveNote` on Links | homepage |

For example: `<Links variant="Documents" title="Publikasi & laporan" items={linkDocuments(publications)} />`,
`<Links variant="Pages" paper title="Cerita terkait" items={linkPages(items)} />`,
or `<Links variant="Compact" title="Publikasi & laporan" items={homePublicationItems(home)} />`.
Demos and usage examples live at `/dev/components/links/`.

`shared/Quotes.astro` uses the same pattern for the two statement blocks.
A case-sensitive `variant` of `Pullquote` or `Vision` selects the layout; both
take one `QuoteItem` (exported from `lib/types.ts` and `Quotes.astro`):

```ts
interface QuoteItem {
  title?: string;
  subTitle?: string;
  body: string;
}
```

| Quotes variant | Field mapping | Used on |
|---|---|---|
| `Pullquote` | `body` is the HTML quote, `subTitle` the attribution | tentang |
| `Vision` | `title` is the heading, `body` the HTML statement, `subTitle` the note | visi-misi |

For example: `<Quotes variant="Pullquote" body={quote.text} subTitle={quote.source} />`
or `<Quotes variant="Vision" title="Visi" body={visionText} subTitle={visionNote} />`.
Demos and usage examples live at `/dev/components/quotes/`.

Other section wrappers forward their supported `SectionChrome` props:

| Wrapper | Wraps | Used on |
|---|---|---|
| `ProgramsSection` | `ProgramList` (`emptyText`), homepage `Hero` variant with optional `cta[]`/`image[]`, or `HeroNotes` (“Catatan Lapangan”, preview `/dev/components/programs-section/hero/1/`) with the field-note card pinned across the photo edge, or `HeroPoster` (poster lead with a paper field-note docket, preview `/dev/components/programs-section/hero/4/`), or `HeroRibbon` (blue campaign lead over a full-bleed field-note ribbon, preview `/dev/components/programs-section/hero/2/`) | category hubs, homepage |
| `MapSection` | `IndonesiaMap` ds03 + HTML `content`, homepage `Overview` variant, or homepage map with available city list (`Cities`) | wilayah hub, place pages, program records, homepage |

Content-specific sections keep their chrome fixed and take only their content
as data: `kabar/NewsSection` with `highlights`, `feed`, `press`, and `compact`
(homepage) variants sharing the `NewsItem[]` interface (`title`, optional
link/photo/category/date/meta);
`program/ProgramModel`, `program/ProgramMatrix`, `program/ProgramCategory`.
`Section` itself remains the shared shell (and the showcase index's dynamic
group chrome).

HTML-capable props (`intro`, `meta.detail`, `description`, `body`,
`text`) are rendered with `set:html`; escape data-derived text with
`escapeHtml` from `src/lib/html.ts`.

Every top-level component root carries two identity classes: the component
name and `ComponentName--Variant` (for example `Cards Cards--Levels`,
`ProgramsSection ProgramsSection--HeroRibbon`, `NewsSection NewsSection--compact`).
Components without a variant prop use `--Default` (`PageHead PageHead--Default`,
`ClosingCta ClosingCta--Default`).

Page-specific blocks live in `src/components/tentang/` (`Participation`,
`ContactGrid` — the mailto form; behaviour in `site.js`),
`src/components/kabar/`, and `src/components/program/`.
Every direct child of `PageLayout` is a component — no raw section markup at
the top level of any page. The layout owns `.wrap.page` and the footer
breadcrumbs; pages supply `trail: Crumb[]` alongside title, description, and
optional active section.
The homepage's direct `HomeLayout` children are also top-level content components;
most use the `Home` prefix, while the hero, news, engagement levels, history
timeline, figures, partner wall, publications, map overview, programme sheets,
and support block are `ProgramsSection` variant `Hero`, `NewsSection` variant
`compact`, `MapSection` variant `Overview`, `Links` variant `Compact`,
`SupportAccounts` variant `Compact`, and `Cards` variants `Levels`, `Timeline`,
`Numbers`, `PartnerWall`, and `ProgramStack`.

`ProgramsSection` variant `HeroNotes` is the polished “Catatan Lapangan” lead:
warm paper copy column, full-colour documentary photograph, and a field-note
card that overlaps the photo edge with 16px clearance from the copy column.
Its slides share one grid cell so the tallest note sets a stable card height,
the whole card is one link, a pause/play button controls the 8-second
auto-advance (hidden under reduced motion), and the active thumbnail’s cyan
bar tracks the same timer. Styles live at the end of `src/styles/home.css`
under `.hr-hero`; behaviour is a scoped script inside `ProgramsSection.astro`.

Homepage sections (`src/components/home/`), one component per section code:

| Component | Section code |
|---|---|
| `HomeHeader.astro` / `HomeFooter.astro` | homepage-only pill nav and navy colophon |
| `Featured.astro` | `feature:community` |

Programme records (`src/components/program/`): `ProgramArticle`,
`ProgramSide` (author/share/donate rail cards), with the header rendered by
`PageHead` with its `leadImage` hero photo, followed by `MapSection`,
`ClosingCta`, `Links`. The homepage news block is
`kabar/NewsSection` variant `compact`. One dynamic route,
`src/pages/program/[kategori]/[slug].astro`, renders all 26 records from
`src/data/programs.json`; previously each record carried its own copy of the
50 kB map and the four shared sections.

The programme archive (`src/components/arsip/`): `ProgramArchive` is the
single top-level component (direct child of `div.wrap.page`, fixed `Section`
chrome) that always renders both bands together — `ArchiveFilters` (five
combinable selects over the level/theme/partner/year/region vocabulary) then
`ArchiveList` (one row per published post, empty-state box, client-side
pagination at 20 per page). It takes `rows` and `vocabulary`; rows and the
bundled `ArchiveVocabulary` come
from `src/data/program-archive.ts`;
filtering is client-side in `site.js` (`[data-archive-filters]`) and syncs the
query string with `history.replaceState`. Level and partner columns are
labelled sample layout placements — the foundation has not published a
per-post classification, so L1 and L5 stay empty and the empty state says so.
Reference: `../wireframe/program-arsip.html`.

Template-identical pages are consolidated the same way:

- The six category hubs are one route, `src/pages/program/[kategori]/index.astro`,
  over `categories`; per-category copy (lead, intro, tipe/sifat, places, streams)
  lives in `src/data/category-pages.ts`.
- Authored places have detail pages: one route, `src/pages/wilayah/[tempat].astro`,
  over `src/data/place-pages.ts`. Currently only Banda Aceh has authored content.
  All 33 places remain listed on the hub; only authored places have links.
  The former region-group pages (`/wilayah/[grup]/`) are removed.
- The three kabar notes are one route, `src/pages/kabar/[slug].astro`, over
  `src/data/kabar.ts` (body blocks, rail anchors, lead, highlight card); the
  hub's "Sorotan" cards derive from the same records.

### Showcase

`/dev/components/` is a development/preview surface, not a visitor page. It shows
the current (`src/components/`) components. It is a simple
Storybook-style catalogue hub: two lists with their
component counts — **Top level** at `/dev/components/top-level/` (direct children
of `div.wrap.page`, derived from the page audit) and **Shared** at
`/dev/components/shared/` (the remaining internals) — and one page per component
with live demos and a props table; each demo carries its own "Dipakai di" page
links and a "Pemakaian" snippet beneath the rendered component. The detail-page
sidebar links to both lists with their counts.
No client framework — demos are server-rendered with the site's own styles and
frozen fixtures from `src/data/component-mock-data.ts` (so editorial changes to
page data do not alter component previews). The registry is
`src/data/component-catalog.ts`; the detail page loads
each component via `import.meta.glob`. It is linked from this README only, not
from the site navigation.

`/dev/components/top-level/` lists every direct child of `div.wrap.page` as a card
that links to the component's showcase page **and to the pages it is
implemented on** (via `shared/PageRefs.astro`, shown as wrapping route chips).
Each demo on a component's detail page shows its own "Dipakai di" page links,
split evenly across demos when no literal `variant` prop distinguishes them.
The map is derived at build time from the page sources and component imports
(`src/data/page-components.ts`, tag-balance walk), so it cannot drift; dynamic
routes show their pattern, page count, and one example link.

### Routes

Same as `mockup-1`, minus `/homepage2.html` (now the homepage):

- `/` — homepage: Homepage 2 composition (levels, programme deck, history
  timeline, dotted map, accounts); every other live route follows design system 03
  (`body.ds03-page`, see “Interior design (DS03)” below)
- `/en/…`, `/es/…`, `/zh/…` — English, Spanish, and Simplified Chinese editions
  of every content page (homepage, About, Programmes, archive, places, reports,
  news, partners, support, legal drafts), preserving the same slugs and trailing
  slash. Copy lives in `src/data/i18n/` (`ui.ts`, `about-data.ts`,
  `programs-data.ts`, `programs-posts.ts`, `kabar-notes.ts`,
  `place-pages-data.ts`, `pages-data.ts`, `legal-data.ts`, `legal-pages.ts`,
  `program-model.ts`); helpers in `src/lib/i18n.ts` prefix internal links,
  localize HTML fragments and dates, and generate `hreflang` alternates. The
  language picker switches to the same page and slug in the chosen language.
  Component preview pages under `/dev/components/` are intentionally not localized.
- `/tentang/`, `/tentang/visi-misi/`, `/tentang/sejarah/`, `/tentang/tata-kelola/`, `/tentang/kontak/`
- `/program/` — hub; `/program/[kategori]/` — six category pages (one template)
- `/program/[kategori]/[slug]/` — 26 programme records
- `/program-bergulir/[slug]/` — sample rolling-programme
  content from the site-update deck `update website YND_271226` (slides 3–20,
  27 December 2026): six current programmes at Kampung Ilmu Purwakarta and
  Kampung Ilmu SerayuNetwork. Indonesian primary edition only; data lives in
  `src/data/program-bergulir.ts`. The six records are also listed on
  `/arsip-program/`, and the old `/program-bergulir/` hub redirects there.
- `/arsip-program/` — the complete programme archive: all 26 published posts plus
  the six Program Bergulir records,
  filterable by level, theme, partner, year, and region via query parameters
  (`?level=&tema=&mitra=&tahun=&wilayah=`); `/program/` keeps the editorial
  selection and links here from its category section
- `/wilayah/` — map and the 33 places, grouped visually by region; authored places
  link to their page at `/wilayah/<tempat>/` (one template)
- `/laporan/`, `/kabar/`, `/kabar/[slug]/`, `/berita/[slug]/`, `/mitra/`, `/dukung/`
  — `/berita/[slug]/` serves four sample Berita Terbaru articles from the same
  deck (slides 21–31: Gilang Ramadhan's visit, Kebun Vertikal mentoring at
  Rumah Susun Tanah Abang, the Rumah Perempuan Indonesia inauguration, and the
  FKUI–POGI community service); data lives in `src/data/berita-terbaru.ts`,
  the cards are listed on `/kabar/`, and the photos from the deck are used.
- `/kebijakan-privasi/`, `/ketentuan-penggunaan/` — Indonesian policy drafts,
  linked from the footer. Content lives in `src/data/legal.ts` and reuses
  `PageHead` and `Article`; review and approve before publication.
- `/dev/` — developer hub linking to the three development surfaces below
- `/dev/design-token/` — token reference sheet and imagery kit
- `/dev/components/` (hub), `/dev/components/top-level/`, `/dev/components/shared/`,
  `/dev/components/[slug]/` — component showcase (development preview; not in site
  nav)
- `/dev/preview/` — all-pages preview board: every generated content page across
  all four languages in one screen as live scaled iframes, grouped by locale
  and section, with language and text filters. Excludes `/dev/components/*` and
  `/dev/design-token/`; data comes from `src/data/page-preview.ts`.

All links are root-absolute, so pages can move between nesting levels without
breaking. `trailingSlash: "always"` matches the directory-style URLs of the
static mockup.

## What changed from mockup-1

- The homepage follows the supplied Homepage 2 reference; its sections are
  componentised in `src/components/home/` with a route-scoped stylesheet
  (`src/styles/home.css`) instead of a page-level `<style>` block.
- Masthead, colophon, and search dialog exist once (layout components) instead of
  once per page.
- Programme records are data-driven; the map is one component.
- Repeated page sections are shared components (`src/components/shared/`); the
  six category hubs and four region pages are single data-driven templates.
  Verified against the pre-refactor build: all 52 URLs render identical HTML
  (whitespace-normalised) and identical CSS/JS assets.
- `/dev/components/` showcases every component with live demos, props, and usage.
- Fonts are emitted by Vite with hashed URLs and preloaded from the layout;
  photographs and the report PDF stay in `public/`.
- Links follow Astro routes (`/tentang/`, not `../tentang/index.html`).

The body copy of the remaining pages was ported with
`scripts/port-pages.py`, which lifts each page's `<main>` into an `.astro` page
and rewrites links. That script is a one-off migration helper, not part of the
build. Content was checked against the static mockup at 1440 px and 390 px;
rendered pages match apart from the intended footer link
(“Cara kami bekerja” → “Lima level keterlibatan”).

## Homepage design (Homepage 2)

Route-scoped system: `body.home-page` + `src/styles/home.css`, imported by
`HomeLayout.astro`, used only by `/`. It renders `HomeHeader`/`HomeFooter`
and the search dialog, without loading `interior.css`.
The homepage itself carries no `ds03-page` class,
so the interior layer never touches it; the root `DESIGN.md` (“Catatan
Lapangan”) rules — square corners, no eyebrows, subordinate ask — govern the
archived interior only and are deliberately not applied here.

Tokens: `--home-blue #00679f`, `--home-deep #064a6c`, `--home-cyan #09bce7`,
`--home-paper #f5f5f0`, ink `#292d30`; wrap 1280px with
`--home-pad: max(80px, (100vw - 1280px) / 2)`. Type: Spectral (display, italic
hero), Manrope (UI), Fira Mono (metadata) — the same self-hosted faces as the
interior pages.

Section order: hero (76–800px at 1440) → news → five levels → programme grid →
community feature → history timeline → figures → partners → dotted map →
publications → accounts + QR → navy footer.
Desktop full height ≈ 11329px against the reference's 11405px.

Component language: white pill nav and pill buttons; rectangular cyan/navy
eyebrow badges above section titles; outlined circular arrows; printed
programme sheets in a 3×2 grid (2 columns ≤1020px, 1 ≤640px); a four-column
history timeline (two ≤1020px, one ≤640px); deep-blue footer field;
dotted Indonesia map (pattern fill, 8.6-unit pitch); full-bleed paper
publications band with uniform rows; grayscale partner logos
with cyan diamonds at inner grid intersections; duotone hero photograph
(grayscale plus a `mix-blend-mode: color` overlay).

Interactions (all in `site.js`, guarded per surface): the hero field-note
carousel syncs note and photograph; the feature photograph carousel; account
copy with a live status line; mobile menu and search dialog shared with
interior pages.

Content constraints (see `PROVENANCE.md`): published photographs and copy are
reused; account numbers are placeholders; the QR is an authored illustration
labelled as not connected to payment; programme sheet art is authored line
SVG, not raster; figures carry their source and period lines.

Responsive: 1240 / 1020 / 860 / 640px breakpoints. The programme grid runs
three columns, two at ≤1020, one at ≤640. At ≤860 the hero stacks copy over
photograph; at ≤640 the nav collapses to the Menu pill, levels lose the
connector, and the partner wall goes two-column. Verified at 1440 and 390
with no horizontal overflow.

Evidence: `.impeccable/review/desktop.png`, `.impeccable/review/mobile.png` and
the section crops beside them; reference crops in
`.impeccable/reference/homepage-2/`.

## Interior design (DS03)

Every live interior route now follows the extracted design system 03
(`../design-system/03/`, reference: `Program Item Detail 2.png`):
`PageLayout.astro` adds `body.ds03-page`, the floating interior pill nav
(`HomeHeader variant="interior"`, serif links, no search icon), and `HomeFooter`;
there is no `SearchDialog` on these routes.
`src/styles/interior.css` (ds03-* prefixed classes, legacy retunes scoped
under `.ds03-page`) carries the interior layer and reuses the `home.css`
primitives; ds03 bodies also carry `home-page` because home.css defines its
tokens and primitives under that class.

Interior language: full-bleed natural-color photograph hero under the floating
pill; outline meta pills + serif h1 + sans deck + mono fact row over a hairline
(`ds03-head`); full-bleed white/paper bands with uppercase serif titles
(`ds03-band`, `--paper`); white cards with meta pill, serif title, mono foot and
blue round arrow (`ds03-cards`); prose column + paper rail (`ds03-article`,
`ds03-prose`, `ds03-side`) with author/share/donate cards on programme records;
cyan brush rules (`ds03-brush`); grey dotted map with cyan focus pill
(`map-svg--ds03`); navy closing bands with cyan rough edges and corner blobs
(`closing-cta`); paper breadcrumb bar above the deep-blue footer (`ds03-crumbs`).
Legacy interior blocks that were not rewritten (engagement model, matrix,
category blocks, steps, banks/QR, publications, partners, contact form, vision,
missions, history, roles) are retuned to the same tokens by scoped overrides in
`interior.css`; their markup, names, and props stay stable.

Converted routes: `/kabar/` + notes, `/program/` + category hubs + 26 records,
`/arsip-program/` (filterable archive, wireframe `program-arsip.html`),
`/wilayah/` + authored place pages, `/tentang/` + visi-misi/sejarah/tata-kelola/kontak,
`/dukung/`, `/laporan/`, `/mitra/`. The `/dev/components` showcase loads the same
layers (`main.ds03-page`) so demos match the live pages; its catalog copy
(`src/data/component-catalog.ts`) documents the new contracts.

Evidence: `.impeccable/review/ds03-kabar-*.png`, `ds03-program-*.png`,
`ds03-category*.png`, `ds03-wilayah*.png`, `ds03-visi.png`, `ds03-dukung.png`,
`ds03-kontak.png`, `ds03-laporan.png`, `ds03-mitra.png`,
`ds03-program-index.png`, `ds03-arsip-top.png`, `ds03-arsip-list.png`,
`ds03-arsip-empty.png`, `ds03-arsip-mockup.png`, and the `ds03-m-*` mobile
shots (incl. `ds03-m-arsip.png`). Verified at 1440
and 390 with no horizontal overflow and no broken images;
homepage render unchanged (11329px full height).

## Notes

- The mockup is `noindex` and is not the official site.
- Photos and logos belong to Yayasan Nurani Dunia.
- Every `<section>` keeps its section code (`hero:primary`,
  `news-archive:compact`, …); the catalogue is in `../sections/index.html`.
- The map is schematic, based on Natural Earth geometry. Dots mark places listed
  in the foundation's programme data, not administrative boundaries.
- Programme records marked “Contoh sel”, their gallery, pull quote, and
  sub-programme rail are sample layout and editorial structure, not verified
  claims; see `PROVENANCE.md` and `README` notes in `mockup-1`.
- `pnpm check` reports no errors.
