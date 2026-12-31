// --------------------------------------------------------------------------
// Sources: where the gallery gets its icons
// --------------------------------------------------------------------------
//
// A source returns a promise for the gallery's data:
//
//   { viewBox, categories: [{ id, name, zip, count }], icons: [record, ...],
//     from: 'a few words for the footnote', report: { skipped, warnings, untagged },
//     load: function (url) -> promise of { svg, viewBox }      (only if lazy) }
//
// Two are built in. To add another, write a function that returns the same
// thing and add it to SOURCES; nothing in the gallery itself needs to change.
//
//   zips    The zip links already on the Icon Library page. Each zip is
//           downloaded and unpacked in the browser. This is the default,
//           because it needs nothing new from ct.gov.
//   files   Individual .svg files, named in a JSON list. Only the list is
//           fetched up front; each icon's file is fetched as it nears the
//           screen. Use this once the icons are published one file at a time.

// Filled in by build.py:
var KNOWN = /*__KNOWN__*/ []; // the categories we have ids and display names for: [{ id, name, zip }]
var TAGS = /*__TAGS__*/ {}; // search keywords from tags.json: { category id: { file name: "tag|tag" } }
var FIXES = /*__FIXES__*/ {}; // name-corrections.json

// ---------- Names, slugs, tags (the same rules as build.py) ----------

function displayName(stem) {
    var name = stem.replace(/\s+/g, ' ').trim(),
        names = FIXES.names || {},
        words = FIXES.words || {};
    if (has(names, name)) return names[name];
    return name
        .split(' ')
        .map(function (word) {
            return has(words, word) ? words[word] : word;
        })
        .join(' ');
}
function slugify(text) {
    return (
        String(text)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') || 'icon'
    );
}
// "Arrow 2" before "Arrow 10".
function naturalCompare(a, b) {
    var x = a.toLowerCase().split(/(\d+)/),
        y = b.toLowerCase().split(/(\d+)/),
        n,
        p,
        q;
    for (n = 0; n < x.length && n < y.length; n++) {
        p = n % 2 ? +x[n] : x[n];
        q = n % 2 ? +y[n] : y[n];
        if (p !== q) return p < q ? -1 : 1;
    }
    return x.length - y.length;
}
function cleanTags(tags) {
    var seen = Object.create(null),
        out = [];
    if (typeof tags === 'string') tags = tags.split(/[,|]/);
    (Array.isArray(tags) ? tags : []).forEach(function (tag) {
        tag = String(tag)
            .replace(/[|\s]+/g, ' ')
            .trim()
            .toLowerCase();
        if (tag && !seen[tag]) {
            seen[tag] = true;
            out.push(tag);
        }
    });
    return out;
}
function newReport() {
    return { skipped: [], warnings: [], untagged: [] };
}

// Turn one category's files into the gallery's records, sorted for display.
// files: [{ stem, text }] when the contents are in hand (text null: too big),
// or [{ stem, url, tags }] when each file is fetched later.
function recordsFor(catIndex, cat, files, report) {
    var shipped = TAGS[cat.id] || {},
        extra = cat.tags || {},
        seen = Object.create(null),
        records = [];
    files.sort(function (a, b) {
        return a.stem < b.stem ? -1 : a.stem > b.stem ? 1 : 0;
    });
    files.forEach(function (f) {
        var label = cat.name + ' / ' + f.stem + '.svg',
            got = null,
            n = 2;
        if (f.text === null) {
            report.skipped.push(label + ': larger than ' + MAX_SVG_BYTES / 1024 + ' KB');
            return;
        }
        if (f.text !== undefined) {
            try {
                got = normaliseSvg(f.text);
            } catch (err) {
                report.skipped.push(label + ': ' + err.message);
                return;
            }
        }
        var key = f.stem.replace(/\s+/g, ' ').trim(),
            name = displayName(f.stem),
            slug = slugify(name),
            file = f.stem.trim();
        if (seen[slug]) {
            while (seen[slug + '-' + n]) n++;
            slug = slug + '-' + n;
            report.warnings.push(
                label + ': another icon in this category has the same name; linked as ' + slug
            );
        }
        seen[slug] = true;
        var tags = f.tags
            ? cleanTags(f.tags)
            : has(extra, key)
              ? cleanTags(extra[key])
              : has(shipped, key)
                ? shipped[key].split('|').filter(Boolean)
                : [];
        if (!tags.length) report.untagged.push(label);
        if (got)
            got.notes.warnings.forEach(function (w) {
                report.warnings.push(label + ': ' + w);
            });
        var record = [catIndex, slug, name, file !== name ? file : '', tags.join('|')];
        if (got) {
            record.push(got.svg);
            if (got.viewBox !== STD_VIEWBOX) record.push(got.viewBox);
        } else {
            record.push(null, null, f.url);
        }
        records.push(record);
    });
    return records.sort(function (a, b) {
        return naturalCompare(a[2], b[2]);
    });
}

