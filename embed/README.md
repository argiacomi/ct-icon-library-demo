# Putting the icon gallery on ct.gov

`ct-icon-library.js` turns the existing Icon Library page into the searchable
gallery. It is one script. When the page opens, it reads the icons from the
zip files the page already links to, so nothing has to be built or re-published
when an icon changes.

This has been tested against a saved copy of the live page with the site's own
stylesheet, not on ct.gov itself.

## Install it

1. Put `ct-icon-library.js` somewhere on portal.ct.gov.
2. Add one line to the Icon Library page, anywhere on the page:

       <script src="/path/to/ct-icon-library.js" defer></script>

That is the whole installation. The page's content stays as it is.

**When you replace the script with a newer one**, change its address too, for
example by adding a version: `ct-icon-library.js?v=2`. Browsers keep a copy of
a script for a while, and without a new address some visitors would go on
seeing the old gallery until their copy expires.

## What it does when the page opens

1. Finds every link to a `.zip` file inside the page's `<main>`. Each one is a
   category. The category's name comes from the heading of the card the link
   sits in.
2. Hides those cards and shows "Loading the icon library…" in their place.
3. Downloads the zips (2.4 MB in total today), unpacks them in the browser,
   and cleans each SVG so it is safe to show and draws in the official style.
4. Draws the gallery where the cards were.

If any step fails, it removes itself and shows the cards again, so the page is
never worse than it is today. That covers an old browser, a zip that won't
download, and a page with no zip links. The reason is written to the browser
console.

The gallery is drawn inside a shadow root. The site's CSS cannot change how it
looks and its CSS cannot affect the rest of the page.

## Day-to-day changes

Nobody edits the script for any of these.

| To do this | Do this |
| --- | --- |
| Add, change or remove an icon | Replace the category's zip and publish, as now |
| Add a category | Add a card with a heading and a zip link, as now |
| Rename a category | Change the card's heading (see the note below) |
| Check what the page made of the zips | Add `#check` to the page's address |

**Names of the 16 existing categories.** The script recognises them by their
zip file name and shows the corrected spelling ("Typography", not
"Tyopgraphy"), whatever the card says. A new category is shown exactly as its
card heading is written, minus a trailing "icons".

**The check view.** With `#check` on the address, the bottom of the page lists
any file that was left out and why, every icon with no keywords, and any
warnings. Use it after replacing a zip.

## Keywords

Search by meaning ("trash" finds the bin icons) needs keywords. The script
carries keywords for all 1,228 current icons.

A new icon is found by the words in its file name straight away. To give it
keywords, do one of these:

- **Without touching the script:** publish a JSON file on the site and name it
  on the script tag with `data-tags="/path/to/icon-keywords.json"`. Its
  entries add to, or replace, the built-in ones:

      {
        "Architecture, Art and Design": {
          "Parking Meter": ["parking", "pay", "street", "coins"]
        }
      }

  The first key is the category's name; the second is the icon's file name
  without `.svg`.

- **By rebuilding the script:** add the line to `tags.json` in the project,
  run `python3 build.py`, and replace `ct-icon-library.js` on the site.

## Switching to individual SVG files

If the icons are later published one file each instead of in zips, the same
script can read them. Change the script tag:

    <script src="/path/to/ct-icon-library.js" defer
            data-source="files"
            data-list="/path/to/icons.json"></script>

The site then has to provide the list, because a browser cannot ask a server
what files a folder holds. This is the format:

    {
      "categories": [
        {
          "name": "Architecture, Art and Design",
          "zip": "/-/media/.../art-and-design.zip",
          "icons": [
            "/-/media/.../art-and-design/crop-icon.svg",
            {
              "file": "/-/media/.../art-and-design/cube.svg",
              "name": "Cube",
              "tags": ["3d", "box", "block"]
            }
          ]
        }
      ]
    }

| Field | Needed? | Notes |
| --- | --- | --- |
| `categories[].name` | Yes | Shown as the category's heading |
| `categories[].icons` | Yes | Each entry is an address, or an object with `file` |
| `file` | Yes | The SVG's address. May be relative to the list's address |
| `name` | No | The icon's name. Without it, the name is worked out from the address: `crop-icon.svg` becomes "Crop Icon" |
| `tags` | No | Keywords, as a list or one comma-separated string. Without it, the built-in keywords are used |
| `categories[].zip` | No | The category's official zip. Without it, "Download all" makes a zip in the browser |

What changes for visitors:

- Only the list is downloaded when the page opens. Each icon's file is fetched
  as it comes near the screen, so the first load is small.
- Search works at once, because it runs on the names and keywords in the list.

Adding another kind of source later means adding one function to
`src/embed/sources.js`. The gallery itself does not change.

## Options

All are attributes on the script tag, and all are optional.

| Attribute | What it does | Default |
| --- | --- | --- |
| `data-source` | `zips` or `files` | `zips` |
| `data-list` | Address of the JSON list, for `files` | none |
| `data-tags` | Address of a keyword file | none |
| `data-mount` | CSS selector of an element to draw the gallery inside | Where the zip cards were |
| `data-scope` | CSS selector of the area to search for zip links | `main` |

## Try it here first

`index.html` in this folder stands in for the live page: a heading, one card
per category linking to a zip in `zips/`, and the script line. It needs a web
server, because browsers don't let a page read files when it is opened from
disk. From the project folder:

    python3 -m http.server

then open http://localhost:8000/embed/. Opened by double-click instead, it
shows the cards, which is the fallback working.

## Things to know

- **Same site only.** The script must be served from the same site as the zips
  (portal.ct.gov). Browsers block a page on one site from reading files on
  another unless the other site allows it, and ct.gov does not.
- **Browsers.** Reading zips needs Chrome or Edge 103, Firefox 113 or
  Safari 16.4, or newer. Older browsers get the cards. Reading individual
  files works in older browsers too.
- **Size.** The script is 232 KB, about 63 KB once the server compresses it.
- **One style.** Every icon is shown and downloaded in the official style,
  CT Dark Blue with a 2 px stroke. Visitors cannot change colour, stroke or
  size. If the official colour ever changes, edit `BRAND` and `--ic` in
  `src/template.html` and rebuild.
- **Links.** A search, an open icon and a collection are kept after the `#` in
  the page's address, so the page's own address and `?language=` are untouched.

## Changing the gallery

`ct-icon-library.js` is generated: don't edit it. It is put together by
`build.py` from these files, and running `python3 build.py` writes it again.

| File | What it holds |
| --- | --- |
| `src/template.html` | The gallery: its HTML, CSS and code. Shared with the self-contained demo page |
| `src/embed/boot.js` | Start-up: finding the cards, placing the gallery, falling back |
| `src/embed/sources.js` | Reading zips, reading individual files, names and keywords |
| `src/embed/normalise.js` | Cleaning one SVG. A line-for-line copy of the same step in `build.py`; change both together |
| `src/embed/embed.css` | The few styles needed only inside the ct.gov page |
| `src/embed/preview.html` | The stand-in page in this folder |
| `tags.json`, `name-corrections.json` | Keywords and name fixes, built into the script |
