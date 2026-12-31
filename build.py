#!/usr/bin/env python3
"""Build the CT.gov icon gallery into one self-contained index.html.

    python3 build.py            download the 16 official zips, then build
    python3 build.py --offline  build from the zips already in cache/zips/

Standard library only. Safe to re-run: every run rebuilds index.html from
scratch, so icons added to (or removed from) the official zips are picked up.

Inputs, all next to this file:
    src/template.html       the page (HTML, CSS and JavaScript)
    src/ctgov-frame/        the ct.gov header and footer: a snapshot of the
                            live page's own markup and the CSS it uses
    src/assets/             the Poppins font and the ct.gov logos and images,
                            embedded into the page as data: URIs
    tags.json               search keywords per icon, hand-editable
    name-corrections.json   display-name fixes for misspelt file names
    src/embed/              the parts that are only needed on ct.gov itself:
                            reading the zips in the browser, and start-up
Outputs:
    index.html              the finished page, self-contained
    build-report.txt        what the build found (untagged icons, name
                            corrections, non-standard icons, warnings)
    embed/ct-icon-library.js    the same gallery as one script for the real
                            Icon Library page on ct.gov: it reads the zips
                            (or individual SVG files) when the page loads, so
                            ct.gov needs no build. See embed/README.md.
    embed/index.html, embed/zips/   a stand-in for that page, to try it on
"""
import argparse
import base64
import datetime
import hashlib
import io
import json
import os
import re
import shutil
import sys
import textwrap
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
CACHE_DIR = os.path.join(HERE, "cache", "zips")
TEMPLATE = os.path.join(HERE, "src", "template.html")
ASSET_DIR = os.path.join(HERE, "src", "assets")
TAGS_FILE = os.path.join(HERE, "tags.json")
NAMES_FILE = os.path.join(HERE, "name-corrections.json")
OUT_HTML = os.path.join(HERE, "index.html")
OUT_REPORT = os.path.join(HERE, "build-report.txt")
EMBED_SRC = os.path.join(HERE, "src", "embed")
EMBED_DIR = os.path.join(HERE, "embed")

BASE_URL = ("https://portal.ct.gov/sitecore-center/-/media/sitecore-training/"
            "icons/icon-library/")
USER_AGENT = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
              "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36")

# One line per category, in the order the official page lists them:
# (short id used in links, display name, path of the official zip).
# The misspellings in the paths are how the files are really named on ct.gov.
CATEGORIES = [
    ("art-design", "Architecture, Art and Design",
     "art-and-design/art-and-design.zip"),
    ("food", "Cooking, Food and Beverage",
     "cooking-and-food/cooking-and-food.zip"),
    ("communication", "Correspondence and Digital Communication",
     "correspondance-and-communications/correspondance-and-communications.zip"),
    ("devices", "Smart Devices, Technology and Energy",
     "devices-and-technology/devices-technology-and-energy.zip"),
    ("health", "Health, Pharmaceutical and Medicine",
     "health-and-medicine/health-and-medicine.zip"),
    ("objects", "Household Objects, Hardware and Tools",
     "objects-and-tools/object-and-tools.zip"),
    ("network", "Network, Cloud Storage and Data Transfer",
     "network-and-data/network-storage-and-data.zip"),
    ("typography", "Typography, Editorial and Content",
     "typography-and-content/tyopgraphy-editorial-and-content.zip"),
    ("education", "Education, Chemistry and Science",
     "education-and-science/education-chemistry-and-science.zip"),
    ("commerce", "E-commerce, Shopping and Business",
     "e-commerce-and-shopping/ecommerce-shopping-and-business.zip"),
    ("transportation", "Air, Land and Sea Transportation",
     "transportation/air-land-and-sea-transportation.zip"),
    ("arrows", "Arrows, Chevrons and Buttons",
     "arrows-and-chevrons/arrows-chevrons-and-buttons.zip"),
    ("users", "Users, Profiles, Settings and Identification",
     "users-profiles-identification/users-profiles-settings-and-identification.zip"),
    ("interface", "Application Essentials and Interface",
     "application-essentials-and-interface/application-essentials-and-interface.zip"),
    ("brands", "Social Media, Web and Tech Brands",
     "social-media-and-tech-brands/social-media-web-and-tech-brands.zip"),
    ("time-maps", "Time, Road Signs, Maps and Locations",
     "time-road-signs-maps-and-locations/time-road-signs-maps-and-locations.zip"),
]

