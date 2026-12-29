#!/usr/bin/env python3
"""Generate one real page per project so a shared link gets its own preview.

Reads index.html and js/data.js and writes:
  work/<id>/index.html   the same app, with that project's title, description and image
  assets/og/<id>.jpg     a 1200x630 preview image, for projects that have a photo
  404.html               the app's own "page not found" view for unknown addresses
  sitemap.xml

Run from the repository root after changing index.html or the project data:
  python3 _tools/build_pages.py
Add --check to fail when the generated files are out of date.
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://tamaredri.pro"
DEFAULT_IMAGE = f"{SITE}/assets/tammy-hero-original.jpg"


def load_data():
    raw = (ROOT / "js/data.js").read_text(encoding="utf-8")
    start = raw.index("window.PORTFOLIO_DATA = ") + len("window.PORTFOLIO_DATA = ")
    return json.loads(raw[start : raw.rindex(";")])


def set_meta(page, pattern, value):
    new, count = re.subn(pattern, lambda m: m.group(1) + value + m.group(2), page, count=1)
    if count != 1:
        raise SystemExit(f"index.html no longer matches: {pattern}")
    return new


def og_image(project, photos, outputs):
    source = photos.get(project.get("img") or "")
    if not source:
        return DEFAULT_IMAGE
    from PIL import Image, ImageOps
    import io

    image = ImageOps.fit(Image.open(ROOT / source).convert("RGB"), (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
    buffer = io.BytesIO()
    image.save(buffer, "JPEG", quality=84, optimize=True)
    outputs[f"assets/og/{project['id']}.jpg"] = buffer.getvalue()
    return f"{SITE}/assets/og/{project['id']}.jpg"


def project_page(template, project, image):
    e = lambda s: html.escape(s, quote=True)
    url = f"{SITE}/work/{project['id']}/"
    title = f"{project['title']} | Tammy Edri"
    meta = f"{project['company']} · {project['kind']}"
    page = template
    page = set_meta(page, r"(<title>)[^<]*(</title>)", e(title))
    page = set_meta(page, r'(<meta name="description" content=")[^"]*(")', e(project["short"]))
    page = set_meta(page, r'(<meta property="og:type" content=")[^"]*(")', "article")
    page = set_meta(page, r'(<meta property="og:title" content=")[^"]*(")', e(title))
    page = set_meta(page, r'(<meta property="og:description" content=")[^"]*(")', e(project["short"]))
    page = set_meta(page, r'(<meta property="og:image" content=")[^"]*(")', image)
    page = set_meta(page, r'(<meta property="og:url" content=")[^"]*(")', url)
    page = set_meta(page, r'(<link rel="canonical" href=")[^"]*(")', url)
    # The home hero is not on this page, so it should not be fetched ahead of everything else.
    page = re.sub(r'<link rel="preload" as="image"[^>]*>\n?', "", page, count=1)
    fallback = f'<noscript><h1>{e(project["title"])}</h1><p>{e(meta)}</p><p>{e(project["short"])}</p><p><a href="/">Tammy Edri — portfolio</a></p></noscript>'
    return set_meta(page, r'(<main id="main-content"[^>]*>)()', "\n" + fallback)


def build():
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    data = load_data()
    outputs = {}
    for project in data["projects"]:
        image = og_image(project, data["photos"], outputs)
        outputs[f"work/{project['id']}/index.html"] = project_page(template, project, image).encode()
    missing = set_meta(template, r"(<title>)[^<]*(</title>)", "Page not found | Tammy Edri")
    missing = missing.replace('<base href="/" />', '<base href="/" />\n<meta name="robots" content="noindex" />', 1)
    outputs["404.html"] = missing.encode()
    urls = [f"{SITE}/"] + [f"{SITE}/work/{p['id']}/" for p in data["projects"]]
    sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    sitemap += "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n"
    outputs["sitemap.xml"] = sitemap.encode()
    return outputs


def main():
    outputs = build()
    if "--check" in sys.argv:
        stale = [p for p, body in outputs.items() if not p.endswith(".jpg") and (not (ROOT / p).exists() or (ROOT / p).read_bytes() != body)]
        if stale:
            raise SystemExit("Out of date, run python3 _tools/build_pages.py: " + ", ".join(stale))
        print("Generated pages are up to date.")
        return
    for path, body in outputs.items():
        target = ROOT / path
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(body)
    print(f"Wrote {len(outputs)} files.")


if __name__ == "__main__":
    main()