// A category's id and display name. The 16 official ones are recognised by
// their zip file name or their name; a new one is taken as it is written.
function categoryFor(title, zipFile, taken) {
    var lower = String(title).toLowerCase();
    var known = KNOWN.filter(function (k) {
        return (zipFile && k.zip === zipFile) || k.name.toLowerCase() === lower;
    })[0];
    var id = known ? known.id : slugify(title),
        base = id,
        n = 2;
    while (taken[id]) id = base + '-' + n++;
    taken[id] = true;
    return { id: id, name: known ? known.name : title };
}

// An optional keyword file (the same shape as tags.json) that adds to, or
// replaces, the keywords that came with this script.
function fetchTags(url) {
    if (!url) return Promise.resolve({});
    return fetch(url)
        .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .catch(function (err) {
            console.warn('[ct-icon-library] keyword file not used (' + url + '): ' + err.message);
            return {};
        });
}
function tagsFor(cat, file) {
    var lower = cat.name.toLowerCase(),
        key;
    for (key in file)
        if (
            file[key] &&
            typeof file[key] === 'object' &&
            (key === cat.id || key.toLowerCase() === lower)
        )
            return file[key];
    return null;
}

// ---------- Reading a zip in the browser ----------

function zipEntries(buf) {
    var view = new DataView(buf),
        bytes = new Uint8Array(buf),
        size = buf.byteLength,
        end = -1,
        utf8 = new TextDecoder('utf-8'),
        entries = [],
        at,
        n,
        count;
    // The directory is at the end of the file, after an optional comment.
    for (at = size - 22; at >= 0 && at >= size - 22 - 65535; at--)
        if (view.getUint32(at, true) === 0x06054b50) {
            end = at;
            break;
        }
    if (end < 0) throw new Error('not a zip file');
    count = view.getUint16(end + 10, true);
    at = view.getUint32(end + 16, true);
    for (n = 0; n < count; n++) {
        if (view.getUint32(at, true) !== 0x02014b50) throw new Error('damaged zip directory');
        var nameLen = view.getUint16(at + 28, true);
        entries.push({
            name: utf8.decode(bytes.subarray(at + 46, at + 46 + nameLen)),
            method: view.getUint16(at + 10, true),
            packed: view.getUint32(at + 20, true),
            size: view.getUint32(at + 24, true),
            header: view.getUint32(at + 42, true)
        });
        at += 46 + nameLen + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    }
    return entries;
}
function zipEntryBytes(buf, entry) {
    var view = new DataView(buf);
    if (view.getUint32(entry.header, true) !== 0x04034b50) throw new Error('damaged zip entry');
    var start =
        entry.header +
        30 +
        view.getUint16(entry.header + 26, true) +
        view.getUint16(entry.header + 28, true);
    var data = new Uint8Array(buf, start, entry.packed);
    if (entry.method === 0) return Promise.resolve(data); // stored
    if (entry.method !== 8) return Promise.reject(new Error('unsupported compression'));
    return new Response(
        new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
    ).arrayBuffer();
}
// The real SVGs in a zip, as [{ stem, text }]. Skips what the official zips
// also contain: the __MACOSX tree, .DS_Store and the preview images.
function svgsInZip(buf) {
    var utf8 = new TextDecoder('utf-8'),
        jobs = [];
    zipEntries(buf).forEach(function (entry) {
        var parts = entry.name.replace(/\\/g, '/').split('/'),
            base = parts[parts.length - 1];
        if (!base || parts.indexOf('__MACOSX') !== -1 || base.charAt(0) === '.') return;
        if (!/\.svg$/i.test(base)) return;
        var stem = base.slice(0, -4);
        if (entry.size > MAX_SVG_BYTES) {
            jobs.push(Promise.resolve({ stem: stem, text: null }));
            return;
        }
        jobs.push(
            zipEntryBytes(buf, entry).then(function (bytes) {
                return { stem: stem, text: utf8.decode(bytes) };
            })
        );
    });
    return Promise.all(jobs);
}

// ---------- Source: the zip links on the page ----------

// Every link to a .zip inside `scope`, with the card it sits in and that
// card's heading.
function findZipLinks(scope) {
    var out = [],
        seen = Object.create(null);
    [].forEach.call(scope.querySelectorAll('a[href]'), function (a) {
        var url;
        try {
            url = new URL(a.getAttribute('href'), document.baseURI);
        } catch (err) {
            return;
        }
        if (!/\.zip$/i.test(url.pathname) || seen[url.pathname]) return;
        seen[url.pathname] = true;
        var file = decodeURIComponent(url.pathname.split('/').pop()).toLowerCase();
        // The card: ct.gov's own card component, or failing that the nearest
        // block around the link that has a heading.
        var card = a.closest('.cg-c-fcard'),
            up = a.parentElement,
            heading;
        while (!card && up && up !== scope) {
            if (up.querySelector('h2, h3, h4, h5')) card = up;
            up = up.parentElement;
        }
        heading = card && card.querySelector('h2, h3, h4, h5');
        var title = (heading ? heading.textContent : file.replace(/\.zip$/, '').replace(/-/g, ' '))
            .replace(/\s+/g, ' ')
            .trim()
            .replace(/\s+icons?$/i, '');
        out.push({ url: url.href, file: file, title: title, card: card || a });
    });
    return out;
}

