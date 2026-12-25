#!/usr/bin/env python3
"""Port mockup-1's one-off pages into Astro page components.

The static mockup in ../mockup-1 was generated page by page as full HTML
documents. This script lifts each page's <main> content into an .astro page that
uses the shared layout (masthead, colophon, search) and rewrites links to
root-absolute URLs.

Hand-built pages — the homepage (mockup-1/homepage2.html) and the programme
records (built from src/data/programs.json by the dynamic route) — are skipped.

Run from the project root:

    python3 scripts/port-pages.py
"""

from __future__ import annotations

import html as html_module
import json
import pathlib
import re
import sys
from urllib.parse import urljoin, urlsplit, urlunsplit

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE = ROOT.parent / "mockup-1"
PAGES = ROOT / "src" / "pages"

FONT_EXTENSIONS = (".woff2",)
LINK_RE = re.compile(r'(href|src)=(["\'])(.*?)\2')
MAIN_RE = re.compile(r"<main[^>]*>(.*)</main>", re.S)
TITLE_RE = re.compile(r"<title>(.*?)</title>", re.S)
DESC_RE = re.compile(r'<meta name="description" content="(.*?)">', re.S)
BASE_MAP = (SOURCE / "assets" / "img" / "indonesia-map.svg").read_text()


def absolute_url(url: str, page_path: str) -> str:
    """Turn a page-relative URL into a root-absolute one."""
    if url.startswith(("http://", "https://", "mailto:", "tel:", "data:", "//", "#")):
        return url

    base = "https://mockup.invalid/" + page_path
    parts = urlsplit(urljoin(base, url))
    path = parts.path

    if path.endswith("/index.html"):
        path = path[: -len("index.html")]
    elif path == "/index.html":
        path = "/"
    elif path.endswith("homepage2.html"):
        path = "/"

    return urlunsplit(("", "", path or "/", parts.query, parts.fragment))


def rewrite_links(html: str, page_path: str) -> str:
    def replace(match: re.Match[str]) -> str:
        attr, quote, url = match.groups()
        return f"{attr}={quote}{absolute_url(url, page_path)}{quote}"

    return LINK_RE.sub(replace, html)


DIV_TOKEN_RE = re.compile(r"<div\b[^>]*>|</div>", re.I)


def drop_stray_div_closers(html: str) -> str:
    """Remove `</div>` tags that close nothing.

    mockup-1/tentang/kontak/index.html carries one extra `</div>`; browsers
    recover silently, the Astro compiler does not. Every other ported page is
    balanced, so only stray closers are trimmed here.
    """
    depth = 0
    out: list[str] = []
    last = 0
    for match in DIV_TOKEN_RE.finditer(html):
        out.append(html[last : match.start()])
        token = match.group(0)
        if token.lower().startswith("</"):
            if depth > 0:
                depth -= 1
                out.append(token)
        else:
            depth += 1
            out.append(token)
        last = match.end()
    out.append(html[last:])
    return "".join(out)

def page_files() -> list[pathlib.Path]:
    return sorted(path.relative_to(SOURCE) for path in SOURCE.glob("**/index.html"))


def is_program_record(rel: pathlib.PurePath) -> bool:
    parts = rel.parts
    return len(parts) == 4 and parts[0] == "program" and parts[3] == "index.html"


def section_for(rel: pathlib.PurePath) -> str | None:
    top = rel.parts[0]
    return top if top in {"tentang", "program", "wilayah", "laporan", "kabar", "mitra"} else None


def port(rel: pathlib.PurePath) -> None:
    source = SOURCE / rel
    html = source.read_text()

    title = TITLE_RE.search(html)
    description = DESC_RE.search(html)
    if not title or not description:
        raise SystemExit(f"{rel}: missing title or description")

    main = MAIN_RE.search(html)
    if not main:
        raise SystemExit(f"{rel}: no <main>")

    body = main.group(1)

    # The overview map is one shared asset; render it through the map component
    # instead of repeating 50 kB of SVG in each page.
    imports: list[str] = []
    if BASE_MAP in body:
        body = body.replace(
            BASE_MAP,
            "<IndonesiaMap />",
        )
        imports.append("@@MAP_IMPORT@@")

    body = rewrite_links(body, str(rel)).strip("\n")
    body = drop_stray_div_closers(body)

    target = (PAGES / rel).with_suffix(".astro")
    target.parent.mkdir(parents=True, exist_ok=True)

    depth = len(rel.parts) - 1
    up = "../" * depth + "../"
    layout_path = up + "layouts/Layout.astro"
    imports = [
        item.replace("@@MAP_IMPORT@@", f'import IndonesiaMap from "{up}components/map/IndonesiaMap.astro";')
        for item in imports
    ]
    props = [
        f"  title={json.dumps(html_module.unescape(title.group(1)), ensure_ascii=False)}",
        f"  description={json.dumps(html_module.unescape(description.group(1)), ensure_ascii=False)}",
    ]
    section = section_for(rel)
    if section:
        props.append(f"  active={json.dumps(section)}")

    output = [
        "---",
        "/**",
        f" * Ported from mockup-1/{rel.as_posix()}.",
        " * Content is unchanged; masthead, colophon and search come from the layout.",
        " */",
        f'import Layout from "{layout_path}";',
        *imports,
        "---",
        "",
        "<Layout",
        *props,
        ">",
        body,
        "</Layout>",
        "",
    ]
    target.write_text("\n".join(output))
    print(f"  {target.relative_to(ROOT)}")


def main() -> None:
    files = page_files()
    if not files:
        sys.exit(f"no pages found in {SOURCE}")

    skipped = ["index.html", "homepage2.html"]
    print("Porting pages:")
    count = 0
    for rel in files:
        if rel.as_posix() in skipped or is_program_record(rel):
            continue
        port(rel)
        count += 1
    print(f"{count} pages ported.")


if __name__ == "__main__":
    main()
