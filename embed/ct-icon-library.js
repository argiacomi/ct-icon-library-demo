/*! CT.gov Design System icon library gallery.
    Built by build.py from src/template.html and src/embed/. Don't edit
    this file: change those and run `python3 build.py`.
    How to install it and what it expects of the page: embed/README.md */
(function () {
'use strict';

var CSS = ":host {\n    all: initial;\n    display: block;\n}\n.intro {\n    padding-top: 0;\n}\n.boot {\n    max-width: var(--col);\n    margin: 0 auto;\n    padding: 24px 12px 64px;\n    font-size: 18px;\n    color: var(--muted);\n}\n.panel {\n    z-index: 1045;\n}\n.report {\n    margin-top: 32px;\n    padding-top: 20px;\n    padding-bottom: 32px;\n    font-size: 14.5px;\n    border-top: 1px solid var(--rule);\n}\n.report h2 {\n    font-size: 22px;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n}\n.report h3 {\n    margin: 16px 0 4px;\n    font-size: 16px;\n    font-weight: 600;\n    color: var(--ct-dark-blue);\n}\n.report ul {\n    margin: 0;\n    padding-left: 20px;\n    columns: 2 320px;\n}\n:root,\n:host {\n    --ct-blue: #1f64e5;\n    --ct-dark-blue: #00214d;\n    --ct-bold-blue: #003d9c;\n    --ct-light-blue: #c6d4fb;\n    --ct-dark-gray: #333333;\n    --ct-light-gray: #f8f8f8;\n    --tint: #eaeff5;\n    --rule: #d5dbe5;\n    --muted: #55607a;\n    --font:\n        Poppins, 'Avenir Next', Avenir, 'Segoe UI', system-ui, -apple-system, Roboto,\n        'Helvetica Neue', Arial, sans-serif;\n    --col: 100%;\n    --ic: #00214d; \n    --k: 1; \n    --sz: 24px; \n    --tile: transparent;\n    --toolbar-h: 124px;\n    --panel-w: clamp(340px, 28vw, 400px);\n}\n@media (min-width: 576px) {\n    :root,\n:host {\n        --col: 540px;\n    }\n}\n@media (min-width: 768px) {\n    :root,\n:host {\n        --col: 720px;\n    }\n}\n@media (min-width: 992px) {\n    :root,\n:host {\n        --col: 960px;\n    }\n}\n@media (min-width: 1200px) {\n    :root,\n:host {\n        --col: 1140px;\n    }\n}\n@media (min-width: 1400px) {\n    :root,\n:host {\n        --col: 1320px;\n    }\n}\n*,\n*::before,\n*::after {\n    box-sizing: border-box;\n}\nhtml {\n    -webkit-text-size-adjust: 100%;\n    scroll-behavior: auto;\n}\nbody {\n    margin: 0;\n    font-family: var(--font);\n    background: #fff;\n}\n.page {\n    font-family: var(--font);\n    font-size: 16px;\n    line-height: 1.5;\n    color: var(--ct-dark-gray);\n}\nh1,\nh2,\nh3,\np {\n    margin: 0;\n}\nbutton,\ninput,\nselect {\n    font: inherit;\n    color: inherit;\n}\nbutton {\n    cursor: pointer;\n}\na {\n    color: var(--ct-blue); \n}\n[hidden] {\n    display: none !important;\n}\n.vh {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    margin: -1px;\n    padding: 0;\n    overflow: hidden;\n    clip: rect(0 0 0 0);\n    white-space: nowrap;\n    border: 0;\n}\n.wrap {\n    width: 100%;\n    max-width: var(--col);\n    margin: 0 auto;\n    padding: 0 12px;\n}\n:focus-visible {\n    outline: 3px solid var(--ct-blue);\n    outline-offset: 2px;\n}\n.skip {\n    position: absolute;\n    left: 16px;\n    top: -60px;\n    z-index: 100;\n    padding: 10px 16px;\n    background: #fff;\n    color: var(--ct-dark-blue);\n    font-weight: 600;\n    border: 2px solid var(--ct-dark-blue);\n    border-radius: 4px;\n}\n.skip:focus {\n    top: 8px;\n}\n.intro {\n    padding-top: 24px;\n    padding-bottom: 20px;\n}\nh1 {\n    margin-bottom: 8px;\n    font-size: 48px;\n    line-height: 1.2;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n}\n.lede {\n    max-width: 74ch;\n    font-size: 18px;\n    color: var(--ct-dark-gray);\n}\n.toolbar {\n    position: sticky;\n    top: 0;\n    z-index: 20;\n    background: #fff;\n    border-bottom: 1px solid var(--rule);\n}\n.toolbar.stuck {\n    box-shadow: 0 6px 16px -10px rgba(0, 33, 77, 0.35);\n}\n.toolbar .wrap {\n    padding-top: 12px;\n    padding-bottom: 12px;\n}\n.searchrow {\n    display: flex;\n    gap: 12px;\n    align-items: center;\n}\n.searchbox {\n    position: relative;\n    flex: 1;\n}\n.searchbox > svg {\n    position: absolute;\n    left: 16px;\n    top: 50%;\n    width: 22px;\n    height: 22px;\n    transform: translateY(-50%);\n    pointer-events: none;\n    fill: none;\n    stroke: var(--ct-dark-blue);\n    stroke-width: 2;\n    stroke-linecap: round;\n}\n#search {\n    width: 100%;\n    height: 52px;\n    padding: 0 92px 0 50px;\n    font-size: 18px;\n    color: var(--ct-dark-blue);\n    background: #fff;\n    border: 2px solid var(--ct-dark-blue);\n    border-radius: 6px;\n    appearance: none;\n}\n#search::placeholder {\n    color: #5f6b82;\n    opacity: 1;\n}\n#search::-webkit-search-cancel-button {\n    display: none;\n}\n#search:focus-visible {\n    outline-offset: 1px;\n}\n.searchbox .kbd,\n#clear {\n    position: absolute;\n    right: 10px;\n    top: 50%;\n    transform: translateY(-50%);\n}\n.kbd {\n    padding: 2px 8px;\n    font-size: 13px;\n    color: var(--muted);\n    border: 1px solid var(--rule);\n    border-radius: 4px;\n    background: var(--ct-light-gray);\n    pointer-events: none;\n}\n#clear {\n    height: 34px;\n    padding: 0 12px;\n    font-size: 14px;\n    font-weight: 500;\n    color: var(--ct-bold-blue);\n    background: var(--tint);\n    border: 0;\n    border-radius: 4px;\n}\n#clear:hover {\n    background: var(--ct-light-blue);\n}\n#custom-toggle {\n    display: none;\n}\n.coll-group {\n    flex: none;\n    display: flex;\n}\n#coll-btn {\n    flex: none;\n    display: inline-flex;\n    align-items: center;\n    gap: 10px;\n    height: 52px;\n    padding: 0 12px 0 16px;\n    font-size: 16px;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n    background: #fff;\n    border: 2px solid var(--ct-dark-blue);\n    border-radius: 6px;\n}\n#coll-btn:hover,\n#coll-btn[aria-expanded='true'] {\n    background: var(--tint);\n}\n#coll-btn svg {\n    flex: none;\n    width: 22px;\n    height: 22px;\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 2;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n}\n#coll-count {\n    display: grid;\n    place-items: center;\n    min-width: 28px;\n    height: 28px;\n    padding: 0 8px;\n    font-size: 14px;\n    font-weight: 600;\n    font-variant-numeric: tabular-nums;\n    color: var(--ct-dark-blue);\n    background: var(--tint);\n    border-radius: 14px;\n}\n#coll-btn:hover #coll-count,\n#coll-btn[aria-expanded='true'] #coll-count {\n    background: #fff;\n}\n#coll-btn.has #coll-count {\n    color: #fff;\n    background: var(--ct-bold-blue);\n}\n.coll-group.split #coll-btn {\n    border-radius: 6px 0 0 6px;\n}\n#coll-quick {\n    position: relative;\n    flex: none;\n    height: 52px;\n    margin-left: -2px;\n    padding: 0 14px;\n    font-size: 14px;\n    font-weight: 500;\n    color: var(--ct-bold-blue);\n    background: #fff;\n    border: 2px solid var(--ct-dark-blue);\n    border-radius: 0 6px 6px 0;\n}\n#coll-quick:hover {\n    background: var(--tint);\n}\n#coll-btn:focus-visible,\n#coll-quick:focus-visible {\n    z-index: 1;\n}\n@keyframes bump {\n    40% {\n        transform: scale(1.25);\n    }\n}\n#coll-count.bump {\n    animation: bump 0.25s ease-out;\n}\n.custom {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: center;\n    gap: 8px 22px;\n    margin: 10px 0 0;\n    padding: 0;\n    border: 0;\n    min-width: 0;\n}\n.custom legend {\n    float: left;\n    padding: 0;\n    margin-right: 0;\n}\n.ctl {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    min-height: 36px;\n}\n.ctl-label,\n.custom legend {\n    font-size: 13px;\n    font-weight: 600;\n    letter-spacing: 0.02em;\n    color: var(--ct-dark-blue);\n}\n.swatches {\n    display: flex;\n    align-items: center;\n    gap: 7px;\n}\n.swatches .sep {\n    width: 1px;\n    height: 22px;\n    background: var(--rule);\n    margin: 0 3px;\n}\n.sw {\n    position: relative;\n    display: block;\n    width: 22px;\n    height: 22px;\n    cursor: pointer;\n}\n.sw input {\n    position: absolute;\n    inset: 0;\n    width: 100%;\n    height: 100%;\n    margin: 0;\n    opacity: 0;\n    cursor: pointer;\n}\n.sw .dot {\n    display: block;\n    width: 22px;\n    height: 22px;\n    border-radius: 50%;\n    background: var(--c);\n    border: 1px solid rgba(0, 33, 77, 0.45);\n}\n.sw input:checked + .dot {\n    box-shadow:\n        0 0 0 2px #fff,\n        0 0 0 4px var(--ct-dark-blue);\n}\n.sw input:focus-visible + .dot {\n    outline: 3px solid var(--ct-blue);\n    outline-offset: 5px;\n}\n.colour-name {\n    font-size: 13px;\n    color: var(--muted);\n    min-width: 15ch;\n}\n.ctl input[type='range'] {\n    width: 104px;\n    accent-color: var(--ct-bold-blue);\n}\n.ctl output {\n    font-size: 13px;\n    color: var(--muted);\n    min-width: 5.5ch;\n    font-variant-numeric: tabular-nums;\n}\n#reset {\n    margin-left: auto;\n    height: 34px;\n    padding: 0 14px;\n    font-size: 14px;\n    font-weight: 500;\n    color: var(--ct-bold-blue);\n    background: #fff;\n    border: 1.5px solid var(--ct-bold-blue);\n    border-radius: 4px;\n}\n#reset .short {\n    display: none;\n}\n.fit1 #reset .long,\n.fit2 .colour-name {\n    display: none;\n}\n.fit1 #reset .short {\n    display: inline;\n}\n.custom.fit3 {\n    gap: 8px 14px;\n}\n.fit3 .ctl input[type='range'] {\n    width: 84px;\n}\n.fit4 .swatches {\n    gap: 5px;\n}\n.fit4 .sw,\n.fit4 .sw .dot {\n    width: 20px;\n    height: 20px;\n}\n.fit4 .ctl input[type='range'] {\n    width: 72px;\n}\n.fit5 #reset {\n    display: none;\n}\n.switch {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    gap: 10px;\n    cursor: pointer;\n}\n.switch input {\n    position: absolute;\n    left: 0;\n    top: 50%;\n    width: 36px;\n    height: 20px;\n    margin: 0;\n    transform: translateY(-50%);\n    opacity: 0;\n    cursor: pointer;\n}\n.switch .track {\n    position: relative;\n    flex: none;\n    width: 36px;\n    height: 20px;\n    border-radius: 999px;\n    background: #fff;\n    border: 1.5px solid #5b6780;\n    transition:\n        background-color 0.12s,\n        border-color 0.12s;\n}\n.switch .track::after {\n    content: '';\n    position: absolute;\n    top: 2px;\n    left: 2px;\n    width: 13px;\n    height: 13px;\n    border-radius: 50%;\n    background: #5b6780;\n    transition:\n        transform 0.12s,\n        background-color 0.12s;\n}\n.switch input:checked + .track {\n    background: var(--ct-bold-blue);\n    border-color: var(--ct-bold-blue);\n}\n.switch input:checked + .track::after {\n    transform: translateX(16px);\n    background: #fff;\n}\n.switch input:focus-visible + .track {\n    outline: 3px solid var(--ct-blue);\n    outline-offset: 3px;\n}\n#reset:hover:not(:disabled) {\n    background: var(--tint);\n}\n#reset:disabled {\n    color: #6b7280;\n    border-color: var(--rule);\n    cursor: default;\n}\n.official {\n    font-size: 13px;\n    color: var(--muted);\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n}\n.layout {\n    display: grid;\n    grid-template-columns: 264px minmax(0, 1fr);\n    gap: 40px;\n    padding-top: 24px;\n    padding-bottom: 72px;\n    align-items: start;\n}\n.cats {\n    position: sticky;\n    top: calc(var(--toolbar-h) + 16px);\n    max-height: calc(100vh - var(--toolbar-h) - 32px);\n    overflow-y: auto;\n    padding: 2px 6px 2px 2px;\n}\n.cats h2 {\n    font-size: 13px;\n    font-weight: 600;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--muted);\n    margin-bottom: 8px;\n    padding-left: 12px;\n}\n.cats ul {\n    list-style: none;\n    margin: 0;\n    padding: 0;\n}\n.cat {\n    display: flex;\n    width: 100%;\n    gap: 10px;\n    align-items: baseline;\n    justify-content: space-between;\n    padding: 7px 12px;\n    text-align: left;\n    font-size: 14.5px;\n    line-height: 1.35;\n    color: var(--ct-dark-blue);\n    background: none;\n    border: 0;\n    border-left: 3px solid transparent;\n    border-radius: 0 4px 4px 0;\n}\n.cat:hover:not(:disabled) {\n    background: var(--tint);\n}\n.cat[aria-current='true'] {\n    background: var(--tint);\n    border-left-color: var(--ct-blue);\n    font-weight: 600;\n}\n.cat .n {\n    font-size: 13px;\n    color: var(--muted);\n    font-variant-numeric: tabular-nums;\n    font-weight: 400;\n}\n.cat:disabled {\n    color: #6b7280;\n    cursor: default;\n}\n#catselect {\n    display: none;\n    width: 100%;\n    height: 44px;\n    padding: 0 12px;\n    margin-bottom: 16px;\n    border: 1.5px solid var(--ct-dark-blue);\n    border-radius: 6px;\n    background: #fff;\n    color: var(--ct-dark-blue);\n}\n.resultbar {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: baseline;\n    gap: 6px 16px;\n    min-height: 30px;\n    margin-bottom: 12px;\n}\n.resultbar h2 {\n    font-size: 22px;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n    line-height: 1.3;\n}\n.linkbtn {\n    padding: 0;\n    background: none;\n    border: 0;\n    font-size: 14.5px;\n    color: var(--ct-blue);\n    text-decoration: underline;\n    text-underline-offset: 3px;\n}\n.linkbtn:hover {\n    color: var(--ct-dark-blue);\n}\n.group {\n    margin-bottom: 40px;\n    scroll-margin-top: calc(var(--toolbar-h) + 16px);\n}\n.group-head {\n    display: flex;\n    flex-wrap: wrap;\n    align-items: baseline;\n    gap: 4px 12px;\n    padding-bottom: 8px;\n    margin-bottom: 10px;\n    border-bottom: 1px solid var(--rule);\n}\n.group-head h2 {\n    font-size: 22px;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n    line-height: 1.3;\n}\n.group-head .n {\n    font-size: 14px;\n    color: var(--muted);\n}\n.dl-all {\n    margin-left: auto;\n    font-size: 14px;\n    text-underline-offset: 3px;\n    white-space: nowrap;\n}\n.dl-all:disabled {\n    color: var(--muted);\n    text-decoration: none;\n    cursor: default;\n}\n.grid {\n    display: grid;\n    gap: 4px;\n    grid-template-columns: repeat(\n        auto-fill,\n        minmax(max(112px, calc(var(--sz) + 64px)), 1fr)\n    );\n}\n.cell {\n    position: relative;\n    min-width: 0;\n    border-radius: 8px;\n    content-visibility: auto;\n    contain-intrinsic-size: 96px calc(var(--sz) + 78.5px); \n}\n.cell .open {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 8px;\n    width: 100%;\n    min-width: 0;\n    padding: 12px 6px 10px;\n    background: none;\n    border: 0;\n    border-radius: 8px;\n    text-align: center;\n}\n.measure-all .cell {\n    content-visibility: visible;\n}\n.nss .cell svg.i *,\n.nss .preview svg.i * {\n    vector-effect: non-scaling-stroke;\n}\n.cell:hover {\n    background: var(--tint);\n}\n.cell.in {\n    background: #eef3fe;\n    box-shadow: inset 0 0 0 1px var(--ct-light-blue);\n}\n.cell.cur {\n    background: var(--tint);\n    box-shadow: inset 0 0 0 2px var(--ct-dark-blue);\n}\n.add {\n    position: absolute;\n    top: 2px;\n    right: 2px;\n    width: 28px;\n    height: 28px;\n    padding: 0;\n    color: #5b6780;\n    background: none;\n    border: 0;\n    border-radius: 50%;\n}\n.add::before,\n.add::after {\n    content: '';\n    position: absolute;\n    left: 50%;\n    top: 50%;\n    box-sizing: content-box;\n    transform: translate(-50%, -50%);\n}\n.add::before {\n    width: 12px;\n    border-top: 2px solid;\n}\n.add::after {\n    height: 12px;\n    border-left: 2px solid;\n}\n.cell:hover .add,\n.add:hover,\n.add:focus-visible {\n    color: var(--ct-bold-blue);\n    background: #fff;\n    box-shadow: inset 0 0 0 1.5px var(--ct-bold-blue);\n}\n.cell.in .add {\n    color: #fff;\n    background: var(--ct-bold-blue);\n    box-shadow: none;\n}\n.cell.in .add:hover {\n    background: var(--ct-dark-blue);\n}\n.cell.in .add::before {\n    width: 5px;\n    height: 10px;\n    border: solid;\n    border-width: 0 2px 2px 0;\n    transform: translate(-50%, -62%) rotate(45deg);\n}\n.cell.in .add::after {\n    content: none;\n}\n.tile {\n    display: grid;\n    place-items: center;\n    padding: 8px;\n    border-radius: 8px;\n    background: var(--tile);\n}\nsvg.i.wait {\n    border-radius: 4px;\n    background: var(--ct-light-gray);\n}\n.cell.bad svg.i.wait {\n    background: repeating-linear-gradient(\n        45deg,\n        var(--ct-light-gray) 0 4px,\n        var(--rule) 4px 5px\n    );\n}\nsvg.i {\n    display: block;\n    width: var(--sz);\n    height: var(--sz);\n    color: var(--ic);\n    fill: none;\n    stroke: currentColor;\n    stroke-width: calc(var(--k) * 2px);\n    stroke-linecap: round;\n    stroke-linejoin: round;\n}\n.nm {\n    display: -webkit-box;\n    -webkit-box-orient: vertical;\n    -webkit-line-clamp: 2;\n    overflow: hidden;\n    width: 100%;\n    min-height: 2.6em;\n    font-size: 12.5px;\n    line-height: 1.3;\n    color: var(--ct-dark-gray);\n    overflow-wrap: anywhere;\n}\n.empty {\n    max-width: 60ch;\n    padding: 28px;\n    border: 1px solid var(--rule);\n    border-radius: 8px;\n    background: var(--ct-light-gray);\n}\n.empty h2 {\n    font-size: 22px;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n    margin-bottom: 8px;\n}\n.empty p + p {\n    margin-top: 10px;\n}\n.foot-note {\n    margin-top: 32px;\n    font-size: 13px;\n    color: var(--muted);\n}\n.panel {\n    position: fixed;\n    top: 0;\n    right: 0;\n    bottom: 0;\n    z-index: 40;\n    width: var(--panel-w);\n    max-width: 100vw;\n    display: flex;\n    flex-direction: column;\n    background: #fff;\n    border-left: 1px solid var(--rule);\n    box-shadow: -12px 0 32px -12px rgba(0, 33, 77, 0.35);\n    animation: slide-in 0.16s ease-out;\n}\n@keyframes slide-in {\n    from {\n        transform: translateX(24px);\n        opacity: 0;\n    }\n}\n.panel-head {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 12px 12px 12px 24px;\n    border-bottom: 1px solid var(--rule);\n}\n.panel-head span {\n    font-size: 13px;\n    font-weight: 600;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--muted);\n}\n.panel-x {\n    width: 40px;\n    height: 40px;\n    display: grid;\n    place-items: center;\n    background: none;\n    border: 0;\n    border-radius: 6px;\n    color: var(--ct-dark-blue);\n}\n.panel-x:hover {\n    background: var(--tint);\n}\n.panel-x svg {\n    width: 20px;\n    height: 20px;\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 2;\n    stroke-linecap: round;\n}\n#panel-back {\n    font-size: 14.5px;\n}\n.panel-body {\n    flex: 1;\n    overflow-y: auto;\n    padding: 20px 24px 28px;\n}\n.preview {\n    display: grid;\n    place-items: center;\n    height: 196px;\n    border-radius: 8px;\n    border: 1px solid var(--rule);\n    background: var(--ct-light-gray);\n}\n.on-dark .preview {\n    background: var(--ct-dark-blue);\n    border-color: var(--ct-dark-blue);\n}\n.preview svg.i {\n    width: 132px;\n    height: 132px;\n}\n#panel-name,\n#coll-h {\n    font-size: 24px;\n    line-height: 1.2;\n    font-weight: 500;\n    color: var(--ct-dark-blue);\n    overflow-wrap: anywhere;\n}\n#panel-name {\n    margin-top: 18px;\n}\n#panel-name:focus,\n#coll-h:focus,\n#content:focus {\n    outline: none;\n}\n.meta {\n    margin-top: 6px;\n    font-size: 14.5px;\n    color: var(--ct-dark-gray);\n}\n.meta .linkbtn {\n    text-align: left;\n}\n.file {\n    margin-top: 4px;\n    font-size: 13px;\n    color: var(--muted);\n    overflow-wrap: anywhere;\n}\n.actions {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 10px;\n    margin-top: 18px;\n}\n.btn {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    gap: 8px;\n    min-height: 46px;\n    padding: 0 16px;\n    font-size: 15px;\n    font-weight: 500;\n    border-radius: 4px;\n    border: 1.5px solid var(--ct-bold-blue);\n    background: #fff;\n    color: var(--ct-bold-blue);\n}\n.btn:hover {\n    background: var(--tint);\n}\n.btn svg {\n    width: 18px;\n    height: 18px;\n    fill: none;\n    stroke: currentColor;\n    stroke-width: 2;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n}\n.btn.wide {\n    grid-column: 1 / -1;\n}\n.btn.primary {\n    grid-column: 1 / -1;\n    min-height: 52px;\n    font-size: 17px;\n    font-weight: 600;\n    background: var(--ct-bold-blue);\n    color: #fff;\n}\n.btn.primary:hover {\n    background: var(--ct-dark-blue);\n    border-color: var(--ct-dark-blue);\n}\n.btn.primary:focus-visible {\n    outline-offset: 3px;\n}\n.said {\n    min-height: 22px;\n    margin-top: 8px;\n    font-size: 14px;\n    color: #14532d;\n    font-weight: 500;\n}\n.style-note {\n    margin-top: 6px;\n    padding: 10px 12px;\n    font-size: 13.5px;\n    line-height: 1.45;\n    background: var(--ct-light-gray);\n    border-left: 3px solid var(--rule);\n    border-radius: 0 4px 4px 0;\n}\n.style-note.changed {\n    border-left-color: #ba5803;\n    background: #fff7ed;\n}\n.style-note .linkbtn {\n    font-size: 13.5px;\n}\n.panel h3 {\n    margin-top: 22px;\n    font-size: 13px;\n    font-weight: 600;\n    letter-spacing: 0.08em;\n    text-transform: uppercase;\n    color: var(--muted);\n}\n.tags {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 6px;\n    margin-top: 10px;\n}\n.tag {\n    padding: 4px 11px;\n    font-size: 13.5px;\n    color: var(--ct-dark-blue);\n    background: #fff;\n    border: 1px solid #76829a;\n    border-radius: 999px;\n}\n.tag:hover {\n    background: var(--tint);\n    border-color: var(--ct-dark-blue);\n}\n.no-tags {\n    margin-top: 8px;\n    font-size: 14px;\n    color: var(--muted);\n}\n.btn.in {\n    background: #eef3fe;\n}\n.btn:disabled {\n    color: #6b7280;\n    border-color: var(--rule);\n    background: #fff;\n    cursor: default;\n}\n.notice {\n    margin-top: 14px;\n    padding: 10px 12px;\n    font-size: 13.5px;\n    line-height: 1.45;\n    background: #eef3fe;\n    border-left: 3px solid var(--ct-blue);\n    border-radius: 0 4px 4px 0;\n}\n.notice p + p {\n    margin-top: 6px;\n}\n.notice .linkbtn {\n    margin-right: 14px;\n    font-size: 13.5px;\n}\n.coll-list {\n    list-style: none;\n    margin: 16px 0 0;\n    padding: 0;\n    border-top: 1px solid var(--rule);\n}\n.coll-list li {\n    display: flex;\n    align-items: center;\n    gap: 4px;\n    border-bottom: 1px solid var(--rule);\n}\n.coll-open {\n    flex: 1;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    min-width: 0;\n    padding: 8px 4px;\n    text-align: left;\n    background: none;\n    border: 0;\n    border-radius: 6px;\n}\n.coll-open:hover {\n    background: var(--tint);\n}\n.coll-open .tile {\n    flex: none;\n    padding: 6px;\n}\n.coll-open svg.i {\n    width: 28px;\n    height: 28px;\n}\n.coll-nm {\n    min-width: 0;\n    font-size: 14.5px;\n    line-height: 1.3;\n    color: var(--ct-dark-blue);\n    overflow-wrap: anywhere;\n}\n.coll-nm small {\n    display: block;\n    margin-top: 2px;\n    font-size: 12.5px;\n    color: var(--muted);\n}\n.coll-rm {\n    flex: none;\n}\n.coll-rm svg {\n    width: 16px;\n    height: 16px;\n}\n.coll-empty {\n    margin-top: 16px;\n    font-size: 15px;\n}\n.coll-empty p + p {\n    margin-top: 10px;\n}\n@media (min-width: 761px) {\n    .panel-open .gal .wrap {\n        max-width: none;\n        margin: 0;\n        padding-left: calc(max(0px, (var(--vw, 100vw) - var(--col)) / 2) + 12px);\n        padding-right: calc(var(--panel-w) + 24px);\n    }\n}\n.cgf {\n    display: block;\n    overflow: hidden; \n    user-select: none;\n    cursor: default;\n    isolation: isolate; \n}\n.frame-top {\n    position: relative;\n}\n.demo-wrap {\n    position: absolute;\n    left: 0;\n    right: 0;\n    top: 0;\n    z-index: 1;\n    pointer-events: none;\n}\n.demo {\n    display: block;\n    height: 32px;\n    font-size: 24px;\n    font-weight: 700;\n    line-height: 32px;\n    letter-spacing: 0.04em;\n    text-transform: uppercase;\n    color: #e91c1f;\n}\n@media (max-width: 767.98px) {\n    h1 {\n        font-size: 36px;\n    }\n}\n@media (max-width: 1000px) {\n    .layout {\n        grid-template-columns: minmax(0, 1fr);\n        gap: 0;\n        padding-top: 16px;\n    }\n    .cats {\n        display: none;\n    }\n    #catselect {\n        display: block;\n    }\n}\n@media (max-width: 760px) {\n    :root,\n:host {\n        --toolbar-h: 77px;\n    }\n    .intro {\n        padding-bottom: 12px;\n    }\n    .lede {\n        font-size: 16px;\n    }\n    .searchrow {\n        gap: 8px;\n    }\n    #search {\n        font-size: 16px;\n        padding-left: 44px;\n        padding-right: 12px;\n    }\n    #search:not(:placeholder-shown) {\n        padding-right: 76px; \n    }\n    .searchbox > svg {\n        left: 12px;\n    }\n    .kbd {\n        display: none;\n    }\n    #custom-toggle {\n        display: grid;\n        place-items: center;\n        flex: none;\n        width: 52px;\n        height: 52px;\n        padding: 0;\n        color: var(--ct-dark-blue);\n        background: #fff;\n        border: 2px solid var(--ct-dark-blue);\n        border-radius: 6px;\n    }\n    #custom-toggle[aria-expanded='true'] {\n        background: var(--tint);\n    }\n    #custom-toggle svg {\n        width: 22px;\n        height: 22px;\n        fill: none;\n        stroke: currentColor;\n        stroke-width: 2;\n        stroke-linecap: round;\n    }\n    #coll-btn {\n        gap: 6px;\n        padding: 0 8px 0 10px;\n    }\n    #coll-btn .lbl {\n        display: none;\n    }\n    #coll-quick {\n        padding: 0 9px;\n    }\n    .custom {\n        display: none;\n    }\n    .custom.show {\n        display: flex;\n    }\n    .custom .ctl {\n        flex-wrap: wrap;\n        width: 100%;\n    }\n    .swatches {\n        flex-wrap: wrap;\n    }\n    #reset {\n        margin-left: 0;\n    }\n    .grid {\n        grid-template-columns: repeat(\n            auto-fill,\n            minmax(max(104px, calc(var(--sz) + 64px)), 1fr)\n        );\n    }\n    .panel {\n        top: auto;\n        left: 0;\n        width: 100%;\n        max-height: 88vh;\n        border-left: 0;\n        border-top: 1px solid var(--rule);\n        border-radius: 14px 14px 0 0;\n        box-shadow: 0 -12px 32px -12px rgba(0, 33, 77, 0.45);\n    }\n    @keyframes slide-in {\n        from {\n            transform: translateY(24px);\n            opacity: 0;\n        }\n    }\n    .preview {\n        height: 150px;\n    }\n    .preview svg.i {\n        width: 104px;\n        height: 104px;\n    }\n}\n@media (prefers-reduced-motion: reduce) {\n    .panel,\n    #coll-count.bump {\n        animation: none;\n    }\n    .switch .track,\n    .switch .track::after {\n        transition: none;\n    }\n}\n@media (forced-colors: active) {\n    .cell.cur {\n        outline: 2px solid Highlight;\n    }\n    .cell.in {\n        outline: 1px solid Highlight;\n        outline-offset: -1px;\n    }\n    .cell.in .add {\n        forced-color-adjust: none;\n        background: Highlight;\n        color: HighlightText;\n    }\n    .sw input:checked + .dot {\n        outline: 3px solid Highlight;\n        outline-offset: 2px;\n    }\n    .switch input:checked + .track {\n        background: Highlight;\n    }\n}\n";
var HTML = "<div\n    id=\"main\"\n    class=\"gal\"\n>\n    <div class=\"wrap intro\">\n        <p class=\"lede\">\n            Search <span id=\"icon-count\"><\/span> official icons by name or by what they mean. Select an\n            icon to download its SVG file, or use + to collect several and download\n            them together.\n        <\/p>\n    <\/div>\n    <div\n        class=\"toolbar\"\n        id=\"toolbar\"\n    >\n        <div class=\"wrap\">\n            <div\n                class=\"searchrow\"\n                role=\"search\"\n            >\n                <div class=\"searchbox\">\n                    <svg\n                        viewBox=\"0 0 24 24\"\n                        aria-hidden=\"true\"\n                    >\n                        <circle\n                            cx=\"10.5\"\n                            cy=\"10.5\"\n                            r=\"6.5\"\n                        />\n                        <path d=\"M15.5 15.5 21 21\" />\n                    <\/svg>\n                    <label\n                        class=\"vh\"\n                        for=\"search\"\n                        >Search icons by name or meaning<\/label\n                    >\n                    <input\n                        id=\"search\"\n                        type=\"search\"\n                        placeholder=\"Search icons: envelope, calendar, warning…\"\n                        autocomplete=\"off\"\n                        autocapitalize=\"off\"\n                        spellcheck=\"false\"\n                        enterkeyhint=\"search\"\n                    />\n                    <span\n                        class=\"kbd\"\n                        id=\"kbd\"\n                        aria-hidden=\"true\"\n                        >/<\/span\n                    >\n                    <button\n                        type=\"button\"\n                        id=\"clear\"\n                        hidden\n                    >\n                        Clear<span class=\"vh\"> search<\/span>\n                    <\/button>\n                <\/div>\n                <button\n                    type=\"button\"\n                    id=\"custom-toggle\"\n                    aria-expanded=\"false\"\n                    aria-controls=\"custom\"\n                    aria-label=\"Customise icons\"\n                    title=\"Customise\"\n                >\n                    <svg\n                        viewBox=\"0 0 24 24\"\n                        aria-hidden=\"true\"\n                    >\n                        <path d=\"M4 7h9M17 7h3M4 17h3M11 17h9\" />\n                        <circle\n                            cx=\"15\"\n                            cy=\"7\"\n                            r=\"2\"\n                        />\n                        <circle\n                            cx=\"9\"\n                            cy=\"17\"\n                            r=\"2\"\n                        />\n                    <\/svg>\n                <\/button>\n                <div class=\"coll-group\" id=\"coll-group\">\n                <button\n                    type=\"button\"\n                    id=\"coll-btn\"\n                    aria-expanded=\"false\"\n                    aria-controls=\"coll\"\n                >\n                    <svg\n                        viewBox=\"0 0 24 24\"\n                        aria-hidden=\"true\"\n                    >\n                        <path\n                            d=\"M3 7.5a2 2 0 0 1 2-2h4.2l2 2.2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"\n                        />\n                    <\/svg>\n                    <span class=\"lbl\">Collection<\/span>\n                    <span id=\"coll-count\">0<\/span>\n                    <span\n                        class=\"vh\"\n                        id=\"coll-count-words\"\n                        >icons<\/span\n                    >\n                <\/button>\n                <button\n                    type=\"button\"\n                    id=\"coll-quick\"\n                    hidden\n                >\n                    Clear\n                <\/button>\n                <\/div>\n            <\/div>\n            <div\n                class=\"custom\"\n                id=\"custom\"\n                role=\"group\"\n                aria-label=\"Customise icons\"\n            >\n                <div class=\"ctl\">\n                    <span\n                        class=\"ctl-label\"\n                        id=\"colour-label\"\n                        >Colour<\/span\n                    >\n                    <div\n                        class=\"swatches\"\n                        id=\"swatches\"\n                        role=\"radiogroup\"\n                        aria-labelledby=\"colour-label\"\n                    ><\/div>\n                    <span\n                        class=\"colour-name\"\n                        id=\"colour-name\"\n                    ><\/span>\n                <\/div>\n                <div class=\"ctl\">\n                    <label\n                        class=\"ctl-label\"\n                        for=\"stroke\"\n                        >Stroke<\/label\n                    >\n                    <input\n                        id=\"stroke\"\n                        type=\"range\"\n                        min=\"0.5\"\n                        max=\"3\"\n                        step=\"0.25\"\n                        value=\"2\"\n                    />\n                    <output\n                        id=\"stroke-out\"\n                        for=\"stroke\"\n                        >2 px<\/output\n                    >\n                <\/div>\n                <div class=\"ctl\">\n                    <label\n                        class=\"ctl-label\"\n                        for=\"size\"\n                        >Size<\/label\n                    >\n                    <input\n                        id=\"size\"\n                        type=\"range\"\n                        min=\"24\"\n                        max=\"96\"\n                        step=\"4\"\n                        value=\"24\"\n                    />\n                    <output\n                        id=\"size-out\"\n                        for=\"size\"\n                        >24 px<\/output\n                    >\n                <\/div>\n                <div class=\"ctl\">\n                    <label\n                        class=\"switch\"\n                        for=\"nss\"\n                        title=\"Keep lines the same thickness at any size\"\n                    >\n                        <input\n                            type=\"checkbox\"\n                            role=\"switch\"\n                            id=\"nss\"\n                        />\n                        <span\n                            class=\"track\"\n                            aria-hidden=\"true\"\n                        ><\/span>\n                        <span class=\"ctl-label\">Non-scaling stroke<\/span>\n                    <\/label>\n                <\/div>\n                <button\n                    type=\"button\"\n                    id=\"reset\"\n                    aria-label=\"Reset to official style\"\n                    disabled\n                >\n                    <span class=\"long\">Reset to official style<\/span\n                    ><span class=\"short\">Reset<\/span>\n                <\/button>\n            <\/div>\n        <\/div>\n    <\/div>\n    <div class=\"wrap layout\">\n        <nav\n            class=\"cats\"\n            aria-label=\"Icon categories\"\n        >\n            <h2 id=\"cats-h\">Categories<\/h2>\n            <ul id=\"catlist\"><\/ul>\n        <\/nav>\n        <div\n            class=\"content\"\n            id=\"content\"\n            tabindex=\"-1\"\n        >\n            <label\n                class=\"vh\"\n                for=\"catselect\"\n                >Category<\/label\n            >\n            <select id=\"catselect\"><\/select>\n            <div\n                class=\"resultbar\"\n                id=\"resultbar\"\n                hidden\n            >\n                <h2\n                    id=\"result-h\"\n                    tabindex=\"-1\"\n                ><\/h2>\n                <button\n                    type=\"button\"\n                    class=\"linkbtn\"\n                    id=\"all-cats\"\n                    hidden\n                ><\/button>\n            <\/div>\n            <p\n                class=\"vh\"\n                id=\"live\"\n                role=\"status\"\n                aria-live=\"polite\"\n            ><\/p>\n            <p\n                class=\"vh\"\n                id=\"coll-live\"\n                role=\"status\"\n                aria-live=\"polite\"\n            ><\/p>\n            <div\n                class=\"grid\"\n                id=\"resultgrid\"\n                hidden\n            ><\/div>\n            <div\n                class=\"empty\"\n                id=\"empty\"\n                hidden\n            >\n                <h2 id=\"empty-h\"><\/h2>\n                <p>\n                    Try a simpler or more general word, such as “mail” instead of\n                    “newsletter”, or browse a category.\n                <\/p>\n                <p>\n                    If the library has no icon for what you need, ask the web design team\n                    before using one from elsewhere, so state websites stay consistent.\n                <\/p>\n                <p>\n                    <button\n                        type=\"button\"\n                        class=\"linkbtn\"\n                        id=\"empty-clear\"\n                    >\n                        Clear the search\n                    <\/button>\n                <\/p>\n            <\/div>\n            <div id=\"browse\"><\/div>\n            <p\n                class=\"foot-note\"\n                id=\"foot-note\"\n            ><\/p>\n        <\/div>\n    <\/div>\n<\/div>\n<div\n    class=\"panel\"\n    id=\"panel\"\n    role=\"dialog\"\n    aria-modal=\"false\"\n    aria-labelledby=\"panel-name\"\n    hidden\n>\n    <div class=\"panel-head\">\n        <span id=\"panel-kind\">Icon details<\/span>\n        <button\n            type=\"button\"\n            class=\"linkbtn\"\n            id=\"panel-back\"\n            hidden\n        >\n            ‹ Back to collection\n        <\/button>\n        <button\n            type=\"button\"\n            class=\"panel-x\"\n            id=\"panel-close\"\n            aria-label=\"Close icon details\"\n            title=\"Close (Esc)\"\n        >\n            <svg\n                viewBox=\"0 0 24 24\"\n                aria-hidden=\"true\"\n            >\n                <path d=\"M5 5l14 14M19 5 5 19\" />\n            <\/svg>\n        <\/button>\n    <\/div>\n    <div class=\"panel-body\">\n        <div\n            class=\"preview\"\n            id=\"panel-preview\"\n        ><\/div>\n        <h2\n            id=\"panel-name\"\n            tabindex=\"-1\"\n        ><\/h2>\n        <p class=\"meta\">\n            In\n            <button\n                type=\"button\"\n                class=\"linkbtn\"\n                id=\"panel-cat\"\n            ><\/button>\n        <\/p>\n        <p\n            class=\"file\"\n            id=\"panel-file\"\n        ><\/p>\n        <div class=\"actions\">\n            <button\n                type=\"button\"\n                class=\"btn primary\"\n                id=\"download\"\n            >\n                <svg\n                    viewBox=\"0 0 24 24\"\n                    aria-hidden=\"true\"\n                >\n                    <path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\" />\n                <\/svg>\n                Download SVG\n            <\/button>\n            <button\n                type=\"button\"\n                class=\"btn wide\"\n                id=\"panel-add\"\n            ><\/button>\n            <button\n                type=\"button\"\n                class=\"btn\"\n                id=\"copy-svg\"\n            >\n                Copy SVG code\n            <\/button>\n            <button\n                type=\"button\"\n                class=\"btn\"\n                id=\"copy-link\"\n            >\n                Copy link\n            <\/button>\n        <\/div>\n        <p\n            class=\"said\"\n            id=\"said\"\n            role=\"status\"\n            aria-live=\"polite\"\n        ><\/p>\n        <p\n            class=\"style-note\"\n            id=\"style-note\"\n        ><\/p>\n        <h3 id=\"tags-h\">Keywords<\/h3>\n        <div\n            class=\"tags\"\n            id=\"panel-tags\"\n            role=\"group\"\n            aria-labelledby=\"tags-h\"\n        ><\/div>\n    <\/div>\n<\/div>\n<div\n    class=\"panel\"\n    id=\"coll\"\n    role=\"dialog\"\n    aria-modal=\"false\"\n    aria-labelledby=\"coll-h\"\n    hidden\n>\n    <div class=\"panel-head\">\n        <span>Collection<\/span>\n        <button\n            type=\"button\"\n            class=\"panel-x\"\n            id=\"coll-close\"\n            aria-label=\"Close collection\"\n            title=\"Close (Esc)\"\n        >\n            <svg\n                viewBox=\"0 0 24 24\"\n                aria-hidden=\"true\"\n            >\n                <path d=\"M5 5l14 14M19 5 5 19\" />\n            <\/svg>\n        <\/button>\n    <\/div>\n    <div class=\"panel-body\">\n        <h2\n            id=\"coll-h\"\n            tabindex=\"-1\"\n        >\n            Your collection\n        <\/h2>\n        <p\n            class=\"meta\"\n            id=\"coll-sum\"\n        ><\/p>\n        <div\n            class=\"notice\"\n            id=\"coll-notice\"\n            hidden\n        ><\/div>\n        <div\n            class=\"actions\"\n            id=\"coll-actions\"\n        >\n            <button\n                type=\"button\"\n                class=\"btn primary\"\n                id=\"coll-download\"\n            >\n                <svg\n                    viewBox=\"0 0 24 24\"\n                    aria-hidden=\"true\"\n                >\n                    <path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\" />\n                <\/svg>\n                <span id=\"coll-download-label\">Download all (.zip)<\/span>\n            <\/button>\n            <button\n                type=\"button\"\n                class=\"btn\"\n                id=\"coll-copy\"\n            >\n                Copy link\n            <\/button>\n            <button\n                type=\"button\"\n                class=\"btn\"\n                id=\"coll-clear\"\n            >\n                Clear all\n            <\/button>\n        <\/div>\n        <p\n            class=\"said\"\n            id=\"coll-said\"\n            role=\"status\"\n            aria-live=\"polite\"\n        ><\/p>\n        <p\n            class=\"style-note\"\n            id=\"coll-style-note\"\n        ><\/p>\n        <ul\n            class=\"coll-list\"\n            id=\"coll-list\"\n            aria-label=\"Icons in your collection\"\n        ><\/ul>\n        <div\n            class=\"coll-empty\"\n            id=\"coll-empty\"\n            hidden\n        >\n            <p>\n                Nothing here yet. Use the + button in the corner of any icon, or “Add to\n                collection” in its details, to gather the icons you need. Then download\n                them all here as one zip file.\n            <\/p>\n            <p>\n                <button\n                    type=\"button\"\n                    class=\"linkbtn\"\n                    id=\"coll-undo\"\n                    hidden\n                ><\/button>\n            <\/p>\n        <\/div>\n    <\/div>\n<\/div>\n";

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
var KNOWN = [{"id":"art-design","name":"Architecture, Art and Design","zip":"art-and-design.zip"},{"id":"food","name":"Cooking, Food and Beverage","zip":"cooking-and-food.zip"},{"id":"communication","name":"Correspondence and Digital Communication","zip":"correspondance-and-communications.zip"},{"id":"devices","name":"Smart Devices, Technology and Energy","zip":"devices-technology-and-energy.zip"},{"id":"health","name":"Health, Pharmaceutical and Medicine","zip":"health-and-medicine.zip"},{"id":"objects","name":"Household Objects, Hardware and Tools","zip":"object-and-tools.zip"},{"id":"network","name":"Network, Cloud Storage and Data Transfer","zip":"network-storage-and-data.zip"},{"id":"typography","name":"Typography, Editorial and Content","zip":"tyopgraphy-editorial-and-content.zip"},{"id":"education","name":"Education, Chemistry and Science","zip":"education-chemistry-and-science.zip"},{"id":"commerce","name":"E-commerce, Shopping and Business","zip":"ecommerce-shopping-and-business.zip"},{"id":"transportation","name":"Air, Land and Sea Transportation","zip":"air-land-and-sea-transportation.zip"},{"id":"arrows","name":"Arrows, Chevrons and Buttons","zip":"arrows-chevrons-and-buttons.zip"},{"id":"users","name":"Users, Profiles, Settings and Identification","zip":"users-profiles-settings-and-identification.zip"},{"id":"interface","name":"Application Essentials and Interface","zip":"application-essentials-and-interface.zip"},{"id":"brands","name":"Social Media, Web and Tech Brands","zip":"social-media-web-and-tech-brands.zip"},{"id":"time-maps","name":"Time, Road Signs, Maps and Locations","zip":"time-road-signs-maps-and-locations.zip"}]; // the categories we have ids and display names for: [{ id, name, zip }]
var TAGS = {"art-design":{"Crop Icon":"trim|cut|resize|image|photo|edit|frame|design|tool","Cube":"3d|box|block|shape|geometry|dimension|model|design|object","Drop":"droplet|water|liquid|ink|color|fill|blur|paint|raindrop","End Points and Anchor Points":"vector|path|pen tool|nodes|bezier|line|draw|design|graphic|illustration","End Points and Curved Path":"vector|curve|bezier|pen tool|nodes|line|draw|design|graphic|illustration","End Points and Path":"vector|line|segment|pen tool|nodes|bezier|draw|design|graphic|illustration","End Points with Pen Tool":"vector|path|nodes|bezier|anchor|line|draw|design|graphic|illustration","End Points, Path and Anchor Points":"vector|line|pen tool|nodes|bezier|draw|design|graphic|illustration","Eraser":"erase|delete|remove|trash|rub out|clear|undo|correct|edit|tool","Eye Drop":"eyedropper|color picker|pipette|dropper|sample|color|pick color|design|tool","Eye Drop with Liquid":"eyedropper|color picker|pipette|dropper|sample|color|fill|ink|design|tool","Fountain Pen":"write|writing|ink|sign|signature|nib|draw|calligraphy|edit|author","Fountain Pen and Pencil":"write|writing|draw|sketch|edit|ink|stationery|tools|compose|design","Fountain Pen Tip":"nib|write|writing|ink|signature|draw|vector|calligraphy|edit|design","Graph":"chart|plot|data|curve|line chart|statistics|analytics|axis|trend","Grid Icon":"layout|guides|columns|rows|table|squares|alignment|tiles|graph paper|design","Layered Add Screens":"layers|stack|new layer|plus|create|duplicate|windows|artboards|pages|design","Layered Blocked Screens":"layers|stack|disabled|forbidden|not allowed|restricted|hidden|windows|design","Layered Deleted Screens":"layers|stack|delete|remove|trash|close|windows|artboards|design","Layered Locked Screens":"layers|stack|lock|padlock|secure|protected|read only|windows|design","Layered Screens":"layers|stack|windows|artboards|pages|duplicate|copy|overlap|design","Layered Subtract Screens":"layers|stack|minus|remove|delete|trash|windows|artboards|design","Layers":"stack|levels|sheets|overlap|arrange|pile|gis|design|graphic","Layers Add":"stack|new|plus|create|insert|levels|design|graphic","Layers Delete":"stack|remove|trash|close|erase|levels|design|graphic","Layers Locked":"stack|lock|padlock|secure|protected|read only|levels|design","Layers Subtract":"stack|minus|remove|delete|trash|levels|design|graphic","Paint Brush":"paintbrush|painting|art|artist|draw|color|creative|design|illustration|decorate","Paint Brush 2":"paintbrush|painting|art|artist|draw|color|creative|design|illustration|decorate","Paint Brush and Pencil":"paintbrush|painting|art|draw|sketch|creative|design|tools|illustration|art supplies","Paint Brush Tip":"paintbrush|painting|art|artist|draw|color|creative|design|bristles|stroke","Paint Pallette":"palette|colors|color|art|artist|painting|creative|design|arts and culture|theme","Paint Roller":"painting|decorate|wall|home improvement|renovation|color|contractor|house painter|diy","Paint Swatches":"color|colors|samples|palette|pantone|color chart|color scheme|theme|design","Pathfinder Intersect":"combine|merge|shapes|boolean|overlap|intersection|vector|design|graphic","Pathfinder Minus Back":"combine|shapes|boolean|subtract|cut out|remove|vector|design|graphic","Pathfinder Minus Front":"combine|shapes|boolean|subtract|cut out|remove|vector|design|graphic","Pathfinder Outline":"combine|merge|shapes|boolean|stroke|border|vector|design|graphic","Pathfinder Trim":"combine|shapes|boolean|cut|crop|subtract|vector|design|graphic","Pathfinder Unite":"combine|merge|shapes|boolean|join|union|add|vector|design|graphic","Pen and Art Board":"artboard|canvas|draw|drawing|sketch|design|illustration|creative|graphic|tablet","Pencil":"edit|write|writing|draw|sketch|compose|modify|change|update|school","Pencil Tip":"edit|write|writing|draw|sketch|point|lead|modify|design","Pull Down Screen":"projector|projection|presentation|slideshow|display|meeting|classroom|training","Registration Mark":"print|printing|prepress|crosshair|alignment|crop marks|target|design|graphic","Ruler and Pencil":"measure|measurement|draw|drafting|design|plan|blueprint|architecture|school supplies|tools","Scissors":"cut|cutting|snip|trim|clip|shears|crop|craft|edit|tool","Scissors Cutting":"cut|snip|trim|clip|shears|coupon|cut here|dotted line|craft","Sharpener":"pencil|sharpen|school supplies|stationery|classroom|art supplies|tool","Spiral":"swirl|coil|twirl|curl|helix|loop|shape|design|graphic","Spray Paint":"aerosol|can|graffiti|airbrush|color|art|street art|mural|design","Square and Circle":"shapes|basic shapes|geometry|geometric|objects|elements|figures|design|graphic","Square and Triangle":"shapes|basic shapes|geometry|geometric|objects|elements|figures|design|graphic","Square, Circle and Triangle":"shapes|basic shapes|geometry|geometric|objects|elements|figures|design|graphic","Straight Ruler":"measure|measurement|length|scale|inches|size|dimensions|drafting|tool|school supplies","Triangle Ruler":"set square|measure|measurement|angle|drafting|geometry|architecture|blueprint|math|tool","Vector Circle":"shape|ellipse|round|path|anchor points|nodes|bezier|draw|design|graphic","Vector Square":"shape|rectangle|path|anchor points|nodes|bounding box|transform|draw|design|graphic","Vector Triangle":"shape|polygon|path|anchor points|nodes|geometry|draw|design|graphic","Vector X Square":"shape|rectangle|placeholder|image placeholder|frame|bounding box|path|design|graphic","Ven Diagram":"venn|overlap|intersection|circles|compare|sets|relationship|chart|common ground","Watering Pail":"can|garden|gardening|plants|water|grow|bucket|agriculture|landscaping","Watering Pitcher":"can|garden|gardening|plants|water|pour|jug|grow|landscaping","Wave":"water|ocean|sea|beach|flood|curve|sine|squiggle|wavy|line","X Y Axis Chart":"graph|plot|coordinates|data|statistics|math|analytics|grid|report|scatter plot","X Y Z Axis Chart":"graph|3d|three dimensional|plot|coordinates|dimensions|data|math|model","X Y Z Axis Chart Inversed":"graph|3d|three dimensional|plot|coordinates|dimensions|data|math|inverted|flipped"},"food":{"Apple":"fruit|food|nutrition|healthy|healthy eating|produce|snack|orchard|teacher","Apple Bite":"fruit|food|bitten|eaten|nutrition|healthy|snack|produce","Apple Split":"fruit|half|halved|sliced|cut|food|nutrition|healthy|produce","Avocado":"fruit|vegetable|guacamole|healthy|food|produce|nutrition|healthy fat","Banana":"fruit|food|produce|nutrition|healthy|snack|potassium","Barbeque Grill":"bbq|barbecue|cookout|grilling|outdoor cooking|picnic|charcoal|park|summer","Beer Bottle":"alcohol|drink|beverage|brewery|liquor|bar|ale|brew|pub","Beverage Bottle":"drink|soda|water|juice|pop|soft drink|refreshment|container|recycling","Beverage Bottle and Glass":"drink|soda|water|juice|cup|soft drink|refreshment|pour","Beverage Pitcher":"jug|drink|water|juice|lemonade|pour|carafe|iced tea|refreshment","Birthday Cake":"celebration|celebrate|party|candles|dessert|anniversary|bakery|sweet","Blender":"smoothie|mixer|kitchen appliance|appliance|juice|blend|mix|food processor|kitchen","Bread Mixer":"stand mixer|baking|dough|kitchen appliance|appliance|kitchen|bakery|mix|kneading","Butcher's Knife":"cleaver|meat|chop|cut|blade|kitchen|cooking|deli","Camp Fire":"campfire|bonfire|camping|campground|flame|firepit|outdoors|state park|burning","Candy":"sweets|sweet|treat|sugar|confectionery|halloween|dessert|snack|wrapper","Carrot":"vegetable|veggie|produce|food|nutrition|healthy|farm|garden|agriculture","Champagne Bottle":"celebration|celebrate|alcohol|sparkling wine|toast|party|new year|drink|liquor","Cheese Chunk":"dairy|cheddar|swiss|wedge|food|snack|farm|deli","Chef Hat":"cook|cooking|restaurant|kitchen|culinary|food service|toque|baker|dining","Chef Hat 2":"cook|cooking|restaurant|kitchen|culinary|food service|toque|baker|dining","Cherries":"fruit|cherry|food|produce|berries|sweet|nutrition|orchard","Chicken Drumbstick":"drumstick|poultry|meat|leg|food|fried|protein|dinner|turkey","Chili Pepper":"spicy|hot|jalapeno|vegetable|spice|chilli|produce|food|heat","Chopsticks and Bowl":"rice|noodles|ramen|asian food|chinese food|meal|restaurant|takeout|dining","Chopsticks and Sushi":"japanese food|asian food|fish|seafood|roll|restaurant|meal|dining|takeout","Chopsticks and Sushi 2":"japanese food|asian food|fish|seafood|roll|restaurant|meal|dining|takeout","Citrus Juicer":"juice|squeezer|squeeze|orange|lemon|reamer|kitchen|fruit|breakfast","Cocktail":"drink|alcohol|martini|bar|liquor|mixed drink|beverage|happy hour|nightlife","Cocktail 2":"drink|alcohol|martini|bar|liquor|mixed drink|beverage|happy hour|nightlife","Cocktail with Straw":"drink|alcohol|bar|liquor|mixed drink|beverage|happy hour|tropical|nightlife","Coffee Bean":"caffeine|espresso|roast|cafe|java|drink|beverage|brew","Cold Beverage":"drink|soda|iced|cup|straw|soft drink|pop|refreshment|takeout|juice","Cold Beverage 2":"drink|soda|iced|cup|straw|soft drink|pop|refreshment|takeout|juice","Cookie Bite":"biscuit|dessert|sweet|snack|treat|bakery|baking|bitten|chocolate chip","Cooking Knife":"blade|cut|chop|slice|kitchen|utensil|cutlery|sharp|chef","Cork Screw":"corkscrew|wine opener|bottle opener|wine|opener|bar|uncork","Croissant":"pastry|bakery|breakfast|bread|baked goods|french|cafe|food","Cup of Coffee":"mug|drink|hot drink|beverage|cafe|caffeine|espresso|latte|break|breakfast","Cupcake":"dessert|sweet|bakery|muffin|cake|treat|baking|party|birthday","Desk Bell":"reception|hotel|ring|concierge|customer service|service|help|check in|lodging","Desk Bell and Clock":"reception|hotel|ring|customer service|service|time|hours|wait time|check in","Doughnut Bite":"donut|dessert|sweet|pastry|bakery|snack|treat|bitten|breakfast","Egg":"breakfast|food|protein|poultry|farm|dairy|chicken|hatch","Egg Sunnyside Up":"fried|breakfast|food|yolk|protein|brunch|diner|sunny side up","Fork":"utensil|cutlery|silverware|flatware|eat|dining|food|restaurant|meal","Fork and Knife":"utensils|cutlery|silverware|flatware|eat|dining|restaurant|food|meal|lunch","Fork and Knife 2":"utensils|cutlery|silverware|flatware|eat|dining|restaurant|food|meal|lunch","Fork and Spoon":"utensils|cutlery|silverware|flatware|eat|dining|restaurant|food|meal|lunch","Fork, Spoon and Knife":"utensils|cutlery|silverware|flatware|eat|dining|restaurant|food|meal|place setting","French Fries":"chips|fast food|potato|snack|side|food|junk food|takeout|restaurant","Glass of Champagne":"flute|toast|cheers|celebration|celebrate|sparkling wine|alcohol|drink|party","Glass of Water":"drink|drinking water|tap|hydration|hydrate|beverage|cup|thirsty","Glass of Wine":"alcohol|drink|winery|vineyard|bar|liquor|beverage|goblet|wineglass","Glass of Wine 2":"alcohol|drink|winery|vineyard|bar|liquor|beverage|goblet|wineglass","Grapes":"fruit|vineyard|wine|bunch|food|produce|nutrition|healthy","Hamburger":"burger|cheeseburger|fast food|sandwich|beef|lunch|restaurant|junk food|meal","Hot Cup of Tea":"drink|beverage|teacup|mug|steam|cafe|warm|herbal|break","Hot Cup of Water":"drink|beverage|steam|mug|warm|boiling|tea|coffee","Hot Dog":"hotdog|frankfurter|sausage|wiener|fast food|bun|cookout|lunch|ballpark","Hot Mug of Tea":"drink|beverage|cup|teacup|steam|cafe|warm|herbal|break","Hot Mug of Water":"drink|beverage|cup|steam|warm|boiling|tea|coffee","Ice Cream Cone":"dessert|sweet|frozen|treat|gelato|summer|soft serve|scoop|dairy","Jam":"jelly|preserves|jar|spread|marmalade|fruit|breakfast|canning","Ketchup Bottle":"condiment|sauce|tomato|catsup|squeeze|mustard|fast food|topping","Kettle":"teapot|tea|boil|boiling|hot water|kitchen|appliance|stove|brew","Kettle on Burner":"teapot|tea|boil|boiling|stove|stovetop|hot water|kitchen|cooking|gas","Knife":"blade|cut|slice|utensil|cutlery|silverware|kitchen|sharp|dining","Ladle":"soup|spoon|scoop|serve|serving|utensil|kitchen|cooking|stew","Lemon":"citrus|fruit|sour|lemonade|lime|produce|food|yellow|juice","Lollipop":"candy|sucker|sweet|sweets|treat|sugar|kids|lolly|dessert","Lollipop 2":"candy|sucker|sweet|sweets|treat|sugar|kids|lolly|dessert","Mango":"fruit|tropical|produce|food|nutrition|healthy|sweet","Margarita":"cocktail|drink|alcohol|tequila|bar|liquor|mixed drink|beverage|happy hour","Meal":"food|dinner|lunch|breakfast|plate|dish|dining|restaurant|eat|nutrition","Microwave":"oven|appliance|kitchen appliance|kitchen|heat|reheat|cook|cooking","Mug of Beer":"alcohol|drink|pint|stein|brewery|bar|pub|ale|lager|liquor","Mushroom":"fungus|fungi|vegetable|toadstool|produce|food|foraging|nature","Oven Mit":"mitt|mitten|glove|pot holder|potholder|baking|kitchen|cooking|hot","Pear":"fruit|produce|food|nutrition|healthy|orchard|snack","Pear and Apple":"fruit|fruits|produce|food|nutrition|healthy|healthy eating|orchard|snack","Pear Split":"fruit|half|halved|sliced|cut|food|produce|nutrition|healthy","Pepper Grinder":"mill|peppermill|spice|seasoning|season|salt|shaker|kitchen|cooking","Pizza Slice":"pie|pepperoni|pizzeria|fast food|italian|lunch|takeout|restaurant|food","Popsicle Bite":"ice pop|ice lolly|ice cream|frozen|treat|dessert|summer|sweet|bitten","Pot":"cooking|saucepan|stockpot|pan|boil|soup|stew|kitchen|cookware","Pretzel":"snack|bread|baked goods|bakery|salty|twist|food","Recipe":"cookbook|instructions|ingredients|directions|cooking|cook|menu|how to|card","Refrigerator":"fridge|freezer|icebox|appliance|kitchen appliance|kitchen|cold storage|cooler|food storage","Sandwich and Cold Beverage":"lunch|meal|drink|soda|combo|fast food|takeout|deli|sub|snack","Scale":"kitchen|weigh|weight|measure|measuring|grams|ounces|portion|baking|weights and measures","Shish Kebab":"skewer|kabob|kebob|grill|grilled|bbq|barbecue|meat|cookout","Slurpee Cup":"slushie|slushy|frozen drink|icee|cold drink|soda|straw|beverage|to-go","Spoon":"utensil|cutlery|silverware|flatware|eat|soup|dining|teaspoon|tablespoon","Strawberry":"fruit|berry|produce|food|sweet|nutrition|healthy|farm|pick your own","Sundae":"ice cream|dessert|sweet|treat|frozen|scoop|dairy|parlor","Timer 1":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 2":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 3":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 4":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 5":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 6":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 7":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Timer 8":"clock|dial|countdown|time|stopwatch|minutes|duration|kitchen|cooking time|wait time","Toast":"bread|breakfast|slice|toaster|food|bakery|grain|loaf","Toast Multiple Slices":"bread|breakfast|toaster|food|bakery|grain|loaf|sliced","Watermelon":"fruit|melon|summer|slice|produce|food|picnic|nutrition","Wine Bottle":"alcohol|drink|winery|vineyard|liquor|bar|beverage|liquor store|package store","Wine Glass":"alcohol|drink|winery|vineyard|bar|liquor|beverage|goblet|stemware"},"communication":{"Add Correspondence":"envelope|email|letter|message|mail|new message|plus|create|compose","At Symbol in Correspondence":"envelope|email|letter|message|mail|email address|contact|at sign|newsletter","At Symbol in Correspondence 2":"envelope|email|letter|message|mail|email address|contact|at sign|newsletter","At Symbol Phone":"email|mobile|cellphone|smartphone|contact|email address|at sign|online|handle","Business Mail":"envelope|email|letter|message|office|work|official|professional|post","Business Mail Multiple":"envelope|email|letter|message|office|official|professional|bulk|mailing list|mass mailing","Chat Alert Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|notification|warning|important","Chat Alert Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|notification|warning|important","Chat Alert Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|notification|warning|important","Chat Exchange Dialoge Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|dialog|reply","Chat Exchange Dialoge Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|dialog|reply","Chat Exchange Dialoge Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|dialog|reply","Chat Exchange Dialoge Icon 4":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|dialog|reply","Chat Exchange Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|reply|back and forth","Chat Exchange Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|reply|back and forth","Chat Exchange Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|dialogue|reply|back and forth","Chat Hashtag Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|social media|pound sign|topic","Chat Hashtag Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|social media|pound sign|topic","Chat Hashtag Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|social media|pound sign|topic","Chat Heart Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|love|like|favorite","Chat Heart Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|love|like|favorite","Chat Heart Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|love|like|favorite","Chat Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|contact us|messaging|help","Chat Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|contact us|messaging|help","Chat Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|contact us|messaging|help","Chat Like Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|thumbs up|approve|positive","Chat Like Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|thumbs up|approve|positive","Chat Like Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|thumbs up|approve|positive","Chat Music Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|note|song|audio","Chat Music Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|note|song|audio","Chat Music Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|note|song|audio","Chat Question Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|help|faq|ask","Chat Question Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|help|faq|ask","Chat Question Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|help|faq|ask","Chat Quote Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|quotation|testimonial|citation","Chat Quote Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|quotation|testimonial|citation","Chat Quote Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|quotation|testimonial|citation","Chat Sleep Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|snooze|away|idle","Chat Sleep Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|snooze|away|idle","Chat Sleep Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|snooze|away|idle","Chat Smile Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|happy|emoji|smiley face","Chat Smile Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|happy|emoji|smiley face","Chat Smile Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|happy|emoji|smiley face","Chat Standby Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|typing|waiting|dots","Chat Standby Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|typing|waiting|dots","Chat Standby Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|typing|waiting|dots","Chat Text Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|sms|texting|written","Chat Text Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|sms|texting|written","Chat Text Icon 3":"speech bubble|comment|message|conversation|talk|discussion|feedback|sms|texting|written","Chat Writing Icon":"speech bubble|comment|message|conversation|talk|discussion|feedback|typing|compose|pencil","Chat Writing Icon 2":"speech bubble|comment|message|conversation|talk|discussion|feedback|typing|compose|pencil","Content in Correspondence":"envelope|email|letter|message|mail|open|read|document|attachment|newsletter","Content in Correspondence 2":"envelope|email|letter|message|mail|open|read|document|attachment|newsletter","Content in Correspondence 3":"envelope|email|letter|message|mail|open|read|document|attachment|newsletter","Correspondence":"envelope|email|letter|message|mail|contact|contact us|inbox|post","Decline Phone Call":"telephone|hang up|reject|refuse|end|cancel|ignore|busy","Delete Correspondence":"envelope|email|letter|message|mail|trash|remove|discard|erase","Deny Correspondence":"envelope|email|letter|message|mail|block|reject|spam|junk|unsubscribe","Download Correspondence":"envelope|email|letter|message|mail|receive|save|get|arrow down|incoming","Express Mail":"envelope|email|letter|message|fast|priority|urgent|rush|delivery|overnight","Favorites Correspondence":"envelope|email|letter|message|mail|star|important|bookmark|saved|priority","Forward Correspondence":"envelope|email|letter|message|mail|share|send|pass along|arrow|fwd","Inbox Mail Bin":"envelope|email|letter|message|tray|mailbox|empty|received|in tray","Inbox Mail Bin with Mail":"envelope|email|letter|message|tray|mailbox|new message|unread|received","Incoming Mail Inbox Mail Bin":"envelope|email|letter|message|tray|mailbox|receive|received|download|arrow down","Incoming Phone Call":"telephone|ringing|receive|answer|inbound|contact|hotline|helpline|support","Lock Correspondence":"envelope|email|letter|message|mail|secure|encrypted|private|padlock|confidential","Megaphone":"announcement|announce|bullhorn|loudspeaker|news|press release|alert|broadcast|outreach","Megaphone Cheer":"announcement|announce|bullhorn|loudspeaker|celebrate|rally|promotion|news|broadcast|shout","On Hold Phone Call":"telephone|pause|paused|waiting|wait|queue|contact|support|helpline","Open Correspondence":"envelope|email|letter|message|mail|read|opened|view|unsealed","Open Correspondence 2":"envelope|email|letter|message|mail|read|opened|view|unsealed","Outgoing Mail Inbox Mail Bin":"envelope|email|letter|message|tray|outbox|sent|send|upload|arrow up","Outgoing Phone Call":"telephone|dial|dialing|outbound|contact|hotline|helpline|support","Phone":"call|telephone|contact|contact us|hotline|helpline|support|customer service|handset","Phone 2":"call|telephone|contact|contact us|hotline|helpline|support|customer service|handset","Phone book":"directory|contacts|address book|telephone|call|staff directory|phonebook|numbers|contact list","Phone Incoming Call":"telephone|ringing|receive|answer|inbound|contact|hotline|helpline|support","Phone Outgoing Call":"telephone|dial|dialing|outbound|contact|hotline|helpline|support","Phone Ringing Call":"telephone|ring|incoming|answer|contact|hotline|helpline|support","Record Icon":"recording|rec|audio|voice|capture","Reload Correspondence":"envelope|email|letter|message|mail|refresh|sync|resend|retry|update","Reply Correspondence":"envelope|email|letter|message|mail|respond|response|answer|write back|return","Restrict Phone":"no calls|do not call|block|blocked|prohibited|banned|not allowed|telephone|cellphone|mobile","Return Phone Call":"telephone|callback|redial|reply|respond|missed|contact|follow up","Search Correspondence":"envelope|email|letter|message|mail|find|magnifying glass|look up|filter","Send Mail":"envelope|email|letter|message|submit|deliver|outgoing|contact us|post","Sent Correspondence":"envelope|email|letter|message|mail|delivered|send|outgoing|submitted|done","Speaker Phone Call":"telephone|speakerphone|loud|volume|hands-free|audio|conference|sound","Subtract Correspondence":"envelope|email|letter|message|mail|minus|remove|trash|delete|unsubscribe","Text Message Phone":"sms|texting|mobile|cellphone|smartphone|chat|alerts|notification|speech bubble","Text Message Phone 2":"sms|texting|mobile|cellphone|smartphone|chat|alerts|notification|speech bubble","Text Message Phone 3":"sms|texting|mobile|cellphone|smartphone|chat|alerts|notification|speech bubble","Two-way Phone Call":"telephone|conversation|talk|incoming|outgoing|back and forth|contact|hotline|helpline","Upload Correspondence":"envelope|email|letter|message|mail|send|submit|arrow up|outgoing|attach","Write Correspondence":"envelope|email|letter|message|mail|compose|new message|pencil|edit|draft"},"devices":{"30Pin Charger USB Sync Cable":"cord|wire|iphone|ipod|connector|charging|plug|power|lightning","Battery 0% Charged":"empty|dead|power|energy|drained|level|low|flat","Battery 20% Charged":"low|power|energy|level|almost empty|draining|one bar","Battery 40% Charged":"power|energy|level|less than half|medium|partial|two bars","Battery 60% Charged":"power|energy|level|half|medium|partial|three bars","Battery 80% Charged":"power|energy|level|almost full|nearly full|high|four bars","Battery 100% Charged":"full|power|energy|level|complete|max|ready","Battery Charging":"power|energy|plugged in|electricity|electric|lightning bolt|recharge","Battery Fully Charged":"full|power|energy|complete|100%|level|ready","Battery Low Alert":"warning|error|problem|attention|power|energy|dying|empty|recharge","Battery Malfunction":"error|warning|problem|broken|fault|failure|power|energy|dead","CC Camera":"cctv|security|surveillance|closed circuit|video|monitoring|safety|recording","CD-DVD":"disc|disk|compact disc|music|movie|media|blu-ray|software|album","Desktop Computer":"pc|mac|imac|monitor|screen|workstation|technology|online","Desktop Computer Screen":"pc|monitor|display|mac|imac|workstation|technology|online","Desktop Computer Screen 2":"pc|monitor|display|mac|imac|workstation|technology|online","Desktop Computer Vintage":"pc|old|retro|classic|monitor|crt|legacy|technology|mac","Desktop Printer":"print|printing|printout|paper|hard copy|office|inkjet|laser|copy","Disk Floppy":"save|diskette|storage|retro|old|data|file|backup","Diskette Back":"floppy|disk|save|storage|retro|old|data|backup","Diskette Front":"floppy|disk|save|storage|retro|old|data|backup","Do Not Use Smart Phone":"no phones|cellphone|mobile|iphone|prohibited|banned|forbidden|silence|distracted driving","DVD Player Power On":"movie|video|disc|media|blu-ray|entertainment|film|device","Flat Screen Television":"tv|monitor|display|hdtv|video|broadcast|media|entertainment|watch","Hard Drive":"storage|disk|hdd|data|backup|computer|memory|save","iPod":"music|mp3 player|audio|apple|songs|podcast|media player|listen","Joystick":"game|gaming|controller|video game|arcade|play|gamepad|recreation","Joystick with Button":"game|gaming|controller|video game|arcade|play|gamepad|recreation","Keyboard":"type|typing|keys|computer|pc|input|enter|data entry","Keyboard Wireless":"type|typing|keys|computer|pc|input|bluetooth|cordless|data entry","Laptop":"computer|pc|notebook|macbook|chromebook|portable|online|technology|remote work","Laptop and Smart Phone":"computer|pc|notebook|cellphone|mobile|iphone|devices|responsive|technology|online","Laptop with Keyboard":"computer|pc|notebook|macbook|chromebook|portable|online|technology","Light Switch":"power|on off|toggle|electricity|electric|energy|lighting|utilities","Mouse Scroll Down":"computer|pc|pointer|click|cursor|scrolling|wheel|more below","Mouse Two-button":"computer|pc|pointer|click|cursor|input|right click|device","Mouse Wheel":"computer|pc|pointer|click|cursor|scroll|input|device","Nintendo Game Boy":"gameboy|video games|gaming|handheld|console|retro|play|recreation","Nintendo Switch":"video game|gaming|games|handheld|console|controller|play|recreation","Phone Contact List":"contacts|address book|directory|cellphone|mobile|people|phonebook|names|call","Power Cord":"plug|cable|wire|electricity|electric|energy|outlet|charger|utilities","Projector":"presentation|slideshow|slides|powerpoint|movie|screen|meeting|display|video","Radio Vintage":"broadcast|fm|am|music|news|old|retro|station|audio|listen","Radio Vintage 2":"broadcast|fm|am|music|news|old|retro|station|audio|listen","Radio Vintage 3":"broadcast|fm|am|music|news|old|retro|station|audio|listen","Remote Control":"tv|television|clicker|channel|buttons|controller|media|device","Router":"wi-fi|wifi|wireless|internet|network|modem|broadband|connection|online","SD Card":"memory|storage|camera|data|flash|photos|microsd|media","Shredder":"shred|paper|destroy|documents|confidential|privacy|disposal|records|secure","Sim Card":"cellphone|mobile|phone|carrier|chip|cellular|network|data plan","Smart Phone":"cellphone|mobile|iphone|android|smartphone|cell|device|call|app|text","Smart Phone 3G":"cellphone|mobile|iphone|smartphone|cellular|network|data|signal|coverage","Smart Phone 4G":"cellphone|mobile|iphone|smartphone|cellular|network|data|signal|coverage|lte","Smart Phone 5G":"cellphone|mobile|iphone|smartphone|cellular|network|data|signal|coverage|broadband","Smart Phone and Desktop Computer Screen":"cellphone|mobile|iphone|pc|monitor|devices|responsive|technology|multi-device","Smart Phone Charging":"cellphone|mobile|iphone|smartphone|battery|power|plugged in|recharge|charger","Smart Phone Front and Back":"cellphone|mobile|iphone|android|smartphone|device|camera|both sides","Smart Phone Horizontal":"cellphone|mobile|iphone|smartphone|landscape|sideways|orientation|device","Smart Phone Refresh":"cellphone|mobile|iphone|smartphone|reload|update|sync|restart","Smart Phone Revert":"cellphone|mobile|iphone|smartphone|undo|reset|restore|rollback|go back","Smart Phone Rotate":"cellphone|mobile|iphone|smartphone|orientation|landscape|portrait|turn|flip","Smart Watch":"smartwatch|wearable|wristwatch|fitbit|fitness tracker|time|clock|device","Smart Watch 2":"smartwatch|wearable|wristwatch|fitbit|fitness tracker|time|clock|device","Tablet":"ipad|computer|touchscreen|device|mobile|kindle|android|e-reader|screen","Tablet and Desktop Computer Screen":"ipad|pc|monitor|touchscreen|devices|responsive|technology|multi-device","Tablet and Smart Phone":"ipad|cellphone|mobile|iphone|touchscreen|devices|responsive|technology|multi-device","Tablet and Smart Phone 2":"ipad|cellphone|mobile|iphone|touchscreen|devices|responsive|technology|multi-device","Tablet Charging":"ipad|device|touchscreen|battery|power|plugged in|recharge|charger","Tablet Front and Back":"ipad|device|touchscreen|mobile|computer|camera|both sides","Tablet Horizontal":"ipad|device|touchscreen|mobile|landscape|sideways|orientation","Tablet Rotate Left":"ipad|device|touchscreen|orientation|landscape|portrait|turn|counterclockwise","Tablet Rotate Right":"ipad|device|touchscreen|orientation|landscape|portrait|turn|clockwise","Tablet, Smart Phone and Screen":"ipad|cellphone|mobile|iphone|computer|pc|monitor|devices|responsive|multi-device","Telephone":"phone|call|contact|contact us|landline|hotline|helpline|dial|number","Television Vintage":"tv|old|retro|broadcast|antenna|media|video|channel|crt","Television Vintage 2":"tv|old|retro|broadcast|antenna|media|video|channel|crt","Two-prong and Grounding Outlet":"power|electricity|electric|socket|plug|wall|receptacle|three-prong|energy|utilities","Two-prong Plug":"power|electricity|electric|outlet|socket|cord|energy|utilities","USB Remote Drive":"external|storage|backup|portable|data|memory|hard disk|flash","USB Thumb Drive":"flash|memory stick|stick|storage|portable|data|backup|files","USB-Firmware Cable":"cord|wire|connector|firewire|plug|data transfer|charger|sync","Using Smart Phone Hand":"cellphone|mobile|iphone|smartphone|touch|tap|holding|finger|texting|app","Using Tablet Digital Pen":"ipad|stylus|apple pencil|draw|write|sign|signature|e-signature|touchscreen","Using Tablet Hand":"ipad|touch|tap|swipe|touchscreen|holding|finger|device|app","Webcam":"camera|video call|video conference|zoom|teams|virtual meeting|online meeting|streaming|live"},"health":{"Ambulance":"emergency|ems|emt|paramedic|911|hospital|rescue|first responder|medical transport|urgent care","Band-Aid":"bandage|bandaid|plaster|first aid|injury|wound|cut|adhesive bandage|heal|care","Band-Aids Cross Over":"bandage|bandaid|plaster|first aid|injury|wound|cut|heal|crossed","Brain":"mental health|mind|neurology|psychology|thinking|think|behavioral health|intelligence|cognitive|dementia","Capsule":"pill|medicine|medication|drug|prescription|pharmacy|rx|pharmaceutical|dose|opioid","Capsule Open":"pill|medicine|medication|drug|prescription|pharmacy|rx|powder|dose","ECG Line":"ekg|heartbeat|pulse|heart rate|electrocardiogram|cardiology|cardiac|vital signs|heart|health","ECG Monitor Wristband":"ekg|heartbeat|pulse|heart rate|fitness tracker|activity tracker|smartwatch|wearable|watch","EKG Line":"ecg|heartbeat|pulse|heart rate|electrocardiogram|cardiology|cardiac|vital signs|heart|health","Electronic Thermometer":"temperature|fever|digital|sick|flu|illness|covid|checkup|measure","Genes":"dna|genetics|genome|double helix|chromosome|heredity|biology|research|genetic testing","Heart Rate Monitor":"ekg|ecg|heartbeat|pulse|vital signs|vitals|cardiology|cardiac|hospital|screen","Hospital":"medical center|clinic|emergency room|er|health care|healthcare|building|doctor|emergency|facility","Hospital 2":"medical center|clinic|emergency room|er|health care|healthcare|building|doctor|emergency|facility","Hospital Symbol in a Circle":"medical|emergency|emergency room|er|health care|healthcare|clinic|road sign|h sign","Hospital Symbol in a Square":"medical|emergency|emergency room|er|health care|healthcare|clinic|road sign|h sign","IV Bag":"intravenous|drip|infusion|fluids|saline|hospital|treatment|transfusion|blood|chemotherapy","IV Bag with Drop":"intravenous|drip|infusion|fluids|saline|hospital|treatment|transfusion|blood|chemotherapy","Medical Book":"health|handbook|manual|reference|guide|textbook|health education|medicine|resources","Medical Briefcase":"first aid|first aid kit|kit|doctor|physician|doctor bag|emergency kit|health|supplies","Medical Chart":"clipboard|patient record|health record|records|report|doctor|diagnosis|results|health|patient","Medical Cross Symbol":"plus|first aid|health|hospital|healthcare|health care|emergency|clinic|pharmacy|doctor","Medical Cross Symbol 2":"plus|first aid|health|hospital|healthcare|health care|emergency|clinic|pharmacy|doctor","Medical File":"folder|records|health record|patient record|document|history|patient|health|doctor|paperwork","Medical Forceps":"tweezers|clamp|tongs|surgery|surgical|surgeon|instrument|tool|operation|hospital","Medical Phone Call":"telehealth|telemedicine|hotline|helpline|nurse line|crisis line|emergency|telephone|doctor|911","Medical Shield":"health insurance|insurance|coverage|protection|protected|immunity|safety|health|healthcare|medicaid","Medical Symbol":"caduceus|staff|snake|health|healthcare|doctor|physician|medicine|clinic|hospital","Medical Vial":"vaccine|medicine|medication|bottle|drug|injection|dose|ampoule|pharmacy|insulin","Microscope":"lab|laboratory|science|research|testing|biology|pathology|magnify|scientist|study","Paramedic Symbol":"star of life|ems|emt|ambulance|emergency|emergency medical|first responder|rescue|911","Ribbon":"awareness|cancer|breast cancer|support|cause|hiv|aids|campaign|charity|memorial","Scale":"weight|weigh|weighing|bmi|obesity|fitness|diet|bathroom|pounds|wellness","Scalpel":"surgery|surgical|surgeon|knife|blade|operation|incision|cut|hospital|procedure","Siren":"emergency|alarm|alert|warning|urgent|ambulance|police|flashing light|beacon|911","Sperm":"fertility|reproduction|reproductive health|conception|pregnancy|family planning|sexual health|biology","Stethoscope":"doctor|physician|nurse|checkup|exam|clinic|medical|health care|healthcare|primary care","Stretcher":"gurney|emergency|ambulance|patient|hospital bed|paramedic|ems|injury|rescue|transport","Syringe":"vaccine|vaccination|immunization|shot|flu shot|booster|injection|inject|needle|insulin","Tablet":"pill|medicine|medication|drug|prescription|pharmacy|rx|aspirin|dose|pharmaceutical","Test Tube":"lab|laboratory|testing|results|sample|specimen|science|chemistry|experiment|research","Test Tube with Liquid":"lab|laboratory|testing|results|sample|specimen|science|chemistry|experiment|fluid","Toilet Paper":"bathroom|restroom|washroom|tissue|toiletries|hygiene|roll|tp|supplies|sanitation","Tooth":"dentist|dental|dental care|dentistry|teeth|oral health|molar|cavity|orthodontist","Toothbrush and Toothpaste":"dental|dentist|dental care|teeth|brushing|brush teeth|oral health|oral hygiene|hygiene","Toothpaste":"dental|dentist|dental care|teeth|brushing|oral health|oral hygiene|hygiene|tube","Wheelchair Icon":"accessibility|accessible|disability|disabled|handicap|handicapped|ada|mobility|accommodation|parking"},"objects":{"8 Ball Billiards":"pool|eight|cue|snooker|pool table|game|sport|recreation","Balloons":"party|celebration|birthday|balloon|festive|event|congratulations|fun|decoration|anniversary","Baseball":"sport|ball|game|athletics|recreation|parks|softball|little league|mlb|team","Baseball and Bat":"sport|ball|game|athletics|recreation|parks|softball|little league|batting","Basketball":"sport|ball|game|athletics|recreation|parks|hoops|court|nba|team","Basketball Board and Basket":"hoop|backboard|net|sport|game|athletics|recreation|parks|court|goal","Bedroom Lamp":"light|lighting|bedside|nightstand|lampshade|furniture|home|house|night light|electricity","Bikini":"swimsuit|swimwear|bathing suit|beach|swimming|pool|summer|clothes|apparel|fashion","Binoculars":"search|find|look|view|watch|explore|zoom|scout|bird watching|wildlife viewing","Bishop Chess Piece":"game|board game|strategy|tactics|planning|play|recreation|pawn","Bow and Arrow":"archery|archer|hunting|hunting license|target|aim|shoot|sport|recreation","Bowling Ball":"sport|game|recreation|athletics|bowl|alley|tenpin|strike|leisure","Bowling Pin":"sport|game|recreation|athletics|bowl|alley|tenpin|strike|leisure","Box Cutter":"utility knife|knife|blade|cut|razor|stanley knife|sharp|open package|tool|hardware","Cleats":"shoes|footwear|boots|spikes|soccer|football|sport|athletics|clothes|apparel","Desk Lamp":"light|lighting|office|study|work|reading light|task light|homework|furniture|electricity","Diamond":"gem|jewel|jewelry|gemstone|precious|valuable|luxury|premium|quality|value","Diamond Ring":"engagement|wedding|marriage|marriage license|proposal|jewelry|gem|bride|valuable","Door Knob Sign":"do not disturb|hanger|hotel|lodging|hospitality|privacy|tag|notice|room","Dress":"clothes|clothing|apparel|fashion|gown|women|outfit|garment|wardrobe|retail","Fish Hook":"fishing|fishing license|angling|angler|bait|lure|tackle|sport|recreation|outdoors","Flashlight":"torch|light|emergency|emergency kit|preparedness|power outage|blackout|dark|search|tool","Flat-head Screwdriver":"tool|repair|fix|maintenance|hardware|construction|build|screw|settings|diy","Folded Shirt":"clothes|clothing|apparel|fashion|garment|top|laundry|wardrobe|donation|retail","Football":"sport|ball|game|athletics|recreation|parks|nfl|pigskin|touchdown|team","Funnel":"filter|filtering|sort|refine|narrow down|pour|strain|conversion|tool","Glasses":"eyeglasses|spectacles|eyewear|vision|sight|reading|optometrist|eye care|view|accessibility","Golf Ball and Tee":"golfing|course|driving range|club|sport|game|athletics|recreation|parks|leisure","Guitar":"music|instrument|acoustic|band|concert|musician|song|arts|entertainment|performance","Hammer":"tool|repair|fix|maintenance|construction|build|hardware|nail|carpentry|diy","Hanger":"clothes|clothing|coat|closet|wardrobe|apparel|fashion|laundry|dry cleaning|retail","Hanger and Cloth":"clothes|clothing|closet|wardrobe|apparel|fashion|laundry|dry cleaning|towel|garment","Iron":"ironing|laundry|clothes|press|steam|wrinkles|appliance|household|housework|chores","Kite":"fly|flying|wind|toy|play|kids|fun|outdoors|recreation|parks","Knight Chess Piece":"horse|game|board game|strategy|tactics|planning|play|recreation","Lego Block Piece":"brick|building blocks|toy|kids|children|play|build|construction|module|component","Lego Block Piece 2":"brick|building blocks|toy|kids|children|play|build|construction|module|component","Oil Can":"lubricant|lubricate|grease|engine|machine|mechanic|maintenance|repair|tool|hardware","Open-end Wrench":"spanner|tool|repair|fix|maintenance|hardware|construction|build|mechanic|settings","Open-end Wrench and Hammer":"spanner|tools|repair|fix|maintenance|hardware|construction|build|under construction|settings","Open-end Wrench and Screwdriver":"spanner|tools|repair|fix|maintenance|hardware|construction|build|settings|configuration","Paper Origami Boat":"folded|folding|ship|sail|float|craft|art|toy|kids|play","Paper Origami Goose":"bird|crane|swan|folded|folding|craft|art|peace|japanese","Parallel Clamp Tool":"vise|vice|grip|hold|woodworking|carpentry|workshop|repair|hardware|construction","Ping Pong Paddle":"table tennis|racket|bat|sport|game|recreation|athletics|play|leisure","Pocket Knife":"swiss army|penknife|multitool|blade|cut|camping|outdoors|utility|tool|hardware","Pork Pie Hat":"cap|headwear|fedora|clothes|clothing|apparel|fashion|accessory|style","Present":"gift|box|ribbon|birthday|holiday|christmas|celebration|surprise|reward|giving","Puzzle Piece":"jigsaw|plugin|extension|module|integration|solution|problem solving|fit|game|autism awareness","Razor Blade":"shave|shaving|grooming|sharp|cut|cutter|scraper|tool|hardware","Rings":"ring|wedding|wedding bands|marriage|marriage license|engagement|jewelry|couple|circles","Rocket Firework":"fireworks|celebration|fourth of july|independence day|new year|party|festival|holiday|pyrotechnics|launch","Rubber Duck":"ducky|duckling|bath|bathtub|bath toy|toy|kids|children|baby|play","Rubi":"ruby|gem|gemstone|jewel|jewelry|precious stone|crystal|valuable|diamond","Safety Pin":"fasten|fastener|clip|attach|secure|sewing|needle|diaper|baby|clothing","Saw":"tool|handsaw|cut|wood|carpentry|woodworking|construction|build|repair|hardware","Shoelace":"shoe|shoes|laces|footwear|sneaker|tie|bow|knot|clothes|apparel","Shovel":"dig|digging|spade|tool|garden|gardening|landscaping|construction|excavation|snow removal","Single Head Open-end Wrench":"spanner|tool|repair|fix|maintenance|hardware|construction|build|mechanic|settings","Single Head Open-end Wrench and Screwdriver":"spanner|tools|repair|fix|maintenance|hardware|construction|build|settings|configuration","Sneaker":"shoe|shoes|footwear|trainers|running|athletic shoe|sport|exercise|clothes|apparel","Snorkling Gear":"snorkeling|snorkel|mask|goggles|diving|scuba|swimming|beach|water sports|recreation","Soccer Field":"pitch|football|goal|turf|stadium|sport|game|athletics|recreation|parks","Sofa":"couch|loveseat|furniture|living room|seat|seating|lounge|home|waiting room|interior","Sofa Chair":"armchair|recliner|couch|furniture|living room|seat|seating|lounge|home|waiting room","Sparkler":"fireworks|sparkle|celebration|fourth of july|independence day|new year|party|festive|holiday|birthday","Star Wand":"magic|magical|fairy|wizard|spell|wish|sparkle|enhance|auto enhance|kids","Sunglasses":"shades|glasses|eyewear|sun|summer|beach|uv protection|cool|fashion|accessory","Swimming Trunks":"swimsuit|swimwear|bathing suit|shorts|swim|beach|pool|summer|clothes|apparel","T-Shirt":"tee|tshirt|top|clothes|clothing|apparel|fashion|garment|merchandise|uniform","Top Hat":"formal|magician|gentleman|headwear|cap|costume|clothes|apparel|fashion|accessory","Umbrella":"rain|weather|storm|wet|parasol|protection|shelter|insurance|coverage|safeguard","Underwear":"briefs|boxers|underpants|undergarment|clothes|clothing|apparel|fashion|laundry","Volleyball":"sport|ball|game|athletics|recreation|parks|beach|net|team","Weight":"heavy|mass|pounds|kettlebell|fitness|gym|exercise|workout|strength|scale","Weights":"dumbbell|barbell|weightlifting|fitness|gym|exercise|workout|strength|training|health","Whistle":"referee|coach|lifeguard|sport|blow|signal|alert|foul|whistleblower|gym class"},"network":{"Add Database":"new|create|plus|insert|data|storage|records|server","Add to Cloud":"upload|plus|new|create|save|storage|backup|online","Add to Server":"new|plus|create|insert|upload|hosting|data|network","Antenna Radial Signal":"broadcast|wireless|wi-fi|radio|transmit|tower|reception|coverage|network","Antenna Signal":"broadcast|wireless|radio|transmit|tower|reception|coverage|network|cell","Antenna Signal 2":"broadcast|wireless|radio|transmit|tower|reception|coverage|network|cell","Bluetooth":"wireless|pair|pairing|connect|connection|device|headphones|network","Cloud":"storage|online|internet|backup|hosting|icloud|saas|data|files","Cloud Alert":"warning|error|problem|attention|exclamation|issue|outage|storage|online","Cloud Confirmation Alert":"confirmed|success|done|saved|checkmark|approved|ok|storage|online","Cloud Down":"download|arrow|save|get|retrieve|storage|online","Cloud Locked":"secure|private|protected|security|padlock|encrypted|privacy|storage|online","Cloud Missing":"not found|error|unavailable|offline|lost|problem|storage|online","Cloud Preferences":"settings|options|configure|gear|cog|customize|storage|online","Cloud Refresh":"reload|sync|update|renew|arrows|backup|storage|online","Cloud Search":"find|magnifying glass|lookup|look up|query|browse|storage|online","Cloud Settings":"gear|cog|options|configure|preferences|setup|admin|storage|online","Cloud Syncing or Updating":"sync|refresh|update|reload|backup|arrows|in progress|storage|online","Cloud Transfer":"upload|download|sync|move|share|exchange|arrows|data|storage|online","Cloud Tunes":"music|streaming|audio|songs|itunes|spotify|playlist|listen|online","Computer Syncing":"sync|refresh|update|reload|backup|pc|laptop|arrows|in progress","Connection Bars":"signal|reception|strength|cellular|mobile|network|coverage|wireless|service","Connection Signal":"wireless|wi-fi|internet|network|reception|strength|coverage|service|bars","Connection Signal 2":"wireless|wi-fi|internet|network|reception|strength|coverage|service|bars","Database":"data|storage|records|server|sql|dataset|open data|information|repository","Database Alert":"warning|error|problem|attention|exclamation|issue|data|storage|records","Database Confirmation Alert":"confirmed|success|done|saved|checkmark|approved|ok|data|records","Database Locked":"secure|private|protected|security|padlock|encrypted|privacy|data|records","Database Not Available":"unavailable|offline|error|down|outage|blocked|disabled|data|records","Database Preferences":"settings|options|configure|gear|cog|customize|data|records","Database Refresh":"reload|sync|update|renew|arrows|data|records|storage","Database Search":"find|magnifying glass|lookup|look up|query|browse|data|records","Database Security":"secure|private|protected|shield|privacy|safe|cybersecurity|encrypted|data|records","Database Settings":"gear|cog|options|configure|preferences|setup|admin|data|records","Database Syncing or Updating":"sync|refresh|update|reload|backup|arrows|in progress|data|records","Desktop Computer Syncing":"sync|refresh|update|reload|backup|pc|monitor|arrows|in progress","Download from Cloud":"save|get|retrieve|arrow|file|export|storage|online","Download from Server":"save|get|retrieve|arrow|file|export|data|hosting|network","Electrical Connector Computer":"plug|port|cable|socket|adapter|hardware|vga|serial|pc","Electrical Connector Computer 2":"plug|port|cable|socket|adapter|hardware|vga|serial|pc","Global Language":"globe|world|translate|translation|international|multilingual|spanish|interpreter|localization","Global Location":"globe|world|map|pin|address|gps|place|where|geography|international","Global Locked":"globe|world|secure|private|protected|security|padlock|encrypted|internet|https","Global No Service":"globe|world|offline|disconnected|unavailable|outage|error|down|internet","Global Search":"globe|world|find|magnifying glass|lookup|browse|internet|web|international","Global Settings":"globe|world|gear|cog|options|configure|preferences|internet|web","Global Syncing or Updating":"globe|world|sync|refresh|update|reload|arrows|internet|web","Global Time Zones":"globe|world|clock|timezone|hours|schedule|utc|international|travel","Information Architecture":"sitemap|site map|hierarchy|org chart|structure|navigation|tree|diagram|flowchart|organization","No Cloud Service":"offline|unavailable|outage|error|down|disconnected|disabled|storage|online","No Connection Signal":"offline|disconnected|unavailable|outage|error|dead zone|wi-fi|wireless|internet","No Connection Signal 2":"offline|disconnected|unavailable|outage|error|dead zone|wi-fi|wireless|internet","Phone Syncing":"sync|refresh|update|reload|backup|cellphone|mobile|iphone|arrows","Radial Signal":"wireless|wi-fi|hotspot|broadcast|radio|waves|transmit|network|coverage","Remote Cloud":"storage|online|internet|access|hosting|network|connect|telework","Remove from Cloud":"delete|trash|minus|erase|discard|clear|storage|online","Satelite Signal":"satellite|dish|broadcast|gps|space|wireless|communications|tv|transmit|antenna","Screen Alert":"warning|error|problem|attention|exclamation|notification|monitor|display|computer|pc","Server":"hosting|data center|network|computer|storage|rack|mainframe|infrastructure|it","Server Alert":"warning|error|problem|attention|exclamation|issue|outage|hosting|network","Server Confirmation Alert":"confirmed|success|done|checkmark|approved|ok|online|hosting|network","Server Locked":"secure|private|protected|security|padlock|encrypted|privacy|hosting|network","Server Not Available":"unavailable|offline|error|down|outage|blocked|disabled|hosting|network","Server Refresh":"reload|sync|update|restart|reboot|arrows|hosting|network","Server Search":"find|magnifying glass|lookup|look up|query|browse|hosting|network","Server Security":"secure|private|protected|shield|privacy|safe|cybersecurity|firewall|hosting|network","Server Settings":"gear|cog|options|configure|preferences|setup|admin|hosting|network","Server Syncing or Updating":"sync|refresh|update|reload|backup|arrows|in progress|hosting|network","Tower Antenna Signal":"broadcast|wireless|radio|transmit|cellular|cell|reception|coverage|network|telecommunications","Upload to Cloud":"save|send|submit|arrow|file|import|backup|storage|online","WiFi Open Space Signal":"wi-fi|wireless|internet|hotspot|public|free|network|connection|online","WiFi Signal":"wi-fi|wireless|internet|network|hotspot|connection|online|broadband|router","WiFi Signal Locked":"wi-fi|wireless|internet|network|secure|private|protected|security|password|padlock","WiFi Smart Phone Connection":"wi-fi|wireless|internet|cellphone|mobile|iphone|hotspot|network|online","Write to Server":"save|edit|update|store|upload|pencil|data|hosting|network"},"typography":{"Binders Icon":"binder|folders|files|records|documents|archive|office|reports|manuals","Book Icon":"read|reading|library|manual|guide|handbook|textbook|education|publication","Book Question":"help|faq|manual|guide|handbook|reference|library|support|how to","Book Search Icon":"find|lookup|look up|magnifying glass|library|research|catalog|reference|manual","Certified Document":"certificate|license|permit|seal|official|approved|diploma|credential|notarized|file","Clip Board":"clipboard|checklist|tasks|form|survey|report|notes|inspection","Clip Board 2":"clipboard|checklist|tasks|form|survey|report|notes|inspection","Clip Board with Body Text":"clipboard|checklist|tasks|form|survey|report|notes|document|inspection","Clip Board with Body Text 2":"clipboard|checklist|tasks|form|survey|report|notes|document|inspection","Clip Board with Checkmark":"clipboard|checklist|tasks|form|survey|report|done|complete|approved|tick","Clip Board with Paper":"clipboard|checklist|tasks|form|survey|report|notes|document|page","Clip Board with Typography":"clipboard|checklist|tasks|form|survey|report|notes|document|text","Command Icon":"mac|apple|keyboard|shortcut|hotkey|key|cmd","Curriculum Vitae":"cv|resume|job application|jobs|career|employment|hiring|applicant|profile|document","Document and Pen":"sign|signature|form|write|fill out|contract|agreement|application|file|page","Document Layout":"page|file|template|design|format|wireframe|structure|content|report","Envelope Flap":"mail|letter|email|message|post|contact|correspondence|send|open","Envelope Manilla":"mail|letter|email|message|post|manila|package|documents|interoffice","Feather":"quill|pen|write|writing|author|plume|bird|light|history","Feather and Ink":"quill|pen|write|writing|author|inkwell|calligraphy|sign|signature|history","Featured Stories Icon":"news|articles|blog|posts|highlights|spotlight|headlines|press|newsroom","Folder Open":"files|directory|documents|records|archive|storage|organize|browse","Folder Tabbed":"files|directory|documents|records|archive|storage|organize|category","Fountain Pen Tip":"nib|write|writing|sign|signature|ink|edit|author|draw","Fountain Pen Tip 2":"nib|write|writing|sign|signature|ink|edit|author|draw","Indent Decrease":"outdent|text|formatting|editor|toolbar|paragraph|tab|align|left","Indent Increase":"text|formatting|editor|toolbar|paragraph|tab|align|right|nested","Layout Wireframe Icon":"template|design|mockup|prototype|page|grid|structure|blueprint|website","Line Spacing Down":"text|formatting|editor|toolbar|paragraph|leading|decrease|reduce|tighter","Line Spacing Up":"text|formatting|editor|toolbar|paragraph|leading|increase|expand|wider","Marker":"highlighter|highlight|pen|draw|write|sharpie|felt tip|annotate|whiteboard","Note Book":"notebook|notes|notepad|journal|diary|write|log|memo|school","Note Book Question":"notebook|notes|journal|help|faq|guide|support|quiz|homework","Page Layout":"document|file|template|design|format|wireframe|structure|columns|content","Paper Folded":"document|file|page|sheet|blank|new|form|pdf","Paper Folded Certified":"document|file|page|pdf|certificate|license|permit|seal|official|approved","Paper Open":"document|file|page|sheet|blank|new|form|letter","Paper with Content Folded":"document|file|page|form|report|pdf|text|article|sheet","Paper with Content Open":"document|file|page|form|report|pdf|text|article|letter","Pen":"write|writing|sign|signature|edit|ink|compose|draft|author","Pen Ballpoint":"write|writing|sign|signature|edit|ink|biro|compose|fill out","Pen Fountain":"write|writing|sign|signature|edit|ink|nib|calligraphy|author","Pencil":"edit|write|writing|draw|sketch|draft|modify|change|compose|school","Pencil Mechanical":"edit|write|writing|draw|sketch|draft|drafting|modify|engineering","Pilcrow icon":"paragraph|paragraph mark|section|symbol|formatting|text|editor|toolbar","Play Book":"playbook|guide|manual|handbook|strategy|instructions|procedures|tutorial|audiobook","Profile Layout":"user|account|bio|about|staff|contact card|template|page|design|wireframe","Ribbon":"award|bookmark|prize|badge|achievement|recognition|honor|save|favorite","Ribbon Multiple":"award|bookmarks|prize|badge|achievement|recognition|honor|saved|favorites","Ribbon with Addition sign":"award|bookmark|badge|add|plus|new|save|favorite","Ribbon with Checkmark":"award|bookmark|badge|saved|approved|verified|certified|tick|done|achievement","Ribbon with Equal sign":"award|bookmark|badge|prize|recognition|equals|equality|equity","Ribbon with Stripe":"award|bookmark|badge|prize|medal|achievement|recognition|honor","Ring Binders":"binder|folders|files|records|documents|archive|office|reports|manuals","Ringed Note Pad":"notepad|notebook|notes|memo|write|journal|spiral|list|jot","Scroll Paper Document Icon":"certificate|diploma|decree|proclamation|charter|constitution|parchment|history|legal|file","Scroll Paper Icon":"certificate|diploma|decree|proclamation|charter|parchment|history|legal|document","Text Bold":"formatting|editor|toolbar|font|strong|emphasis|heavy|style|typography","Text Bullets":"list|bulleted list|unordered list|bullet points|items|formatting|editor|toolbar","Text Color":"colour|font|formatting|editor|toolbar|highlight|paint|style|typography","Text Icon":"font|type|typography|letter|words|content|copy|writing|formatting","Text Inside Object":"textbox|caption|label|frame|shape|container|formatting|editor|design","Text Italic":"italics|slanted|emphasis|formatting|editor|toolbar|font|style|typography","Text Language Swap":"translate|translation|multilingual|bilingual|spanish|english|interpreter|switch|localization","Text Layout":"paragraph|columns|formatting|editor|align|design|page|content|template","Text Numbering":"numbered list|ordered list|list|steps|sequence|1 2 3|formatting|editor|toolbar","Text Quotes":"quotation|quote|blockquote|pull quote|quotation marks|citation|testimonial|speech|formatting","Text Strikethrough":"strike|cross out|crossed out|deleted|formatting|editor|toolbar|font|style","Text Underline":"underlined|underscore|emphasis|formatting|editor|toolbar|font|style|typography","Text Wrap Layout Icon":"wrapping|formatting|editor|image|paragraph|align|flow|page|design","Transcript Icon":"document|file|record|minutes|meeting notes|hearing|captions|school records|grades|report","Type Area Icon":"textbox|text field|text|input|typing|margins|content|formatting|editor","Typography A Icon":"font|letter|text|type|typeface|alphabet|capital|formatting|style","Typography Checkmark Icon":"spell check|spelling|grammar|proofread|review|correct|approved|tick|font|text","Typography Icon":"font|letter|text|type|typeface|alphabet|formatting|style|design","Write":"edit|pencil|pen|compose|draft|writing|author|modify|create|note","Write File":"edit|pencil|document|page|form|fill out|compose|draft|modify|application","Writing File":"edit|pencil|document|page|form|fill out|compose|draft|modify|in progress","Writing Not Available":"read only|view only|locked|disabled|unavailable|cannot edit|no editing|protected|blocked|pencil"},"education":{"A to the Negative Power":"exponent|exponential|math|mathematics|algebra|formula|equation|superscript|class","Abacus":"math|mathematics|counting|count|calculate|calculator|arithmetic|beads|numbers|elementary school","Arithmetic Equations":"math|mathematics|plus|minus|multiply|divide|addition|calculate|calculator|numbers","Atom 1":"science|physics|chemistry|nuclear|molecule|energy|nucleus|stem|research","Atom 2":"science|physics|chemistry|nuclear|molecule|energy|nucleus|stem|research","Blank Whteboard":"whiteboard|board|dry erase|classroom|class|lesson|teaching|presentation|training|empty","Bomb":"explosive|explosion|danger|threat|hazard|dynamite|weapon|boom|emergency|security","Briefcase 1":"business|work|job|jobs|career|employment|portfolio|professional|office|bag","Briefcase 2":"business|work|job|jobs|career|employment|portfolio|professional|office|bag","Chemical Compund":"compound|molecule|chemistry|science|formula|structure|bonds|elements|lab|substance","Compass":"geometry|math|drawing|drafting|circle|measure|direction|navigation","Correct Flask":"checkmark|approved|passed|success|verified|chemistry|lab|experiment|science|beaker","Drawers":"filing cabinet|cabinet|storage|files|archive|records|organize|dresser|furniture|office","Electrons":"atom|physics|science|chemistry|particle|orbit|charge|electricity|nuclear|stem","Flask with Chemicals":"beaker|lab|laboratory|chemistry|science|experiment|liquid|solution|research|testing","Glasses":"eyeglasses|spectacles|eyewear|vision|eyesight|reading|eye care|eye exam|optometry","Globe":"world|earth|planet|geography|international|global|worldwide|map|social studies|language","Government":"capitol|building|courthouse|legislature|state|civics|agency|institution|public|city hall","Graduation Cap":"mortarboard|graduate|education|school|college|university|degree|diploma|student|commencement","Incorrect Flask":"wrong|failed|fail|error|rejected|chemistry|lab|experiment|science|beaker","Letter Blocks":"abc|alphabet|preschool|kindergarten|early childhood|childcare|daycare|toys|learning|kids","Light Bulb":"idea|lightbulb|innovation|tip|insight|solution|creativity|energy|electricity|lamp","Light Bulb Negative":"idea|lightbulb|minus|reduce|decrease|less|energy|electricity|lamp","Light Bulb No Light Service":"lightbulb|outage|power outage|blackout|off|burned out|electricity|utility|power|energy","Light Bulb On":"idea|lightbulb|lit|bright|innovation|tip|energy|electricity|lamp|power","Light Bulb Positive":"idea|lightbulb|plus|add|increase|more|energy|electricity|lamp|power","Light Bulb Verified":"idea|lightbulb|checkmark|approved|confirmed|certified|energy|energy efficient|electricity|lamp","Limits and Continuity Graph":"calculus|math|mathematics|algebra|chart|curve|function|plot|axis|equation","Molecule":"chemistry|science|atoms|compound|structure|bonds|lab|research|stem|biology","Neutron":"atom|physics|science|particle|subatomic|nuclear|nucleus|chemistry|stem","Nucleus":"atom|physics|science|nuclear|cell|core|center|chemistry|biology|stem","Person Reading":"book|read|reader|student|study|studying|library|literacy|learning|school","Petri Dish with Specimens":"lab|laboratory|bacteria|germs|culture|microbiology|biology|sample|testing|research","Projector Screen":"presentation|slideshow|slides|powerpoint|training|class|classroom|lecture|webinar|meeting","Projector Screen with Pointer":"presentation|slideshow|slides|training|class|lecture|teaching|instructor|webinar|meeting","Proton":"atom|physics|science|particle|subatomic|positive charge|nuclear|nucleus|chemistry|stem","Rolled-up Screen Projector":"presentation|slideshow|slides|training|classroom|lecture|meeting|closed|retracted","Round Boiling Flask":"beaker|lab|laboratory|chemistry|chemical|science|experiment|glassware|research|testing","Square Root of X":"math|mathematics|algebra|radical|sqrt|formula|equation|calculate|class","Vile with Chemical Liquid":"vial|test tube|lab|laboratory|chemistry|science|sample|specimen|experiment|bottle","Volumetric Flask":"beaker|lab|laboratory|chemistry|science|experiment|glassware|measure|research|testing","Whiteboard with Letter":"board|dry erase|classroom|class|school|lesson|teaching|presentation|training|alphabet"},"commerce":{"Bar Code":"barcode|scan|scanner|upc|sku|product|price|inventory|retail|tracking","Bar Code 2":"barcode|scan|scanner|upc|sku|product|price|inventory|retail|tracking","Box":"package|parcel|carton|cardboard|shipping|delivery|order|product|inventory|storage","Box 2":"package|parcel|carton|cardboard|shipping|delivery|order|product|inventory|storage","Business Shop":"store|storefront|retail|market|vendor|merchant|commerce|company|shopping|main street","Business Shop 2":"store|storefront|retail|market|vendor|merchant|commerce|company|shopping|main street","Business Shop Location":"store|storefront|retail|map|pin|address|directions|find|where|near me","Delivery Express":"shipping|truck|fast|rush|expedited|courier|freight|package|order|mail","Delivery Express 2":"shipping|truck|fast|rush|expedited|courier|freight|package|order|mail","Delivery Time":"shipping|truck|clock|schedule|eta|tracking|hours|wait|package|order","Favorites List":"wishlist|wish list|saved|save|heart|likes|starred|bookmarks|favourites","Gavel":"court|legal|law|judge|justice|judicial|hearing|ruling|verdict|auction","Hand Truck":"dolly|cart|trolley|moving|delivery|shipping|freight|warehouse|boxes","Hand Truck with Items":"dolly|cart|trolley|moving|delivery|shipping|freight|warehouse|boxes|packages","Handbag":"purse|bag|tote|pocketbook|shopping|fashion|accessory|retail","Open Sign":"store|shop|storefront|business|retail|hours|available|welcome","Price Tag":"cost|fee|money|pricing|amount|label|sale|discount|buy|purchase","Price Tag Blank":"cost|fee|money|pricing|label|sale|discount|category","Price Tags":"cost|fee|money|pricing|labels|sale|discount|categories|buy","QR Code":"scan|scanner|barcode|link|url|mobile|camera|quick response","Sale Sticker":"discount|deal|offer|promotion|special|bargain|savings|clearance|price|badge","Sale Sticker 2":"discount|deal|offer|promotion|special|bargain|savings|clearance|price|badge","Shopping Bag":"buy|purchase|store|shop|retail|order|checkout|cart|basket","Shopping Bag Add to":"buy|purchase|store|order|checkout|cart|basket|plus|new","Shopping Bag Confirm":"buy|purchase|order|checkout|cart|done|complete|success|checkmark|approved","Shopping Bag Delete":"remove|trash|cancel|clear|empty|discard|order|checkout|cart","Shopping Bag Heart":"favorite|wishlist|like|love|saved|buy|store|order|cart","Shopping Bag Remove from":"delete|trash|minus|subtract|cancel|discard|order|checkout|cart","Shopping Basket":"cart|checkout|buy|purchase|store|shop|order|retail|groceries","Shopping Basket Add to":"cart|checkout|buy|purchase|store|order|groceries|plus|new","Shopping Basket Confirm":"cart|checkout|buy|purchase|order|done|complete|success|checkmark|approved","Shopping Basket Delete":"cart|checkout|order|remove|trash|cancel|clear|empty|discard","Shopping Basket Download":"cart|checkout|buy|purchase|order|save|get|arrow|digital goods","Shopping Basket Remove from":"cart|checkout|order|delete|trash|minus|subtract|cancel|discard","Shopping Basket Upload":"cart|checkout|order|purchase|store|send|submit|arrow","Shopping Cart":"basket|checkout|buy|purchase|pay|store|shop|order|retail|trolley","Shopping Cart 2":"basket|checkout|buy|purchase|pay|store|shop|order|retail|trolley","Shopping Cart Add to":"basket|checkout|buy|purchase|pay|store|order|plus|new","Shopping Cart Add to 2":"basket|checkout|buy|purchase|pay|store|order|plus|new","Shopping Cart Confirm":"basket|checkout|buy|purchase|order|done|complete|success|checkmark|approved","Shopping Cart Confirm 2":"basket|checkout|buy|purchase|order|done|complete|success|checkmark|approved","Shopping Cart Delete":"basket|checkout|order|remove|trash|cancel|clear|empty|discard","Shopping Cart Delete 2":"basket|checkout|order|remove|trash|cancel|clear|empty|discard","Shopping Cart Download":"basket|checkout|buy|purchase|order|save|get|arrow|digital goods","Shopping Cart Download 2":"basket|checkout|buy|purchase|order|save|get|arrow|digital goods","Shopping Cart Remove":"basket|checkout|order|delete|trash|minus|subtract|cancel|discard","Shopping Cart Remove 2":"basket|checkout|order|delete|trash|minus|subtract|cancel|discard","Shopping Cart Upload":"basket|checkout|order|purchase|store|send|submit|arrow","Shopping Cart Upload 2":"basket|checkout|order|purchase|store|send|submit|arrow","Shopping Cart with Items":"basket|checkout|buy|purchase|pay|store|order|full|products|groceries","Shopping Cart with Items 2":"basket|checkout|buy|purchase|pay|store|order|full|products|groceries","Ticket":"admission|event|pass|entry|coupon|voucher|raffle|concert|fare|citation","Wallet":"money|pay|payment|cash|funds|finance|budget|billfold|purse|credit card","Wallet 2":"money|pay|payment|cash|funds|finance|budget|billfold|purse|credit card","Wallet 2 with Items":"money|pay|payment|cash|funds|finance|billfold|credit card|cards|id","Wallet Add to":"money|pay|payment|cash|funds|deposit|top up|load|plus|new","Wallet Confirmation":"money|pay|payment|paid|confirmed|success|done|complete|checkmark|approved","Wallet Delete":"money|payment|cash|funds|remove|trash|cancel|clear|discard","Wallet Information":"money|payment|cash|account|balance|fees|info|details|help|about","Wallet Lock":"money|payment|secure|private|protected|security|padlock|locked|safe|fraud","Wallet Not Avaulable":"available|unavailable|money|payment|cash|disabled|blocked|declined|no funds","Wallet Remove from":"money|payment|cash|funds|delete|trash|minus|subtract|withdraw|withdrawal"},"transportation":{"Airplane Landing":"plane|flight|airport|arrival|arrivals|aviation|travel|jet|air travel","Airplane Takeoff":"plane|flight|airport|departure|departures|aviation|travel|jet|take off","Anchor":"boat|ship|marine|nautical|port|harbor|boating|maritime|dock","Automobile":"car|vehicle|auto|driving|dmv|sedan|transportation|motor vehicle|commute","Battery":"car|ev|electric vehicle|power|charge|charging|energy|auto|vehicle","Boat":"ship|vessel|boating|marine|water|ferry|port|harbor|sailing","Boat Wheel":"helm|steering|ship|captain|nautical|marine|navigation|boating|maritime","Bus":"transit|public transport|commute|coach|shuttle|school|travel|transportation|route","Bus WiFi":"transit|public transport|commute|internet|wireless|hotspot|connected|online|shuttle","Bycicle":"bicycle|bike|cycling|cycle|biking|bike path|trail|commute|recreation|transportation","Bycicle Riding":"bicycle|bike|cycling|cyclist|biking|rider|bike path|trail|recreation|exercise","Cable Car":"gondola|tram|trolley|streetcar|ski lift|aerial tramway|transit|public transport|travel","Camper":"rv|motorhome|camping|trailer|caravan|campground|recreational vehicle|parks|travel|road trip","Car":"vehicle|auto|automobile|driving|dmv|sedan|transportation|commute|motor vehicle","Car Garage":"vehicle|auto|parking|carport|repair shop|mechanic|home|storage|service","Car Keys":"vehicle|auto|ignition|rental|dealership|ownership|driving|license|dmv|registration","Car Maintenence Service":"maintenance|vehicle|auto|repair|mechanic|inspection|emissions|tune up|garage|fix","Car Parking":"vehicle|auto|park|lot|garage|permit|space|meter|dmv","Car Wash":"vehicle|auto|clean|cleaning|detailing|water|soap|service","Car WiFi":"vehicle|auto|internet|wireless|hotspot|connected|connected vehicle|online|smart","Checkered Flag":"finish|finish line|race|racing|goal|complete|end|winner|motorsport","Elevator":"lift|accessibility|accessible|ada|floors|building|up|down|wheelchair access","Elevator Sign":"lift|accessibility|accessible|ada|floors|building|signage|wayfinding|wheelchair access","Escalator Going Down":"moving stairs|stairs|descend|downstairs|floors|building|station|mall|lower level","Escalator Going Up":"moving stairs|stairs|ascend|upstairs|floors|building|station|mall|upper level","Fork Lift":"forklift|warehouse|pallet|freight|cargo|logistics|loading|industrial|heavy equipment|shipping","Fuel":"gas|petrol|gasoline|gas station|pump|diesel|fill up|energy","Fuel No Spare":"gas|petrol|gasoline|empty|running low|gauge|pump","Helicopter":"chopper|aircraft|aviation|flight|medevac|air ambulance|rescue|emergency|heliport|life flight","Helmet":"safety|protection|head|safety gear|motorcycle|bike|hard hat|rider|crash","Helmet with Visor":"safety|protection|head|safety gear|motorcycle|racing|face shield|rider|crash","Jeep":"suv|off road|4x4|four wheel drive|vehicle|car|auto|truck|utility vehicle","Moped":"scooter|motorbike|vespa|motor scooter|two wheeler|vehicle|dmv|commute|delivery","Motorcycle":"motorbike|bike|biker|rider|vehicle|dmv|endorsement|license|two wheeler","Pick-up Truck":"pickup|vehicle|auto|hauling|towing|utility vehicle|dmv|delivery|cargo","Right Turn Sign":"traffic|direction|directions|arrow|driving|detour|road|navigation|signage","Road":"highway|street|route|lane|driving|roadway|freeway|traffic|infrastructure|dot","Road Block":"barrier|barricade|roadblock|closed|closure|construction|detour|work zone|traffic|obstruction","Sail Boat":"sailboat|sailing|yacht|ship|marine|boating|water|recreation|harbor","Scooter":"moped|motorbike|vespa|micromobility|two wheeler|vehicle|commute|ride","Sea Coordinate Measurment":"measurement|sextant|navigation|nautical|marine|latitude|longitude|coordinates|maritime|ship","Sea Ship":"boat|vessel|cruise|ferry|cargo|port|maritime|shipping|freight|harbor","Speedometer":"speed|gauge|dashboard|speed limit|mph|performance|fast|odometer|meter|driving","Sports Car":"vehicle|auto|automobile|fast|racing|convertible|coupe|luxury|speed","Stairs Going Down":"staircase|steps|stairway|descend|downstairs|floors|lower level|exit|building","Stairs Going Up":"staircase|steps|stairway|ascend|upstairs|floors|upper level|climb|building","Steering Wheel":"driving|drive|driver|car|vehicle|auto|dmv|license|driver education|road test","Taxi Cab":"ride|rideshare|uber|lyft|hire|livery|transportation|car|fare|travel","Taxi Sign":"cab|ride|rideshare|hire|livery|transportation|fare|cab stand|travel","Tractor":"farm|farming|agriculture|farmer|equipment|rural|field|harvest|machinery","Traffic Cone":"construction|work zone|road work|safety|caution|pylon|hazard|closure|under construction|warning","Traffic Light":"signal|stoplight|intersection|stop|go|driving|road safety|crossing","Traffic Sign":"signage|road|street|warning|caution|driving|rules|highway|dmv","Train 1":"rail|railroad|railway|transit|public transport|commute|commuter rail|subway|station|locomotive","Train 2":"rail|railroad|railway|transit|public transport|commute|commuter rail|subway|station|locomotive","Train 3":"rail|railroad|railway|transit|public transport|commute|commuter rail|subway|station|locomotive","Train Car":"rail|railroad|railway|carriage|wagon|coach|freight|boxcar|transit|passenger","Train WiFi":"rail|railroad|transit|public transport|commute|internet|wireless|hotspot|connected|online","Truck":"lorry|freight|delivery|shipping|trucking|cargo|commercial vehicle|cdl|hauling|logistics","Van":"minivan|delivery|vehicle|auto|shuttle|cargo|transport|moving|paratransit"},"arrows":{"Arrow Curved Path Turns Right":"turn|bend|route|direction|redirect|forward|detour|navigation|driving|road","Arrow Curved Path Two Way":"swap|exchange|switch|both directions|back and forth|transfer|reverse|route|direction|bidirectional","Arrow Curved Path Two Way Vertical":"swap|exchange|switch|both directions|up and down|transfer|reverse|route|direction|bidirectional","Arrow Double Left":"back|previous|rewind|first|skip back|fast backward|beginning|direction|navigate|collapse","Arrow Double Right":"next|forward|fast forward|last|skip|skip ahead|end|direction|navigate|more","Arrow Down":"download|below|lower|bottom|scroll down|direction|navigate|decrease|pointer|south","Arrow Down 2":"download|below|lower|bottom|scroll down|direction|navigate|decrease|pointer|south","Arrow Down in Circle":"download|below|lower|bottom|scroll down|direction|navigate|decrease|round|button","Arrow Down in Circle 2":"download|below|lower|bottom|scroll down|direction|navigate|decrease|round|button","Arrow Down in Square":"download|below|lower|bottom|scroll down|direction|navigate|decrease|box|button","Arrow Down in Square 2":"download|below|lower|bottom|scroll down|direction|navigate|decrease|box|button","Arrow Left":"back|previous|prev|go back|return|backward|direction|navigate|pointer|west","Arrow Left 2":"back|previous|prev|go back|return|backward|direction|navigate|pointer|west","Arrow Left 3":"back|previous|prev|go back|return|backward|direction|navigate|pointer|west","Arrow Left in Circle":"back|previous|prev|go back|return|backward|direction|navigate|round|button","Arrow Left in Circle 2":"back|previous|prev|go back|return|backward|direction|navigate|round|button","Arrow Left in Square":"back|previous|prev|go back|return|backward|direction|navigate|box|button","Arrow Left in Square 2":"back|previous|prev|go back|return|backward|direction|navigate|box|button","Arrow Right":"next|forward|continue|go|proceed|more|direction|navigate|pointer|east","Arrow Right 2":"next|forward|continue|go|proceed|more|direction|navigate|pointer|east","Arrow Right 3":"next|forward|continue|go|proceed|more|direction|navigate|pointer|east","Arrow Right in Circle":"next|forward|continue|go|proceed|more|direction|navigate|round|button","Arrow Right in Circle 2":"next|forward|continue|go|proceed|more|direction|navigate|round|button","Arrow Right in Square":"next|forward|continue|go|proceed|more|direction|navigate|box|button","Arrow Right in Square 2":"next|forward|continue|go|proceed|more|direction|navigate|box|button","Arrow Split Path Left and Right":"fork|branch|diverge|choice|decision|options|junction|direction|two ways","Arrow Turn Down Left":"corner|bend|enter|return|back|reply|direction|redirect|navigate","Arrow Turn Down Left 2":"corner|bend|enter|return|back|reply|direction|redirect|navigate","Arrow Turn Down Left in Circle":"corner|bend|enter|return|back|reply|direction|redirect|round|button","Arrow Turn Down Left in Square":"corner|bend|enter|return|back|reply|direction|redirect|box|button","Arrow Turn Down Right":"corner|bend|indent|nested|sub item|forward|direction|redirect|navigate","Arrow Turn Down Right 2":"corner|bend|indent|nested|sub item|forward|direction|redirect|navigate","Arrow Turn Up Left":"corner|bend|back|return|reply|previous|direction|redirect|navigate","Arrow Turn Up Left 2":"corner|bend|back|return|reply|previous|direction|redirect|navigate","Arrow Turn Up Right":"corner|bend|forward|share|redirect|external link|go to|open|direction|navigate","Arrow Turn Up Right 2":"corner|bend|forward|share|redirect|external link|go to|open|direction|navigate","Arrow Turn Up Right in Circle":"corner|bend|forward|share|redirect|external link|go to|open|round|button","Arrow Turn Up Right in Square":"corner|bend|forward|share|redirect|external link|go to|open|box|button","Arrow U-turn Down Left":"undo|return|back|go back|reverse|revert|turn around|direction|navigate|reply","Arrow U-turn Down Right":"redo|forward|reverse|turn around|repeat|return|direction|navigate","Arrow U-turn Up Left":"undo|return|back|go back|reverse|revert|turn around|direction|navigate","Arrow U-turn Up Right":"redo|forward|reverse|turn around|repeat|return|direction|navigate","Arrow Up":"top|back to top|above|upload|scroll up|direction|navigate|increase|pointer|north","Arrow Up 2":"top|back to top|above|upload|scroll up|direction|navigate|increase|pointer|north","Arrow Up in Circle":"top|back to top|above|upload|scroll up|direction|navigate|increase|round|button","Arrow Up in Circle 2":"top|back to top|above|upload|scroll up|direction|navigate|increase|round|button","Arrow Up in Square":"top|back to top|above|upload|scroll up|direction|navigate|increase|box|button","Arrow Up in Square 2":"top|back to top|above|upload|scroll up|direction|navigate|increase|box|button","Chevron Double Left":"back|previous|first|rewind|collapse|skip back|beginning|caret|angle|navigate","Chevron Double Right":"next|forward|last|fast forward|expand|skip|end|caret|angle|navigate","Chevron Down":"dropdown|expand|caret|arrow|more|open|show more|accordion|angle|menu","Chevron Down in Circle":"dropdown|expand|caret|arrow|more|open|show more|accordion|round|button","Chevron Down in Square":"dropdown|expand|caret|arrow|more|open|show more|accordion|box|button","Chevron Left":"back|previous|prev|arrow|caret|go back|navigate|carousel|angle|return","Chevron Left in Circle":"back|previous|prev|arrow|caret|go back|navigate|carousel|round|button","Chevron Left in Square":"back|previous|prev|arrow|caret|go back|navigate|carousel|box|button","Chevron Right":"next|forward|arrow|caret|more|continue|navigate|carousel|angle|breadcrumb","Chevron Right in Circle":"next|forward|arrow|caret|more|continue|navigate|carousel|round|button","Chevron Right in Square":"next|forward|arrow|caret|more|continue|navigate|carousel|box|button","Chevron Up":"collapse|close|caret|arrow|back to top|show less|accordion|top|angle|hide","Chevron Up in Circle":"collapse|close|caret|arrow|back to top|show less|accordion|top|round|button","Chevron Up in Square":"collapse|close|caret|arrow|back to top|show less|accordion|top|box|button"},"users":{"Add Contact Female":"woman|user|person|plus|new|address book|account|invite|sign up|register","Add Contact Male":"man|user|person|plus|new|address book|account|invite|sign up|register","Add Profile Female":"woman|user|person|account|plus|new user|sign up|register|create account|avatar","Add Profile Male":"man|user|person|account|plus|new user|sign up|register|create account|avatar","Multiple Profiles Male":"man|men|users|people|group|team|accounts|staff|community|members","Multiple Profiles Male and Female":"man|woman|users|people|group|team|couple|staff|community|members","Person Icon Chat Male":"man|user|speech bubble|message|talk|conversation|comment|support|customer service|contact","Person Icon Chat Male 2":"man|user|speech bubble|message|talk|conversation|comment|support|customer service|contact","Person Icon Credential":"user|id|badge|id card|identification|license|account|employee|pass|lanyard","Person Icon Desktop Screen":"user|computer|monitor|online|video call|webinar|virtual meeting|account|remote work|profile","Person Icon Female":"woman|user|account|profile|avatar|people|member|girl|resident","Person Icon Head":"user|profile|account|avatar|face|silhouette|people|mind|individual","Person Icon Head Idea":"user|lightbulb|light bulb|thinking|think|innovation|mind|brainstorm|creative|insight","Person Icon Head Lightning":"user|brainstorm|bolt|energy|mind|inspiration|stress|headache|thinking|power","Person Icon Head Money":"user|dollar|finance|financial|salary|income|budget|cash|mind|thinking","Person Icon Head Question":"user|confused|help|faq|thinking|unknown|wondering|mind|ask|doubt","Person Icon Head Search":"user|find|magnifier|magnifying glass|look up|lookup|research|find person|mind|thinking","Person Icon Head Settings":"user|gear|cog|options|preferences|configure|account settings|mind|thinking|process","Person Icon Head Speak":"user|talk|voice|speech|say|speaking|announce|communication|sound|public comment","Person Icon Head Time":"user|clock|schedule|deadline|wait|hours|appointment|time management|mind|thinking","Person Icon Idea Male 2":"man|user|lightbulb|light bulb|thinking|innovation|brainstorm|creative|suggestion|tip","Person Icon Identification":"user|id|id card|badge|license|driver license|identity|credential|account|card","Person Icon Identification Multiple":"user|ids|id cards|badges|license|identity|credentials|accounts|cards|people","Person Icon inside Target":"user|goal|audience|focus|aim|bullseye|crosshair|targeting|recruit|objective","Person Icon Male":"man|user|account|profile|avatar|people|member|guy|resident","Person Icon Money Male":"man|user|dollar|payment|salary|income|wages|finance|benefits|cash","Person Icon Question Male":"man|user|help|faq|support|ask|unknown|inquiry|confused|assistance","Person Icon Speech Male 2":"man|user|speech bubble|talk|chat|message|comment|conversation|speak|feedback","Person Icon Target Male":"man|user|goal|audience|focus|aim|bullseye|targeting|recruit|objective","Person Icon Time Male":"man|user|clock|schedule|appointment|deadline|hours|wait|timesheet|attendance","Person Icon VIP Credential":"user|badge|id card|pass|premium|special access|important|member|exclusive|backstage","Persons Icon Multiple Male":"man|men|users|people|group|team|staff|crowd|members|community","Profile":"user|person|account|avatar|people|my account|login|sign in|member|contact","Profile 2":"user|person|account|avatar|people|my account|login|sign in|member|contact","Profile 3 Icons in Organized Circle":"users|people|group|team|network|community|collaboration|connected|members|cycle","Profile Add":"user|person|account|new user|plus|sign up|register|create account|invite|avatar","Profile Add Image Icon":"user|person|account|photo|picture|upload photo|avatar|plus|new|headshot","Profile Community":"users|people|group|team|public|neighborhood|residents|members|network|society","Profile Confirmation Female":"woman|user|person|account|verified|checkmark|check|approved|confirmed|avatar","Profile Confirmation Image Icon":"user|person|account|photo|picture|verified|checkmark|check|approved|avatar","Profile Confirmation Male":"man|user|person|account|verified|checkmark|check|approved|confirmed|avatar","Profile Deleted Image Icon":"user|person|account|photo|picture|remove|trash|delete|removed|avatar","Profile Featured Card":"user|person|account|star|favorite|highlight|spotlight|id card|business card|contact","Profile Female":"woman|user|person|account|avatar|people|member|my account|girl|lady","Profile Female 2":"woman|user|person|account|avatar|people|member|my account|girl|lady","Profile Female 3":"woman|user|person|account|avatar|people|member|my account|girl|lady","Profile Female Chat":"woman|user|person|account|speech bubble|message|talk|conversation|support|comment","Profile Female Chat 2":"woman|user|person|account|speech bubble|message|talk|conversation|support|comment","Profile Female Hamburger Menu":"woman|user|person|account|navigation|options|list|account menu|avatar|settings","Profile Icons in Organizational Chart":"org chart|hierarchy|users|people|team|structure|staff|management|organization|reporting","Profile Icons in Organizational Chart 2":"org chart|hierarchy|users|people|team|structure|staff|management|organization|reporting","Profile Image Icon":"user|person|account|photo|picture|avatar|headshot|portrait|profile picture|pic","Profile in a Frame Female":"woman|user|person|account|photo|picture|portrait|avatar|headshot|id photo","Profile in a Frame Male":"man|user|person|account|photo|picture|portrait|avatar|headshot|id photo","Profile Male":"man|user|person|account|avatar|people|member|my account|guy|boy","Profile Male 2":"man|user|person|account|avatar|people|member|my account|guy|boy","Profile Male 3":"man|user|person|account|avatar|people|member|my account|guy|boy","Profile Male Chat":"man|user|person|account|speech bubble|message|talk|conversation|support|comment","Profile Male Chat 2":"man|user|person|account|speech bubble|message|talk|conversation|support|comment","Profile Male Hamburger Menu":"man|user|person|account|navigation|options|list|account menu|avatar|settings","Profile Multiple Image Icon":"users|people|person|accounts|photos|pictures|avatars|group|team|gallery","Profile Not Available Female":"woman|user|person|account|unavailable|blocked|away|offline|inactive|disabled","Profile Not Available Male":"man|user|person|account|unavailable|blocked|away|offline|inactive|disabled","Profile Preferences Female":"woman|user|person|account|settings|options|sliders|customize|configure|account settings","Profile Preferences Male":"man|user|person|account|settings|options|sliders|customize|configure|account settings","Profile Settings Female":"woman|user|person|account|gear|cog|options|preferences|configure|manage account","Profile Settings Male":"man|user|person|account|gear|cog|options|preferences|configure|manage account","Social Media Photo Gallery Hers":"woman|female|user|pictures|images|album|profile|posts|feed|account","Social Media Photo Gallery His":"man|male|user|pictures|images|album|profile|posts|feed|account"},"interface":{"Add or Cross":"plus|new|create|more|insert|expand|positive|increase","Add or Cross in Cirlce":"circle|plus|new|create|more|insert|expand|round|button","Add or Cross in Square":"plus|new|create|more|insert|expand|box|button","Alert or Exclamation Point in Circle":"warning|caution|attention|important|error|notice|danger|problem|round","Alert or Exclamation Point in Hexagon":"warning|caution|attention|important|error|danger|critical|problem|stop sign","Alert or Exclamation Point in Triangle":"warning|caution|attention|important|hazard|danger|error|notice|problem","Arrow Cross":"move|drag|direction|four way|reposition|pan|navigate","Arrow Label":"tag|sign|pointer|direction|marker|signpost","Arrow Label Close":"tag|backspace|delete|remove|clear|erase|trash","Arrow Label New":"tag|add|plus|create|sign|marker","Arrow Mouse":"cursor|pointer|click|select|computer|mouse pointer","Arrow Mouse Click":"cursor|pointer|select|press|button|interact|link","Arrow Mouse Double Click":"cursor|pointer|select|open|press|interact","Arrow Mouse Select":"cursor|pointer|click|choose|selection|highlight|pick","Arrows Compress":"collapse|shrink|minimize|reduce|smaller|exit fullscreen|contract|resize","Arrows Expand":"fullscreen|full screen|enlarge|maximize|grow|bigger|resize|open","Brightness or Sun":"light|sunny|weather|day|light mode|display|screen|daylight|summer","Checkmark":"tick|check|done|complete|success|approved|confirm|yes|ok|verified","Checkmark Double":"tick|check|done|read|delivered|complete|confirmed|all done|verified|success","Checkmark in Circle":"tick|check|done|complete|success|approved|confirm|yes|verified|round","Checkmark in Square":"tick|check|checkbox|done|complete|selected|approved|confirm|yes|box","Checkmark Overlapping Circle":"tick|check|done|complete|success|approved|confirm|verified|yes|round","Checkmark Overlapping Square":"tick|check|checkbox|done|complete|selected|approved|confirm|yes|box","Checkmark Refresh":"tick|check|done|update|sync|reload|complete|verified|renew|up to date","Close or X":"cancel|exit|dismiss|cross|clear|remove|delete|no|wrong","Close or X in Circle":"cancel|exit|dismiss|cross|clear|remove|delete|no|round|button","Close or X in Square":"cancel|exit|dismiss|cross|clear|remove|delete|no|box|button","Compress Horizontally":"collapse|shrink|narrow|squeeze|resize|reduce|width|arrows|contract","Compress Object Right and Left":"collapse|shrink|narrow|squeeze|resize|reduce|width|horizontal","Compress Vertically":"collapse|shrink|squeeze|resize|reduce|height|shorter|arrows","Download Inbox":"save|receive|tray|incoming|get file|arrow down|import|mail|messages","Download Locally":"save|file|get file|export|arrow down|computer|device|offline","Equalizer Tuning":"sliders|settings|adjust|filter|controls|options|preferences|configure|levels|audio","Equalizer Tuning 2":"sliders|settings|adjust|filter|controls|options|preferences|configure|levels|audio","Expand Horizontally":"widen|stretch|resize|enlarge|width|arrows|grow|wider|spread","Expand Object Left":"widen|stretch|resize|enlarge|grow|extend|width|arrow","Expand Object Right":"widen|stretch|resize|enlarge|grow|extend|width|arrow","Expand Object Right and Left":"widen|stretch|resize|enlarge|grow|extend|width|horizontal","Expand Top Left and Lower Right":"fullscreen|full screen|maximize|enlarge|resize|diagonal|grow|arrows|bigger","Expand Vertically":"stretch|resize|enlarge|height|taller|arrows|grow|lengthen|up and down","Expand Vertically 2":"stretch|resize|enlarge|height|taller|arrows|grow|lengthen|up and down","Feather and Writing Pad":"quill|write|edit|compose|sign|signature|note|pen|draft|author","Fingerprint":"biometric|identity|id|security|touch id|authentication|login|sign in|verify|background check","Flight or Plane":"airplane|aeroplane|airport|travel|airplane mode|aviation|trip|jet|transportation","Four Square Grid Menu":"apps|app launcher|dashboard|tiles|grid view|navigation|categories|more|layout","Get Info Symbol":"information|about|help|details|tooltip|learn more|faq|notice","Grid Layout 3 Squares":"tiles|grid view|dashboard|gallery|columns|cards|apps|arrangement|template","Grid Layout 4 Squares":"tiles|grid view|dashboard|gallery|columns|cards|apps|arrangement|template","Grid Layout 6 Squares":"tiles|grid view|dashboard|gallery|columns|cards|apps|arrangement|template","Hamburger Menu":"navigation|nav|three lines|bars|mobile menu|list|drawer|more|options","Hand Click":"pointer|cursor|finger|tap|press|touch|select|link|interact","Hand Click Compress":"pinch|zoom out|gesture|shrink|finger|touch|touchscreen|collapse","Hand Click Configuration":"settings|options|setup|customize|adjust|finger|touch|pointer","Hand Click Drag Down":"swipe|scroll|gesture|finger|touch|pull down|touchscreen|slide|move","Hand Click Drag Left":"swipe|scroll|gesture|finger|touch|touchscreen|slide|move|previous","Hand Click Drag Right":"swipe|scroll|gesture|finger|touch|touchscreen|slide|move|next","Hand Click Drag Up":"swipe|scroll|gesture|finger|touch|pull up|touchscreen|slide|move","Hand Click Enter Password":"finger|touch|login|sign in|pin|passcode|security|type|authentication|credentials","Hand Click Expand":"pinch out|zoom in|gesture|enlarge|finger|touch|touchscreen|spread","Hand Click Preferences":"settings|options|choose|customize|configure|select|finger|touch|pointer","Hand Click Rotate":"gesture|turn|spin|finger|touch|touchscreen|twist|orientation","Hand Click Swipe-Drag":"gesture|slide|scroll|finger|touch|touchscreen|move|pan","Hand Double Click":"pointer|cursor|finger|tap|double tap|press|touch|open|select","Hand Maintain Click Press":"long press|hold|press and hold|finger|touch|tap|gesture|touchscreen","Hand Navigate":"pointer|cursor|finger|touch|gesture|direction|move|browse|swipe","Hand Tap":"finger|touch|press|click|pointer|select|gesture|touchscreen","Home":"house|homepage|main page|start|residence|housing|building|dashboard|landing page","Insert":"add|place|put in|embed|import|enter|arrow|move in","Insert into Object Left":"add|place|put in|embed|import|enter|arrow|move in","Insert into Object Right":"add|place|put in|embed|import|enter|arrow|move in","Key":"password|access|unlock|security|login|sign in|credentials|private|permission|lock","Key Hole":"keyhole|lock|password|access|security|privacy|login|secure|private|unlock","Layers":"stack|levels|overlap|sheets|map layers|design|arrange|tiers|gis","Layers Add":"stack|plus|new layer|create|levels|sheets|map layers|more","Layers Remove":"stack|minus|delete|trash|subtract|levels|sheets|map layers","Life Saver":"help|support|lifebuoy|life ring|life preserver|rescue|assistance|safety|emergency|water safety","Life Saver 2":"help|support|lifebuoy|life ring|life preserver|rescue|assistance|safety|emergency|water safety","Lock Locked":"padlock|secure|security|private|password|privacy|protected|closed|encrypted|https","Lock Unlocked":"padlock|open|unlock|unsecured|access|security|public|password|available","Magic Wand":"wizard|auto|automatic|effects|enhance|sparkle|generate|ai|tool|trick","Magic Wand with Bubbles":"wizard|auto|automatic|effects|enhance|sparkles|generate|ai|tool|clean","Magnet":"attract|magnetic|snap|pull|attraction|science|physics|engage|draw in","Navigation or Ship Steering Wheel":"helm|boat|boating|sailing|marine|captain|steer|maritime|guide|direction","No Flight or No Plane":"airplane|airplane mode off|cancelled|canceled|grounded|travel ban|no fly|airport|prohibited","No or Anti Symbol":"prohibited|forbidden|ban|not allowed|block|stop|restricted|cancel|denied|do not","Not Visible":"hide|hidden|eye|eye slash|invisible|private|conceal|hide password|unseen","Notifications Add":"bell|alert|subscribe|reminder|plus|new alert|sign up|alarm|notify","Notifications Off":"bell|mute|silent|disable|unsubscribe|alert|do not disturb|quiet|no alerts","Notifications or Bell":"alert|alarm|reminder|notify|subscribe|ring|announcement|updates|news","Notifications Sleep":"bell|snooze|mute|do not disturb|pause|alert|quiet|later|silence","Object Minus Back":"subtract|shape|layer|cut out|design|pathfinder","Object Trim":"crop|cut|shape|clip|design|pathfinder|edit","Outside the Box":"external link|export|open|exit|out|new window|innovation","Outside the Box 2":"external link|export|open|exit|out|new window|innovation","Paper Clip":"attachment|attach|paperclip|file|document|upload|link|enclosure|office","Pen and Writing Pad":"write|edit|compose|note|notepad|form|sign|signature|draft|application","Pencil in Circle":"edit|write|modify|change|update|draw|compose|round|button","Phone Perimeter":"mobile|cellphone|smartphone|device|outline|frame|screen","Pin":"pushpin|thumbtack|location|marker|map|place|address|pinned|save|bookmark","Power or Charge":"battery|charging|electricity|energy|lightning|bolt|plug|electric|charger","Power or Charge 2":"battery|charging|electricity|energy|lightning|bolt|plug|electric|charger","Power or Lightning":"bolt|electricity|energy|electric|flash|thunder|storm|utility|outage|fast","Power Symbol":"on|off|shut down|turn off|restart|start|button|switch|standby|log out","Push Down":"arrow|move|direction|shift|press|lower|align bottom","Push Left":"arrow|move|direction|shift|press|slide|align left","Push Right":"arrow|move|direction|shift|press|slide|align right","Push Up":"arrow|move|direction|shift|press|raise|align top","Question Mark in Circle":"help|faq|support|ask|info|unknown|questions|assistance|round|query","Recycle Bin":"trash|delete|remove|garbage|waste|rubbish|discard|can|recycling","Recycle Symbol":"recycling|reuse|environment|green|sustainability|waste|eco|arrows|reduce","Refresh Arrow":"reload|update|sync|rotate|redo|repeat|renew|restart|again|loop","Refresh Lock":"reset password|change password|security|padlock|update|renew|reload|sync|secure","Remove":"delete|trash|minus|subtract|clear|discard|erase|take away|cancel","Right and Left":"arrows|swap|switch|exchange|transfer|horizontal|back and forth|direction|two way","Send Message":"paper plane|submit|email|mail|contact|deliver|share|post|text|reply","Settings":"gear|cog|options|preferences|configure|configuration|setup|tools|admin|controls","Settings 2":"gear|cog|options|preferences|configure|configuration|setup|tools|admin|controls","Share":"send|forward|export|social|post|link|distribute|network|spread","Share 2":"send|forward|export|social|post|link|distribute|network|spread","Skeleton Key":"password|access|unlock|security|antique|old key|login|master key|private","Stop Hand":"halt|palm|wait|do not enter|prohibited|block|warning|caution|forbidden|no","Subtract or Less in Circle":"minus|remove|reduce|decrease|collapse|delete|negative|fewer|round|button","Subtract or Less in Square":"minus|remove|reduce|decrease|collapse|delete|negative|fewer|box|button","Switch Disabled":"toggle|off|turn off|inactive|slider|setting|option|deactivate","Switch Disabled-Enabled":"toggle|on off|slider|setting|option|turn on|turn off|activate","Switch Disabled-Enabled 2":"toggle|on off|slider|setting|option|turn on|turn off|activate","Switch Enabled":"toggle|on|turn on|active|slider|setting|option|activate","Tack":"pushpin|pin|thumbtack|pinned|bulletin board|notice|post|save|attach|sticky","Tack 2":"pushpin|pin|thumbtack|pinned|bulletin board|notice|post|save|attach|sticky","Text Align Left":"paragraph|formatting|lines|alignment|left justify|format|editor|document|list","Text Bullet Point":"list|bullets|bulleted list|unordered list|items|formatting|menu|outline|lines","Text Bullet Point Square":"list|bullets|bulleted list|unordered list|items|formatting|menu|outline|lines","Text Checklist":"to do|todo|tasks|list|checkbox|requirements|steps|check|form|done","Text Justify":"paragraph|formatting|lines|alignment|align|format|editor|document|menu","Three by Three Grid Menu Circular":"apps|app launcher|waffle|nine dots|dots|dashboard|more|navigation|tiles","Three by Three Grid Menu in Circle":"apps|app launcher|waffle|nine dots|dots|dashboard|more|navigation|round|button","Three by Three Grid Menu Square":"apps|app launcher|waffle|nine squares|tiles|dashboard|more|navigation","Three Dot Menu Horizontal Circular":"more|ellipsis|options|more options|overflow|actions|dots|meatballs|additional","Three Dot Menu Horizontal in Circle":"more|ellipsis|options|more options|overflow|actions|dots|meatballs|round|button","Three Dot Menu Vertical Circular":"more|ellipsis|options|more options|overflow|actions|dots|kebab|additional","Three Dot Menu Vertical Square":"more|ellipsis|options|more options|overflow|actions|dots|kebab|additional","Three Dot Menu Vertical Square Filled":"more|ellipsis|options|more options|overflow|actions|dots|kebab|solid","Trash Bin":"delete|remove|garbage|rubbish|waste|discard|can|recycle|erase","Undo or Go Back Arrow":"return|previous|revert|reverse|backward|rewind|reply|history|cancel","Undo or Go Back Arrow 2":"return|previous|revert|reverse|backward|rewind|reply|history|cancel","Undo Zoom":"reset zoom|zoom out|magnifier|magnifying glass|restore|back|revert|actual size","Up and Down":"arrows|sort|swap|vertical|reorder|scroll|transfer|direction|two way|exchange","Updating or Syncinng":"syncing|sync|refresh|reload|loading|update|synchronize|arrows|processing|in progress","Updating or Syncinng 2":"syncing|sync|refresh|reload|loading|update|synchronize|arrows|processing|in progress","Updating or Syncinng Alert":"syncing|sync|sync error|warning|failed|refresh|update|problem|exclamation|issue","Upload from Local":"send|submit|attach|file|add file|arrow up|computer|device|import","Upload Inbox":"send|outbox|tray|submit|outgoing|arrow up|export|mail|attach","Visible":"eye|show|view|see|watch|preview|look|visibility|show password|vision","X Box":"close|cancel|cross|checkbox|square|wrong|no|delete|remove","Zoom In":"magnifier|magnifying glass|enlarge|plus|bigger|magnify|closer|increase","Zoom In 2":"magnifier|magnifying glass|enlarge|plus|bigger|magnify|closer|increase","Zoom or Magnifying Glass":"search|find|magnifier|look up|lookup|explore|query|lens|inspect","Zoom or Magnifying Glass 2":"search|find|magnifier|look up|lookup|explore|query|lens|inspect","Zoom Out":"magnifier|magnifying glass|shrink|minus|smaller|reduce|farther|decrease","Zoom Out 2":"magnifier|magnifying glass|shrink|minus|smaller|reduce|farther|decrease"},"brands":{"5 Inifnity":"500px|photography|photos|logo|brand|infinity|five|symbol","Adobe After Effects":"logo|brand|design software|video|video editing|animation|motion graphics|vfx|ae|creative cloud","Adobe Audition":"logo|brand|audio|audio editing|sound|podcast|recording|music|software|creative cloud","Adobe Bridge":"logo|brand|design software|file browser|asset manager|photos|media|br|creative cloud","Adobe Creative Cloud":"logo|brand|design software|cc|apps|suite|subscription|photoshop|illustrator","Adobe Dreamweaver":"logo|brand|web design|web development|website builder|html|code editor|dw|software","Adobe Flash":"logo|brand|animation|animate|player|plugin|swf|multimedia|interactive|software","Adobe Illustrator":"logo|brand|design software|vector|graphics|drawing|illustration|ai|creative cloud","Adobe Incopy":"logo|brand|writing|editing|word processor|copywriting|editorial|publishing|software","Adobe InDesign":"logo|brand|design software|page layout|desktop publishing|publishing|print|brochure|creative cloud","Adobe Photoshop":"logo|brand|design software|photo editing|image editor|photos|graphics|retouch|ps|creative cloud","Adobe Prelude":"logo|brand|video|video editing|footage|media|production|software|creative cloud","Adobe Premiere":"logo|brand|video|video editing|film|movie|production|pr|software|creative cloud","Aim":"logo|brand|aol|instant messenger|aol instant messenger|messaging|chat|im","Airbnb":"logo|brand|rental|vacation rental|short term rental|lodging|accommodation|booking|hosting|travel","Amazon":"logo|brand|shopping|online store|ecommerce|retail|marketplace|delivery|aws","Android":"logo|brand|google|mobile|phone|smartphone|app|operating system|robot","Apple":"logo|brand|iphone|ipad|mac|macintosh|ios|app store|tech","Apple OS Classic":"logo|brand|mac|macintosh|macos|finder|operating system|computer|desktop","Apple OS X":"logo|brand|mac|macintosh|macos|operating system|computer|desktop","Bebo":"logo|brand|social media|social network|community|sharing","Behance":"logo|brand|portfolio|design|creative|showcase|artwork|adobe|social media","Blogger":"logo|brand|blog|blogging|blogspot|google|publishing|posts|writing","Codepen":"logo|brand|code|coding|developer|web development|front end|html|css|javascript","Cube":"logo|brand|box|block|3d","Delicious":"logo|brand|bookmarks|bookmarking|social bookmarking|links|sharing|del.icio.us","Digg":"logo|brand|news|social news|news aggregator|social media|links|sharing","Dribbble":"logo|brand|design|designers|portfolio|creative|showcase|social media|dribble|basketball","Dropbox":"logo|brand|cloud storage|storage|file sharing|files|backup|sync|upload","Envato":"logo|brand|marketplace|templates|themes|themeforest|stock assets|design|creative","Environment in Sign":"logo|brand|nature|eco|green","Facebook":"logo|brand|social media|social network|meta|fb|like|share|page|follow us","Feedly":"logo|brand|rss|news reader|feed reader|feeds|news|aggregator|subscribe","Firefox":"logo|brand|browser|web browser|mozilla|internet|web|fox","Flickr":"logo|brand|photos|photo sharing|images|pictures|gallery|photography|social media","Github":"logo|brand|code|source code|git|repository|open source|developer|programming|octocat","Google Chrome":"logo|brand|browser|web browser|internet|web|chromium","Google Drive":"logo|brand|cloud storage|storage|files|file sharing|documents|docs|backup|gdrive","Google LLC":"logo|brand|inbox|email|gmail|search|alphabet|internet|web","Google Play":"logo|brand|app store|store|android|apps|mobile app|download|games","Google+ (Old)":"logo|brand|social media|social network|plus|g+|gplus|share|discontinued","Instagram":"logo|brand|social media|photos|photo sharing|reels|meta|ig|insta|follow us","Kickstarter":"logo|brand|crowdfunding|fundraising|funding|donate|backers|campaign|startup","LinkedIn":"logo|brand|social media|professional network|networking|jobs|careers|hiring|resume|follow us","Messenger":"logo|brand|facebook|meta|messaging|chat|message|direct message|dm|im","Microsoft Windows":"logo|brand|pc|operating system|os|computer|desktop|win|software","Opera":"logo|brand|browser|web browser|internet|web","PayPal":"logo|brand|payment|pay|online payment|money|checkout|donate|transfer|wallet","Pinterest":"logo|brand|social media|pins|pin|boards|photos|ideas|inspiration|follow us","Quoptation Mark":"logo|brand|quotation|quote|quotes","Reddit":"logo|brand|social media|forum|community|discussion|subreddit|news|snoo|alien","RNPCR":"rdio|music|logo|brand|symbol","RSS":"logo|brand|feed|news feed|subscribe|syndication|updates|blog|podcast|atom","Safari":"logo|brand|browser|web browser|apple|mac|internet|web|compass","Shutter":"logo|brand|camera|aperture|lens|photo","Skype":"logo|brand|video call|video chat|voice call|calling|conference|messaging|chat|microsoft","Soundcloud":"logo|brand|music|audio|streaming|songs|tracks|podcast|listen","Spotify":"logo|brand|music|audio|streaming|songs|playlist|podcast|listen","Squarespace":"logo|brand|website builder|website|web hosting|web design|templates|cms|blog","Stumble Upon":"logo|brand|stumbleupon|discovery|recommendations|social bookmarking|bookmarks|links|social media","Threads":"logo|brand|social media|meta|instagram|microblogging|posts|follow us","TravelPlay":"logo|brand|travel|play","Tumblr":"logo|brand|social media|blog|blogging|microblogging|posts|sharing|tumbler","Twitter (Old)":"logo|brand|social media|bird|tweet|tweets|retweet|microblogging|x|follow us","Twitter X":"logo|brand|social media|tweet|tweets|x.com|microblogging|posts|follow us","Unknown":"deviantart|art community|logo|brand|symbol","Unknown 2":"xing|professional network|logo|brand|symbol","Unknown 3":"last.fm|lastfm|music|logo|brand|symbol","Vimeo":"logo|brand|video|videos|video hosting|streaming|watch|film|player","Vine":"logo|brand|video|videos|short video|clips|loops|social media|twitter","VK":"logo|brand|social media|social network|vkontakte|russia|russian","Walmart":"logo|brand|retail|retailer|store|shopping|supermarket|department store|spark","Whatsapp":"logo|brand|messaging|instant messaging|chat|message|text|call|phone|meta","Wikipedia":"logo|brand|encyclopedia|wiki|reference|knowledge|information|research|article","Wordpress":"logo|brand|blog|blogging|cms|content management|website|website builder|publishing|wp","Yahoo!":"logo|brand|search|search engine|email|mail|news|portal|web","YouTube":"logo|brand|video|videos|social media|watch|streaming|channel|subscribe|play","Z Symbol":"logo|brand|letter|initial"},"time-maps":{"Alarm Clock":"time|wake up|morning|reminder|alert|notification|timer|schedule|deadline|ring","Alarm Clock Add":"time|reminder|set reminder|new|plus|create|schedule|timer|alert|notification","Alarm Clock Off":"time|reminder|disable|disabled|mute|silent|snooze|cancel|stop|alert","Alarm Clock On":"time|reminder|enable|enabled|active|ringing|wake up|alert|notification|timer","Analog Clock":"time|hours|minutes|schedule|deadline|opening hours|office hours|business hours|wait|watch","Arrow":"direction|directions|pointer|point|navigate|navigation|gps|cursor|location","Arrow in Circle":"direction|directions|pointer|navigate|navigation|gps|compass|location|current location","Arrow in Target":"bullseye|goal|aim|objective|mission|focus|hit|accuracy|success|archery","Calendar":"date|schedule|event|events|appointment|deadline|meeting|day|month|planner","Calendar 2":"date|schedule|event|events|appointment|deadline|meeting|day|month|planner","Calendar Checked Off":"date|schedule|event|appointment|confirmed|booked|reserved|done|complete|checkmark","Calendar Checked Off 2":"date|schedule|event|appointment|confirmed|booked|reserved|done|complete|checkmark","Calendar Checked Off 3":"date|schedule|event|appointment|confirmed|booked|reserved|done|complete|checkmark","Calendar Marked":"date|schedule|event|appointment|deadline|due date|important date|save the date|reminder|highlighted","Calendar Revert 1":"date|schedule|event|reschedule|undo|back|go back|previous|history|past","Calendar Revert 2":"date|schedule|event|reschedule|undo|back|go back|previous|history|past","Calendar with Clock":"date|time|date and time|schedule|event|appointment|deadline|meeting|hours|booking","Calendar with Number":"date|day|today|day of month|schedule|event|appointment|deadline|meeting","Clock on a stand":"time|hours|schedule|deadline|opening hours|wait|desk|table|mantel|timepiece","Compass":"navigation|direction|directions|north|orientation|explore|wayfinding|guide|gps|map","Compass Needle":"navigation|direction|directions|north|orientation|bearing|pointer|explore|gps|map","Crosshairs No Target":"gps|locate|location|my location|position|aim|focus|center|reticle|scope","Crosshairs Pinpoint":"gps|locate|location|my location|precise|exact|aim|focus|center|target","Crosshairs symbol":"gps|locate|location|my location|position|aim|focus|center|reticle|target","Document with Location symbol":"file|page|paper|form|record|map pin|address|proof of address|place|directions","Hourglass":"time|wait|waiting|loading|pending|processing|timer|sand timer|countdown|deadline","Hourglass flip":"time|wait|waiting|loading|pending|timer|countdown|restart|reset|rotate","Hourglass with sand":"time|wait|waiting|loading|pending|processing|in progress|timer|countdown|running out","Infinity Symbol":"infinite|endless|forever|unlimited|eternal|always|continuous|loop|math","Infinity Symbol with Arrow":"infinite|endless|unlimited|loop|repeat|recurring|cycle|continuous|ongoing","Location Add":"map pin|pin|marker|address|place|gps|new|plus|create|save place","Location Cell phone":"map pin|marker|gps|mobile|smartphone|navigation|tracking|directions|maps app|where","Location Confirmation":"map pin|marker|address|place|gps|confirmed|verified|checkmark|check in|arrived","Location Delete":"map pin|marker|address|place|gps|remove|trash|clear|cancel|x","Location Flag":"map pin|marker|address|place|gps|destination|landmark|point of interest|milestone|goal","Location Off":"map pin|marker|gps|disable|disabled|hidden|unavailable|privacy|tracking","Location Path to Finish":"map pin|marker|route|directions|destination|journey|trip|trail|navigation|gps","Location Pinned":"map pin|marker|pushpin|saved|address|place|where|directions|gps|find office","Location Remove":"map pin|marker|address|place|gps|delete|trash|minus|clear","Location Road":"map pin|marker|address|street|route|highway|directions|navigation|gps|travel","Location Symbol":"map pin|pin|marker|address|place|where|directions|gps|find office|near me","Location symbol 1":"map pin|pin|marker|address|place|where|directions|gps|find office|near me","Location symbol 2":"map pin|pin|marker|address|place|where|directions|gps|find office|near me","Location Symbol in Connecticut":"map pin|marker|ct|state|state map|statewide|address|where|find office|local","Location with Person":"map pin|marker|you are here|user|people|resident|address|where|gps|near me","Locations with Path":"map pin|markers|route|directions|distance|journey|trip|stops|navigation|gps","Map":"directions|navigation|location|geography|atlas|area|region|gps|travel|find office","Map with Clock":"directions|navigation|location|travel time|commute time|eta|duration|time zone|schedule|gps","Map with Fold lines":"directions|navigation|location|geography|atlas|area|gps|travel|folded|brochure","Map with Location symbol":"pin|marker|address|place|where|directions|destination|navigation|gps|find office","Map with Search symbol":"find|locate|lookup|magnifying glass|explore|nearby|directions|location|gps|find office","Road Sign Pointing Right":"signpost|direction|directions|arrow|street|wayfinding|this way|guide|navigation|next","Road Sign Pointing Right and Left":"signpost|direction|directions|arrows|street|wayfinding|crossroads|choice|options|navigation","Road Signs on a Pole":"signpost|direction|directions|street|wayfinding|crossroads|intersection|guide|options|navigation","Stop Watch":"stopwatch|timer|time|timing|countdown|duration|speed|race|chronometer|performance","Stop Watch Expedite":"stopwatch|timer|time|fast|quick|speed up|rush|urgent|expedited|fast track","Stop Watch Forward":"stopwatch|timer|time|advance|skip ahead|ahead|next|speed up|future|upcoming","Stop Watch Reverse":"stopwatch|timer|time|rewind|back|go back|undo|reset|history|past","Target":"bullseye|dartboard|goal|goals|aim|objective|focus|mission|purpose|accuracy","Wrist Watch":"wristwatch|smartwatch|time|hours|clock|timepiece|schedule|wearable|accessory|jewelry"}}; // search keywords from tags.json: { category id: { file name: "tag|tag" } }
var FIXES = {"names":{},"words":{"Bycicle":"Bicycle","Maintenence":"Maintenance","Measurment":"Measurement","Cirlce":"Circle","Syncinng":"Syncing","Pallette":"Palette","Ven":"Venn","Drumbstick":"Drumstick","Mit":"Mitt","Dialoge":"Dialogue","Avaulable":"Available","Whteboard":"Whiteboard","Compund":"Compound","Vile":"Vial","Satelite":"Satellite","Snorkling":"Snorkeling","Rubi":"Ruby","Inifnity":"Infinity","Quoptation":"Quotation","book":"Book","flip":"Flip","icon":"Icon","lines":"Lines","phone":"Phone","sand":"Sand","sign":"Sign","stand":"Stand","symbol":"Symbol"}}; // name-corrections.json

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

// --------------------------------------------------------------------------
// The gallery itself (from src/template.html)
// --------------------------------------------------------------------------
// The whole gallery, as one function, so the same code runs in two places:
// in this self-contained page, and inside the real Icon Library page on
// ct.gov (see src/embed/). DATA is the list of categories and icons.
// env.root is where the gallery's elements live (the document here, a
// shadow root on ct.gov) and env.page is its outermost element.
function ctIconGallery(DATA, env) {
var doc = env.root,
    page = env.page;
// The defaults. Size is only the preview size: at the default, a downloaded
// file carries no width or height, exactly like the official file.
var OFFICIAL = { colour: 'dark-blue', stroke: 2, size: 24 };

// Swatches are the CT.gov design system palette, plus white for icons that
// sit on a dark background. No free colour picker, on purpose.
var COLOURS = [
    { id: 'dark-blue', name: 'CT Dark Blue', hex: '#00214D' },
    { id: 'bold-blue', name: 'CT Bold Blue', hex: '#003D9C' },
    { id: 'blue', name: 'CT Blue', hex: '#1F64E5' },
    { id: 'dark-gray', name: 'CT Dark Gray', hex: '#333333' },
    { id: 'brown', name: 'CT Brown', hex: '#BA5803' },
    { id: 'red', name: 'CT Red', hex: '#E91C1F' },
    { id: 'orange', name: 'CT Orange', hex: '#F27124' },
    { id: 'yellow', name: 'CT Yellow', hex: '#FAAA19' },
    { id: 'light-blue', name: 'CT Light Blue', hex: '#C6D4FB' },
    { id: 'light-gray', name: 'CT Light Gray', hex: '#F8F8F8' },
    { id: 'white', name: 'White', hex: '#FFFFFF' }
];

var $ = function (id) {
    return doc.getElementById(id);
};
var root = page; // carries the CSS variables the customiser changes
var noop = function () {};
var nf = new Intl.NumberFormat('en-US');
var cats = DATA.categories;
var state = {
    q: '',
    cat: null,
    icon: null,
    colour: COLOURS[0],
    stroke: 2,
    size: 24,
    nss: false,
    view: null // which side panel is open: null, 'icon' or 'coll'
};

function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c];
    });
}
function words(s) {
    return s
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
}
function uniq(list) {
    return list.filter(function (w, i) {
        return list.indexOf(w) === i;
    });
}
function num(v) {
    return String(+(+v).toFixed(4));
}

