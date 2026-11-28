# Marketing visual refinement — 26 November 2026

Scope: separate Prezlo UI prototype only. Production source files were not changed.

- 11 industry pages, 7 country pages, 8 feature pages including Growth Roadmap.
- Removed repeated logo, response mark, answer-tag row and decorative composer icons from the landing workspace concept. Tab interactions retained.
- Replaced the repeated mini-browser heroes with subject-specific editorial concepts: branch storefront, service coverage, legal dossier, accounting ledger, property architecture, practitioner context, programme timetable, travel arc, cargo lanes, client workspaces, discovery orbit, comparison columns, evidence connections, diagnostic scan, editorial draft, task sequence, API response and roadmap.
- Wide editorial layouts for benchmarking, US market and agency pages. Supporting content uses thin rules and open lists instead of large coloured cards.
- New motion includes one-time chart/line entrances, short scroll reveals and a finite diagnostic scan. Reduced-motion preference disables animation.
- Country diagrams are illustrative city networks, not geographic maps or claims of office coverage.
- All visual data remains clearly illustrative. No live actions added.

Validation:
- npm run check passed.
- All 26 detail routes rendered without horizontal document overflow at 320, 390, 768 and 1440 pixels.
- No undefined/NaN copy in the 390px route sweep.
- Checked mobile legal hero and supporting sections visually; checked desktop travel and benchmark compositions visually.
- Feature tab click, country location selector, FAQ expansion and landing Evidence tab verified.
- Console check returned no errors.
- Existing public preview loaded editorial-pages.js and showed the repeated workspace logos removed.

Files: editorial-pages.js, editorial-pages.css; index.html and package.json wired to these additions. Existing marketing content stays in marketing-pages.js and marketing-data.js.
