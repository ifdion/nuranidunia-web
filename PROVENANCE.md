# Data provenance — mockup 01

Read from the public WordPress REST API on **5 November 2026** (programme taxonomy rechecked
**7 November 2026**):

- `https://nuranidunia.or.id/wp-json/`
- `https://nuranidunia.or.id/wp-json/wp/v2/pages?per_page=100`
- `https://nuranidunia.or.id/wp-json/wp/v2/posts?per_page=100`
- `https://nuranidunia.or.id/wp-json/wp/v2/media?per_page=100`
- `https://nuranidunia.or.id/wp-json/wp/v2/categories?per_page=100`

## Programme taxonomy (rechecked 7 November 2026)

Re-read from `https://nuranidunia.or.id/wp-json/wp/v2/categories?per_page=100` and
`/wp/v2/posts?per_page=100`. The six programme names are **categories**, not pages:

| WP category ID | Name | Slug | Published posts |
|---|---|---|---|
| 16 | Penanganan Bencana Alam | `penanganan-bencana-alam` | 11 |
| 19 | Rekonsiliasi Konflik Sosial | `penanganan-konflik-sosial` | 2 |
| 17 | Pendidikan & Dream School | `pendidikan-dream-school` | 3 |
| 15 | Pemberdayaan Masyarakat | `pemberdayaan-masyarakat` | 9 |
| 10 | Kesehatan & Akses Air Bersih | `kesehatan-akses-air-bersih` | 0 |
| 13 | Membangun Komunitas | `membangun-komunitas` | 2 |

Each programme is a post assigned to one primary category. Example: post **785**
(`posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup`, “Posko Solidaritas untuk Aceh”,
published 2025-09-24) has `categories: [16]` — Penanganan Bencana Alam.

The six category pages (`821`, `827`, `838`, `948`, `955`, `961`) still exist in WordPress, but the
programme index and detail templates now treat the categories as taxonomy and the posts as the
programme records. Region categories (Aceh, Banten, Jakarta, …) are secondary tags. The categories
have no descriptions in the API, so category definitions remain editorial slots.

## Programme records (`data/programs.json`)

Read again on **7 November 2026** from `/wp/v2/posts?per_page=100` with `content`, `excerpt`, and
`categories`. The mockup builds one record page per post that belongs to at least one of the six
programme categories: **26 posts**. The four gallery-only posts and `Uncategorized` are excluded.

- Primary category rule: disaster → reconciliation → education → empowerment → health → community.
  Multi-category posts keep one canonical record URL: **779** (education), **523/521** (disaster),
  **762** (reconciliation).
- Category pages list a post if the category ID is present, so the counts match WordPress:
  11 · 2 · 3 · 9 · 0 · 2. Kesehatan & Akses Air Bersih has no published post and shows an empty state.
- `programs.json` stores the title, slug, date, place, primary category, all category IDs, excerpt,
  and up to nine text paragraphs per post. Paragraphs are extracted from the rendered WordPress
  content; no new claims are added. Posts whose archive is image-only (for example **762**) keep an
  empty body and are labelled as documentation.
- Images are reused from the bundled documentary set; the caption and alt describe the photograph,
  not an outcome. Where the archive had no suitable image, a category image is used.
- Record URL: `/program/[kategori]/[slug]/`; category view: `/program/[kategori]/`. The three Kabar
  story pages remain for layout review; in production one canonical URL should serve the same post.

### Sub-program rail (illustrative)

The program record template includes a **Sub program** section above “Dukung program ini”. Its three
items are structural examples defined per category in `scripts/build-mockup-1.py`
(`SUBPROGRAMS`): phases or parts of a programme, not WordPress posts. They carry no dates, counts,
or outcome claims, and the record rail labels them as an example structure. Replace them with
verified child programmes (or remove the section) before publication.

## Pages used

| WP ID | Slug | Used for |
|---|---|---|
| 467 | `tentang-kami` | About hub, vision, mission, principles |
| 82 | `sejarah` | History timeline and founder context |
| 423 | `organisasi` | Governance structure |
| 404 | `program` | Place list and programme summaries |
| 821 | `penanggulangan-bencana-alam` | Legacy programme page; category 16 replaces it in the wireframe |
| 827 | `rekonsiliasi-konflik-sosial` | Legacy programme page; category 19 replaces it |
| 838 | `pendidikan-dream-school` | Legacy programme page; category 17 replaces it; figures (24 schools, 11 libraries, 87 houses) still usable |
| 948 | `pemberdayaan-masyarakat` | Legacy programme page; category 15 replaces it |
| 955 | `kesehatan-akses-air-bersih` | Legacy programme page; category 10 replaces it (no posts yet) |
| 961 | `membangun-komunitas` | Legacy programme page; category 13 replaces it |
| 414 | `mitra-2` | Partner categories and names |
| 411 | `publikasi` | Publication types |
| 417 | `produk-jasa` | Products line and office/account details |
| 791 | `sahabat` | Individual supporters and 134-bridge figure |