// WCAG contrast of a colour against white. The design system asks for 3:1
// for icons, so anything lower is previewed on CT Dark Blue instead.
function contrastOnWhite(hex) {
    var c = [1, 3, 5].map(function (i) {
        var v = parseInt(hex.substr(i, 2), 16) / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 1.05 / (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] + 0.05);
}
COLOURS.forEach(function (c) {
    c.dark = contrastOnWhite(c.hex) < 3;
});

// ---------- Icons ----------
var STOP = { and: 1, or: 1, of: 1, the: 1, a: 1, in: 1, to: 1, with: 1, on: 1 };
// A record is [category, slug, name, file name, tags, drawing, viewBox].
// When icons are fetched one file at a time the drawing is null and an
// eighth item says where the file is.
var icons = DATA.icons.map(function (r, i) {
    var cat = cats[r[0]];
    var tags = r[4] ? r[4].split('|') : [];
    var ic = {
        i: i,
        cat: r[0],
        id: cat.id + '/' + r[1],
        name: r[2],
        file: r[3] || r[2],
        renamed: !!r[3],
        tags: tags,
        svg: null, // the cleaned drawing, once it is here
        vb: DATA.viewBox,
        live: '', // the same drawing, wired to the stroke control
        url: r[7] || null, // where to fetch it from, if it isn't here yet
        wait: null,
        bad: false,
        nw: uniq(words(r[2] + ' ' + (r[3] || ''))),
        nj: r[2].toLowerCase().replace(/[^a-z0-9]/g, ''),
        tw: uniq(words(tags.join(' '))), // earlier tags are the closer synonyms
        tp: tags.map(function (t) {
            return words(t).join(' ');
        }),
        cw: words(cat.name).filter(function (w) {
            return !STOP[w];
        }),
        // Tie-break: for a general word like "warning" or "search", list the
        // plain interface icon ahead of a specialised one that scores the same.
        lift: cat.id === 'interface' ? 3 : 0,
        inc: false, // in the collection
        el: null
    };
    if (r[5] != null) setSvg(ic, r[5], r[6]);
    return ic;
});
function setSvg(ic, svg, viewBox) {
    ic.svg = svg;
    ic.vb = viewBox || DATA.viewBox;
    // Shapes with their own stroke width scale with the stroke control too.
    ic.live = svg.replace(
        / stroke-width="([\d.]+)"/g,
        ' style="stroke-width:calc(var(--k)*$1px)"'
    );
}
var byId = {};
icons.forEach(function (ic) {
    byId[ic.id] = ic;
});

function inline(ic) {
    if (ic.svg == null)
        return '<svg class="i wait" viewBox="0 0 60 60" aria-hidden="true" focusable="false"></svg>';
    return (
        '<svg class="i" viewBox="' +
        ic.vb +
        '" aria-hidden="true" focusable="false">' +
        ic.live +
        '</svg>'
    );
}

// ---------- Icons fetched on demand ----------
// Only when DATA.load exists (individual files on ct.gov). need() fetches
// one icon's drawing, once, and everything showing that icon is redrawn
// when it arrives. With the icons built in, or read from zips, every
// icon already has its drawing and none of this does anything.
function need(ic) {
    if (ic.svg != null) return Promise.resolve(ic);
    if (!ic.wait)
        ic.wait = DATA.load(ic.url).then(
            function (got) {
                setSvg(ic, got.svg, got.viewBox);
                ic.bad = false;
                redraw(ic);
                return ic;
            },
            function (err) {
                ic.wait = null; // so a later attempt can try again
                ic.bad = true;
                redraw(ic);
                throw err;
            }
        );
    return ic.wait;
}
function redraw(ic) {
    var row = $('coll-list').querySelector('li[data-i="' + ic.i + '"] .tile');
    if (ic.el) {
        ic.el.querySelector('.tile').innerHTML = inline(ic);
        ic.el.classList.toggle('bad', ic.bad);
    }
    if (row) row.innerHTML = inline(ic);
    if (state.icon === ic) $('panel-preview').innerHTML = inline(ic);
}
// Run fn once every icon in the list has its drawing. When they all do
// (the usual case) it runs straight away, inside the click that asked, so
// the browser still treats a copy or a download as the person's action.
function withSvg(list, fn) {
    var missing = list.filter(function (ic) {
        return ic.svg == null;
    });
    if (!missing.length) return fn();
    tell('Loading ' + plural(missing.length) + '…');
    Promise.all(missing.map(need)).then(fn, function () {
        tell('Some icons could not be loaded. Please try again.');
    });
}

// The file a person downloads or copies. With the controls at their
// defaults this draws exactly what the official file draws.
function svgFor(ic) {
    var k = state.stroke / OFFICIAL.stroke;
    var hex = state.colour.hex;
    var body = ic.svg
        .replace(/ stroke-width="([\d.]+)"/g, function (m, w) {
            return ' stroke-width="' + num(w * k) + '"';
        })
        .replace(/currentColor/g, hex)
        .replace(/></g, '>\n  <');
    // vector-effect is not inherited, so each shape carries it.
    if (state.nss)
        body = body.replace(
            /<(path|line|rect|circle|ellipse|polygon|polyline) /g,
            '<$1 vector-effect="non-scaling-stroke" '
        );
    var dims =
        state.size === OFFICIAL.size
            ? ''
            : ' width="' + state.size + '" height="' + state.size + '"';
    return (
        '<svg xmlns="http://www.w3.org/2000/svg"' +
        dims +
        ' viewBox="' +
        ic.vb +
        '" fill="none" stroke="' +
        hex +
        '" stroke-width="' +
        num(OFFICIAL.stroke * k) +
        '" stroke-linecap="round" stroke-linejoin="round">\n  ' +
        body +
        '\n</svg>\n'
    );
}

// ---------- Build the page once ----------
var browse = $('browse'),
    resultGrid = $('resultgrid');
var groups = cats.map(function (cat, ci) {
    var sec = document.createElement('section');
    sec.className = 'group';
    sec.setAttribute('aria-labelledby', 'g-' + cat.id);
    var mine = icons.filter(function (ic) {
        return ic.cat === ci;
    });
    sec.innerHTML =
        '<div class="group-head"><h2 id="g-' +
        cat.id +
        '">' +
        esc(cat.name) +
        '</h2>' +
        '<span class="n">' +
        nf.format(mine.length) +
        ' icons</span>' +
        // The official zip where there is one; otherwise the page makes it.
        (cat.zip
            ? '<a class="dl-all" href="' + esc(cat.zip) + '">'
            : '<button type="button" class="dl-all linkbtn" data-cat="' + ci + '">') +
        'Download all<span class="vh"> ' +
        nf.format(mine.length) +
        ' ' +
        esc(cat.name) +
        ' icons</span> (.zip)' +
        (cat.zip ? '</a>' : '</button>') +
        '</div>' +
        '<div class="grid">' +
        mine
            .map(function (ic) {
                return (
                    '<div class="cell" data-i="' +
                    ic.i +
                    '"><button type="button" class="open"' +
                    (ic.name.length > 20 ? ' title="' + esc(ic.name) + '"' : '') +
                    '><span class="tile">' +
                    inline(ic) +
                    '</span><span class="nm">' +
                    esc(ic.name) +
                    '</span></button>' +
                    '<button type="button" class="add" title="Add to collection"' +
                    ' aria-label="Add ' +
                    esc(ic.name) +
                    ' to collection"></button></div>'
                );
            })
            .join('') +
        '</div>';
    browse.appendChild(sec);
    var grid = sec.lastChild;
    var cells = grid.children;
    mine.forEach(function (ic, n) {
        ic.el = cells[n];
    });
    return { sec: sec, grid: grid, icons: mine };
});

// Icons fetched on demand: fetch each one as it nears the screen.
if (DATA.load && 'IntersectionObserver' in window) {
    var nearScreen = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (en) {
                if (!en.isIntersecting) return;
                nearScreen.unobserve(en.target);
                need(icons[+en.target.dataset.i]).catch(noop);
            });
        },
        { rootMargin: '500px 0px' }
    );
    icons.forEach(function (ic) {
        if (ic.svg == null) nearScreen.observe(ic.el);
    });
}

