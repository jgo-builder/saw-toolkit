# SAW toolkit snippets

Small offline building blocks. Inline them into one HTML file. Do not link them as separate files.

Build the sample: `python3 build_template.py --title "My Page" --org "Your Organization" --level 1|2|3 [--out PATH]`.
The build backs up any existing output before writing. It uses free system and open-font stacks only, and a neutral inline SVG logo.

| File | Notes |
|---|---|
| base.css | Neutral color tokens and page chrome. Sizes kept at the readability floor (body >= 15px, tables >= 13.5px) |
| tables.css, tables.js | Dotted header text, click or Enter to sort |
| popups.css, popups.js | Hover, tap and focus popups; needs `#tip`, `#hov` and `HELPK` |
| print.css | For PRINT CURRENT VIEW |
| header.html | Header bar with logo placeholder (`{{ORG}}`, `{{SUBTITLE}}`), nav, footer |
| help.html, help.js | Help & Guide A-Z; searchable index built from the headings and terms |
| app.js | Hash views, back-to-top, local-time stamps |
| storage.js | prefs, CSV and JSON, versioned `exportState`/`importState` (Level 2), data folder with backup-before-write |
| selfsave.js | SFWA Level 3 pattern. Inert JSON state block; a bad block starts empty with a banner |
| template.src.html | Page shell with placeholders that the build fills in |

Gotcha found in QA: never write a literal closing script tag (`</` + `script>`) inside any JS file or comment. Once inlined, it ends the script early.
