// --------------------------------------------------------------------------
// Clean one official SVG file
// --------------------------------------------------------------------------
//
// This is normalise_svg() from build.py, line for line, so that the page on
// ct.gov and the self-contained page produce exactly the same drawing for the
// same file. If you change one, change the other.
//
// The official files are Illustrator exports. Each carries its own <style>
// block defining .st0, .st1 ... Those names mean something different in every
// file, so the classes are resolved to plain attributes and thrown away. It is
// also an allow-list: only the elements and attributes named below survive,
// so scripts, event handlers, links and external references cannot get in.

var SVG_NS = 'http://www.w3.org/2000/svg';
var XML_NS = 'http://www.w3.org/XML/1998/namespace';
var XMLNS_NS = 'http://www.w3.org/2000/xmlns/';
var STD_VIEWBOX = '0 0 60 60';
var BRAND_COLOUR = '#00214d';
var ROOT_STROKE = 'currentColor';
var ROOT_STROKE_WIDTH = '2';
var MAX_SVG_BYTES = 200 * 1024;

var SHAPE_ATTRS = {
    path: ['d'],
    line: ['x1', 'y1', 'x2', 'y2'],
    rect: ['x', 'y', 'width', 'height', 'rx', 'ry'],
    circle: ['cx', 'cy', 'r'],
    ellipse: ['cx', 'cy', 'rx', 'ry'],
    polygon: ['points'],
    polyline: ['points']
};
// Inherited paint properties, with SVG's initial values.
var INITIAL = {
    fill: 'black',
    stroke: 'none',
    'stroke-width': '1',
    'stroke-linecap': 'butt',
    'stroke-linejoin': 'miter',
    'stroke-miterlimit': '4',
    'stroke-dasharray': 'none',
    'stroke-dashoffset': '0',
    'fill-rule': 'nonzero',
    'fill-opacity': '1',
    'stroke-opacity': '1'
};
function setOf(words) {
    var out = {};
    words.split(' ').forEach(function (w) {
        out[w] = true;
    });
    return out;
}
var has = function (obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
};
var IGNORED_PROPS = setOf('enable-background isolation mix-blend-mode');
var SILENT_ELEMENTS = setOf('title desc metadata defs style');
var DANGEROUS_ELEMENTS = setOf(
    'script foreignObject iframe object embed image use audio video animate set ' +
        'animateTransform animateMotion handler listener'
);
var SILENT_ATTRS = setOf(
    'id class style version x y space data-name viewBox width height xmlns ' +
        'preserveAspectRatio enable-background'
);
var WHITE = setOf('#fff #ffffff white rgb(255,255,255)');

var NUM_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
var PATH_RE = /^[MmZzLlHhVvCcSsQqTtAa0-9eE\s,.+\-]+$/;
var POINTS_RE = /^[0-9eE\s,.+\-]+$/;
var TRANSFORM_RE = /^[A-Za-z0-9\s,.()+\-]+$/;