// Categories: a list beside the grid, and a <select> on narrow windows.
var catList = $('catlist'),
    catSelect = $('catselect');
function catRow(ci, label) {
    return (
        '<li><button type="button" class="cat" data-cat="' +
        ci +
        '"><span>' +
        esc(label) +
        '</span><span class="n"></span></button></li>'
    );
}
catList.innerHTML =
    catRow(-1, 'All categories') +
    cats
        .map(function (c, ci) {
            return catRow(ci, c.name);
        })
        .join('');
catSelect.innerHTML =
    '<option value="-1"></option>' +
    cats
        .map(function (c, ci) {
            return '<option value="' + ci + '"></option>';
        })
        .join('');
var catBtns = [].slice.call(catList.querySelectorAll('.cat'));

// Colour swatches.
$('swatches').innerHTML = COLOURS.map(function (c, n) {
    var firstDark = c.dark && !COLOURS[n - 1].dark;
    return (
        (firstDark ? '<span class="sep" aria-hidden="true"></span>' : '') +
        '<label class="sw" title="' +
        c.name +
        ' ' +
        c.hex +
        '"><input type="radio" name="colour" value="' +
        c.id +
        '"' +
        (c.id === OFFICIAL.colour ? ' checked' : '') +
        '><span class="dot" style="--c:' +
        c.hex +
        '"></span>' +
        '<span class="vh">' +
        c.name +
        ', ' +
        c.hex +
        (c.id === OFFICIAL.colour ? ', official colour' : '') +
        (c.dark ? ', for dark backgrounds' : '') +
        '</span></label>'
    );
}).join('');

