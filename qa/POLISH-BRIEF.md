# Polish brief: visual hierarchy, page by page

The founder's words: most pages are overwhelming, no hierarchy, too much text that all looks the same, you cannot trace
anything, flows intersect with other text. Every card and segment must be cleaned so it communicates: less noise,
aligned, consistent, uniform, important things easy to spot, balanced widths (not too empty, not overwhelming), responsive.

DO NOT change Prezlo's wording, sections, columns or buttons (see qa/REBUILD-BRIEF.md). You may: regroup into clearer
structure, move secondary text into quieter styles, fold long secondary text behind "Show"/<details>, put related
controls on one row, turn loose lines into tidy rows/grids, split one crowded card into two, merge tiny cards into one,
reorder within a card so the most important thing is first. Never delete a Prezlo string; demote or fold it instead.

## The scale (already global in polish.css, use these classes and let them do the work)
1. Page title (frame does it).
2. Section title: `.k-card` + `.p-sec-head` with `<h2>` (17px/600) and one `<p>` description (13.5px, grey). One per card.
3. Item title: 14.5px/600 ink. Use `<strong>` in rows.
4. Supporting text: 13px, `--t-2` grey.
5. Meta (dates, IDs, counts, IPs, sources): 12.5px, `--t-3` light grey. Never monospace for meta.
Eyebrows/caps (11px uppercase): at most one per card, for a label like "NEXT STEP" or "JOURNEY".
Numbers that matter: big (28px) in a stat; everything else plain.

## Layout patterns (copy these)
- Reference implementation: Visitor sessions in real-analyze.js (`sesRow`, `.vs-*` in polish.css): a header row of
  column labels, then rows in a fixed grid (who | what | when), right column right-aligned, one separator line
  between rows, 16px row padding. Expanded detail sits in a soft panel (`--t-soft` background, 12px radius) attached
  to its row, with its own small caps label. Steps/flows use a connected line with dots, never boxes+arrows floating
  among text.
- Lists of things with several facts each -> fixed column grid like the sessions, not stacked loose `<p>` lines.
- Several small facts in one line -> one meta line joined with " · ".
- Filters/controls -> one compact bar at the top of the card or page: selects and chip groups on one row, labels small.
  Long chip groups wrap inside their own row; never three stacked filter blocks with borders between them.
- Metric tiles -> one row strip (`K.stats` or `.p-metrics`), equal widths, label above, number, one short note.
- Secondary explanations, legal notes, "how this works" text -> `<details class="k-card p-fold">` or a single grey
  line under the section, not big paragraphs between sections.
- Two-column layouts: `K.grid([main, side],'minmax(0,1.6fr) minmax(280px,1fr)')` when a page has a main list and a
  summary; avoid long single columns of tiny cards. Cards in one row must have equal visual weight.
- Max one primary (dark) button per card. Other actions are `P.btn` (white) or `.k-link`.
- Pills only for status. No pill used as decoration.
- Remove inline style="" font sizes/colours the earlier pass added; use the scale classes instead. Inline `style`
  for small spacing is fine.
- Width balance: content max ~1120px (global). Avoid text lines wider than ~75 characters (`max-width:620px` on
  paragraphs). Avoid cards that are 90% empty.

## How to work
- Your file only (named in your task). You may add CSS for your own prefix to the END of polish.css inside a block
  that starts with `/* <your-file> */` (other agents append to the same file; append, never rewrite others' blocks;
  re-read the file right before appending).
- Look at every page you own in the browser pane, using YOUR OWN tab: call mcp__Claude_Browser__tabs_create, then
  navigate that tabId to http://127.0.0.1:5204/?v=<random>#/app/p/<tab> (or /app, /app/automations ...). Scripts
  are cached: after editing, reload with javascript `location.reload()` in your tab. Take screenshots at the pane's
  desktop size, and at phone size with resize_window {tabId, preset:'mobile'}; reset to preset 'desktop' at the end.
  Open each view/sub-tab (click the P.views buttons) and each fold. Never touch tabs you did not create; close yours
  at the end with tabs_close.
- Before you finish: `npm run check` passes; on every page you own, at desktop and phone, no element overflows the
  main column (except tables and tab rows that scroll), no "undefined"/"NaN", no en or em dashes in text.
- Report: per page, what was noisy and what you changed, in 1 to 2 lines each.
