#!/usr/bin/env python3
"""Build one example SAW: python3 build.py <srcdir> <outfile>"""
import json, sys, os, html
src, out = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(p, encoding="utf-8").read()
m = json.load(open(os.path.join(src, "meta.json")))
c = m["colors"]
# Indigo Paper theme
THEME = dict(bg="#f6f7fb", card="#ffffff", ctl="#ffffff", surf2="#f1f2f9", hover="#f4f5fc", line="#dcdfec", grid="#e6e8f2", axis="#9a9db8",
  txt="#13142b", head="#13142b", mut="#565a7a", b="#4338ca", b2="#3730a3", accent="#4338ca", onb="#ffffff",
  nav1="#2a2480", nav2="#1b1760", onnav="#ffffff", navmark="#a5b4fc", foottxt="#d4d6f2", tipbg="#1b1760", tiptxt="#ffffff", mark="#fde68a",
  good="#047857", warn="#a15c00", bad="#c01c1c", **{"good-t": "#e7f5ef", "good-b": "#a7d8c3", "warn-t": "#fdf3e3", "warn-b": "#ecc98f", "bad-t": "#fdecec", "bad-b": "#f2b1b1",
  "c1": "#4338ca", "c2": "#0284c7", "c3": "#db2777", "c4": "#d97706", "c5": "#059669", "c6": "#64748b"})
tokens = (":root{" + "".join("--%s:%s;" % kv for kv in THEME.items()) + "color-scheme:light;"
          "--sans:Inter,\"Source Sans 3\",\"Source Sans Pro\",system-ui,-apple-system,\"Segoe UI\",Roboto,\"Helvetica Neue\",Arial,sans-serif;"
          "--serif:\"Source Serif 4\",\"Iowan Old Style\",Palatino,Georgia,serif;--sh:0 1px 3px rgba(27,23,96,.08)}")
extra = rd(os.path.join(src, "extra.css")) if os.path.exists(os.path.join(src, "extra.css")) else ""
body = rd(os.path.join(src, "body.html"))
nav = rd(os.path.join(src, "nav.html"))
helpx = rd(os.path.join(src, "help.html"))
app = rd(os.path.join(src, "app.js"))
full = m["tier"] == "Full"
std = m["tier"] in ("Full", "Standard")
trouble = """<div class=card><h3 id=h-trouble>Troubleshooting</h3><div class=tw><table><thead><tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr></thead><tbody>
<tr><td>Blank page or a red banner</td><td>Very old browser, or a script error</td><td>Open in current Edge, Chrome, Safari or Firefox. Use <b>Copy details</b> on the banner if it keeps happening. Your data is safe.</td></tr>
""" + ("""<tr><td>"Folder not supported"</td><td>Safari, Firefox and phones can't keep a data folder</td><td>The folder buttons hide themselves there. Use <b>Export JSON</b> to save and <b>Import JSON</b> to load.</td></tr>
<tr><td>Import rejected</td><td>The file is not this app's export, is from a newer version, or a spreadsheet is missing a column</td><td>Read the message in the dialog. Your current data was not changed.</td></tr>
<tr><td>Data missing after clearing the browser</td><td>Browser storage was cleared</td><td>Reconnect your data folder, or Import your last JSON export.</td></tr>""" if std else "") + """
<tr><td>Numbers look wrong</td><td>A filter is on</td><td>Check the filter chips and "Filtered: N of M", then Reset.</td></tr>
</tbody></table></div></div>"""
keys = """<div class=card><h3 id=h-keys>Keyboard shortcuts</h3><div class=tw><table><thead><tr><th>Keys</th><th>Does</th></tr></thead><tbody>
<tr><td><kbd>Tab</kbd> / <kbd>Shift+Tab</kbd></td><td>Move between controls; focusing an underlined term opens its popup</td></tr>
<tr><td><kbd>Esc</kbd></td><td>Close a popup, menu or dialog</td></tr>
<tr><td><kbd>↑</kbd> <kbd>↓</kbd></td><td>Move inside an open menu</td></tr>""" + ("""
<tr><td><kbd>Ctrl/⌘+K</kbd> or <kbd>/</kbd></td><td>Search views, help terms and records</td></tr>""" if std else "") + ("""
<tr><td><kbd>Ctrl/⌘+Z</kbd></td><td>Undo the last change</td></tr>""" if full else "") + """
</tbody></table></div></div>"""
cov = """<div class=card><h3 id=h-cov>Hover coverage</h3><p>Every popup term in this page and where it is used.</p><div class=tw><table><thead><tr><th>Key</th><th>Term</th><th>Used in</th></tr></thead><tbody id=hoverCov></tbody></table></div></div>""" if std else ""
about = """<div class=card><h3 id=h-about>About &amp; version history</h3>
<p><b>Built with SAW Bot 1.0</b> on %s.</p><p>%s, version %s (built %s). This page follows the single-file web app approach described by the SFWA spec (iamsingle.app/docs). Conformance: Level %s. It makes no network requests and works from a downloaded file.</p>
%s
<p>All records in this example are fictional.</p>
%s<h4>Version history</h4><ul><li><b>%s</b> (%s): first public example build.</li></ul></div>""" % (
    m["build"].rsplit(" ", 3)[0] if m["build"].count(" ") >= 3 else m["build"], html.escape(m["name"]), m["version"], m["build"], m["level"], m.get("format_html", ""), ('<p class=row><button type=button id=loadDemo data-act=loadDemo hidden>Load example records</button><button type=button id=clearDemo data-act=clearDemo>Clear example records</button></p>' if std else ""), m["version"], m["build"])