$('foot-note').textContent =
    nf.format(icons.length) +
    ' icons in ' +
    cats.length +
    ' categories, ' +
    (DATA.from || 'built ' + DATA.built + ' from the official ct.gov icon zips') +
    '.';
if ($('icon-count')) $('icon-count').textContent = nf.format(icons.length);

// ---------- Search ----------
function tokenize(q) {
    return words(q);
}

// How well one query word matches one icon: its name first, then its
// keywords, then its category. Returns 0 for no match.
function tokenScore(ic, t, prefix) {
    var s = 0,
        n,
        w;
    for (n = 0; n < ic.nw.length; n++) {
        w = ic.nw[n];
        if (w === t) {
            s = 100;
            break;
        }
        if (prefix && w.indexOf(t) === 0) s = Math.max(s, 80);
    }
    if (s < 100) {
        for (n = 0; n < ic.tw.length; n++) {
            w = ic.tw[n];
            if (w === t) {
                s = Math.max(s, 60 + Math.max(0, 8 - n));
                break;
            }
            if (prefix && w.indexOf(t) === 0)
                s = Math.max(s, 45 + Math.max(0, 8 - n) / 2);
        }
    }
    if (!s && t.length >= 4 && ic.nj.indexOf(t) !== -1) s = 40; // "clipboard" finds "Clip Board"
    if (!s) {
        for (n = 0; n < ic.cw.length; n++) {
            if (ic.cw[n] === t) {
                s = 20;
                break;
            }
            if (prefix && ic.cw[n].indexOf(t) === 0) s = Math.max(s, 12);
        }
    }
    return s;
}
function score(ic, tokens, joined) {
    var total = 0,
        n,
        t,
        s,
        prefix,
        whole;
    for (n = 0; n < tokens.length; n++) {
        t = tokens[n];
        // A one- or two-letter word only counts as a prefix while it is still
        // being typed (the last word); otherwise "wi fi" would match "with".
        prefix = t.length > 2 || n === tokens.length - 1;
        s = tokenScore(ic, t, prefix);
        if (!s && t.length > 3 && /s$/.test(t)) {
            // plurals: "envelopes", "boxes"
            s =
                tokenScore(ic, t.slice(0, -1), prefix) ||
                (/es$/.test(t) ? tokenScore(ic, t.slice(0, -2), prefix) : 0);
            s = s * 0.9;
        }
        if (!s) {
            total = 0;
            break;
        }
        total += s;
    }
    if (tokens.length > 1) {
        whole = tokenScore(ic, joined, true); // "wi fi" finds "WiFi"
        if (whole) total = Math.max(total, whole * tokens.length * 0.95);
        if (total && ic.tp.indexOf(tokens.join(' ')) !== -1) total += 150; // the query is one of its keywords
    }
    if (total) total += ic.lift;
    if (total && ic.nj === joined)
        total += 60; // exact name
    else if (total && ic.nj.indexOf(joined) === 0) total += 15; // name starts with the query
    return total;
}

