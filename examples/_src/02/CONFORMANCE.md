# CONFORMANCE: attendance-tracker.html

- Date: Dec 4, 2026 1:54 PM
- Level: see sfwa:level meta (Level 1 load + Level 2 export where the app holds data)
- Size: 111,108 bytes

## Static checks
- External URLs (besides the credit link): PASS 
- fetch / XHR / import() / module / localhost / @import / CDN: PASS 
- Non-data url(): PASS
- Privacy terms (org, owner, paths, emails): PASS 
- Dark red colors: PASS
- Credit link present: PASS
- sfwa meta tags: PASS

## Browser checks (headless Chromium, offline context)
- Network requests while loading and using: PASS (0)
- Console / page errors: PASS 
- Every view renders, no errors: PASS (16 views)
- Hash links resolve: PASS 
- Every data-hk key exists in HELPK: PASS
- Every HELPK help anchor exists: PASS
- HELPK entries: 22; A–Z index items: 45
- Popup opens on hover: PASS; Esc closes: PASS
- Help search highlights: PASS
- Command palette (Ctrl+K): PASS
- JSON export: PASS (attendance-tracker-2026-12-04.json)
- Print hides nav: PASS
- 390px phone width, no sideways scroll: PASS 
- Tap targets >= 44px: PASS 
- No sample-data banner or labels on screen: PASS 
- Help → About says Built with SAW Bot 1.0: PASS

**Overall: PASS**

Skipped (no browser): none. Folder picker can't be automated headless; its buttons were checked to hide when unsupported.
