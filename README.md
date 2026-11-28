# Prezlo UI, independent design prototype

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

Orange buttons use white text. The original first-pass files are preserved under qa/v2-before/.
## Fourth pass (26 November 2026, Claude)

- Landing: the bracketed eyebrow labels are gone; the AI-engine names strip is now a sliding row of Prezlo client brand names (names only, pauses on hover, static for reduced motion); the "inside the workflow" example cards now use the same white framed cards as the capability section, with a flat product panel instead of tilted paper.
- Every marketing page (product, feature pages, industries, pricing, field notes, help, demo, brand) now uses the landing's navigation, footer, Inter type, pale page and framed cards. Nav section links work from any page.
- The sparkle icon is removed: the agent shows the Prezlo mark; other former sparkle uses show a plain target icon.
- Dashboard: `features.js` and `features.css` add an All features page (/#/app/features, searchable) listing every Prezlo feature in seven groups, a staged screen for each feature that had none (/#/app/f/<key>), sub-lists under the open sidebar destination, and an All features button in the top bar for phones. 86 routes checked at 390 px and 77 at 1440 px with no horizontal overflow.
- Files before this pass: qa/v4-before/. One-off patch scripts: qa/patch-*.cjs.

## Fifth pass (26 November 2026, Claude)

- Hero: a website link field with "Check visibility" replaces the chat prompt; on phones the mock workspace under it is hidden.
- The assistant is Devy everywhere, with Devy's own icon from the Prezlo app (assets/devy.svg).
- The dashboard follows Prezlo's own structure: Command Centre, Devy, Setup, Analyze, Optimize, plus Account. Sidebar items are compact with small section headings.
- Slimmer profile box, single-line compact buttons, no em dashes anywhere in the UI.
- Files before this pass: qa/v5-before/.

## Motion pass (26 November 2026, Claude)

Modelled on the reference site's motion, measured in the browser: section headings fade up 20 px; cards in every section rise 96 px (lists 50 px) one after another over about 0.9 s; the hero preview starts tilted back in 3D and flattens over the first 520 px of scrolling; example panels drift up into place. All of it lives in `motion.js` plus the "v7" block in `landing.css`, and applies to the landing and the marketing pages. Items already on screen at load are not hidden, a whole row reveals together (so sideways rows on phones are never left blank), and anything scrolled past is always shown. Nothing moves with reduced motion switched on.

## Workflow section pass (26 November 2026, Claude)

On wide screens the workflow stage stays pinned while you scroll, the scroll picks steps 1 to 3, and the cloud background drifts with the scroll behind a light veil that keeps the text readable. The section is taller with more room, step cards are white, and the orange accents I had added (timer bar, progress, approve button, ticks) are now ink. Phones keep the normal flow with timed steps. Files before this pass: qa/v8-before/.

## Feature screens pass (2026-11-26)
- kit.js and kit.css: the shared screen kit (head, stats, cards, tables, pills, tabs, checklists, timelines, boards, tiles). Every feature screen is built from it, so all screens look like one product.
- screens-setup.js, screens-analyze.js, screens-optimize.js, screens-command.js: 55 designed screens, one per Prezlo feature. The other 22 features already had their own screens.
- Website SEO is a hub under Optimize (/app/f/website-seo) that links the whole website flow.
- All numbers and names are sample data for Northstar Studio. Action buttons open a staged preview; nothing is saved or sent.

## Real Prezlo pass (2026-11-26, later)
The workspace now mirrors Prezlo itself. The earlier invented feature list is no longer in the menu.
- prezlo-real.js / prezlo-real.css: Prezlo's real sidebar (Command Centre; Setup, Analyze, Optimize with Prezlo's destination names; Workspace; Community), the page frame (group, title, About this feature, This week's plan, Find a feature, sibling tabs) and the AI mentions page.
- charts.js: line, bar, ranked bar, donut, gauge, calendar, heatmap and meter, each with axes or legends and a hover tooltip.
- real-setup.js, real-setup2.js, real-analyze.js, real-optimize.js, real-command.js: every other Prezlo page, copied from client/src in the Prezlo repo (labels, sections, columns, buttons and notes word for word; dashes replaced).
- Routes: /app (Command Centre), /app/p/<tab> for each Prezlo tab, /app/automations, /app/addons, /app/billing, /app/forum, /app/partner-specs.
- qa/REBUILD-BRIEF.md: the rules used, for anyone adding a page later.

## Every Prezlo screen (2026-11-27)
New files, each loaded after the earlier layers (see index.html). Inventory and rules: qa/missing-screens.md, qa/FEATURES-BRIEF.md.
- dialogs.js / dialogs.css: the one dialog, side panel, menu and toast every new screen uses; K_ACTIONS gives an existing button its real screen.
- shell-plus.*: phone menu drawer, top bar (score pill with formulas and trend, Public profile, profile actions, account), profile switcher, plan and invite cards, account settings, report a bug, welcome video, profile pulse, demo switch for overdue / paused / locked states.
- auth-flow.*: Prezlo's real sign in / sign up / forgot, reset password, verify email, plan picker, survey, the 8-step #/onboard wizard, add profile, change avatar, dashboard banners and approvals.
- dialogs-analyze.*: keyword, question, "What AI said", platform breakdown, competitor side panel, playbook, case, recommendation, brand signal, positioning, evidence, trust tools.
- dialogs-optimize.*: article menu and reader, content briefs, sources, press brief, credits, brand guide and cover designer, weekly plan, publishing destinations, AI assistant connect, website tools, backlinks.
- devy-billing.*: Devy in the new shell with chat history and limits; plan, add-on, partner and forum flows; #/forum/q/:id.
- public-pages.*: #/verified, #/portfolio, #/proof, #/signal, #/a, #/experts, #/portfolios, #/partners.
- integrate.js: connects the areas (Add profile, Brand settings). responsive-pass.*: phone and tablet fixes, loaded last.
Known: app.js declares a global function named history, which hides window.history; rename it if you need pushState.
