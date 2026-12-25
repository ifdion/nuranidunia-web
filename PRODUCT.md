# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Donors and supporters** deciding whether and how to give, fund a programme, or get involved.
- **Partners and institutions** (foundations, companies, agencies) checking the foundation's record, governance, and programmes and exploring collaboration.
- **General public and press** learning what Yayasan Nurani Dunia does, where it works, and how it reports results.

## Product Purpose

The official public website of Yayasan Nurani Dunia, replacing the current WordPress site. The present build is an Astro design mockup being prepared for that role; it is currently `noindex`.

## Positioning

A humanitarian foundation working across six programme areas — disaster response, conflict reconciliation, education (Dream School), community empowerment, health and clean water, and community building — presenting field notes, programme records, activity figures, and accountability reports as public evidence. (Inferred from the foundation's published content in `src/data/`; not separately confirmed.)

## Operating Context

Visitors review programmes, stories (Kabar), places (Wilayah), partners, publications, and accountability reports on desktop and mobile web. Content is drawn from the foundation's public WordPress data (pages, posts, media, categories) and local data files. Indonesian is the primary language, with English, Spanish, and Simplified Chinese editions of every content page.

## Capabilities and Constraints

- Astro 7 static site with no client framework; data-driven pages built with pnpm.
- Indonesian is primary; `/en/`, `/es/`, `/zh/` editions mirror every content page with matching slugs and localized copy, links, and metadata.
- Bank account numbers and the QR block on the support page are placeholders and must stay clearly labelled as examples until the foundation publishes real accounts; no account number or QR payload may be invented.
- Content follows the published foundation record and the provenance rules in `PROVENANCE.md`: no new programme, partner, beneficiary, financial, or outcome claims; sample layout content (sub-programme rail, engagement-level lens, archive filter classifications, illustrative QR) stays labelled as such.
- No backend: the contact form opens the visitor's mail client to `admin@nuranidunia.or.id`.
- The current mockup is `noindex`; indexing and go-live status for the official launch are undecided.

## Brand Commitments

- Name: Yayasan Nurani Dunia.
- Existing bundled assets may be reused: foundation photographs, partner logos, self-hosted fonts, the bundled accountability report PDF, and the mockup's reference images (confirmed: "allow use mockup images").
- Voice, personality, and identity constraints beyond the published content are not yet confirmed.

## Evidence on Hand

- `src/data/programs.json`: 26 published programme records across six programme categories (11 disaster, 2 reconciliation, 3 education, 9 empowerment, 0 health, 2 community); Kesehatan & Akses Air Bersih has no published post and shows an empty state.
- `src/data/places.ts`, `src/data/place-pages.ts`: 33 places; Banda Aceh is the only authored place page example.
- `src/data/kabar.ts`: three Kabar story pages built from published posts.
- `src/data/home.ts`, `src/data/category-pages.ts`, `src/data/partners.ts`, `src/data/support.ts`, `src/data/legal.ts`: homepage content, category definitions, partner names and logos, support details, legal drafts.
- `public/assets/docs/laporan-pertanggungjawaban-2026.pdf`: published accountability report.
- `public/assets/img/`: documentary photographs and partner logos; `src/fonts/`: Spectral, Manrope, Fira Mono.
- Published activity figures with source and period lines (including 24 schools, 11 libraries, 87 houses, and 134 bridges).
- Not available: real bank account details or QR payload, verified sub-programme lists, per-post archive classifications, outcome or reach totals beyond published figures, testimonials.

## Product Principles

1. **Grounded in the published record.** Use the foundation's published copy, figures, photos, and reports; never invent programmes, partners, beneficiaries, finances, or outcomes.
2. **Transparency builds trust.** Show sources, periods, and labels for sample or placeholder content so donors, partners, and press can verify what they see.
3. **Make support clear without inventing payment details.** Help visitors understand programmes and ways to get involved while keeping placeholder accounts and QR clearly marked until real ones are published.
4. **One foundation, four languages.** Keep Indonesian primary and the English, Spanish, and Chinese editions complete and in sync.

## Open Decisions

- Success measures for the official website.
- Indexing and go-live transition from the `noindex` mockup to the official site.
- Real support accounts and QR to replace the placeholders.
- Brand voice and personality confirmation.
- Required accessibility standard.
