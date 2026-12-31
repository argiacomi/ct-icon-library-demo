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

The header and footer on that page are a picture of ct.gov's and do nothing,
with one exception: **Language** works. It offers the same 18 languages as
ct.gov and hands the page to Google's translator, as ct.gov's menu does, so
the gallery and its search can be tried in another language. That menu belongs
to the stand-in page (`src/embed/preview.html`), not to the script. It is the
only thing on the page that contacts another site, and only once a language
is chosen.

## What it needs from Sitecore

Nothing is installed in Sitecore: no module, no rendering, no template change
and no server code. The script runs in the visitor's browser. It needs two
things from whoever runs the site.

1. **A home for one JavaScript file, served as JavaScript.** portal.ct.gov
   sends `X-Content-Type-Options: nosniff`, so a browser refuses a script that
   arrives with any content type other than JavaScript. The site's own scripts
   under `/assets/agencyscaffolding/js/` come back as
   `application/x-javascript`, which works, so beside them is the safe place.
   If the file goes in the Media Library instead, open its address and check
   the content type it comes back with before relying on it.
2. **A way to put one script tag on one page.** A rich text field may strip
   script tags, so this probably needs an HTML or script field on that page.
   Put it on the Icon Library page only: on any page it is added to, the
   script turns the zip links inside `<main>` into a gallery.

The optional JSON files (keywords, the list of files) can be Media Library
items. The script reads them as JSON whatever content type they are served
with. They must be on portal.ct.gov, like the zips.

What the script does and does not do, for a security or platform review:

- **Requests.** It fetches the zip files the page links to (or the JSON list
  and SVG files), all from portal.ct.gov. It makes no request to any other
  site and loads no other script, font or stylesheet.
- **Storage.** No cookies. One `localStorage` item,
  `ct-icon-library.collection.v1`, holds the ids of the icons a visitor has
  collected. If the browser refuses storage, the collection lasts until the
  page is closed.
- **Experience Editor.** The script does not run when the page is open for
  editing, so the cards stay editable in place. It recognises editing by
  `sc_mode=edit` in the address, the `on-page-editor` class on `<body>`, or
  `Sitecore.PageModes.PageEditor`. This was checked with the address only, not
  in a real Experience Editor. Preview and the published page show the
  gallery.
- **Content Security Policy.** The page sends none today. If one is added, it
  must allow the script's address and let the page fetch from its own site.
- **Caching.** The site lets browsers keep a zip for 30 minutes, so a returning
  visitor sees a replaced zip within half an hour.
- **Language menu.** The site's translator (Google's website translator) does
  translate the gallery: tested on the stand-in page, where names, headings
  and buttons were translated and everything still worked. Search then works
  in the chosen language too (see "Search in other languages" below).
  Downloaded files keep their English names.
- **Removing it.** Delete the script tag. The page is then exactly what it is
  today.

**A first try on a test site**, in order:

1. Upload `ct-icon-library.js` and open its address in a browser. Check the
   response's content type is a JavaScript one.
2. Add the script tag to a copy of the Icon Library page and open the page.
   The cards should be replaced by the gallery within a second or two.
3. If the cards stay, open the browser console. The script says why in one
   line starting `[ct-icon-library]`.
4. Add `#check` to the address. It should list no files left out.
5. Open the page in the Experience Editor. The cards should be there to edit.
6. Choose Spanish in the site's Language menu, wait a few seconds, and search
   for "basura". It should find the bin icons.

## Search in other languages

When a visitor picks a language in the site's Language menu, search matches
words in that language as well as in English: in Spanish, "basura" finds the
bin icons and "telefono" (with or without the accent) finds the phones.

It needs no translation service, no key and no set-up. The translator only
translates text that is in the page, so while the page is translated the
gallery adds its names and keywords to the page, out of sight, and the
translator translates them along with everything else. Search reads the
result. The words a visitor types never leave their browser.

Tested on the stand-in page with Google's translator in Spanish, French,
Chinese and Arabic. It has not been tried on ct.gov itself.

- **It takes a few seconds.** The translated words arrive four or five seconds
  after the language is chosen. Until then search is English-only.
- **It is as good as the translation.** Each keyword is translated on its own,
  word for word. Common words work well. A visitor's word for something may
  differ from the translator's ("poubelle" found nothing in French, because
  the translator chose another word for "trash"), and languages that attach
  "the" to the noun, such as Arabic, find fewer matches.
- **It depends on how Google's translator behaves today.** It translates text
  that is inside the window even when it is invisible, one element at a time.
  Google does not document that. If it changes, nothing breaks: search goes
  back to English-only.
- **More is sent to Google.** The translator sends the text it translates to
  Google, as it does for the rest of the page. The word list adds about 42 KB
  of icon names and keywords, once per visit in another language.
- **English visitors are unaffected.** The list is only added while the page is
  translated, and English searches give the same results as before.

If a guaranteed result matters more than no set-up, the alternative is to send
what the visitor types to a translation service (Google Cloud Translation, for
example) and search for the English it returns. That needs an account, a key
and a decision about sending visitors' searches to a third party.

## Accessibility

The target is WCAG 2.1 level AA, plus the level AA checks added in WCAG 2.2.
The gallery has been tested against it in Chrome, on the stand-in page in this
folder. It has not had an audit by a person using a screen reader, and should
have one before it goes live.

What was tested, and passed:

| Area | What was checked |
| --- | --- |
| Automated rules | axe-core 4.10: no violations in the gallery, search results, an empty search, the details panel and the collection |
| Keyboard | Every control is reached with Tab and worked with Enter or Space. Arrow keys move between icons, `/` goes to search, Esc closes a panel and returns focus to where it was |
| Focus | Every control shows a focus ring (3 px, 5.2:1 against white). A focused control is never hidden under the toolbar that stays at the top, going forwards or backwards |
| Names and roles | Read from the browser's accessibility tree: the search field, each icon button ("Crop Icon"), each add button ("Add Crop Icon to collection"), the Collection button with its count and open or closed state, the category list as navigation, each category as a named region with a level 2 heading, and each panel as a named dialog. The drawings are hidden from screen readers, since the name is on the button |
| Announcements | The number of search results, an icon added or removed, and a copy are announced without moving focus |
| Zoom | At 200% and 400% (a window 320 px wide) nothing scrolls sideways and the panels fit. Download can be reached in the details panel at 400% |
| Text spacing | With line, letter and word spacing raised to the WCAG 1.4.12 values, no text is cut off. Icon names wrap onto more lines |
| Contrast | Text passes axe's check. Icons are 15.9:1 against white, button outlines 5.7:1 |
| Target size | Every button, link and field is at least 24 by 24 px |
| Contrast themes | With forced colours on (Windows contrast themes, emulated in Chrome), icons are drawn in the theme's text colour and a collected icon is still marked |
| Motion | The panel's slide-in is turned off for visitors who ask for reduced motion |

What has not been tested:

- A real screen reader: JAWS, NVDA, VoiceOver or TalkBack.
- Safari and Firefox. All of the above was in Chrome.
- A real touch device, and a real Windows contrast theme.
- The gallery inside the live ct.gov page. It relies on that page for the page
  title, the language, the `<h1>` and the skip link.

## Things to know

- **Same site only.** The script must be served from the same site as the zips
  (portal.ct.gov). Browsers block a page on one site from reading files on
  another unless the other site allows it, and ct.gov does not.
- **Browsers.** Reading zips needs Chrome or Edge 103, Firefox 113 or
  Safari 16.4, or newer. Older browsers get the cards. Reading individual
  files works in older browsers too.
- **Size.** The script is 237 KB, about 65 KB once the server compresses it.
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