var inSearch = false;
function restoreBrowse() {
    groups.forEach(function (g) {
        var frag = document.createDocumentFragment();
        g.icons.forEach(function (ic) {
            frag.appendChild(ic.el);
        });
        g.grid.appendChild(frag);
    });
}

function render(opts) {
    opts = opts || {};
    var tokens = tokenize(state.q);
    var joined = tokens.join('');
    var counts = cats.map(function () {
        return 0;
    });
    var total = 0,
        shown = 0,
        label;
    var catName = state.cat === null ? '' : cats[state.cat].name;

    if (!tokens.length) {
        if (inSearch) {
            restoreBrowse();
            inSearch = false;
        }
        groups.forEach(function (g, ci) {
            counts[ci] = g.icons.length;
            g.sec.hidden = state.cat !== null && state.cat !== ci;
        });
        total = icons.length;
        shown = state.cat === null ? total : counts[state.cat];
        browse.hidden = false;
        resultGrid.hidden = true;
        $('resultbar').hidden = true;
        $('empty').hidden = true;
        label =
            state.cat === null
                ? nf.format(total) + ' icons in ' + cats.length + ' categories'
                : nf.format(shown) + ' icons in ' + catName;
    } else {
        var hits = [];
        icons.forEach(function (ic) {
            var s = score(ic, tokens, joined);
            if (!s) return;
            counts[ic.cat]++;
            total++;
            if (state.cat === null || state.cat === ic.cat)
                hits.push({ ic: ic, s: s });
        });
        hits.sort(function (a, b) {
            return b.s - a.s || a.ic.i - b.ic.i;
        });
        shown = hits.length;
        var frag = document.createDocumentFragment();
        hits.forEach(function (h) {
            frag.appendChild(h.ic.el);
        });
        resultGrid.textContent = '';
        resultGrid.appendChild(frag);
        inSearch = true;
        browse.hidden = true;
        resultGrid.hidden = !shown;
        $('resultbar').hidden = !shown;
        $('empty').hidden = !!shown;
        var quoted = '“' + state.q.trim() + '”';
        label = shown
            ? nf.format(shown) +
              (shown === 1 ? ' icon matches ' : ' icons match ') +
              quoted +
              (catName ? ' in ' + catName : '')
            : 'No icons match ' + quoted + (catName ? ' in ' + catName : '');
        $('result-h').textContent = label;
        $('empty-h').textContent = label;
        var others = total - shown,
            allBtn = $('all-cats');
        allBtn.hidden = !(state.cat !== null && others > 0 && shown);
        allBtn.textContent =
            'Show all ' + nf.format(total) + ' matches in every category';
        $('empty-clear').textContent =
            state.cat !== null && total
                ? 'Show the ' +
                  nf.format(total) +
                  (total === 1 ? ' match' : ' matches') +
                  ' in other categories'
                : 'Clear the search';
    }

    // Category list and select mirror the counts.
    catBtns.forEach(function (btn) {
        var ci = +btn.dataset.cat,
            n = ci < 0 ? total : counts[ci];
        btn.lastChild.textContent = nf.format(n);
        btn.disabled = n === 0 && ci !== state.cat && ci >= 0;
        if ((ci < 0 && state.cat === null) || ci === state.cat)
            btn.setAttribute('aria-current', 'true');
        else btn.removeAttribute('aria-current');
    });
    [].forEach.call(catSelect.options, function (opt) {
        var ci = +opt.value;
        opt.textContent =
            (ci < 0 ? 'All categories' : cats[ci].name) +
            ' (' +
            nf.format(ci < 0 ? total : counts[ci]) +
            ')';
    });
    catSelect.value = state.cat === null ? '-1' : String(state.cat);

    $('clear').hidden = !state.q;
    $('kbd').hidden = !!state.q;
    $('live').textContent = label;
    if (!opts.keepUrl) writeUrl();
    if (opts.reveal) revealResults();
}

