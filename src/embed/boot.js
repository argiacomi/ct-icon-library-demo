// --------------------------------------------------------------------------
// Start-up: put the gallery into the page it was loaded on
// --------------------------------------------------------------------------
//
// Add this script to the Icon Library page and it does the rest:
//
//   <script src="ct-icon-library.js" defer></script>
//
// It finds the zip links the page already has, hides those cards, and draws
// the gallery where they were. If anything goes wrong (an old browser, a zip
// that won't download) it puts the page back exactly as it was.
//
// Options, as attributes on the <script> tag:
//
//   data-source="files"   Read individual .svg files, not zips. Needs data-list.
//   data-list="URL"       The JSON list of those files (see embed/README.md).
//   data-tags="URL"       A keyword file in the shape of tags.json. Optional.
//   data-mount="SELECTOR" Put the gallery inside this element. Optional: by
//                         default it goes where the zip cards were.
//   data-scope="SELECTOR" Where to look for zip links. Default: <main>.

var bootScript = document.currentScript;

function bootOption(name) {
    var given = (bootScript && bootScript.dataset[name]) || (window.CTIconLibrary || {})[name];
    return given ? String(given) : '';
}

// Hide the zip cards, and any wrapper left with nothing in it, without relying
// on the page's own CSS. Returns a function that puts everything back.
function hideCards(cards, scope) {
    var hidden = [];
    function hide(el) {
        if (hidden.indexOf(el) !== -1) return;
        hidden.push(el);
        el.__ctilDisplay = [
            el.style.getPropertyValue('display'),
            el.style.getPropertyPriority('display')
        ];
        el.style.setProperty('display', 'none', 'important');
    }
    function emptied(el) {
        // Nothing left to see: every child element is hidden and there is no text.
        return (
            [].every.call(el.children, function (child) {
                return hidden.indexOf(child) !== -1;
            }) &&
            ![].some.call(el.childNodes, function (node) {
                return node.nodeType === 3 && node.textContent.replace(/[\s\uFEFF]/g, '');
            })
        );
    }
    cards.forEach(hide);
    cards.forEach(function (card) {
        var up = card.parentElement;
        while (up && up !== scope && up !== document.body && emptied(up)) {
            hide(up);
            up = up.parentElement;
        }
    });
    // The outermost hidden blocks, in page order. Empty spacers between them go too.
    var tops = hidden.filter(function (el) {
        return hidden.indexOf(el.parentElement) === -1;
    });
    tops.sort(function (a, b) {
        return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    tops.forEach(function (el, n) {
        var next = el.nextElementSibling;
        while (next && next !== tops[n + 1] && !next.children.length && emptied(next)) {
            hide(next);
            next = next.nextElementSibling;
        }
    });
    return {
        first: tops[0] || null,
        undo: function () {
            hidden.forEach(function (el) {
                el.style.removeProperty('display');
                if (el.__ctilDisplay[0])
                    el.style.setProperty('display', el.__ctilDisplay[0], el.__ctilDisplay[1]);
                delete el.__ctilDisplay;
            });
        }
    };
}

// For the people who maintain the icons: add #check to the page's address to
// see what the page left out and which icons have no keywords.
function showReport(page, data, ms) {
    var r = data.report,
        box = document.createElement('div');
    function list(title, lines) {
        return (
            '<h3>' +
            title +
            ' (' +
            lines.length +
            ')</h3>' +
            (lines.length
                ? '<ul>' +
                  lines
                      .map(function (line) {
                          var li = document.createElement('li');
                          li.textContent = line;
                          return li.outerHTML;
                      })
                      .join('') +
                  '</ul>'
                : '<p>None.</p>')
        );
    }
    box.className = 'wrap report';
    box.innerHTML =
        '<h2>Icon check</h2><p>' +
        data.icons.length.toLocaleString('en-US') +
        ' icons in ' +
        data.categories.length +
        ' categories, ' +
        data.from +
        ', ready in ' +
        Math.round(ms) +
        ' ms.</p>' +
        list('Files left out', r.skipped) +
        list('Icons with no keywords (found by name only)', r.untagged) +
        list('Warnings', r.warnings);
    page.querySelector('.gal').appendChild(box);
}

function boot() {
    if (document.getElementById('ct-icon-library')) return; // the script was added twice
    var kind = bootOption('source') || (bootOption('list') ? 'files' : 'zips');
    var scope =
        (bootOption('scope') && document.querySelector(bootOption('scope'))) ||
        document.querySelector('main') ||
        document.body;
    var wantsReport = /(^|[#&])check(=|&|$)/.test(location.hash);
    function leave(why, err) {
        console.warn('[ct-icon-library] The icon gallery was not shown: ' + why, err || '');
    }

    // Sitecore's Experience Editor: leave the cards alone so they can be edited
    // in place. Preview and the published page get the gallery.
    var sc = window.Sitecore && window.Sitecore.PageModes;
    if (
        /[?&]sc_mode=edit(&|$)/i.test(location.search) ||
        document.body.classList.contains('on-page-editor') ||
        (sc && sc.PageEditor)
    )
        return leave('the page is open for editing in Sitecore');

    if (!SOURCES[kind]) return leave('unknown data-source "' + kind + '"');
    if (kind === 'files' && !bootOption('list'))
        return leave('data-source="files" needs data-list, the address of the list of files');
    if (
        !Element.prototype.attachShadow ||
        !window.fetch ||
        !window.DOMParser ||
        !window.TextDecoder ||
        !window.URL ||
        (kind === 'zips' && !(window.DecompressionStream && Blob.prototype.stream))
    )
        return leave('this browser is too old for it');

    var links = findZipLinks(scope);
    if (kind === 'zips' && !links.length) return leave('no links to .zip files on this page');

    // Where it goes: inside data-mount, or where the zip cards were, or just
    // before this script.
    var mount = bootOption('mount') && document.querySelector(bootOption('mount'));
    var cards = hideCards(
        links.map(function (link) {
            return link.card;
        }),
        scope
    );
    var host = document.createElement('div');
    host.id = 'ct-icon-library';
    if (mount) mount.appendChild(host);
    else if (cards.first) cards.first.parentNode.insertBefore(host, cards.first);
    else if (bootScript && document.body.contains(bootScript))
        bootScript.parentNode.insertBefore(host, bootScript);
    else scope.appendChild(host);

    // The gallery lives in a shadow root: the site's CSS can't restyle it and
    // its CSS can't leak out.
    var shadow = host.attachShadow({ mode: 'open' });
    var sheet = null;
    try {
        sheet = new CSSStyleSheet();
        sheet.replaceSync(CSS);
        shadow.adoptedStyleSheets = [sheet];
    } catch (err) {
        sheet = null; // older browsers: a plain <style> does the same job
    }
    shadow.innerHTML =
        (sheet ? '' : '<style>' + CSS + '</style>') +
        '<div class="page" id="page"><p class="boot" role="status">Loading the icon library…</p></div>';
    var page = shadow.getElementById('page');

    // The gallery is laid out against the full width of the window, like the
    // site's header, wherever in the page's columns it has been placed.
    function fit() {
        page.style.marginLeft = -(host.getBoundingClientRect().left + window.scrollX) + 'px';
        page.style.width = document.documentElement.clientWidth + 'px';
    }
    fit();
    window.addEventListener('resize', fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(host);

    var started = performance.now();
    SOURCES[kind]({ links: links, list: bootOption('list'), tags: bootOption('tags') })
        .then(function (data) {
            page.innerHTML = HTML;
            ctIconGallery(data, { root: shadow, page: page });
            fit();
            window.CTIcons.report = data.report;
            window.CTIcons.readyIn = performance.now() - started;
            if (wantsReport) showReport(page, data, window.CTIcons.readyIn);
            if (data.report.skipped.length)
                console.warn(
                    '[ct-icon-library] ' +
                        data.report.skipped.length +
                        ' file(s) left out. Add #check to the address to see them.'
                );
        })
        .catch(function (err) {
            // Put the page back as it was.
            window.removeEventListener('resize', fit);
            host.remove();
            cards.undo();
            leave('it could not load the icons', err);
        });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
