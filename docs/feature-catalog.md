# SAW Bot feature catalog (public)

Part of SAW Bot version 1.0 (December 2026). Read with "SAW Bot build recipe" and "SAW Bot data patterns". It lists features to bake into SAWs by tier, so a build gets them without the user asking. **Built in** = include for that tier and above unless it doesn't fit (a report with no data has no filters to save). **Optional** = offer it on the scope card only when it fits the job. Follow the baseline in the recipe (44px targets, popups, offline, safe to share).

## By tier

- **Every tier:** offline CSP, print stamp and print restore, status dictionary, help topic shape, KPI lineage, ARIA set, evidence tags, numbered citations, Copy button, estimate labels, offline self-check.
- **Quick adds:** whole-report search, scroll-spy, collapsible sections with image zoom, action checklist.
- **Standard adds:** saved views, drilldown with breadcrumbs, KPI deltas, filter summary, sticky totals, more chart types with nice axes and stable colors, sub-tabs, view toggle, section chips, current-view export, slim export, lazy views, headless QA with fake fixtures.
- **Full adds:** Sources page, folder fallbacks and picker messages, read-only folder download, file fingerprints, settings mirror, per-file import Undo, work progress file, review sync, decision records and cards, Worker and idle work, build script, style audit, release discipline.
- **When data may hold personal identifiers (any tier):** the privacy set.

## Privacy and sensitive data (when data may hold identifiers)

- **Warning on import:** scan imported or pasted data for identifier-looking columns (name, ID, email, phone, address, birth date) and values. If found, ask **Mask / Drop / Cancel** before anything is shown.
- **Label-driven masking:** a rule map from column or field labels to identifier types. Masked values show as tokens such as NAME_1 or ID_1; the same value always gets the same token, so joins still work.
- **Over-mask by default:** mask broadly, with narrow exemptions and a "not a name" list (product, place, category, status) that stays readable.
- **Header detection:** an identifier-looking header masks the whole column. Also match "Label: value" text inside one cell or element.
- **One-way keys:** turn identifiers into one-way keys in memory to link sources; save nothing sensitive.
- **Import gate and badge:** nothing displays until the privacy check has run; show a "Privacy check: confirmed" or "not confirmed" badge in the header.
- **Rule-set self-check:** a hash over the built-in privacy rules, shown as OK or BROKEN in About or Data health.
- **In memory only:** imported sensitive data stays in memory and is never written to localStorage or IndexedDB unless the user opts in.
- **Clear sensitive data, keep summaries:** a button (and optional auto-expiry, for example 24 h) that removes row-level sensitive data but keeps de-identified totals. Preview first, allow exclusions, skip data in use, and confirm, because it can't be undone.
- **Privacy log, counts only:** one JSON line per handling with time, actor, reason, identifier types and counts, never values.
- **Privacy test:** fake records prove identifiers are masked and other data kept, with pass/fail counts. The same test must fail when masking is turned off.
- **Review before share:** in a cleaned share copy, click a wrongly hidden value to restore it (and back) before copying.

## Data sources and folders (Full)

- **Sources page:** one row per expected source with found or missing, file count, newest date and expected folder; "coming soon" rows for planned sources; flag files that sit in the wrong place by their content. Link it from the Data menu.
- **Root or data subfolder:** accept either the top folder or its data subfolder.
- **Legacy folder names:** try current folder names first, then older names, folder by folder. If an old layout is connected, show a banner with a **Pick the new folder** button. Never move files automatically.
- **Picker messages:** only a real user cancel is silent. A blocked, intercepted or already-open picker shows an inline message and a dismissible banner.
- **Read-only folder:** outputs download instead of being written, with a note saying so.
- **Settings mirror:** settings live in localStorage for speed and are mirrored to a JSON file in the data folder as the durable copy.
- **Fingerprints:** skip unchanged files by name, size, modified time and hash; re-read everything once when the data format version changes.
- **Per-file import Undo:** undo one imported file by removing what it added and restoring what it changed (keep prior versions per record).
- **Work progress file:** review answers and flags save to browser storage and to a progress JSON the user can export and import to continue on another computer.

## Navigation, filters and views

