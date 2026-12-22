#!/usr/bin/env python3
"""Combine the SAW toolkit snippets into one offline file: template.html.
Usage: python3 build_template.py [--title T] [--org NAME] [--subtitle S] [--version V] [--level 1|2|3] [--out PATH]
Classic inline <script> only (no ES modules, so it runs over file://). Uses free system / open-font
stacks only; no font files or logo images are embedded. The logo is a neutral inline SVG.
Never overwrites an existing output without first copying it to <out>.bak-<timestamp>."""
import argparse, datetime, os, shutil
H = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(H, p), encoding="utf-8").read()
ap = argparse.ArgumentParser()
ap.add_argument("--title", default="SAW Template"); ap.add_argument("--org", default="Your Organization")
ap.add_argument("--subtitle", default="Team Tools")
ap.add_argument("--version", default="1.0.0"); ap.add_argument("--range", default="1/1/2026 – 11/30/2026 (fake)")
ap.add_argument("--level", default="1", choices=["1", "2", "3"]); ap.add_argument("--out", default=os.path.join(H, "template.html"))
a = ap.parse_args()
now = datetime.datetime.now().astimezone().strftime("%-m/%-d/%Y %-I:%M %p")
hdr = rd("header.html"); head, foot = hdr.split("<!-- footer goes at the end of <body> -->")
html = (rd("template.src.html")
  .replace("/*@BASE*/", rd("base.css")).replace("/*@TABLES*/", rd("tables.css"))
  .replace("/*@POPUPS*/", rd("popups.css")).replace("/*@PRINT*/", rd("print.css"))
  .replace("<!--@HEADER-->", head).replace("<!--@FOOTER-->", foot).replace("<!--@HELP-->", rd("help.html"))
  .replace("/*@JS*/", "\n".join(rd(f) for f in ["popups.js", "tables.js", "app.js", "help.js", "storage.js"] + (["selfsave.js"] if a.level == "3" else []))))
html = (html.replace("{{TITLE}}", a.title).replace("{{ORG}}", a.org).replace("{{SUBTITLE}}", a.subtitle)
  .replace("{{VERSION}}", a.version).replace("{{BUILD_CT}}", now).replace("{{DATE_RANGE}}", a.range).replace("{{LEVEL}}", a.level))
if a.level == "3":
    html = html.replace("<script>", '<script type="application/json" id="saw-state">{}</script>\n<script>', 1)
if os.path.exists(a.out):
    shutil.copy2(a.out, a.out + ".bak-" + datetime.datetime.now().strftime("%Y%m%d-%H%M%S"))
open(a.out, "w", encoding="utf-8").write(html)
print(f"wrote {a.out} ({len(html)//1024} KB)")
