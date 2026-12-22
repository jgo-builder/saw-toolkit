#!/usr/bin/env python3
"""Static + browser QA for one SAW file. Usage: qa.py file.html"""
import sys, re, json, os, html as H
from playwright.sync_api import sync_playwright
f = os.path.abspath(sys.argv[1]); src = open(f, encoding="utf-8").read(); R = {"file": f, "bytes": os.path.getsize(f), "static": {}, "browser": {}}
st = R["static"]
ext = re.findall(r'(?:src|href)\s*=\s*["\']?(https?:[^"\'\s>]+)', src)
st["external_urls"] = sorted(set(ext))
st["banned_tokens"] = [t for t in ["fetch(", "XMLHttpRequest", "import(", 'type="module"', "localhost", "127.0.0.1", "@import", "fonts.googleapis", "cdn."] if t in src]
st["url_refs"] = re.findall(r'url\((?!data:)[^)]*\)', src)
# Private terms to flag. Built-in path/email patterns, plus any comma-separated terms in SAW_PRIVATE_TERMS
# or one term per line in a gitignored private_terms.txt next to this script.
priv = ["/home/", "/workspace", "C:\\Users", "@gmail", "@icloud"] + [t.strip() for t in os.environ.get("SAW_PRIVATE_TERMS", "").split(",") if t.strip()]
_pt = os.path.join(os.path.dirname(os.path.abspath(__file__)), "private_terms.txt")
if os.path.exists(_pt): priv += [l.strip() for l in open(_pt, encoding="utf-8") if l.strip()]
st["privacy_hits"] = [p for p in priv if p.lower() in src.lower()]
st["credit_link"] = 'id="saw-credit"' in src
st["sfwa_meta"] = all(f'name="sfwa:{k}"' in src for k in ["level", "version", "license", "source", "network"])
st["dark_reds"] = [c for c in re.findall(r'#[0-9a-fA-F]{6}', src) if (lambda r,g,b: r>90 and r<=150 and g<60 and b<80)(int(c[1:3],16),int(c[3:5],16),int(c[5:7],16))]
reqs, errs = [], []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"))
    ctx = b.new_context(viewport={"width": 1366, "height": 800}, offline=True)
    pg = ctx.new_page()
    pg.on("request", lambda r: reqs.append(r.url) if not r.url.startswith(("file:", "data:", "blob:")) else None)
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("file://" + f); pg.wait_for_timeout(800)
    br = R["browser"]
    js = pg.evaluate("""()=>{const ids=new Set([...document.querySelectorAll('[id]')].map(e=>e.id));
      const bad=[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(h=>h&&!ids.has(h));
      const hk=[...document.querySelectorAll('[data-hk]')].map(e=>e.dataset.hk).filter(k=>!HELPK[k]);
      const ha=Object.values(HELPK).filter(h=>h.a&&!ids.has(h.a)).map(h=>h.a);
      const views=[...document.querySelectorAll('section[data-t]')].map(s=>s.id);
      return {badAnchors:[...new Set(bad)],missingHelpk:[...new Set(hk)],badHelpAnchors:ha,views:views,helpkCount:Object.keys(HELPK).length,azItems:document.querySelectorAll('#hxIndex a').length,noBanner:!document.getElementById('sampleBanner'),about10:/Built with SAW Bot 1[.]0/.test(document.getElementById('help').innerText)}}""")
    br.update(js)
    small = {}
    viewErr = {}
    for v in js["views"]:
        n0 = len(errs); pg.evaluate(f"location.hash='{v}'"); pg.wait_for_timeout(250)
        if len(errs) > n0: viewErr[v] = errs[n0:]
        blank = pg.evaluate(f"()=>document.getElementById('{v}').innerText.trim().length")
        if blank < 20: viewErr.setdefault(v, []).append("view looks blank")
    br["view_errors"] = viewErr
    lab = {}
    for v in js["views"]:
        if v == "help": continue
        pg.evaluate(f"location.hash='{v}'"); pg.wait_for_timeout(150)
        t = pg.evaluate("()=>document.querySelector('header').innerText+'\\n'+document.getElementById('" + v + "').innerText+'\\n'+document.querySelector('footer').innerText")
        hits = sorted(set(x.lower() for x in re.findall(r"sample|fictional|made-up|made up|\bfake\b|demo data", t, re.I)))
        if hits: lab[v] = hits
    br["visible_sample_labels"] = lab
    # popup test
    pg.evaluate("location.hash=arguments[0]" if False else f"location.hash='{js['views'][0]}'"); pg.wait_for_timeout(300)
    el = pg.query_selector("section.on [data-hk]")
    if el:
        el.hover(); pg.wait_for_timeout(500); br["popup_opens"] = pg.evaluate("getComputedStyle(document.getElementById('hov')).display")=="block"
        pg.keyboard.press("Escape"); pg.wait_for_timeout(100); br["popup_esc_closes"] = pg.evaluate("getComputedStyle(document.getElementById('hov')).display")=="none"
    # help search
    pg.evaluate("location.hash='help'"); pg.wait_for_timeout(200); pg.fill("#hxSearch", "data"); pg.wait_for_timeout(400)
    br["help_search_marks"] = pg.evaluate("document.querySelectorAll('#help mark').length")
    pg.fill("#hxSearch", ""); pg.wait_for_timeout(400)
    # palette
    if pg.query_selector("#palQ"):
        pg.keyboard.press("Control+k"); pg.wait_for_timeout(200); br["palette_opens"] = pg.evaluate("document.getElementById('pal').open"); pg.keyboard.press("Escape")
    # export
    if pg.query_selector("[data-act=export]"):
        with pg.expect_download() as d: pg.evaluate("SAW.exportJSON()")
        path = d.value.path(); data = json.load(open(path)); br["export_ok"] = data.get("format") == pg.evaluate("APP.slug") and "data" in data
        br["export_name"] = d.value.suggested_filename
    # print
    pg.emulate_media(media="print"); pg.wait_for_timeout(200)
    br["print_nav_hidden"] = pg.evaluate("getComputedStyle(document.getElementById('topnav')).display")=="none"
    pg.emulate_media(media="screen")
    # mobile
    m = b.new_context(viewport={"width": 390, "height": 844}, offline=True, has_touch=True, is_mobile=True)
    mp = m.new_page(); mp.on("pageerror", lambda e: errs.append("mobile: " + str(e)))
    mp.goto("file://" + f); mp.wait_for_timeout(700)
    ov = {}; tt = {}
    for v in js["views"]:
        mp.evaluate(f"location.hash='{v}'"); mp.wait_for_timeout(200)
        w = mp.evaluate("document.documentElement.scrollWidth")
        if w > 392: ov[v] = w
        bad = mp.evaluate("""()=>[...document.querySelectorAll('section.on button, section.on a, section.on input, section.on select, section.on th[data-sort], section.on summary, #filterbar button, #sampleBanner button')].filter(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return false;if(e.closest('.tw td')&&e.tagName==='A')return false;if(e.matches('a.q'))return false;if(e.closest('p,li,dd,td,.narr')&&e.tagName==='A'&&!e.classList.contains('btn'))return false;return r.height<43.5}).map(e=>e.tagName+':'+(e.textContent||e.id).trim().slice(0,30)+':'+Math.round(e.getBoundingClientRect().height))""")
        if bad: tt[v] = bad[:6]
    br["mobile_overflow"] = ov; br["tap_targets_under_44"] = tt
    m.close(); b.close()
br["network_requests"] = reqs; br["console_errors"] = errs
st_ok = not (st["external_urls"] or st["banned_tokens"] or st["url_refs"] or st["privacy_hits"] or st["dark_reds"]) and st["credit_link"] and st["sfwa_meta"]
b_ok = not (reqs or errs or br["badAnchors"] or br["missingHelpk"] or br["badHelpAnchors"] or br["view_errors"] or br["mobile_overflow"] or br["tap_targets_under_44"] or br["visible_sample_labels"] or not br["noBanner"] or not br["about10"])
R["pass"] = bool(st_ok and b_ok)
print(json.dumps(R, indent=1))