## Posts used

| WP ID | Date | Used for |
|---|---|---|
| 785 | 2025-09-24 | Home lead field note, news lead, and `/kabar/posko-solidaritas-untuk-aceh-komitmen-yang-terus-hidup/` |
| 779 | 2025-09-24 | Home news card and `/kabar/pusat-pelatihan-meunasah-manyang-aceh/` |
| 771 | 2025-09-24 | Home news card and `/kabar/aceh-pemberdayaan-ekonomi/` |
| 752 | 2025-09-23 | Home news list; `/kabar/` archive card (no detail page) |
| 704 | 2025-09-23 | Home news list; `/kabar/` archive card (no detail page) |

All **26** posts that carry at least one of the six programme categories are stored in
[`programs.json`](programs.json) and built as programme records. The table above lists only the
posts used by the homepage and Kabar templates; the record pages use the fuller set.

## Media and documents

- Foundation photographs and partner logos: `https://media.nuranidunia.or.id/` (downloaded and re-encoded at max 1600 px). Partner logo files were trimmed to their ink bounds with `scripts/trim-partner-logos.py` and normalised optically in CSS.
- Social links in the footer and contact page point to the foundation's public profiles: <https://www.youtube.com/@nuranidunia4731> and <https://www.facebook.com/yayasan.nuranidunia>.
- Laporan Pertanggungjawaban: media item 994, published 3 January 2026, 701,410 bytes. Bundled as `assets/docs/laporan-pertanggungjawaban-2026.pdf` so the mockup does not link to the old site.
- Bank account numbers on `/dukung/` are placeholders (zeros); the published Mandiri accounts are replaced for this design stage. No QR payload is encoded.
- Map geometry: Natural Earth `ne_50m_admin_0_countries` (public domain), filtered to Indonesia; points are the 33 places listed on the foundation's Program page.

## Site-update deck (`update website YND_271226`, 27 December 2026)

Added as sample content, not WordPress archive data:

- `src/data/program-bergulir.ts` — six rolling programmes from slides 3–20
  (Kebun Pangan Perempuan, Tobong Biomassa, Kelas Literasi Digital, Pusat
  Nutrisi, Rumah SPRIN / Rumah Perempuan Indonesia, Kebun Vertikal). Copy follows
  the deck; editorial headings and anchor ids structure the article template.
- `src/data/berita-terbaru.ts` — four Berita Terbaru articles from slides 20–31
  (Gilang Ramadhan / Yayasan Rawindra Kata Hara visit; Kebun Vertikal mentoring
  at Rumah Susun Tanah Abang; Rumah Perempuan Indonesia inauguration; FKUI–POGI
  community service). The full article copy follows slides 21–31.
- Photos embedded in the deck (slides 7, 10, 17, 23–25) were extracted from the
  exported PPTX and copied into `public/assets/img/` for the programme and news
  records; programmes without a dedicated slide photo keep the bundled
  foundation photograph as illustrative imagery.

## Editorial treatment

- Copy is lightly edited for page length and hierarchy; no new programme, partner, beneficiary, financial, or outcome claims were added.
- Figures use the foundation's published activity counts; the section names the source documents. No reach or outcome totals were inferred.
- Out-of-scope detail (report and campaign pages, news archive, partner page, publications) is not built at this stage; where no mockup page exists, links stay inside the relevant hub.
- The contact form opens the visitor's mail client to `admin@nuranidunia.or.id`; the mockup has no backend.
- Section hubs (Program, Wilayah, Laporan, Kabar, Mitra, Dukung) reuse the same published data as the homepage. Kabar adds one story-detail template; its three example pages use the published post text and the foundation's photographs. Programme records are generated for all 26 posts from `data/programs.json`; report and campaign detail links are not included.
- The story detail pages follow `wireframe/cerita.html`: title and publication metadata, one lead image, an article body with a short table of contents, a programme link, a place link, and two related stories. The “Apa yang belum selesai?” section states what the archive does not publish rather than adding numbers or outcomes.
- The mockup is self-contained: no links point to `nuranidunia.or.id`. The report PDF is bundled locally.
- Wilayah uses one region/place template: four region pages from the published place list, plus Banda Aceh as a place example. Programme-to-place mapping is not published, so those pages do not claim it.
- Support shows one verified bank (Mandiri, IDR/USD). Additional bank rows and the QR block are labelled layout examples until the foundation publishes real accounts or a QR; no account number or QR payload is invented.
- The engagement section is a secondary lens: three types (how the foundation engages), then three natures as a depth scale (how deep). Cell codes combine both (e.g. `2B`); the foundation does not publish an official classification, so the example is labelled as such. The six programme categories group the programme index; the lens sits before it as a reading aid, not the grouping.
- The mockup is `noindex` and is not the official site.
