# Ct.gov Design System Icon Library: searchable gallery (proof of concept)

A single web page that lets agency website administrators search the 1,228
official ct.gov icons by name or meaning, preview them, and download one SVG at
a time. It replaces "download a zip of 100 icons and hope the one you need is
inside".

Live demo: https://argiacomi.github.io/ct-icon-library-demo/

## Open it

Double-click `index.html`. That's all: the page is one self-contained file. It
needs no server, no internet connection and no installation, and it makes no
network requests. (The "Download all (.zip)" links under each category heading
point at the official zips on portal.ct.gov, so those need a connection when
clicked.)

Because it is one file, it can be hosted almost anywhere later: copy
`index.html` to any web server or file share.

## Rebuild it

    python3 build.py

Needs Python 3.8 or newer and nothing else (standard library only). The script:

1. downloads the 16 official category zips from portal.ct.gov into `cache/zips/`;
2. reads every SVG in them, skipping the `__MACOSX` folders, `.DS_Store` and
   preview images;
3. cleans each SVG so it is safe to place inline in a page (see "What the build
   does to each icon");
4. merges in the search keywords from `tags.json` and the name fixes from
   `name-corrections.json`;
5. writes `index.html`, and `build-report.txt` listing what it found.

It is safe to run as often as you like. Each run rebuilds the page from
scratch, so icons that were added to, changed in or removed from the official
zips are picked up automatically.

    python3 build.py --offline          # don't download; reuse cache/zips/
    python3 build.py --no-mock-chrome   # leave out the mock ct.gov header and footer

If a download fails, the build uses the cached copy of that zip and says so.

## Add a new icon

1.  Add the SVG to the right category zip on ct.gov, as the design team does now.
2.  Run `python3 build.py`. The icon now appears in the gallery and can be found
    by the words in its file name.
3.  The build prints a "no tags" line for the new icon (also listed in
    `build-report.txt`). Open `tags.json`, find the category, and add a line:

        "Parking Meter": ["parking", "pay", "street", "coins", "permit"],

    The key is the file name without `.svg`.

4.  Run `python3 build.py` again.

To try an icon before it is published, put the updated zip in `cache/zips/`
(same file name as the official one) and run `python3 build.py --offline`.

To add a whole new category, add one line to the `CATEGORIES` list at the top
of `build.py`.

## Files

| File                    | What it is                                 | Edit by hand?               |
| ----------------------- | ------------------------------------------ | --------------------------- |
| `index.html`            | The finished page                          | No, it is rebuilt each time |
| `build.py`              | The build script                           | Only to add a category      |
| `src/template.html`     | The page's HTML, CSS and JavaScript        | Yes, for design changes     |
| `tags.json`             | Search keywords for every icon             | Yes                         |
| `name-corrections.json` | Display-name fixes for misspelt file names | Yes                         |
| `build-report.txt`      | What the last build found                  | No                          |
| `cache/zips/`           | Downloaded official zips                   | No; safe to delete          |

### tags.json

One line per icon, grouped by category. Words already in the icon's name don't
need repeating. An icon with no entry is still searchable by its name, and the
build lists it as untagged. Entries that no longer match any icon (because a
file was renamed or removed) are listed in `build-report.txt` too.

### name-corrections.json

Some official file names are misspelt ("Bycicle", "Syncinng"). The gallery
shows the corrected name, searches match either spelling, and the download
keeps the official file name. Once a file is renamed at the source, delete its
entry here.

## What the build does to each icon

The official files are Adobe Illustrator exports. Each one has its own
`<style>` block defining classes called `.st0`, `.st1` and so on, and ids such
as `Layer_1`. Those names mean something different in every file, so putting
many of them in one page makes the styles collide and icons draw wrongly.

The build resolves each shape's class into plain attributes and discards the
style block, classes and ids. Every icon ends up in the same simple form:

    <svg viewBox="0 0 60 60" fill="none" stroke="#00214D" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round"> ...shapes... </svg>

A shape only carries an attribute of its own where it differs from that (a
filled shape, a square line end, an unusual stroke width). This is what lets
the colour, stroke and size controls restyle every icon at once.

Only a fixed list of drawing elements and attributes is kept, so scripts, event
handlers, `foreignObject`, links and external references cannot get into the
page. Anything dropped is listed in `build-report.txt`.

With the controls at their defaults, a downloaded file draws exactly what the
official file draws.

## Using the page

- **Search** matches icon names, keywords and category names. Press `/` to jump
  to the search box, and the Down arrow to move from the box into the results.
- **Categories** filter the grid; during a search they show how many matches
  each category has.
- **Select an icon** to open its details: Download SVG, Copy SVG code, Copy
  link, and its keywords (select one to search for it). `Esc` closes the panel.
- **Colour, Stroke and Size** change every preview and whatever is downloaded
  or copied. Colours are limited to the ct.gov palette. "Reset to official
  style" returns to CT Dark Blue, 2 px stroke.
- **Non-scaling stroke** (off by default) keeps lines the same thickness in
  screen pixels at any size, instead of thickening and thinning as the icon is
  scaled. The downloaded file carries `vector-effect="non-scaling-stroke"` on
  each shape.
- **Links**: the address bar always reflects the current search, category and
  open icon (for example `index.html#q=mail&icon=communication/send-mail`), so
  a link can be sent to answer "which icon should I use?".

## Notes

- The header and footer are a non-clickable mock-up of ct.gov, for the demo.
  Build with `--no-mock-chrome` to leave them out.
- The page uses the Poppins font if it is installed on the viewer's computer
  and otherwise falls back to a similar system font, because the page loads
  nothing from the network.