// When a search starts far down the page (or under the tall header), bring
// the first rows of results into view; the search box itself is sticky.
function revealResults() {
    var bar = $('toolbar');
    var content = $('content').getBoundingClientRect().top;
    var pinned = bar.getBoundingClientRect().top <= 0;
    var room = window.innerHeight - content;
    if (pinned ? content < bar.offsetHeight : room < 330) {
        // Where the toolbar sits before it sticks: straight after the intro.
        var naturalTop =
            window.scrollY +
            doc.querySelector('.intro').getBoundingClientRect().bottom;
        window.scrollTo(0, Math.max(0, Math.ceil(naturalTop)));
    }
}

// ---------- Shareable state ----------
// #q=...&category=...&icon=...&c=...&view=collection
// c lists the collection, so one link can hand over several icons.
function collParam(list) {
    return (
        'c=' +
        list
            .map(function (ic) {
                return ic.id;
            })
            .join(',')
    );
}
function writeUrl() {
    var parts = [];
    if (state.q.trim())
        parts.push('q=' + encodeURIComponent(state.q.trim()).replace(/%20/g, '+'));
    if (state.cat !== null) parts.push('category=' + cats[state.cat].id);
    if (state.icon) parts.push('icon=' + state.icon.id);
    if (coll.length) parts.push(collParam(coll));
    if (state.view === 'coll') parts.push('view=collection');
    var hash = parts.join('&');
    if (decodeURIComponent(location.hash.slice(1)) === decodeURIComponent(hash))
        return;
    try {
        history.replaceState(
            null,
            '',
            hash ? '#' + hash : location.pathname + location.search
        );
    } catch (e) {
        try {
            history.replaceState(null, '', '#' + hash);
        } catch (e2) {
            location.hash = hash;
        }
    }
}
function readUrl(first) {
    var p = new URLSearchParams(location.hash.slice(1));
    var q = p.get('q') || '';
    var ci = cats.findIndex(function (c) {
        return c.id === p.get('category');
    });
    var ic = byId[p.get('icon') || ''] || null;
    // A link that lists a collection opens that collection. Without one,
    // the person keeps the collection they already had.
    if (p.has('c')) adoptShared(p.get('c').split(','), first === true);
    else if (first === true) restoreColl();
    state.q = q;
    $('search').value = q;
    state.cat = ci < 0 ? null : ci;
    render({ keepUrl: true });
    if (ic) openPanel(ic, { fromUrl: true });
    else {
        closePanel({ keepUrl: true, all: true });
        if (p.get('view') === 'collection') openColl({ fromUrl: true });
        else closeColl({ keepUrl: true });
    }
    if (first === true) writeUrl();
}