- **Saved views (Standard):** a "Saved views" menu stores the current filters, search and sort under a name; export and import the views as JSON.
- **Drilldown (Standard):** click a KPI tile, chart bar or table row to open the filtered detail list. A breadcrumb (Home › Site › Detail) leads back and shows the data-through date.
- **Sub-tabs (Standard):** a row of sub-tabs under the main menu groups related admin pages (Sources, Data health, Backups).
- **Filter summary (Standard):** one text line of the active filters, reused in chips, exports, the print header and shareable copies.
- **Segmented view toggle:** two or three buttons switch versions of the same block; the active one is styled and has aria-pressed.
- **Section chips with counts:** "All" plus one chip per section, each with its open count; each group gets a heading with "N open".
- **Whole-report search (Quick):** the contents search hides sections with no match, expands matching collapsed sections, highlights hits with mark and shows a match count.
- **Scroll-spy (Quick):** on long one-page reports, mark the nav link of the section in view as current.
- **Three-pane browser:** category tree with counts, item list with sort and source filter, and a reader. Below 1000px the reader replaces the list with a Back button; below 700px the tree becomes a slide-in drawer. Cache each row's search text once.

## Tables, KPIs and charts

- **Sticky totals row:** the totals row stays pinned at the bottom while the table scrolls.
- **Source-of-value tag:** computed or decided cells show where the value came from (Manual, Review, Rule, Default). Precedence: manual beats review, review beats rule.
- **KPI deltas (Standard):** compare each KPI with the prior period and show ▲/▼ with the change; show "—" when there is no comparison.
- **KPI lineage:** "How is this calculated?" on every KPI opens the formula and the rows behind it.
- **Estimate labels:** forecasts and projections say they are estimates, carry a caveat line and stay apart from actuals. Show the sample size and a confidence level (ok when n ≥ 5, low for 1–4, no basis). Mark key figures with data-fig so a checker can find them.
- **More chart types (Standard):** donut, heatmap, histogram and bullet (value vs target), in hand-rolled SVG.
- **Nice axes:** round axis maxima with evenly spaced ticks (1, 2, 5 × 10ⁿ).
- **Stable category colors:** each category keeps the same color in every chart and view.
- **Reference line:** a dashed labeled line marks a target or benchmark across bars; bars can be paired (two values per row).
- **Per-table CSV:** each table's CSV button exports the rows as shown.

## Popups, help and labels

- **Help topic shape:** Lead → How → Example → Watch for → Related.
- **Status dictionary:** one table defines every status label's meaning and color, and feeds both popups and Help.
- **Evidence tags:** small colored tags show how solid a statement is: Data, Inferred, Verify, Verified, Unconfirmed, Estimate, Secondary, with a key. Use this one tag set instead of separate verified/uncertain badges.
- **Numbered citations:** superscript [n] links to an in-file sources list and shows the source title on hover; quoted passages sit in blocks headed by the source's short name.
- **Copy button:** copy a value, table or text block.

## Print and export

- **Print stamp:** printed pages carry a header with the app name, the filter summary and the date range, and a footer with the version and build stamp.
- **Print restore:** before printing, open collapsed details; afterwards put each one back as it was.
- **Current-view export:** "Export current view" writes the filtered rows plus a summary sheet with the filter summary, date range and app version.
- **Embedded export packs:** named gzip+base64 data packs unpack on click and are cached. A button's data-where filter (exact, _prefix, _in, _before) lets one pack feed several CSV buttons; show "Preparing…" and alert on failure.
- **Slim export:** wrap heavy blocks (videos, thumbnails, full help text) in cut markers, and replace them with stubs in a lighter export.

## Review and decisions

- **Review sync:** when one record appears in several sections, editing one card copies the answer to every card with that id. "Save my copy" writes answers into the embedded JSON and the live state into the cloned HTML, so the copy opens filled. Import accepts CSV or JSON, merges by id, newest wins. Checking an action fills today's date. Show "N of M reviewed" and a reviewed/unreviewed filter.
- **Decision cards:** category color strip and badges, a question box, a "Suggestion" box, a key/value table with highlighted rows, collapsible details, and big choice buttons that can carry a hint such as "Recommended". Always add "Follow my comment instead", which needs a comment first.
- **Side-by-side compare:** two or three panels (label, picture, text, table) with chosen keys highlighted in each; side by side from 600px, stacked on a phone.
- **Differences list:** put two sources' lines in a two-column table and list the differences below; filter by severity or owner.
- **Decision record:** save each choice to a decisions JSON with the latest choice per card, the full history and the open list.
- **Progress and auto-clear:** a progress bar "N / T decided"; finished cards hide after a while but stay counted, with "Show N cleared cards".

