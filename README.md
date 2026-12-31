# Ct.gov Design System Icon Library: searchable gallery (proof of concept)

A single web page that lets agency website administrators search the 1,228
official ct.gov icons by name or meaning, preview them, and download one SVG,
or collect several and download them together as one zip. It replaces
"download a zip of 100 icons and hope the one you need is inside".

Live demo: https://argiacomi.github.io/ct-icon-library-demo/

## Two versions of the same gallery

| | Self-contained page | Script for ct.gov |
| --- | --- | --- |
| File | `index.html` | `embed/ct-icon-library.js` |
| Where the icons come from | Built into the file by `build.py` | Read from ct.gov each time the page opens |
| When an icon changes | Run the build again | Nothing: replace the zip on ct.gov as now |
| Use it for | Demos; works offline, by double-click | The real Icon Library page |

Both are made from the same source (`src/template.html`), so they look and
behave the same. The script is the one meant for handover:
[embed/README.md](embed/README.md) explains how to install it and what it
expects. A stand-in for the ct.gov page, running the script, is at
https://argiacomi.github.io/ct-icon-library-demo/embed/

## Open it

Double-click `index.html`. That's all: the page is one self-contained file. It
needs no server, no internet connection and no installation, and it makes no
network requests: the icons, the Poppins font and the header logos are all
inside the file. (The "Download all (.zip)" links under each category heading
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
5. embeds the font and logo files from `src/assets/`;
6. writes `index.html`, and `build-report.txt` listing what it found;
7. writes the script for ct.gov, `embed/ct-icon-library.js`, with a stand-in
   page to try it on (`embed/index.html` and copies of the zips in
   `embed/zips/`).

It is safe to run as often as you like. Each run rebuilds the page from
scratch, so icons that were added to, changed in or removed from the official
zips are picked up automatically.

    python3 build.py --offline          # don't download; reuse cache/zips/
    python3 build.py --no-mock-chrome   # leave out the mock ct.gov header and footer

If a download fails, the build uses the cached copy of that zip and says so.

## Add a new icon

These steps are for the self-contained page. With the script on ct.gov there is
no rebuild: replacing the zip is enough (see [embed/README.md](embed/README.md)).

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
| `src/assets/fonts/`     | Poppins (weights 400 and 600) and its licence | No                       |
| `src/ctgov-frame/`      | The ct.gov header and footer, copied from the live page | No             |
| `src/assets/ctgov/`     | Logos, icons and flags used by the header and footer | No                |
| `tags.json`             | Search keywords for every icon             | Yes                         |
| `name-corrections.json` | Display-name fixes for misspelt file names | Yes                         |
| `build-report.txt`      | What the last build found                  | No                          |
| `embed/ct-icon-library.js` | The gallery as one script for ct.gov    | No, it is rebuilt each time |
| `embed/README.md`       | How to install and maintain that script    | Yes                         |
| `embed/index.html`, `embed/zips/` | A stand-in for the ct.gov page, to try the script on | No, rebuilt each time |
| `src/embed/`            | The parts only the script needs: reading zips or files in the browser, start-up | Yes, for changes to those |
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
one rule draw every icon in the same colour and weight.

Only a fixed list of drawing elements and attributes is kept, so scripts, event
handlers, `foreignObject`, links and external references cannot get into the
page. Anything dropped is listed in `build-report.txt`.

A downloaded file draws exactly what the
official file draws.

## Using the page

- **Search** matches icon names, keywords and category names. Press `/` to jump
  to the search box, and the Down arrow to move from the box into the results.
  On a page translated by Google's website translator (ct.gov's Language
  menu), it also matches words in the visitor's language; see
  [embed/README.md](embed/README.md).
- **Categories** filter the grid; during a search they show how many matches
  each category has.
- **Select an icon** to open its details: Download SVG, Add to collection, Copy
  SVG code, Copy link, and its keywords (select one to search for it). `Esc`
  closes the panel.
- **Collection**: the + button in the corner of each icon (or "Add to
  collection" in its details) gathers icons across as many searches as you
  like. The Collection button beside the search box shows how many you have
  and opens the list, where you can remove one, clear all (with undo), copy a
  link to the collection, or "Download all" as one zip of SVG files. If two collected icons
  have the same file name, the zip adds each one's category to its name. The
  collection is remembered in the browser between visits. "Clear", on the end
  of the Collection button, empties it without opening the list; the same
  button then reads "Undo" until you add another icon.
- **One style**: every icon is shown, downloaded and copied in the official
  style, CT Dark Blue with a 2 px stroke. There are no colour, stroke or size
  controls, on purpose, so icons stay consistent across agency sites. The
  files have no fixed size and scale to whatever size they are placed at.
- **Links**: the address bar always reflects the current search, category,
  open icon and collection (for example
  `index.html#q=mail&icon=communication/send-mail` or
  `index.html#c=communication/phone,time-maps/calendar&view=collection`), so
  one link can answer "which icon should I use?" for one icon or for five.
  Opening a link that lists a collection replaces your own; anything you had
  that is not in the link is set aside, and the collection view offers to add
  it back.

## Notes

- The header and footer are the live ct.gov page's own HTML and CSS, copied
  from the Icon Library page at a desktop width and saved in
  `src/ctgov-frame/`. Only the CSS rules those two pieces use were kept, and
  everything that made them work was taken out: link addresses, scripts, the
  search and translate widgets, and the hover and mobile styles. So they look
  like the live page but nothing in them can be clicked. (The stand-in page in
  `embed/` adds one working control on top, Language, so the gallery can be
  tried in another language; see [embed/README.md](embed/README.md).) Their images are the
  live site's files, saved in `src/assets/ctgov/`. Build with
  `--no-mock-chrome` to leave both out.
- The header and footer are a fixed desktop layout. On a narrow window they
  are cropped instead of turning into the mobile menu.
- The typeface is Poppins, as on ct.gov, which loads weights 400 and 600 from
  Google Fonts. The same two files (Latin subset) are in `src/assets/fonts/`
  and are embedded in the page. Poppins is open source under the SIL Open Font
  License 1.1; the licence text is in `src/assets/fonts/OFL.txt`.
