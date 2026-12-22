# Examples

Seven finished SAWs with fictional data. Double-click any `.html` file to open it.

| Example | File | Kind |
|---|---|---|
| Multi-site operations dashboard | `01-ops-dashboard/ops-dashboard.html` | Full app |
| Team attendance tracker | `02-attendance-tracker/attendance-tracker.html` | Full app |
| Expense and mileage report builder | `03-expense-builder/expense-builder.html` | Full app |
| Team contact directory | `04-team-directory/team-directory.html` | Quick reference |
| Staffing impact briefing | `05-staffing-briefing/staffing-briefing.html` | Quick briefing |
| Billing-code change briefing | `06-code-change-briefing/code-change-briefing.html` | Quick briefing |
| Claims matching workbook | `07-claims-workbook/claims-workbook.html` | Full app |

All examples use the Indigo Paper look. People, sites and numbers are made up; phone numbers use the fictional 555-01xx range.

`_src/` holds the source parts for each example (`body.html`, `nav.html`, `help.html`, `app.js`, `extra.css`), the shared core code, `build.py` (joins the parts into one file) and QA scripts. `build.py` also reads a small `meta.json` (name, subtitle, level, version) in each example's source folder; those files are not included here, so treat `_src/` as a reference for how the examples are put together.
