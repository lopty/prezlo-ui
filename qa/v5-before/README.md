# Prezlo UI — independent design prototype

Location: C:/Users/Lopty/Desktop/App/prezlo ui

This is a standalone UI concept, separate from the existing Prezlo product. It uses no existing application code, styles, navigation structure, runtime data or customer assets. The product capabilities, approved positioning, orange and recognisable three-part logo are retained.

## Open the preview

Requires Node.js 18 or later. No package installation is necessary.

    cd "C:/Users/Lopty/Desktop/App/prezlo ui"
    npm run dev

Open http://127.0.0.1:5204/

- Landing: /#/
- Dashboard: /#/app
- Sign up: /#/signup
- Brand guide and screen directory: /#/brand
- Agent conversation: /#/app/agent

## What you can explore

57 routes: 43 core marketing and product screens, 11 industry examples and 3 field-note articles. The core directory includes landing, product, pricing, signup, onboarding, booking, Today, discovery, saved answers, competitors, evidence, claim review, profile, Trust API, content, editor, calendar, technical fixes, authority, results, visitor journeys, roadmap, routines, connections, settings, team and usage.

Links navigate locally. Buttons open relevant staged screens or dialogs. Fields, search, tabs, menus, date/time selection, checkboxes and disclosure controls provide local presentation interactions. Nothing authenticates, saves, bills, publishes, emails, invites, connects, calls an AI provider or schedules work. Refreshing discards unsaved UI changes.

## Design direction

Clarity is a competitive advantage. Make useful decisions easier to find.

- Five primary workspace destinations, not a catalogue of features.
- One next task on Today; deeper controls live inside the relevant journey.
- Original SVG illustrations explain discovery, evidence, content and progress.
- Original outline icons support labels.
- White space, restrained surfaces and a small purposeful colour family.
- Mobile bottom navigation replaces the desktop sidebar.
- Semantic headings, labels, native dialogs, visible focus and reduced-motion support.

See BRAND-GUIDE.md and the interactive /#/brand route.

## Implementation

Buildless HTML, CSS and JavaScript. Node serves static files for preview. No production credentials, SDKs, analytics, remote APIs, cookies or browser storage. DM Sans is bundled locally under its SIL Open Font License; see assets/DM-Sans-LICENSE.txt.

Run npm run check for JavaScript syntax checks. Browser checks are recorded in qa/REPORT.md.

The sample business, Northstar Studio, is fictional. All metrics and AI answers are explicitly illustrative. No client results or testimonials are represented.

## Second design pass

The landing now focuses on GEO and AI SEO through an interactive product concept: buyer questions, saved answers, evidence and reviewed actions. It has a quieter 1120 px marketing content limit, animated signal paths, entrance transitions and a three-stage demo with pause/play and reduced-motion support.

The dashboard keeps its established widths. The primary task area now introduces a local agent chat. Suggestions and typed messages open an illustrative conversation, relevant demo context, a review plan and links to the existing workflow screens. All replies are predetermined UI examples, not real AI output.

Orange-button labels retain their original dark text, as requested. The original first-pass files are preserved under qa/v2-before/.
## Fourth pass (26 November 2026, Claude)

- Landing: the bracketed eyebrow labels are gone; the AI-engine names strip is now a sliding row of Prezlo client brand names (names only, pauses on hover, static for reduced motion); the "inside the workflow" example cards now use the same white framed cards as the capability section, with a flat product panel instead of tilted paper.
- Every marketing page (product, feature pages, industries, pricing, field notes, help, demo, brand) now uses the landing's navigation, footer, Inter type, pale page and framed cards. Nav section links work from any page.
- The sparkle icon is removed: the agent shows the Prezlo mark; other former sparkle uses show a plain target icon.
- Dashboard: `features.js` and `features.css` add an All features page (/#/app/features, searchable) listing every Prezlo feature in seven groups, a staged screen for each feature that had none (/#/app/f/<key>), sub-lists under the open sidebar destination, and an All features button in the top bar for phones. 86 routes checked at 390 px and 77 at 1440 px with no horizontal overflow.
- Files before this pass: qa/v4-before/. One-off patch scripts: qa/patch-*.cjs.
