# SAW Bot data patterns (public)

Part of SAW Bot version 7.1 (December 2026).

Read this skill for Standard and Full SAW builds, and for any export, import, or saving work. Use the Report patterns section for Quick reports and references. Follow the same baseline as "SAW Bot build recipe": every tappable control is at least 44px, and paper size is Letter by default (ask only if the user needs a different size).

## Report patterns (Quick tier)

Executive summary first (key finding box, 3–6 KPI tiles), then a numbered contents list and numbered sections. Collapsible sections with **Expand all / Collapse all**. Status filter buttons on findings (for example All / Changed / Needs review). Per-finding Export CSV. Copy buttons on any text meant to be pasted elsewhere. Action checklists whose checkmarks persist in localStorage with a "Clear checkmarks" button. Close with **Method and limits**, **Open questions**, and **numbered sources** (title, date, where it came from, never internal paths). Large tables can live in compressed data packs (below) and load on demand.

## Data patterns (Standard with data, Full, Level 3)

**Export/Import (Level 2).** Export writes `<app-slug>-YYYY-MM-DD.json`: `{"format":"<app-slug>","version":<integer schema version>,"exported":"<ISO 8601 with offset>","app":"<app version>","data":{…}}`. Import checks `format`, accepts every older `version` through a `migrate(v)` chain, and shows a preview ("12 records, exported 3/4/2026; 3 new, 9 updated") before replacing or merging. A bad file leaves current data untouched and explains why. Per-table CSV too; JSON is the full backup. Document every field and the schema version in Help → About.

**Storage.** Working state in memory; debounced (~1 s) autosave to localStorage (IndexedDB when large) under one key per app. Validate on load; on failure start empty with a banner and keep the bad copy under `<key>-corrupt`. Store times as ISO UTC and display them in the user's zone with a label.

**Records.** Each record has a stable `id`, `created`, `updated`. Warn before adding a likely duplicate (same key fields and date). Imports merge by `id`, newest `updated` wins, and never overwrite a record the user edited by hand unless they choose to. Source files the user picks are read-only: read them, never write them back. Thresholds and rates live in Settings with defaults; rates that change over time are effective-dated rows (value + start date).

**CSV/XLSX import.** CSV: handle quotes, embedded newlines, BOM and `;` delimiters. XLSX without libraries: unzip with `DecompressionStream("deflate-raw")`, read `sharedStrings.xml` and the sheet XML. Detect file type from the header row, not the file name. Accept drag-and-drop and a file input. Show a preview with per-row problems (missing required field, bad date, out-of-range number) and import only the good rows on confirm.

**XLSX export (Full).** Write a minimal workbook by hand: stored (uncompressed) zip with CRC32, inline strings, a bold header row, optional "About" sheet with the app version, date range and filters.

**Big data.** Embed large datasets as gzip + base64 in `<script type="application/octet-stream" data-pack="id">`, decompress with `DecompressionStream` on first use and cache. Parse big imports in a Web Worker created from a Blob URL (works over file://) and post progress to the toast. If `DecompressionStream` is missing, show a banner naming a supported browser.

**Full: data folder.** Feature-detect `showDirectoryPicker` (Chromium desktop: Edge, Chrome). Where present, offer "Choose data folder", keep the handle in IndexedDB, and show one-click "Reconnect folder" (permission re-granted by that click). Read/write `data.json`; stamp each save with `lastSavedBy` (name, app version, time). Where absent (Safari, Firefox, iPhone), **hide** the folder and sync buttons, never error, and show Export/Import JSON as the save path in the setup banner. The page must work with no folder.

**Full: backups.** First save each week writes `backups/data-YYYY-MM-DD.json` (keep 8); also keep the last 20 snapshots in IndexedDB. If a backup is due and can't be written, show a nag banner with "Export backup now". A Backups dialog restores one after a confirm (undoable).

**Full: audit and Undo.** Every change goes through `apply(action)`, which records `{id, when, who, what, before, after, reason}` (cap ~500, searchable, exportable). Undo the last change with Ctrl/Cmd+Z or a button, or revert any single entry. For changes that need a why, a reason picker offers grouped presets, remembers the last choice, and requires text for "Other". "Who" is asked once, saved in the browser, and marked self-reported.

**Full: setup, refresh and health.** A setup banner and resumable wizard list the required items (data source, settings) until done. Refresh re-reads sources; auto-refresh runs hourly, on return to the tab after 15+ min, and when a source file's size or modified time changes, skips when nothing changed, and waits while a form is being edited or a dialog is open. An Alerts view checks threshold rules on load (acknowledge hides one until its value changes). A Data health view shows the newest date per source, gaps, and rows skipped at import and why. An assumptions log lists judgment calls until the user confirms them.

**Full: shareable export.** "Export read-only copy" writes a self-contained HTML that re-runs the same code on a data slice, with the date range and scope in the file name and a top banner; it strips admin, import, help videos and anything private.

**Level 3 self-save.** Data in `<script type="application/json" id="saw-state">` (escape `</` as `<\/`). "Save my copy" clones the document with the block replaced and downloads `<app-slug>-YYYY-MM-DD.html`. On load, validate the block; if bad, start empty with a banner. Importing someone else's copy or JSON merges by `id`, newest wins.
