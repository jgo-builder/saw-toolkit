# SAW Toolkit

Templates, examples, styles and build scripts for **SAWs**: Stand-Alone Websites.

## What is a SAW?

A SAW is **one `.html` file** that works like a small website or app, but needs no internet, no install and no server. You open it by double-clicking it, and it runs in your browser from your own computer or phone. A SAW can be a dashboard, a tracker, a report, a directory, a guide, or a briefing. Because everything (layout, styles, code and any sample data) lives inside that one file, you can email it or copy it to a USB drive and it still works.

The pages here follow the open SFWA (single-file web app) ideas: everything is self-contained, and apps that hold data can export and import it as one JSON file.

## What's in this repo

| Folder | What it holds |
|---|---|
| `templates/` | `template.html`, a neutral starter SAW with a header, navigation, KPI tiles, a sortable table, hover popups, Help & Guide A-Z and print styles. `CONFORMANCE.md` records its offline checks. |
| `toolkit/` | The same kind of starter, split into small parts (CSS, JavaScript, header, help) plus `build_template.py`, which joins them into one file. Includes a Level 3 (self-saving) build. |
| `examples/` | Seven finished example SAWs with fictional data: an operations dashboard, an attendance tracker, an expense builder, a team directory, a staffing briefing, a code-change briefing and a claims workbook. `examples/_src/` holds their source parts and build script. |
| `styles/` | 27 ready-made looks (Autumn Orchard, Harbor Light, Synthwave Sunset and more), each shown on the same sample dashboard. |
| `docs/` | The build recipe, data patterns, feature catalog, style library and first-chat setup notes. |
| `qa/` | Browser checks that open a template offline and look for errors, network requests and layout problems. |

## Quick start: use a template

1. Download this repo (green **Code** button, then **Download ZIP**) and unzip it.
2. Open `templates/template.html`, or any file in `examples/` or `styles/`, by **double-clicking** it. It opens in your browser.
3. To make your own SAW, copy the template, rename the copy, and edit it in any text editor. Change the title, the colors (the `--b`, `--accent` and other values near the top of the `<style>` block), the logo and your content.
4. Save, then double-click the file again to see your changes.

No internet is needed. Fonts are free system or open fonts that are already on most computers; nothing is downloaded.

### Build the toolkit template yourself

```
python3 toolkit/build_template.py --title "My Page" --org "Your Organization" --level 1
```

Use `--level 2` for an app that exports and imports its data, or `--level 3` for one that can save a copy of itself with its data inside.

### Branding

Everything here uses neutral placeholder branding ("Your Organization") and a simple drawn logo. Swap in your own organization's name, colors and logo. Please only use logos and fonts you have the right to use.

## Full apps built with SAW Toolkit

- [pharmacy-dashboard-demo](https://github.com/jgo-builder/pharmacy-dashboard-demo): a multi-page offline operations dashboard with KPI tiles, charts, filters and review pages, using fake sample data.
- [attendance-tracker](https://github.com/jgo-builder/attendance-tracker): staff attendance tracking with points, warning levels, PTO and backups.
- [expense-mileage-builder](https://github.com/jgo-builder/expense-mileage-builder): mileage and expense reimbursement forms with receipts, signatures and PDF output.

## Privacy

SAWs run entirely on your device and send nothing anywhere. Still, be careful what you put inside a file you plan to share: don't include private personal, patient or customer data, passwords or internal links.

## Contributing

Ideas, bug reports and improvements are welcome. Open an **issue** to report a problem or suggest a feature, or send a **pull request** with your change. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Copyright (C) 2026 the SAW Toolkit authors.

This project is free software, released under the GNU General Public License v3.0 or later. You may use, copy, change and share it. If you share a changed version, it must also be released under the GPL with its source. See [LICENSE](LICENSE) for the full terms.

Maintained by the SAW Toolkit authors.