# The official look. Every icon is normalised to an <svg> root carrying these
# values, and each shape only states where it differs from them.
BRAND_COLOUR = "#00214D"
STD_VIEWBOX = "0 0 60 60"
ROOT = {"fill": "none", "stroke": "currentColor", "stroke-width": "2",
        "stroke-linecap": "round", "stroke-linejoin": "round"}

MAX_SVG_BYTES = 200 * 1024


# --------------------------------------------------------------------------
# Download
# --------------------------------------------------------------------------

def fetch_zip(path, offline):
    """Return (zip bytes, note). Refresh the cached copy unless offline."""
    cached = os.path.join(CACHE_DIR, os.path.basename(path))
    if not offline:
        try:
            req = urllib.request.Request(BASE_URL + path,
                                         headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = resp.read()
            if not zipfile.is_zipfile(io.BytesIO(data)):
                raise ValueError("the server did not return a zip file")
            os.makedirs(CACHE_DIR, exist_ok=True)
            tmp = cached + ".part"
            with open(tmp, "wb") as fh:
                fh.write(data)
            os.replace(tmp, cached)
            return data, "downloaded"
        except (urllib.error.URLError, OSError, ValueError) as exc:
            if not os.path.exists(cached):
                raise SystemExit("Could not download %s (%s) and there is no "
                                 "cached copy." % (path, exc))
            note = "DOWNLOAD FAILED (%s); used the cached copy" % exc
    else:
        if not os.path.exists(cached):
            raise SystemExit("--offline, but %s is missing. Run once without "
                             "--offline first." % cached)
        note = "cached copy (--offline)"
    with open(cached, "rb") as fh:
        return fh.read(), note


def svgs_in_zip(data):
    """Yield (file stem, svg bytes) for each real SVG in a zip.

    Skips the junk the official zips contain: the __MACOSX tree (whose
    "._Name.svg" entries are resource forks, not SVGs), .DS_Store and the
    preview images.
    """
    with zipfile.ZipFile(io.BytesIO(data)) as zf:
        for info in zf.infolist():
            if info.is_dir():
                continue
            parts = info.filename.replace("\\", "/").split("/")
            base = parts[-1]
            if "__MACOSX" in parts or base.startswith("."):
                continue
            if not base.lower().endswith(".svg"):
                continue
            if info.file_size > MAX_SVG_BYTES:
                yield base[:-4], None
                continue
            yield base[:-4], zf.read(info)


# --------------------------------------------------------------------------
# Normalise one SVG
# --------------------------------------------------------------------------
#
# The official files are Illustrator exports. Each carries its own <style>
# block defining .st0, .st1 ... and ids such as Layer_1. Those names mean
# something different in every file, so inlining many files in one page makes
# the styles collide. Normalising resolves each shape's class to explicit
# presentation attributes and throws the <style> block, classes and ids away.
#
# It is also an allow-list sanitiser: only the elements and attributes named
# below survive, so scripts, event handlers, foreignObject, links and external
# references cannot reach the page.

SVG_NS = "http://www.w3.org/2000/svg"
SHAPE_ATTRS = {
    "path": ("d",),
    "line": ("x1", "y1", "x2", "y2"),
    "rect": ("x", "y", "width", "height", "rx", "ry"),
    "circle": ("cx", "cy", "r"),
    "ellipse": ("cx", "cy", "rx", "ry"),
    "polygon": ("points",),
    "polyline": ("points",),
}
# Inherited paint properties, with SVG's initial values.
INITIAL = {
    "fill": "black", "stroke": "none", "stroke-width": "1",
    "stroke-linecap": "butt", "stroke-linejoin": "miter",
    "stroke-miterlimit": "4", "stroke-dasharray": "none",
    "stroke-dashoffset": "0", "fill-rule": "nonzero",
    "fill-opacity": "1", "stroke-opacity": "1",
}
IGNORED_PROPS = {"enable-background", "isolation", "mix-blend-mode"}
SILENT_ELEMENTS = {"title", "desc", "metadata", "defs", "style"}
DANGEROUS_ELEMENTS = {"script", "foreignObject", "iframe", "object", "embed",
                      "image", "use", "audio", "video", "animate", "set",
                      "animateTransform", "animateMotion", "handler", "listener"}
SILENT_ATTRS = {"id", "class", "style", "version", "x", "y", "space",
                "data-name", "viewBox", "width", "height", "xmlns",
                "preserveAspectRatio", "enable-background"}

NUM_RE = re.compile(r"^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$")
PATH_RE = re.compile(r"^[MmZzLlHhVvCcSsQqTtAa0-9eE\s,.+\-]+$")
POINTS_RE = re.compile(r"^[0-9eE\s,.+\-]+$")
TRANSFORM_RE = re.compile(r"^[A-Za-z0-9\s,.()+\-]+$")
RULE_RE = re.compile(r"([^{}]+)\{([^{}]*)\}")
WHITE = {"#fff", "#ffffff", "white", "rgb(255,255,255)"}
BRAND_ALIASES = {BRAND_COLOUR.lower()}


def local(name):
    return name.rsplit("}", 1)[-1]


def namespace(name):
    return name[1:].split("}", 1)[0] if name.startswith("{") else ""


def fmt_num(value):
    text = ("%.4f" % float(value)).rstrip("0").rstrip(".")
    return "0" if text in ("", "-0") else text


def clean_number(value):
    value = value.strip()
    if value.lower().endswith("px"):
        value = value[:-2].strip()
    return value if NUM_RE.match(value) else None


def parse_declarations(text):
    out = {}
    for part in text.split(";"):
        if ":" in part:
            key, val = part.split(":", 1)
            out[key.strip().lower()] = val.strip()
    return out


def parse_stylesheet(css, notes):
    """Return [(class name, {property: value})] in source order."""
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    rules = []
    for match in RULE_RE.finditer(css):
        decls = parse_declarations(match.group(2))
        for selector in match.group(1).split(","):
            selector = selector.strip()
            if re.match(r"^\.[A-Za-z_][\w-]*$", selector):
                rules.append((selector[1:], decls))
            elif selector:
                notes["warnings"].append("unsupported CSS selector %r ignored"
                                         % selector)
    return rules


def normalise_paint(value, notes):
    """Map a fill/stroke value to 'none', 'currentColor' or literal white."""
    val = re.sub(r"\s+", "", value.lower())
    if val in ("none", "transparent"):
        return "none"
    if val.startswith("url("):
        notes["warnings"].append("paint server %s not supported; drawn in the "
                                 "icon colour" % value)
        notes["external"] += 1
        return "currentColor"
    if val in WHITE:
        notes["warnings"].append("white paint kept as white (not recoloured)")
        return "#FFFFFF"
    if val not in BRAND_ALIASES and val != "currentcolor":
        notes["off_brand"].add(value.upper() if value.startswith("#") else value)
    return "currentColor"


def normalise_svg(raw):
    """Return (viewBox, inner markup, notes) or raise ValueError."""
    notes = {"warnings": [], "off_brand": set(), "scripts": 0, "handlers": 0,
             "external": 0, "fill": False, "stroke": False, "widths": set()}
    text = raw.decode("utf-8-sig", errors="replace")
    if "<!ENTITY" in text:
        raise ValueError("contains <!ENTITY> declarations")
    root = ET.fromstring(text)
    if local(root.tag) != "svg":
        raise ValueError("root element is <%s>, not <svg>" % local(root.tag))

    viewbox = None
    vb = re.split(r"[\s,]+", (root.get("viewBox") or "").strip())
    if len(vb) == 4 and all(NUM_RE.match(v) for v in vb):
        viewbox = " ".join(fmt_num(v) for v in vb)
    else:
        w = clean_number(root.get("width") or "")
        h = clean_number(root.get("height") or "")
        if w and h:
            viewbox = "0 0 %s %s" % (fmt_num(w), fmt_num(h))
    if not viewbox:
        raise ValueError("no usable viewBox")

    css = "".join(el.text or "" for el in root.iter() if local(el.tag) == "style")
    if re.search(r"@import|url\(\s*['\"]?(?!#)", css):
        notes["external"] += 1
    rules = parse_stylesheet(css, notes)

    def cascade(el, inherited):
        """Computed paint properties for el, plus its own opacity/display."""
        own = {}
        for name, value in el.attrib.items():
            key = local(name)
            if key in INITIAL or key in ("opacity", "display"):
                own[key] = value.strip()
        classes = (el.get("class") or "").split()
        for cls, decls in rules:
            if cls in classes:
                own.update(decls)
        own.update(parse_declarations(el.get("style") or ""))
        computed = dict(inherited)
        extra = {}
        for key, value in own.items():
            if key in ("fill", "stroke"):
                computed[key] = normalise_paint(value, notes)
            elif key in INITIAL:
                computed[key] = value
            elif key in ("opacity", "display"):
                extra[key] = value
            elif key not in IGNORED_PROPS:
                notes["warnings"].append("CSS property %r ignored" % key)
        return computed, extra

    def audit_attrs(el, allowed):
        for name in el.attrib:
            key = local(name)
            if key.lower().startswith("on"):
                notes["handlers"] += 1
            elif key == "href" or "xlink" in namespace(name):
                notes["external"] += 1
            elif (key not in allowed and key not in SILENT_ATTRS
                  and key not in INITIAL and key not in ("opacity", "display")
                  and key != "transform"
                  and namespace(name) in ("", SVG_NS,
                                          "http://www.w3.org/XML/1998/namespace")):
                notes["warnings"].append("attribute %r dropped" % key)

    def shared_attrs(el, extra):
        out = []
        transform = el.get("transform")
        if transform:
            transform = re.sub(r"\s+", " ", transform.strip())
            if TRANSFORM_RE.match(transform):
                out.append('transform="%s"' % transform)
            else:
                notes["warnings"].append("unsafe transform dropped")
        opacity = clean_number(extra.get("opacity", ""))
        if opacity is not None and float(opacity) < 1:
            out.append('opacity="%s"' % fmt_num(opacity))
        return out

    def emit(el, inherited):
        tag = local(el.tag)
        ns = namespace(el.tag)
        if ns not in ("", SVG_NS):
            return ""                       # editor metadata (Illustrator etc.)
        if tag in SILENT_ELEMENTS:
            return ""
        if tag in DANGEROUS_ELEMENTS:
            if tag == "script":
                notes["scripts"] += 1
            else:
                notes["external"] += 1
            notes["warnings"].append("<%s> removed" % tag)
            return ""
        computed, extra = cascade(el, inherited)
        if extra.get("display", "").lower() == "none":
            return ""
        if tag in ("g", "svg", "a"):
            audit_attrs(el, ())
            if tag == "a":                  # keep the drawing, drop the link
                notes["warnings"].append("link removed; its contents were kept")
            inner = "".join(emit(child, computed) for child in el)
            if not inner:
                return ""
            attrs = shared_attrs(el, extra) if tag != "svg" else []
            return "<g %s>%s</g>" % (" ".join(attrs), inner) if attrs else inner
        if tag not in SHAPE_ATTRS:
            notes["warnings"].append("<%s> not supported; removed" % tag)
            return ""

        audit_attrs(el, SHAPE_ATTRS[tag])
        attrs = []
        for name in SHAPE_ATTRS[tag]:
            value = el.get(name)
            if value is None:
                continue
            if name == "d":
                value = re.sub(r"\s+", " ", value.strip())
                ok = bool(PATH_RE.match(value))
            elif name == "points":
                value = re.sub(r"\s+", " ", value.strip())
                ok = bool(POINTS_RE.match(value))
            else:
                value = clean_number(value)
                ok = value is not None
            if not ok:
                notes["warnings"].append("<%s> has an invalid %s; shape removed"
                                         % (tag, name))
                return ""
            attrs.append('%s="%s"' % (name, value))

        fill, stroke = computed["fill"], computed["stroke"]
        if fill == "none" and stroke == "none":
            notes["warnings"].append("<%s> has no fill and no stroke; removed"
                                     % tag)
            return ""
        if fill != "none":
            notes["fill"] = True
            attrs.append('fill="%s"' % fill)
            if computed["fill-rule"] == "evenodd":
                attrs.append('fill-rule="evenodd"')
            opacity = clean_number(computed["fill-opacity"])
            if opacity is not None and float(opacity) < 1:
                attrs.append('fill-opacity="%s"' % fmt_num(opacity))
        if stroke == "none":
            attrs.append('stroke="none"')
        else:
            notes["stroke"] = True
            if stroke != ROOT["stroke"]:
                attrs.append('stroke="%s"' % stroke)
            width = clean_number(computed["stroke-width"]) or "1"
            width = fmt_num(width)
            notes["widths"].add(width)
            if width != ROOT["stroke-width"]:
                attrs.append('stroke-width="%s"' % width)
            cap = computed["stroke-linecap"].lower()
            if cap in ("butt", "square"):
                attrs.append('stroke-linecap="%s"' % cap)
            join = computed["stroke-linejoin"].lower()
            if join in ("miter", "bevel"):
                attrs.append('stroke-linejoin="%s"' % join)
            if join == "miter":
                limit = clean_number(computed["stroke-miterlimit"])
                if limit is not None and fmt_num(limit) != INITIAL["stroke-miterlimit"]:
                    attrs.append('stroke-miterlimit="%s"' % fmt_num(limit))
            dash = computed["stroke-dasharray"].strip()
            if dash.lower() != "none" and POINTS_RE.match(dash):
                attrs.append('stroke-dasharray="%s"' % re.sub(r"\s+", " ", dash))
                offset = clean_number(computed["stroke-dashoffset"])
                if offset is not None and float(offset) != 0:
                    attrs.append('stroke-dashoffset="%s"' % fmt_num(offset))
            opacity = clean_number(computed["stroke-opacity"])
            if opacity is not None and float(opacity) < 1:
                attrs.append('stroke-opacity="%s"' % fmt_num(opacity))
        attrs.extend(shared_attrs(el, extra))
        return "<%s %s/>" % (tag, " ".join(attrs))

    inner = emit(root, dict(INITIAL))
    if not inner:
        raise ValueError("no drawable shapes")
    return viewbox, inner, notes


# --------------------------------------------------------------------------
# Names, slugs, tags
# --------------------------------------------------------------------------

ASSET_RE = re.compile(r"__ASSET:([A-Za-z0-9_][A-Za-z0-9_./-]*)__")
ASSET_TYPES = {".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png",
               ".jpg": "image/jpeg"}
INCLUDE_RE = re.compile(r"<!--INCLUDE:([A-Za-z0-9_][A-Za-z0-9_./-]*)-->")


def embed_assets(page):
    """Replace each __ASSET:path__ marker with that file from src/assets/ as a
    data: URI, so the page carries its own fonts and logos and never asks a
    server for them."""
    used = []

    def data_uri(match):
        rel = match.group(1)
        ext = os.path.splitext(rel)[1].lower()
        if ".." in rel.split("/") or ext not in ASSET_TYPES:
            raise SystemExit("src/template.html: can't embed %r" % rel)
        path = os.path.join(ASSET_DIR, *rel.split("/"))
        try:
            with open(path, "rb") as fh:
                data = fh.read()
        except OSError as exc:
            raise SystemExit("src/template.html asks for src/assets/%s: %s" % (rel, exc))
        if rel not in used:
            used.append(rel)
        return "data:%s;base64,%s" % (ASSET_TYPES[ext],
                                      base64.b64encode(data).decode("ascii"))

    return ASSET_RE.sub(data_uri, page), used


def load_json(path, default):
    if not os.path.exists(path):
        return default
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def display_name(stem, fixes):
    """Apply name-corrections.json to a file name. Returns the display name."""
    name = re.sub(r"\s+", " ", stem).strip()
    if name in fixes.get("names", {}):
        return fixes["names"][name]
    words = fixes.get("words", {})
    return " ".join(words.get(word, word) for word in name.split(" "))


def slugify(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-") or "icon"


def natural_key(text):
    return [int(part) if part.isdigit() else part
            for part in re.split(r"(\d+)", text.lower())]


def clean_tags(tags):
    seen, out = set(), []
    for tag in tags if isinstance(tags, list) else []:
        tag = re.sub(r"[|\s]+", " ", str(tag)).strip().lower()
        if tag and tag not in seen:
            seen.add(tag)
            out.append(tag)
    return out


# --------------------------------------------------------------------------
# The script for ct.gov (embed/)
# --------------------------------------------------------------------------
#
# The same gallery, packaged as one JavaScript file that the real Icon Library
# page loads. Nothing about the icons is built in: the script reads them from
# ct.gov when the page opens. What is built in is the gallery itself (its CSS,
# HTML and code, taken from src/template.html so there is only one copy to
# maintain), the search keywords and the name corrections.

def between(text, start, end, what):
    try:
        return text.split(start, 1)[1].split(end, 1)[0]
    except IndexError:
        raise SystemExit("src/template.html has no %s ... %s block (%s)"
                         % (start, end, what))


def js_literal(value):
    """A value as JavaScript source, safe even if the script is pasted inline."""
    text = json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    return (text.replace("</", "<\\/").replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029"))


def read_embed(name):
    with open(os.path.join(EMBED_SRC, name), encoding="utf-8") as fh:
        return fh.read()


def write_file(path, text):
    tmp = path + ".part"
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)
    os.replace(tmp, path)


def build_embed(template, tags_by_cat, fixes, include):
    os.makedirs(os.path.join(EMBED_DIR, "zips"), exist_ok=True)

    # The gallery's CSS. ct.gov already loads Poppins, so the embedded font
    # files stay behind; so do the comments.
    css = between(template, "<style>", "</style>", "the page's CSS")
    css = re.sub(r"@font-face\s*\{.*?\}", "", css, flags=re.S)
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = read_embed("embed.css") + "\n" + textwrap.dedent(css)
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\n\s*\n+", "\n", css).strip() + "\n"
    if "__ASSET:" in css:
        raise SystemExit("the gallery's CSS still needs an embedded file; "
                         "the ct.gov script can't carry one")

    # The gallery's HTML, without the parts that only the stand-alone page
    # needs (its own heading, the mock header) and without a second <main>.
    html = between(template, "<!--GALLERY:START-->", "<!--GALLERY:END-->",
                   "the gallery's HTML")
    html = re.sub(r"<!--(MOCK|STANDALONE):START-->.*?<!--\1:END-->", "", html, flags=re.S)
    html = html.replace("<main", "<div").replace("</main>", "</div>")
    html = html.replace("__ICON_COUNT__", "")
    html = re.sub(r"\n\s*\n+", "\n", textwrap.dedent(html)).strip() + "\n"

    gallery = textwrap.dedent(between(template, "/*GALLERY-JS:START*/",
                                      "/*GALLERY-JS:END*/", "the gallery's code"))

    known = [{"id": cat_id, "name": name, "zip": os.path.basename(path)}
             for cat_id, name, path in CATEGORIES]
    ids = {name: cat_id for cat_id, name, _ in CATEGORIES}
    tags = {}
    for cat_name, entries in tags_by_cat.items():
        tags[ids.get(cat_name, slugify(cat_name))] = {
            key: "|".join(clean_tags(value)) for key, value in entries.items()}
    sources = read_embed("sources.js")
    for marker, value in (("/*__KNOWN__*/ []", known), ("/*__TAGS__*/ {}", tags),
                          ("/*__FIXES__*/ {}", {"names": fixes.get("names", {}),
                                                "words": fixes.get("words", {})})):
        if marker not in sources:
            raise SystemExit("src/embed/sources.js has no %s marker" % marker)
        sources = sources.replace(marker, js_literal(value))

    script = "\n".join([
        "/*! CT.gov Design System icon library gallery.",
        "    Built by build.py from src/template.html and src/embed/. Don't edit",
        "    this file: change those and run `python3 build.py`.",
        "    How to install it and what it expects of the page: embed/README.md */",
        "(function () {",
        "'use strict';",
        "",
        "var CSS = %s;" % js_literal(css),
        "var HTML = %s;" % js_literal(html),
        "",
        read_embed("normalise.js"),
        sources,
        "// " + "-" * 74,
        "// The gallery itself (from src/template.html)",
        "// " + "-" * 74,
        gallery.strip(),
        "",
        read_embed("boot.js"),
        "})();",
        "",
    ])
    out_js = os.path.join(EMBED_DIR, "ct-icon-library.js")
    write_file(out_js, script)

    # A stand-in for the Icon Library page as it is on ct.gov today: one card
    # per category linking to its zip, plus the one <script> line.
    cards = []
    for cat_id, name, path in CATEGORIES:
        base = os.path.basename(path)
        src = os.path.join(CACHE_DIR, base)
        dst = os.path.join(EMBED_DIR, "zips", base)
        if os.path.exists(src):
            shutil.copyfile(src, dst)
        cards.append(
            '<div class="col"><div class="cg-c-fcard">'
            '<h3 class="cg-c-fcard__title">%s icons</h3>'
            '<a href="zips/%s">Download this library (ZIP)</a>'
            '</div></div>' % (name.replace("&", "&amp;"), base))
    page = read_embed("preview.html")
    page = page.replace("<!--CARDS-->", "\n                    ".join(cards))
    # Browsers keep a script for a while. A version in its address, which
    # changes whenever the script does, makes them fetch the new one at once.
    tag = 'src="ct-icon-library.js"'
    if tag not in page:
        raise SystemExit("src/embed/preview.html has no %s" % tag)
    version = hashlib.sha256(script.encode("utf-8")).hexdigest()[:8]
    page = page.replace(tag, 'src="ct-icon-library.js?v=%s"' % version)
    page = INCLUDE_RE.sub(include, page)
    page, _ = embed_assets(page)
    write_file(os.path.join(EMBED_DIR, "index.html"), page)
    return os.path.getsize(out_js)


# --------------------------------------------------------------------------
# Build
# --------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--offline", action="store_true",
                        help="don't download; build from cache/zips/")
    parser.add_argument("--no-mock-chrome", action="store_true",
                        help="leave out the mock ct.gov header and footer "
                             "(and the ct.gov logos that go with them)")
    args = parser.parse_args()

    fixes = load_json(NAMES_FILE, {})
    tags_by_cat = load_json(TAGS_FILE, {})
    tags_by_cat = {k: v for k, v in tags_by_cat.items() if isinstance(v, dict)}

    report = []          # lines for build-report.txt
    categories = []      # for the page
    icons = []           # for the page
    untagged, corrections, skipped, warnings = [], [], [], []
    non_standard, off_brand, odd_viewbox, near_two = [], [], [], []
    stripped = {"scripts": 0, "handlers": 0, "external": 0}
    used_tag_keys = set()
    kinds = {"stroke": 0, "mixed": 0, "fill": 0}

    print("Fetching and reading the official zips")
    for cat_index, (cat_id, cat_name, path) in enumerate(CATEGORIES):
        data, note = fetch_zip(path, args.offline)
        cat_tags = tags_by_cat.get(cat_name, {})
        entries, seen_slugs = [], set()
        for stem, raw in sorted(svgs_in_zip(data), key=lambda kv: kv[0]):
            label = "%s / %s.svg" % (cat_name, stem)
            if raw is None:
                skipped.append("%s: larger than %d KB" % (label, MAX_SVG_BYTES // 1024))
                continue
            try:
                viewbox, inner, notes = normalise_svg(raw)
            except (ValueError, ET.ParseError) as exc:
                skipped.append("%s: %s" % (label, exc))
                continue

            file_name = stem                      # exactly as in the zip
            key = re.sub(r"\s+", " ", stem).strip()
            name = display_name(stem, fixes)
            if name != stem:
                corrections.append((cat_name, stem, name))
            slug = slugify(name)
            if slug in seen_slugs:
                n = 2
                while "%s-%d" % (slug, n) in seen_slugs:
                    n += 1
                slug = "%s-%d" % (slug, n)
                warnings.append("%s: another icon in this category has the same "
                                "name; linked as %s" % (label, slug))
            seen_slugs.add(slug)

            if key in cat_tags:
                tags = clean_tags(cat_tags[key])
                used_tag_keys.add((cat_name, key))
            else:
                tags = []
            if not tags:
                untagged.append(label)

            for kind in stripped:
                stripped[kind] += notes[kind]
            for msg in notes["warnings"]:
                warnings.append("%s: %s" % (label, msg))
            if notes["off_brand"]:
                off_brand.append("%s: %s" % (label, ", ".join(sorted(notes["off_brand"]))))
            if viewbox != STD_VIEWBOX:
                odd_viewbox.append("%s: viewBox %s" % (label, viewbox))
            kind = ("mixed" if notes["fill"] and notes["stroke"]
                    else "fill" if notes["fill"] else "stroke")
            kinds[kind] += 1
            odd_widths = sorted(w for w in notes["widths"]
                                if abs(float(w) - 2) > 0.05)
            noise = sorted(w for w in notes["widths"]
                           if w != "2" and abs(float(w) - 2) <= 0.05)
            if noise:
                near_two.append("%s: %s" % (label, ", ".join(noise)))
            if kind != "stroke" or odd_widths:
                bits = []
                if kind == "mixed":
                    bits.append("has filled shapes")
                if kind == "fill":
                    bits.append("filled shapes only, no strokes")
                if odd_widths:
                    bits.append("stroke width " + ", ".join(odd_widths))
                non_standard.append("%s: %s" % (label, "; ".join(bits)))

            record = [cat_index, slug, name,
                      file_name.strip() if file_name.strip() != name else "",
                      "|".join(tags), inner]
            if viewbox != STD_VIEWBOX:
                record.append(viewbox)
            entries.append(record)

        entries.sort(key=lambda rec: natural_key(rec[2]))
        icons.extend(entries)
        categories.append({"id": cat_id, "name": cat_name,
                           "zip": BASE_URL + path, "count": len(entries)})
        print("  %4d  %-46s %s" % (len(entries), cat_name, note))
        report.append("%4d  %s  [%s]" % (len(entries), cat_name, note))

    stale = sorted("%s / %s" % (cat, key)
                   for cat, entries in tags_by_cat.items()
                   for key in entries if (cat, key) not in used_tag_keys)

    # ---- write index.html ------------------------------------------------
    with open(TEMPLATE, encoding="utf-8") as fh:
        page = fh.read()
    template = page
    if args.no_mock_chrome:
        page = re.sub(r"<!--MOCK:START-->.*?<!--MOCK:END-->", "", page, flags=re.S)
    payload = json.dumps({"built": datetime.date.today().isoformat(),
                          "viewBox": STD_VIEWBOX, "brand": BRAND_COLOUR,
                          "categories": categories, "icons": icons},
                         ensure_ascii=False, separators=(",", ":"))
    # Safe to sit inside a <script> element.
    payload = (payload.replace("</", "<\\/").replace("<!--", "\\u003c!--")
               .replace("\u2028", "\\u2028").replace("\u2029", "\\u2029"))
    if "/*__ICON_DATA__*/" not in page:
        raise SystemExit("src/template.html has no /*__ICON_DATA__*/ marker")
    page = page.replace("/*__ICON_DATA__*/", payload)
    page = page.replace("__ICON_COUNT__", "{:,}".format(len(icons)))

    def include(match):
        # A snapshot file from src/, such as the ct.gov header.
        rel = match.group(1)
        if ".." in rel.split("/"):
            raise SystemExit("src/template.html: can't include %r" % rel)
        with open(os.path.join(HERE, "src", *rel.split("/")), encoding="utf-8") as fh:
            return fh.read().strip()

    page = INCLUDE_RE.sub(include, page)
    page, embedded = embed_assets(page)
    write_file(OUT_HTML, page)
    embed_size = build_embed(template, tags_by_cat, fixes, include)

    # ---- report ----------------------------------------------------------
    def section(title, lines, empty="None."):
        report.append("")
        report.append("%s (%d)" % (title, len(lines)))
        report.append("-" * len(report[-1]))
        report.extend(lines if lines else [empty])

    report.insert(0, "CT.gov icon gallery build report, %s"
                  % datetime.datetime.now().strftime("%Y-%m-%d %H:%M"))
    report.insert(1, "")
    report.insert(2, "Icons per category")
    report.insert(3, "------------------")
    report.append("%4d  TOTAL" % len(icons))
    report.append("")
    report.append("Drawing style: %d stroke-only, %d stroke and fill, %d fill-only."
                  % (kinds["stroke"], kinds["mixed"], kinds["fill"]))
    report.append("Removed while sanitising: %d script elements, %d event "
                  "handlers, %d external references."
                  % (stripped["scripts"], stripped["handlers"], stripped["external"]))
    section("Icons with no tags in tags.json (searchable by name only)", untagged)
    section("Entries in tags.json that match no icon (renamed or removed?)", stale)
    section("Display names that differ from the file name",
            ["%s: %r -> %r" % c for c in corrections])
    section("Icons that are not plain 2px strokes", non_standard)
    section("Icons whose stroke width is nearly but not exactly 2 (kept as is)",
            near_two)
    section("Icons using a colour other than %s (drawn in the icon colour)"
            % BRAND_COLOUR, off_brand)
    section("Icons with a viewBox other than %s" % STD_VIEWBOX, odd_viewbox)
    section("Files left out", skipped)
    section("Warnings", warnings)
    with open(OUT_REPORT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(report) + "\n")

    print("\nWrote index.html: %d icons in %d categories, %.0f KB"
          % (len(icons), len(categories), os.path.getsize(OUT_HTML) / 1024))
    print("Wrote embed/ct-icon-library.js (%.0f KB), the script for ct.gov, and "
          "embed/index.html to try it on" % (embed_size / 1024))
    print("Untagged icons: %d   name corrections: %d   left out: %d   warnings: %d"
          % (len(untagged), len(corrections), len(skipped), len(warnings)))
    if untagged:
        for line in untagged[:15]:
            print("  no tags: " + line)
        if len(untagged) > 15:
            print("  ... and %d more (full list in build-report.txt)"
                  % (len(untagged) - 15))
    if skipped:
        for line in skipped:
            print("  LEFT OUT: " + line)
    print("Details: build-report.txt")
    return 0


if __name__ == "__main__":
    sys.exit(main())