// ---------- Detail panel ----------
var panel = $('panel'),
    collPanel = $('coll'),
    backToColl = false, // the open icon was reached from the collection list
    saidTimer = 0;

function isOfficial() {
    return (
        state.colour.id === OFFICIAL.colour &&
        state.stroke === OFFICIAL.stroke &&
        state.size === OFFICIAL.size &&
        !state.nss
    );
}
function styleSummary() {
    styleNote($('style-note'), false);
    styleNote($('coll-style-note'), true);
}
function styleNote(note, many) {
    var changed = !isOfficial();
    note.classList.toggle('changed', changed);
    if (!changed) {
        note.textContent =
            'Official style: CT Dark Blue, 2 px stroke. ' +
            (many ? 'The files scale to any size.' : 'The file scales to any size.');
        return;
    }
    var bits = [
        state.colour.name + ' ' + state.colour.hex,
        num(state.stroke) +
            (state.nss
                ? ' px non-scaling stroke (lines stay that thick at any size)'
                : ' px stroke'),
        state.size === OFFICIAL.size
            ? 'scales to any size'
            : state.size + ' × ' + state.size + ' px'
    ];
    note.innerHTML =
        'Customised: ' +
        esc(bits.join(', ')) +
        (many
            ? '. Every file in the zip uses these settings. '
            : '. The download and the copied code use these settings. ') +
        '<button type="button" class="linkbtn note-reset">Reset to official style</button>';
}

// One side panel at a time: an icon's details ('icon'), the collection
// ('coll'), or none (null). Opening or closing one re-flows the grid. Keep
// the icon the person clicked (or, failing that, the first icon on screen)
// exactly where it was, so they don't lose their place.
function showPanel(which, anchor) {
    if (state.view === which) return;
    var reflow = (state.view === null) !== (which === null);
    var bar = $('toolbar'),
        barH = bar.offsetHeight,
        barBox = bar.getBoundingClientRect(),
        pinned = barBox.top <= 0,
        probe;
    if (reflow && !(anchor && anchor.offsetParent !== null)) {
        probe = doc.elementFromPoint(
            $('content').getBoundingClientRect().left + 40,
            Math.max(barBox.bottom, 0) + 48
        );
        anchor = probe && probe.closest ? probe.closest('.cell') : null;
    }
    var visible = reflow && anchor && anchor.offsetParent !== null;
    var before = visible ? anchor.getBoundingClientRect().top : 0;
    var opening = which === 'icon' ? panel : which === 'coll' ? collPanel : null;
    // Swapping one panel for the other shouldn't slide in again.
    if (opening) opening.style.animation = reflow ? '' : 'none';
    state.view = which;
    panel.hidden = which !== 'icon';
    collPanel.hidden = which !== 'coll';
    $('coll-btn').setAttribute('aria-expanded', String(which === 'coll'));
    page.classList.toggle('panel-open', which !== null);
    if (!reflow) return;
    fitCustom();
    measure();
    var shift = visible ? anchor.getBoundingClientRect().top - before : 0;
    if (pinned) shift -= bar.offsetHeight - barH; // if the toolbar had to wrap, don't let it cover anything
    if (shift) window.scrollBy(0, shift);
}