## Safety, accessibility and performance

- **Offline CSP (every tier):** add a Content-Security-Policy meta tag: default-src 'none'; img-src data:; font-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'none'; form-action 'none'; base-uri 'none'. The browser then blocks network calls.
- **Untrusted HTML viewer:** clean outside HTML first (remove scripts, event handlers and unknown tags or attributes; allow only http, https and mailto links, opened in a new tab; allow only data: images), then show it in an iframe with sandbox and srcdoc and its own CSP. Count blocked remote images ("N remote images not loaded").
- **ARIA set:** aria-expanded and aria-haspopup on menus, aria-pressed on toggles, aria-current on nav, aria-modal with a focus trap in dialogs, aria-live for toasts and refresh notices.
- **Worker and idle work (Full):** run heavy work in a Worker built from a Blob of the engine source, with a main-thread fallback; use requestIdleCallback for non-urgent work.
- **Lazy views (Standard):** build a view the first time it opens; cache results per filter key.

## Build and QA

- **One-file build script (Full):** join the modules, escape closing script tags and HTML comment starts inside scripts, throw on a missing placeholder, and fail on a missing embedded asset.
- **Pure modules:** wrap logic so the same file runs in Node tests and in the browser.
- **Offline self-check:** strip data URIs, then fail on web addresses, ES modules, imports, network calls, internal paths, email addresses and external resources. Open the file alone in an empty folder while offline.
- **Headless click-through (Standard and up):** drive the built file over file:// on fake data, fail on console errors, and save screenshots.
- **Fake fixtures:** scripts that generate fake folders and workbooks for tests and screenshots.
- **Style audit:** flag colors, fonts and spacing outside the chosen style.
- **Guardrail tests:** fail if a retired label, string or path comes back.
- **Release discipline:** back up before edits, keep a progress log, record a sha256 per release.

## Optional add-ons (offer only when they fit)

- **Bookmarks:** star a record or detail to a per-user Bookmarks list.
- **Density toggle:** compact or comfortable card and table padding, remembered per user.
- **1-minute tour:** highlight each area in turn; offer it once on the home page.
- **Queue shortcuts:** single keys on review items (save and next, skip, flag), listed in Help.
- **Re-import enriches:** importing the same file again fills missing fields without duplicates.
- **Hard reset with keep list:** show what goes and stays, type RESET, count down; back up first and keep chosen settings.
- **Learned "Other" reasons:** offer reasons typed under "Other" next time.
- **Search within a view:** a search box on one view.
- **Group-by control:** "Group by site / date / reason" over a detail table.
- **Value labels on bars:** direct labels readable at 14px.
- **Click-to-pin popup:** a click keeps the definition card open until Esc.
- **Help pagination:** split long Help into topic pages with contents, search and Prev/Next.
- **Inline page help:** a collapsible "What am I looking at?" on each view.
- **PDF export button:** print the current view laid out for Save as PDF.
- **Review queues:** confirm, change or skip cards, bulk decisions, audited with Undo.
- **What-if modeler:** inputs the user changes show projected results, always labeled as estimates.
- **Parameters review:** list every setting with its value, default and suggestion; audit apply and reset.
- **Learned rules:** repeated identical decisions become suggested rules the user can enable.
- **Pattern finder:** cluster flagged items by category, time or person.
- **Pop-out detail windows:** open a detail in a real browser window; detect blocked pop-ups.
- **Signature capture:** draw or upload a signature and stamp it on a form; never store it in shared copies.
- **Calendar and approval views:** month calendar with pending and approved chips and approve/decline.
- **Holiday rules:** compute public holidays by rule and mark them on calendars.
- **Picture gallery:** sideways scroll-snap strip; tap opens a full-screen lightbox with caption.
- **Redline of edits:** deletions in red strikethrough, additions in blue underline, with a legend and a clean version.
- **Legacy .xls reader** and **built-in PDF text reader:** large; add only if the user's files need them.
- **Local training videos:** chapter videos played from a local folder, with a fallback.