function fmtNum(value) {
    var text = (+value)
        .toFixed(4)
        .replace(/0+$/, '')
        .replace(/\.$/, '');
    return text === '' || text === '-0' ? '0' : text;
}
function cleanNumber(value) {
    value = String(value).trim();
    if (/px$/i.test(value)) value = value.slice(0, -2).trim();
    return NUM_RE.test(value) ? value : null;
}
function parseDeclarations(text) {
    var out = {};
    text.split(';').forEach(function (part) {
        var at = part.indexOf(':');
        if (at !== -1) out[part.slice(0, at).trim().toLowerCase()] = part.slice(at + 1).trim();
    });
    return out;
}
// Returns [[class name, {property: value}]] in source order.
function parseStylesheet(css, notes) {
    var rules = [],
        re = /([^{}]+)\{([^{}]*)\}/g,
        m;
    css = css.replace(/\/\*[\s\S]*?\*\//g, '');
    while ((m = re.exec(css))) {
        var decls = parseDeclarations(m[2]);
        m[1].split(',').forEach(function (selector) {
            selector = selector.trim();
            if (/^\.[A-Za-z_][\w-]*$/.test(selector)) rules.push([selector.slice(1), decls]);
            else if (selector)
                notes.warnings.push('unsupported CSS selector "' + selector + '" ignored');
        });
    }
    return rules;
}
// Map a fill or stroke value to 'none', 'currentColor' or literal white.
function normalisePaint(value, notes) {
    var val = value.toLowerCase().replace(/\s+/g, '');
    if (val === 'none' || val === 'transparent') return 'none';
    if (val.indexOf('url(') === 0) {
        notes.warnings.push(
            'paint server ' + value + ' not supported; drawn in the icon colour'
        );
        notes.external++;
        return 'currentColor';
    }
    if (has(WHITE, val)) {
        notes.warnings.push('white paint kept as white (not recoloured)');
        return '#FFFFFF';
    }
    if (val !== BRAND_COLOUR && val !== 'currentcolor')
        notes.offBrand[value.charAt(0) === '#' ? value.toUpperCase() : value] = true;
    return 'currentColor';
}

// text: the file's contents. Returns { viewBox, svg, notes } or throws an Error
// saying why the file can't be used.
function normaliseSvg(text) {
    var notes = {
        warnings: [],
        offBrand: {},
        scripts: 0,
        handlers: 0,
        external: 0,
        fill: false,
        stroke: false,
        widths: {}
    };
    if (text.indexOf('<!ENTITY') !== -1) throw new Error('contains <!ENTITY> declarations');
    var xml = new DOMParser().parseFromString(text, 'image/svg+xml');
    var root = xml.documentElement;
    if (!root || xml.getElementsByTagName('parsererror').length)
        throw new Error('not well-formed XML');
    if (root.localName !== 'svg')
        throw new Error('root element is <' + root.localName + '>, not <svg>');

    var viewBox = null;
    var vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/);
    if (
        vb.length === 4 &&
        vb.every(function (v) {
            return NUM_RE.test(v);
        })
    ) {
        viewBox = vb.map(fmtNum).join(' ');
    } else {
        var w = cleanNumber(root.getAttribute('width') || '');
        var h = cleanNumber(root.getAttribute('height') || '');
        if (w && h) viewBox = '0 0 ' + fmtNum(w) + ' ' + fmtNum(h);
    }
    if (!viewBox) throw new Error('no usable viewBox');

    var css = [].map
        .call(xml.getElementsByTagName('*'), function (el) {
            return el.localName === 'style' ? el.textContent || '' : '';
        })
        .join('');
    if (/@import|url\(\s*['"]?(?!#)/.test(css)) notes.external++;
    var rules = parseStylesheet(css, notes);

    // The attributes build.py sees: everything except namespace declarations.
    function attrsOf(el) {
        return [].filter.call(el.attributes, function (a) {
            return a.namespaceURI !== XMLNS_NS;
        });
    }
    var isPaintProp = function (key) {
        return has(INITIAL, key) || key === 'opacity' || key === 'display';
    };

    // Computed paint properties for el, plus its own opacity and display.
    function cascade(el, inherited) {
        var own = {},
            key;
        attrsOf(el).forEach(function (a) {
            if (isPaintProp(a.localName)) own[a.localName] = a.value.trim();
        });
        var classes = (el.getAttribute('class') || '').split(/\s+/);
        rules.forEach(function (rule) {
            if (classes.indexOf(rule[0]) !== -1) for (key in rule[1]) own[key] = rule[1][key];
        });
        var inlineStyle = parseDeclarations(el.getAttribute('style') || '');
        for (key in inlineStyle) own[key] = inlineStyle[key];

        var computed = {},
            extra = {};
        for (key in inherited) computed[key] = inherited[key];
        for (key in own) {
            if (key === 'fill' || key === 'stroke') computed[key] = normalisePaint(own[key], notes);
            else if (has(INITIAL, key)) computed[key] = own[key];
            else if (key === 'opacity' || key === 'display') extra[key] = own[key];
            else if (!has(IGNORED_PROPS, key))
                notes.warnings.push('CSS property "' + key + '" ignored');
        }
        return { computed: computed, extra: extra };
    }

    function auditAttrs(el, allowed) {
        attrsOf(el).forEach(function (a) {
            var key = a.localName,
                ns = a.namespaceURI || '';
            if (/^on/i.test(key)) notes.handlers++;
            else if (key === 'href' || ns.indexOf('xlink') !== -1) notes.external++;
            else if (
                allowed.indexOf(key) === -1 &&
                !has(SILENT_ATTRS, key) &&
                !isPaintProp(key) &&
                key !== 'transform' &&
                (ns === '' || ns === SVG_NS || ns === XML_NS)
            )
                notes.warnings.push('attribute "' + key + '" dropped');
        });
    }

    function sharedAttrs(el, extra) {
        var out = [];
        var transform = el.getAttribute('transform');
        if (transform) {
            transform = transform.trim().replace(/\s+/g, ' ');
            if (TRANSFORM_RE.test(transform)) out.push('transform="' + transform + '"');
            else notes.warnings.push('unsafe transform dropped');
        }
        var opacity = cleanNumber(extra.opacity || '');
        if (opacity !== null && +opacity < 1) out.push('opacity="' + fmtNum(opacity) + '"');
        return out;
    }

    function emit(el, inherited) {
        var tag = el.localName,
            ns = el.namespaceURI || '';
        if (ns !== '' && ns !== SVG_NS) return ''; // editor metadata (Illustrator etc.)
        if (has(SILENT_ELEMENTS, tag)) return '';
        if (has(DANGEROUS_ELEMENTS, tag)) {
            if (tag === 'script') notes.scripts++;
            else notes.external++;
            notes.warnings.push('<' + tag + '> removed');
            return '';
        }
        var c = cascade(el, inherited),
            computed = c.computed,
            extra = c.extra,
            attrs;
        if ((extra.display || '').toLowerCase() === 'none') return '';
        if (tag === 'g' || tag === 'svg' || tag === 'a') {
            auditAttrs(el, []);
            if (tag === 'a') notes.warnings.push('link removed; its contents were kept'); // keep the drawing, drop the link
            var inner = [].map
                .call(el.children, function (child) {
                    return emit(child, computed);
                })
                .join('');
            if (!inner) return '';
            attrs = tag !== 'svg' ? sharedAttrs(el, extra) : [];
            return attrs.length ? '<g ' + attrs.join(' ') + '>' + inner + '</g>' : inner;
        }
        if (!has(SHAPE_ATTRS, tag)) {
            notes.warnings.push('<' + tag + '> not supported; removed');
            return '';
        }

        auditAttrs(el, SHAPE_ATTRS[tag]);
        attrs = [];
        for (var n = 0; n < SHAPE_ATTRS[tag].length; n++) {
            var name = SHAPE_ATTRS[tag][n],
                value = el.getAttribute(name),
                ok;
            if (value === null) continue;
            if (name === 'd') {
                value = value.trim().replace(/\s+/g, ' ');
                ok = PATH_RE.test(value);
            } else if (name === 'points') {
                value = value.trim().replace(/\s+/g, ' ');
                ok = POINTS_RE.test(value);
            } else {
                value = cleanNumber(value);
                ok = value !== null;
            }
            if (!ok) {
                notes.warnings.push('<' + tag + '> has an invalid ' + name + '; shape removed');
                return '';
            }
            attrs.push(name + '="' + value + '"');
        }

        var fill = computed.fill,
            stroke = computed.stroke,
            opacity;
        if (fill === 'none' && stroke === 'none') {
            notes.warnings.push('<' + tag + '> has no fill and no stroke; removed');
            return '';
        }
        if (fill !== 'none') {
            notes.fill = true;
            attrs.push('fill="' + fill + '"');
            if (computed['fill-rule'] === 'evenodd') attrs.push('fill-rule="evenodd"');
            opacity = cleanNumber(computed['fill-opacity']);
            if (opacity !== null && +opacity < 1)
                attrs.push('fill-opacity="' + fmtNum(opacity) + '"');
        }
        if (stroke === 'none') {
            attrs.push('stroke="none"');
        } else {
            notes.stroke = true;
            if (stroke !== ROOT_STROKE) attrs.push('stroke="' + stroke + '"');
            var width = fmtNum(cleanNumber(computed['stroke-width']) || '1');
            notes.widths[width] = true;
            if (width !== ROOT_STROKE_WIDTH) attrs.push('stroke-width="' + width + '"');
            var cap = computed['stroke-linecap'].toLowerCase();
            if (cap === 'butt' || cap === 'square') attrs.push('stroke-linecap="' + cap + '"');
            var join = computed['stroke-linejoin'].toLowerCase();
            if (join === 'miter' || join === 'bevel') attrs.push('stroke-linejoin="' + join + '"');
            if (join === 'miter') {
                var limit = cleanNumber(computed['stroke-miterlimit']);
                if (limit !== null && fmtNum(limit) !== INITIAL['stroke-miterlimit'])
                    attrs.push('stroke-miterlimit="' + fmtNum(limit) + '"');
            }
            var dash = computed['stroke-dasharray'].trim();
            if (dash.toLowerCase() !== 'none' && POINTS_RE.test(dash)) {
                attrs.push('stroke-dasharray="' + dash.replace(/\s+/g, ' ') + '"');
                var offset = cleanNumber(computed['stroke-dashoffset']);
                if (offset !== null && +offset !== 0)
                    attrs.push('stroke-dashoffset="' + fmtNum(offset) + '"');
            }
            opacity = cleanNumber(computed['stroke-opacity']);
            if (opacity !== null && +opacity < 1)
                attrs.push('stroke-opacity="' + fmtNum(opacity) + '"');
        }
        attrs = attrs.concat(sharedAttrs(el, extra));
        return '<' + tag + ' ' + attrs.join(' ') + '/>';
    }

    var initial = {};
    for (var key in INITIAL) initial[key] = INITIAL[key];
    var svg = emit(root, initial);
    if (!svg) throw new Error('no drawable shapes');
    return { viewBox: viewBox, svg: svg, notes: notes };
}