function zipSource(cfg) {
    var report = newReport(),
        taken = Object.create(null);
    var cats = cfg.links.map(function (link) {
        var cat = categoryFor(link.title, link.file, taken);
        cat.zip = link.url;
        return cat;
    });
    var zips = cfg.links.map(function (link) {
        return fetch(link.url)
            .then(function (res) {
                if (!res.ok) throw new Error(link.url + ': HTTP ' + res.status);
                return res.arrayBuffer();
            })
            .then(svgsInZip);
    });
    return Promise.all([Promise.all(zips), fetchTags(cfg.tags)]).then(function (got) {
        var icons = [];
        cats.forEach(function (cat, ci) {
            cat.tags = tagsFor(cat, got[1]);
            var records = recordsFor(ci, cat, got[0][ci], report);
            cat.count = records.length;
            icons = icons.concat(records);
            delete cat.tags;
        });
        return {
            viewBox: STD_VIEWBOX,
            categories: cats,
            icons: icons,
            from: 'read from the zip files on this page',
            report: report
        };
    });
}

// ---------- Source: individual SVG files, named in a JSON list ----------
//
// The list (see embed/README.md) looks like this. Addresses may be relative
// to the list's own address. "name", "tags" and "zip" are optional.
//
//   { "categories": [
//       { "name": "Architecture, Art and Design",
//         "zip": "/…/art-and-design.zip",
//         "icons": [
//           "/…/icons/art-and-design/Crop Icon.svg",
//           { "file": "/…/icons/art-and-design/cube.svg", "name": "Cube",
//             "tags": ["3d", "box"] } ] } ] }

// At most `max` requests at a time, so scrolling fast doesn't flood the server.
function limiter(max) {
    var active = 0,
        queue = [];
    function next() {
        if (active >= max || !queue.length) return;
        var job = queue.shift();
        active++;
        job.run()
            .then(job.ok, job.fail)
            .then(function () {
                active--;
                next();
            });
    }
    return function (run) {
        return new Promise(function (ok, fail) {
            queue.push({ run: run, ok: ok, fail: fail });
            next();
        });
    };
}

// A file's name, from its address. Sitecore serves "Crop Icon.svg" as
// "crop-icon.svg", so recognise the icons we already know and tidy the rest.
function nameFromUrl(url, catId) {
    var stem = decodeURIComponent(url.pathname.split('/').pop()).replace(/\.svg$/i, ''),
        shipped = TAGS[catId] || {},
        slug = slugify(stem),
        key;
    if (has(shipped, stem)) return stem;
    for (key in shipped) if (slugify(key) === slug) return key;
    if (/[A-Z ]/.test(stem)) return stem;
    return stem.replace(/[-_]+/g, ' ').replace(/(^| )([a-z])/g, function (m, sp, ch) {
        return sp + ch.toUpperCase();
    });
}

function fileSource(cfg) {
    var report = newReport(),
        taken = Object.create(null),
        gate = limiter(8),
        base = new URL(cfg.list, document.baseURI);
    var list = fetch(base.href).then(function (res) {
        if (!res.ok) throw new Error(base.href + ': HTTP ' + res.status);
        return res.json();
    });
    return Promise.all([list, fetchTags(cfg.tags)]).then(function (got) {
        var cats = [],
            icons = [];
        (got[0].categories || []).forEach(function (entry, ci) {
            var zipFile = entry.zip
                ? decodeURIComponent(new URL(entry.zip, base).pathname.split('/').pop()).toLowerCase()
                : '';
            var cat = categoryFor(String(entry.name || 'Icons'), zipFile, taken);
            cat.zip = entry.zip ? new URL(entry.zip, base).href : null;
            cat.tags = tagsFor(cat, got[1]);
            var files = (entry.icons || []).map(function (item) {
                if (typeof item === 'string') item = { file: item };
                var url = new URL(item.file, base);
                return {
                    stem: item.name ? String(item.name) : nameFromUrl(url, cat.id),
                    url: url.href,
                    tags: item.tags
                };
            });
            var records = recordsFor(ci, cat, files, report);
            cat.count = records.length;
            delete cat.tags;
            cats.push(cat);
            icons = icons.concat(records);
        });
        if (!icons.length) throw new Error(base.href + ' lists no icons');
        return {
            viewBox: STD_VIEWBOX,
            categories: cats,
            icons: icons,
            from: 'from the icon files on this site',
            report: report,
            // One icon's drawing, when the gallery asks for it.
            load: function (url) {
                return gate(function () {
                    return fetch(url)
                        .then(function (res) {
                            if (!res.ok) throw new Error(url + ': HTTP ' + res.status);
                            return res.arrayBuffer();
                        })
                        .then(function (buf) {
                            if (buf.byteLength > MAX_SVG_BYTES) throw new Error(url + ': too large');
                            var got = normaliseSvg(new TextDecoder('utf-8').decode(buf));
                            return { svg: got.svg, viewBox: got.viewBox };
                        });
                });
            }
        };
    });
}

var SOURCES = { zips: zipSource, files: fileSource };