function openPanel(ic, opts) {
    opts = opts || {};
    if (state.icon) state.icon.el.classList.remove('cur');
    backToColl = !!opts.fromColl;
    $('panel-kind').hidden = backToColl;
    $('panel-back').hidden = !backToColl;
    state.icon = ic;
    ic.el.classList.add('cur');
    $('panel-preview').innerHTML = inline(ic);
    need(ic).catch(noop);
    $('panel-name').textContent = ic.name;
    $('panel-cat').textContent = cats[ic.cat].name;
    $('panel-file').textContent = ic.renamed
        ? 'File name: ' +
          ic.file +
          '.svg (the official file name; shown here as “' +
          ic.name +
          '”)'
        : 'File name: ' + ic.file + '.svg';
    $('panel-tags').innerHTML = ic.tags.length
        ? ic.tags
              .map(function (t) {
                  return (
                      '<button type="button" class="tag">' + esc(t) + '</button>'
                  );
              })
              .join('')
        : '<p class="no-tags">No keywords yet. This icon is found by the words in its name.</p>';
    $('said').textContent = '';
    syncPanelAdd();
    styleSummary();
    showPanel('icon', ic.el);
    if (opts.fromUrl) {
        // Opened from a shared link: make sure the icon is on screen behind the panel.
        if (ic.el.offsetParent === null) {
            state.q = '';
            state.cat = null;
            $('search').value = '';
            render({ keepUrl: true });
        }
        requestAnimationFrame(function () {
            ic.el.scrollIntoView({ block: 'center' });
        });
    } else {
        $('panel-name').focus({ preventScroll: true });
    }
    writeUrl();
}
function closePanel(opts) {
    opts = opts || {};
    if (!state.icon) return;
    var ic = state.icon,
        el = ic.el;
    el.classList.remove('cur');
    state.icon = null;
    if (backToColl && !opts.all) {
        // It was opened from the collection list: go back there.
        openColl({ keepUrl: opts.keepUrl, focusIcon: opts.refocus ? ic : null });
        return;
    }
    showPanel(null, el);
    if (!opts.keepUrl) writeUrl();
    if (opts.refocus && el.offsetParent !== null)
        el.firstChild.focus({ preventScroll: true });
}
function say(msg) {
    var said = state.view === 'coll' ? $('coll-said') : $('said');
    said.textContent = '';
    clearTimeout(saidTimer);
    requestAnimationFrame(function () {
        said.textContent = msg;
    });
    saidTimer = setTimeout(function () {
        said.textContent = '';
    }, 6000);
}
function copyText(text, done) {
    function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try {
            ok = document.execCommand('copy');
        } catch (e) {}
        ta.remove();
        say(
            ok
                ? done
                : 'Copying was blocked by the browser. Select and copy manually.'
        );
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
            say(done);
        }, fallback);
    } else fallback();
}
function saveBlob(blob, fileName) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
        URL.revokeObjectURL(a.href);
    }, 2000);
}
// Say something to the person: beside the buttons of the open panel, or
// (with no panel open) to screen readers only.
function tell(msg) {
    if (state.view) say(msg);
    else announce(msg);
}
function download(ic) {
    withSvg([ic], function () {
        saveBlob(
            new Blob([svgFor(ic)], { type: 'image/svg+xml' }),
            ic.file + '.svg'
        );
        say('Downloaded ' + ic.file + '.svg');
    });
}
// A category without an official zip to link to: make one, in the
// current style, the way the collection does.
function downloadCat(ci, btn) {
    var list = groups[ci].icons,
        names = zipNames(list);
    btn.disabled = true;
    withSvg(list, function () {
        btn.disabled = false;
        saveBlob(
            zipStore(
                list.map(function (ic, n) {
                    return { name: names[n], text: svgFor(ic) };
                })
            ),
            cats[ci].id + '-icons.zip'
        );
        tell('Downloaded ' + plural(list.length) + ' as one zip file');
    });
}

// ---------- Collection ----------
// Icons gathered across searches, downloaded together as one zip. Kept
// in localStorage so it survives a reload; if the browser refuses (some
// do for pages opened from the file system) it still lasts for the
// session, and it is in the address bar either way.
var STORE_KEY = 'ct-icon-library.collection.v1';
var coll = []; // icons, in the order they were added
var collEarlier = []; // set aside when a shared link replaced the collection
var collMissing = 0; // icons in a shared link that this library doesn't have
var collUndo = null; // the list before "Clear all", for Undo
var storageOk = true;

function iconIds(list) {
    return list.map(function (ic) {
        return ic.id;
    });
}
function iconsFromIds(ids) {
    var seen = {},
        out = [],
        missing = 0;
    (Array.isArray(ids) ? ids : []).forEach(function (id) {
        id = String(id).trim();
        if (!id || seen[id]) return;
        seen[id] = true;
        if (byId[id]) out.push(byId[id]);
        else missing++;
    });
    return { icons: out, missing: missing };
}
function storeRead() {
    try {
        var raw = window.localStorage.getItem(STORE_KEY);
        var data = raw ? JSON.parse(raw) : {};
        return {
            icons: iconsFromIds(data.ids).icons,
            earlier: iconsFromIds(data.earlier).icons
        };
    } catch (e) {
        storageOk = false;
        return { icons: [], earlier: [] };
    }
}
function storeWrite() {
    try {
        window.localStorage.setItem(
            STORE_KEY,
            JSON.stringify({ ids: iconIds(coll), earlier: iconIds(collEarlier) })
        );
        storageOk = true;
    } catch (e) {
        storageOk = false;
    }
}

function plural(n) {
    return nf.format(n) + (n === 1 ? ' icon' : ' icons');
}
function markCell(ic) {
    var btn = ic.el.lastChild;
    ic.el.classList.toggle('in', ic.inc);
    btn.title = ic.inc ? 'Remove from collection' : 'Add to collection';
    btn.setAttribute(
        'aria-label',
        ic.inc
            ? 'Remove ' + ic.name + ' from collection'
            : 'Add ' + ic.name + ' to collection'
    );
}
function syncPanelAdd() {
    var btn = $('panel-add'),
        ic = state.icon;
    if (!ic) return;
    btn.classList.toggle('in', ic.inc);
    btn.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
        (ic.inc ? 'M6 12h12' : 'M12 6v12M6 12h12') +
        '"/></svg>' +
        (ic.inc ? 'Remove from collection' : 'Add to collection');
}
// Everything that shows the collection, brought up to date.
function syncColl(opts) {
    opts = opts || {};
    var n = coll.length,
        count = $('coll-count');
    if (count.textContent !== String(n) && !opts.quiet) {
        count.classList.remove('bump');
        void count.offsetWidth; // restart the animation
        count.classList.add('bump');
    }
    count.textContent = nf.format(n);
    $('coll-count-words').textContent = n === 1 ? 'icon' : 'icons';
    $('coll-btn').classList.toggle('has', n > 0);
    var quick = $('coll-quick'),
        undoable = !n && collUndo && collUndo.length;
    quick.hidden = !n && !undoable;
    quick.textContent = undoable ? 'Undo' : 'Clear';
    quick.setAttribute(
        'aria-label',
        undoable
            ? 'Undo: put back ' + plural(collUndo.length)
            : 'Clear collection, ' + plural(n)
    );
    $('coll-group').classList.toggle('split', !quick.hidden);
    syncPanelAdd();
    if (state.view === 'coll') renderColl();
    if (!opts.fromStore) storeWrite();
    if (!opts.keepUrl) writeUrl();
}
// Replace the whole collection.
function setColl(list, opts) {
    var was = coll;
    was.forEach(function (ic) {
        ic.inc = false;
    });
    coll = list.slice();
    coll.forEach(function (ic) {
        ic.inc = true;
    });
    was.concat(coll).forEach(markCell);
    syncColl(opts);
}
function announce(msg) {
    var live = $('coll-live');
    live.textContent = '';
    requestAnimationFrame(function () {
        live.textContent = msg;
    });
}
function toggleColl(ic) {
    var at = coll.indexOf(ic);
    if (at === -1) coll.push(ic);
    else coll.splice(at, 1);
    ic.inc = at === -1;
    collUndo = null;
    collMissing = 0;
    markCell(ic);
    syncColl();
    var msg =
        ic.name +
        (ic.inc ? ' added to collection. ' : ' removed from collection. ') +
        plural(coll.length) +
        ' in collection.';
    if (state.view === 'icon' && state.icon === ic)
        say(
            (ic.inc ? 'Added to collection' : 'Removed from collection') +
                ' (' +
                plural(coll.length) +
                ')'
        );
    else announce(msg);
}

// First load with no collection in the link: pick up where they left off.
function restoreColl() {
    var stored = storeRead();
    collEarlier = stored.earlier;
    setColl(stored.icons, { keepUrl: true, quiet: true, fromStore: true });
}
// A link that lists a collection replaces the current one. Whatever the
// person had that isn't in the link is set aside, not thrown away, and the
// collection view offers to add it back.
function adoptShared(ids, first) {
    var shared = iconsFromIds(ids);
    var stored = first ? storeRead() : { icons: coll.slice(), earlier: collEarlier };
    var aside = stored.icons.filter(function (ic) {
        return shared.icons.indexOf(ic) === -1;
    });
    collEarlier = aside.length ? aside : stored.earlier;
    collEarlier = collEarlier.filter(function (ic) {
        return shared.icons.indexOf(ic) === -1;
    });
    collMissing = shared.missing;
    collUndo = null;
    setColl(shared.icons, { keepUrl: true, quiet: true });
}
// Another tab changed the collection: follow it.
window.addEventListener('storage', function (e) {
    if (e.key !== STORE_KEY) return;
    var stored = storeRead();
    collEarlier = stored.earlier;
    setColl(stored.icons, { fromStore: true, quiet: true });
});

// File names inside the zip. Two icons can share a file name when they
// come from different categories (and some file systems ignore case), so
// those get their category added: neither can overwrite the other.
function zipNames(list) {
    var clean = function (s) {
        return s.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-');
    };
    var times = {},
        used = {};
    list.forEach(function (ic) {
        var k = clean(ic.file).toLowerCase();
        times[k] = (times[k] || 0) + 1;
    });
    return list.map(function (ic) {
        var base = clean(ic.file);
        if (times[base.toLowerCase()] > 1)
            base += ' (' + clean(cats[ic.cat].name) + ')';
        var name = base,
            n = 2;
        while (used[name.toLowerCase()]) name = base + ' ' + n++;
        used[name.toLowerCase()] = true;
        return name + '.svg';
    });
}

// A minimal zip writer: files are stored, not compressed (they are about
// 1 KB each), so all it needs is the three record types and a CRC-32.
var CRC_TABLE = (function () {
    var table = [],
        n,
        k,
        c;
    for (n = 0; n < 256; n++) {
        c = n;
        for (k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
    }
    return table;
})();
function crc32(bytes) {
    var c = 0xffffffff,
        n;
    for (n = 0; n < bytes.length; n++)
        c = CRC_TABLE[(c ^ bytes[n]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}
// files: [{ name, text }]. Returns a Blob.
function zipStore(files) {
    var enc = new TextEncoder(),
        now = new Date();
    var time =
        (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    var date =
        ((Math.max(now.getFullYear(), 1980) - 1980) << 9) |
        ((now.getMonth() + 1) << 5) |
        now.getDate();
    var UTF8_NAMES = 0x0800,
        parts = [],
        central = [],
        offset = 0,
        centralSize = 0;
    files.forEach(function (f) {
        var name = enc.encode(f.name),
            data = enc.encode(f.text),
            crc = crc32(data);
        var local = new DataView(new ArrayBuffer(30));
        local.setUint32(0, 0x04034b50, true); // local file header
        local.setUint16(4, 20, true); // version needed
        local.setUint16(6, UTF8_NAMES, true);
        local.setUint16(8, 0, true); // method: stored
        local.setUint16(10, time, true);
        local.setUint16(12, date, true);
        local.setUint32(14, crc, true);
        local.setUint32(18, data.length, true); // compressed size
        local.setUint32(22, data.length, true); // real size
        local.setUint16(26, name.length, true);
        var entry = new DataView(new ArrayBuffer(46));
        entry.setUint32(0, 0x02014b50, true); // central directory entry
        entry.setUint16(4, 20, true); // version made by
        entry.setUint16(6, 20, true); // version needed
        entry.setUint16(8, UTF8_NAMES, true);
        entry.setUint16(10, 0, true);
        entry.setUint16(12, time, true);
        entry.setUint16(14, date, true);
        entry.setUint32(16, crc, true);
        entry.setUint32(20, data.length, true);
        entry.setUint32(24, data.length, true);
        entry.setUint16(28, name.length, true);
        entry.setUint32(42, offset, true); // where its local header starts
        parts.push(local, name, data);
        central.push(entry, name);
        offset += 30 + name.length + data.length;
        centralSize += 46 + name.length;
    });
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); // end of central directory
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [end]), { type: 'application/zip' });
}
function downloadColl() {
    if (!coll.length) return;
    var list = coll.slice(),
        names = zipNames(list);
    withSvg(list, function () {
        var blob = zipStore(
            list.map(function (ic, n) {
                return { name: names[n], text: svgFor(ic) };
            })
        );
        saveBlob(blob, 'ct-gov-icons.zip');
        say(
            'Downloaded ct-gov-icons.zip with ' +
                nf.format(list.length) +
                (list.length === 1 ? ' SVG file' : ' SVG files')
        );
    });
}

// The collection view.
function renderColl() {
    var n = coll.length,
        notice = [],
        undo = $('coll-undo');
    $('coll-sum').textContent = n
        ? plural(n) +
          (storageOk
              ? ''
              : '. This browser is not letting the page save them, so they last until this tab is closed. Copy the link to keep them.')
        : '';
    $('coll-download-label').textContent =
        n === 1 ? 'Download 1 icon (.zip)' : 'Download all ' + nf.format(n) + ' (.zip)';
    $('coll-actions').hidden = !n;
    $('coll-style-note').hidden = !n;
    $('coll-list').hidden = !n;
    $('coll-empty').hidden = !!n;
    undo.hidden = !(collUndo && collUndo.length);
    if (!undo.hidden) undo.textContent = 'Undo: put back ' + plural(collUndo.length);
    if (collMissing)
        notice.push(
            '<p>' +
                plural(collMissing) +
                ' in this link ' +
                (collMissing === 1 ? 'is' : 'are') +
                ' not in the library any more and ' +
                (collMissing === 1 ? 'was' : 'were') +
                ' left out.</p>'
        );
    if (collEarlier.length)
        notice.push(
            '<p>This link opened a shared collection. The ' +
                plural(collEarlier.length) +
                ' you had collected before ' +
                (collEarlier.length === 1 ? 'is' : 'are') +
                ' set aside.</p><p><button type="button" class="linkbtn" id="coll-merge">Add ' +
                (collEarlier.length === 1 ? 'it' : 'them') +
                ' back</button><button type="button" class="linkbtn" id="coll-drop">Discard ' +
                (collEarlier.length === 1 ? 'it' : 'them') +
                '</button></p>'
        );
    $('coll-notice').hidden = !notice.length;
    $('coll-notice').innerHTML = notice.join('');
    $('coll-list').innerHTML = coll
        .map(function (ic) {
            return (
                '<li data-i="' +
                ic.i +
                '"><button type="button" class="coll-open"><span class="tile">' +
                inline(ic) +
                '</span><span class="coll-nm">' +
                esc(ic.name) +
                '<small>' +
                esc(cats[ic.cat].name) +
                '</small></span></button>' +
                '<button type="button" class="panel-x coll-rm" title="Remove" aria-label="Remove ' +
                esc(ic.name) +
                ' from collection"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></li>'
            );
        })
        .join('');
    coll.forEach(function (ic) {
        need(ic).catch(noop);
    });
}
function openColl(opts) {
    opts = opts || {};
    if (state.icon) {
        state.icon.el.classList.remove('cur');
        state.icon = null;
    }
    backToColl = false;
    if (state.view !== 'coll') $('coll-said').textContent = '';
    renderColl();
    showPanel('coll');
    if (!opts.keepUrl) writeUrl();
    if (opts.fromUrl) return;
    var row =
        opts.focusIcon &&
        $('coll-list').querySelector('li[data-i="' + opts.focusIcon.i + '"] .coll-open');
    (row || $('coll-h')).focus({ preventScroll: true });
}
function closeColl(opts) {
    opts = opts || {};
    if (state.view !== 'coll') return;
    showPanel(null);
    if (!opts.keepUrl) writeUrl();
    if (opts.refocus) $('coll-btn').focus({ preventScroll: true });
}

$('coll-btn').addEventListener('click', function () {
    if (state.view === 'coll') closeColl();
    else openColl();
});
$('coll-close').addEventListener('click', function () {
    closeColl({ refocus: true });
});
$('coll-download').addEventListener('click', downloadColl);
$('coll-copy').addEventListener('click', function () {
    copyText(
        location.href.split('#')[0] + '#' + collParam(coll) + '&view=collection',
        'Link to this collection copied'
    );
});
function clearColl() {
    var n = coll.length;
    collUndo = coll.slice();
    collMissing = 0;
    setColl([]);
    return 'Collection cleared (' + plural(n) + ' removed)';
}
function undoClear() {
    var list = collUndo || [];
    collUndo = null;
    setColl(list);
    return plural(list.length) + ' put back';
}
$('coll-clear').addEventListener('click', function () {
    say(clearColl());
    $('coll-undo').focus();
});
// The same button outside the collection view. It stays put and turns
// into Undo, so a slip is one more click to put right.
$('coll-quick').addEventListener('click', function () {
    var undo = !coll.length,
        msg = undo ? undoClear() : clearColl() + '. Undo is available.';
    if (state.view === 'coll') say(msg);
    else announce(msg);
});
collPanel.addEventListener('click', function (e) {
    var row = e.target.closest('li[data-i]'),
        ic = row && icons[+row.dataset.i],
        list,
        next;
    if (e.target.classList.contains('note-reset')) {
        resetStyle();
        $('coll-h').focus();
    } else if (e.target.id === 'coll-undo') {
        say(undoClear());
        $('coll-h').focus();
    } else if (e.target.id === 'coll-merge' || e.target.id === 'coll-drop') {
        list = e.target.id === 'coll-merge' ? coll.concat(collEarlier) : coll;
        say(
            e.target.id === 'coll-merge'
                ? plural(collEarlier.length) + ' added back'
                : 'Earlier collection discarded'
        );
        collEarlier = [];
        setColl(list);
        $('coll-h').focus();
    } else if (ic && e.target.closest('.coll-rm')) {
        // Keep the keyboard focus in the list: the next row, or the one before.
        next = row.nextElementSibling || row.previousElementSibling;
        next = next && icons[+next.dataset.i];
        toggleColl(ic);
        say(ic.name + ' removed (' + plural(coll.length) + ' left)');
        next = next && $('coll-list').querySelector('li[data-i="' + next.i + '"] .coll-rm');
        (next || $('coll-h')).focus();
    } else if (ic && e.target.closest('.coll-open')) {
        openPanel(ic, { fromColl: true });
    }
});

// ---------- Customiser ----------
function applyStyle() {
    root.style.setProperty('--ic', state.colour.hex);
    root.style.setProperty('--k', String(state.stroke / OFFICIAL.stroke));
    root.style.setProperty('--sz', state.size + 'px');
    root.style.setProperty('--tile', state.colour.dark ? '#00214D' : 'transparent');
    page.classList.toggle('on-dark', state.colour.dark);
    page.classList.toggle('nss', state.nss);
    $('nss').checked = state.nss;
    var label =
        state.colour.name +
        (state.colour.id === OFFICIAL.colour
            ? ' (official)'
            : state.colour.dark
              ? ', for dark backgrounds'
              : '');
    var relabel = $('colour-name').textContent !== label;
    $('colour-name').textContent = label;
    $('stroke-out').textContent = num(state.stroke) + ' px';
    $('size-out').textContent = state.size + ' px';
    $('stroke').value = state.stroke;
    $('size').value = state.size;
    var radio = doc.querySelector(
        'input[name="colour"][value="' + state.colour.id + '"]'
    );
    if (radio) radio.checked = true;
    $('reset').disabled = isOfficial();
    styleSummary();
    if (relabel) fitCustom();
}
// Keep the customiser on one row, so the sticky toolbar keeps its height:
// shorten the Reset label, drop the colour name, tighten the spacing, then
// shrink the swatches and sliders. With the panel open, Reset can go too
// (the panel has its own). If it still doesn't fit, it wraps.
var FITS = ['fit1', 'fit2', 'fit3', 'fit4', 'fit5'];
function fitCustom() {
    var c = $('custom'),
        n;
    FITS.forEach(function (f) {
        c.classList.remove(f);
    });
    if (window.matchMedia('(max-width: 760px)').matches) return;
    for (n = 0; n < FITS.length && c.offsetHeight > 56; n++) {
        if (FITS[n] === 'fit5' && state.view === null) break;
        c.classList.add(FITS[n]);
    }
}
function resetStyle() {
    var resized = state.size !== OFFICIAL.size;
    state.colour = COLOURS[0];
    state.stroke = OFFICIAL.stroke;
    state.size = OFFICIAL.size;
    state.nss = false;
    applyStyle();
    if (resized) remeasure();
}
// Browsers remember the last drawn height of each skipped (off-screen) cell.
// After a size change those are stale, so lay every cell out once more.
var remeasureTimer = 0;
function remeasure() {
    clearTimeout(remeasureTimer);
    remeasureTimer = setTimeout(function () {
        page.classList.add('measure-all');
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                page.classList.remove('measure-all');
            });
        });
    }, 180);
}

// ---------- Events ----------
var search = $('search');
var narrow = window.matchMedia('(max-width: 760px)');
function fitPlaceholder() {
    search.placeholder = narrow.matches
        ? 'Search icons'
        : 'Search icons: envelope, calendar, warning…';
}
if (narrow.addEventListener) narrow.addEventListener('change', fitPlaceholder);
fitPlaceholder();
search.addEventListener('input', function () {
    state.q = search.value;
    render({ reveal: !!state.q.trim() });
});
function setQuery(q, focus) {
    state.q = q;
    search.value = q;
    render({ reveal: !!q });
    if (focus) search.focus();
}
search.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowDown') return;
    var first = [].filter.call(
        (inSearch ? resultGrid : browse).querySelectorAll('.cell'),
        function (c) {
            return c.offsetParent !== null;
        }
    )[0];
    if (first) {
        e.preventDefault();
        first.firstChild.focus();
    }
});
$('clear').addEventListener('click', function () {
    setQuery('', true);
});
$('empty-clear').addEventListener('click', function () {
    if (
        state.cat !== null &&
        state.q.trim() &&
        /other categories/.test(this.textContent)
    ) {
        state.cat = null;
        render();
    } else setQuery('', true);
});
$('all-cats').addEventListener('click', function () {
    state.cat = null;
    render();
    $('result-h').focus();
});

function setCat(ci) {
    state.cat = ci < 0 ? null : ci;
    render();
    var top = $('content').getBoundingClientRect().top;
    if (top < $('toolbar').offsetHeight) revealResults();
}
catList.addEventListener('click', function (e) {
    var btn = e.target.closest('.cat');
    if (btn && !btn.disabled) setCat(+btn.dataset.cat);
});
catSelect.addEventListener('change', function () {
    setCat(+catSelect.value);
});

// In a cell, the icon opens its details and the corner button adds it to
// (or takes it out of) the collection.
$('content').addEventListener('click', function (e) {
    var all = e.target.closest('button.dl-all');
    if (all) return downloadCat(+all.dataset.cat, all);
    var cell = e.target.closest('.cell');
    if (!cell) return;
    var ic = icons[+cell.dataset.i];
    if (e.target.closest('.add')) toggleColl(ic);
    else if (e.target.closest('.open')) openPanel(ic);
});

// Arrow keys move between icons, row by row (and between add buttons,
// when one of those has the focus).
$('content').addEventListener('keydown', function (e) {
    var btn = e.target.closest && e.target.closest('.open, .add');
    var cell = btn && btn.parentNode;
    if (!cell || !/^Arrow/.test(e.key) || e.altKey || e.ctrlKey || e.metaKey)
        return;
    var all = [].slice
        .call((inSearch ? resultGrid : browse).querySelectorAll('.cell'))
        .filter(function (c) {
            return c.offsetParent !== null;
        });
    var at = all.indexOf(cell),
        next = null,
        step,
        n,
        r,
        here,
        rowTop = null,
        best = Infinity,
        d;
    if (e.key === 'ArrowRight') next = all[at + 1];
    else if (e.key === 'ArrowLeft') next = all[at - 1];
    else {
        step = e.key === 'ArrowDown' ? 1 : -1;
        here = cell.getBoundingClientRect();
        for (n = at + step; n >= 0 && n < all.length; n += step) {
            r = all[n].getBoundingClientRect();
            if (Math.abs(r.top - here.top) < 2) continue; // same row
            if (rowTop === null) rowTop = r.top;
            if (Math.abs(r.top - rowTop) > 2) break; // past the next row
            d = Math.abs(r.left - here.left);
            if (d < best) {
                best = d;
                next = all[n];
            }
        }
    }
    if (next) {
        e.preventDefault();
        (btn.classList.contains('add') ? next.lastChild : next.firstChild).focus();
    }
});

$('panel-close').addEventListener('click', function () {
    closePanel({ refocus: true });
});
$('panel-back').addEventListener('click', function () {
    closePanel({ refocus: true });
});
$('panel-add').addEventListener('click', function () {
    if (state.icon) toggleColl(state.icon);
});
$('download').addEventListener('click', function () {
    if (state.icon) download(state.icon);
});
$('copy-svg').addEventListener('click', function () {
    var ic = state.icon;
    if (ic)
        withSvg([ic], function () {
            copyText(svgFor(ic), 'SVG code copied');
        });
});
$('copy-link').addEventListener('click', function () {
    if (!state.icon) return;
    copyText(
        location.href.split('#')[0] + '#icon=' + state.icon.id,
        'Link to this icon copied'
    );
});
$('panel-cat').addEventListener('click', function () {
    if (!state.icon) return;
    var ic = state.icon;
    state.q = '';
    search.value = '';
    state.cat = ic.cat;
    render();
    ic.el.scrollIntoView({ block: 'center' });
});
panel.addEventListener('click', function (e) {
    if (e.target.classList.contains('note-reset')) {
        resetStyle();
        $('panel-name').focus();
        return;
    }
    var tag = e.target.closest('.tag');
    if (tag) {
        state.cat = null;
        setQuery(tag.textContent, false);
    }
});

$('swatches').addEventListener('change', function (e) {
    var c = COLOURS.filter(function (x) {
        return x.id === e.target.value;
    })[0];
    if (c) {
        state.colour = c;
        applyStyle();
    }
});
$('stroke').addEventListener('input', function () {
    state.stroke = +this.value;
    applyStyle();
});
$('size').addEventListener('input', function () {
    state.size = +this.value;
    applyStyle();
    remeasure();
});
$('nss').addEventListener('change', function () {
    state.nss = this.checked;
    applyStyle();
});
$('reset').addEventListener('click', resetStyle);
$('custom-toggle').addEventListener('click', function () {
    var open = $('custom').classList.toggle('show');
    this.setAttribute('aria-expanded', String(open));
});

document.addEventListener('keydown', function (e) {
    // Inside a shadow root the event's target, seen from the document, is
    // the gallery as a whole. The first step of its path is the real one.
    var target = (e.composedPath && e.composedPath()[0]) || e.target;
    var typing =
        /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable;
    if (e.key === 'Escape') {
        if (state.icon) {
            e.preventDefault();
            closePanel({ refocus: true });
        } else if (state.view === 'coll') {
            e.preventDefault();
            closeColl({ refocus: true });
        } else if (target === search && state.q) {
            e.preventDefault();
            setQuery('', true);
        }
    } else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        search.focus();
        search.select();
    }
});
window.addEventListener('hashchange', function () {
    readUrl(false);
});

// Keep the sticky offsets in step with the toolbar's real height.
function measure() {
    var toolbar = $('toolbar');
    root.style.setProperty('--vw', document.documentElement.clientWidth + 'px'); // width without the scrollbar
    root.style.setProperty('--toolbar-h', toolbar.offsetHeight + 'px');
    toolbar.classList.toggle(
        'stuck',
        toolbar.getBoundingClientRect().top <= 0 && window.scrollY > 0
    );
}
window.addEventListener('scroll', measure, { passive: true });
window.addEventListener('resize', function () {
    fitCustom();
    measure();
});

applyStyle();
fitCustom();
readUrl(true);
measure();
// The embedded font is decoded a moment after the first layout and is a
// little wider than the fallback, so fit the toolbar again once it is in.
if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(function () {
        fitCustom();
        measure();
    });

// For checking the build from the console or a test script.
window.CTIcons = {
    icons: icons,
    categories: cats,
    svgFor: svgFor,
    state: state,
    collection: function () {
        return coll.slice();
    },
    zipNames: zipNames,
    zipStore: zipStore,
    need: need
};
}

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

})();