help_sec = """<section id=help data-t="Help &amp; Guide A–Z"><h1>Help &amp; Guide A–Z</h1><p class=desc>Search, or jump from the A–Z index. Underlined terms anywhere in the app open the same definitions.</p>
<div class="card hxfixed"><div class=help-top><label for=hxSearch class=sr style="position:absolute;left:-999px">Search help</label><input id=hxSearch type=search placeholder="Search help (e.g. %s)"><span id=hxCount aria-live=polite class=muted></span></div><div id=hxIndex aria-label="A to Z index"></div></div>
%s%s%s%s%s</section>""" % (m.get("help_eg", "turnaround"), helpx, trouble, keys, cov, about)
import re as _re
def _lum(h):
    h = h.lstrip("#"); h = "".join(ch * 2 for ch in h) if len(h) == 3 else h
    return sum(w * int(h[i:i + 2], 16) for w, i in ((.299, 0), (.587, 2), (.114, 4))) / 255
def _logo_color(mm):
    h = mm.group(1)
    if h.lower() in ("#fff", "#ffffff"): return mm.group(0)
    return mm.group(0).replace(h, THEME["b"] if _lum(h) < .55 else THEME["navmark"])
logo = _re.sub(r"(#[0-9a-fA-F]{3,6})\b", _logo_color, m["logo"])
palbtn = '<button type=button class=mbtn data-act=palette aria-label="Search (Ctrl+K)">⌕ Search</button>' if std else ""
undo = '<button type=button class=mbtn data-act=undo aria-label="Undo last change">↶ Undo</button>' if full else ""
page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(m['name'])}</title>
<meta name="description" content="{html.escape(m['subtitle'])}. Single-file offline web app.">
<meta name="sfwa:level" content="{m['level']}"><meta name="sfwa:version" content="{m['version']}"><meta name="sfwa:license" content="GPL-3.0-or-later"><meta name="sfwa:source" content=""><meta name="sfwa:network" content="none">
<style>{tokens}
{rd(os.path.join(here,'core.css'))}
{extra}</style></head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="brandbar">{logo}<div class="app">{html.escape(m['name'])}<small>{html.escape(m['subtitle'])}</small></div><div class="right"><div id="saveStatus" aria-live="polite">{html.escape(m.get('status',''))}</div><div>{html.escape(m.get('right2',''))}</div></div></header>
<nav id="topnav" aria-label="Main"><button type=button id=menuBtn class=mbtn data-act=menu aria-expanded=false aria-controls=navitems>☰ Menu</button><div class="navitems" id="navitems">{nav}<span class="sp"></span>{palbtn}{undo}<button type=button class=mbtn data-act=print>PRINT CURRENT VIEW</button><a href="#help">Help</a></div></nav>
<div id="errBanner" role="alert"></div>
<main id="main" tabindex="-1">
{body}
{help_sec}
</main>
<footer><span id="ver"></span><span id="built"></span><span id="saw-credit">· Built with SAW Bot.</span></footer>
<button type=button id="toTop" aria-label="Back to top">↑</button>
<div id="tip" role="tooltip"></div><div id="hov" role="dialog" aria-label="Definition"></div>
<div id="toast" role="status" aria-live="polite"></div><div id="snack"></div>
<input type=file id=impFile accept=".json,application/json" hidden aria-label="Import JSON file">
<dialog id="dlg" aria-labelledby="dlgT"><div class=dh><span id=dlgT></span></div><div class=db id=dlgB></div><div class=df id=dlgF></div></dialog>
<dialog id="pal" aria-label="Search"><div class=db><label for=palQ>Search views, help and records</label><input id=palQ type=search autocomplete=off placeholder="Type to search…"><div class=res id=palR></div></div></dialog>
<script>
{app}
</script>
<script>
{rd(os.path.join(here,'core.js'))}
{rd(os.path.join(here,'core-io.js'))}
</script>
</body></html>
"""
open(out, "w", encoding="utf-8").write(page)
print(out, len(page.encode()))
