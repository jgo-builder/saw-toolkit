# CONFORMANCE: templates/template.html

Based on the SFWA spec (iamsingle.app): https://iamsingle.app/docs/

- Claimed level: **1** (self-contained). The template holds no user data, so it does not claim Level 2.
- Checked: 12/3/2026, about 4:23 PM, headless Chrome via `qa/qa_template.js`.
- Copied alone into an empty temp folder and opened over file:// in an offline context. Requests other than the document: **0** (desktop and iPhone 13). Console errors: **0**.
- No `type="module"`, no `@import`, no remote `url()`, no Google Fonts. The only http(s) strings are the SVG namespace (`http://www.w3.org/2000/svg`, not fetched) and the removable credit `href` (the SAW Bot listing placeholder, not fetched on load).
- Grep: no organization names, licensed font names, account names, or filesystem paths.
- Fonts: system / open-font stack (Inter, Source Sans 3, system-ui, Segoe UI, and fallbacks). Body 15px, tables 14px. No licensed fonts embedded.
- Desktop 1366px and iPhone 13: no sideways scroll. The Status popup opens on hover and on tap and stays fully on screen. Sort works (ascending on-track rate starts at 42%). `#g-example` opens Help, and the index has 12 entries.
- Print: `qa/print.pdf` generated.
- Not run: a real-device Edge or iPhone check, a physical network disconnect, a Level 2 or Level 3 build.
