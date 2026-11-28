# Rebuild brief: Prezlo's real features in the new look

The founder's rule: every page must show what Prezlo really shows. Same sections, same order, same headings, same
sub-tabs/views, same table columns, same buttons, same notes, same empty-state and helper wording, same charts.
Do NOT rename, shorten, invent or reword anything. Only the visual design is new. If a Prezlo string has an em dash
or en dash, replace it with a comma or "to" (the founder bans dashes), otherwise keep it word for word.

## Where Prezlo's real UI lives (read-only, never edit)
- C:\Users\Lopty\Desktop\App\prezlo\client\src\pages\profile-detail.tsx : each feature is a `<TabsContent value="X">` block.
  Find it with grep -n 'TabsContent value="X"'. Read the whole block AND every component it renders
  (grep -rn "export function Name\|export default function Name" client/src). Follow components down until you
  have every visible string. TabPurposeNote text inside a block is the "About this feature" text.
- Navigation and labels: client/src/lib/profile-navigation.ts
- Command Centre: client/src/pages/dashboard.tsx (+ components it renders). Workspace pages: find the routes in
  client/src/App.tsx (/agent = Automations, /addons, /pricing = Plans & billing, /forum, /partner-specs).
- Business profile, not a tool and not a person, unless told otherwise. Where Prezlo hides a block behind a pilot flag
  or tier, show the version a Growth customer sees and note nothing else about it.

## Where you write (prototype: C:\Users\Lopty\Desktop\App\prezlo ui)
Only your assigned file. Plain browser JS (no imports, no modules). Files load in this order and share globals:
app.js, features.js, kit.js, ..., charts.js, prezlo-real.js, then real-*.js.
- Register a feature screen:  P_NOTES['X']='About text';  P_SCREENS['X']=()=>'...html...';
  The page frame (group label, title, About this feature, This week's plan, Find a feature, sibling tabs) is drawn
  for you by prezlo-real.js. Return only what goes under it.
- Register a non-feature page (Command Centre etc.):  P_PAGES['/app/route']={group:'Workspace',title:'Add-ons',html:()=>'...'};
  then call pRegisterPages() at the end of your file. For Command Centre use route '/app' and title 'Command Centre'.
- Read C:\Users\Lopty\Desktop\App\prezlo ui\prezlo-real.js first: the AI mentions screen there is THE pattern.
  Copy its approach (P.section, P.views, P.result, P.plat, P.count, P.btn, K.table, K.pill, K.form, K.note, K.checklist...).
- Charts: use C from charts.js (read it): C.line (trends, axes, gridlines, hover), C.bars (vertical, grouped or stacked),
  C.rank (ranked horizontal bars, mark yours with {you:'Name'}), C.donut (shares), C.gauge (one 0-100 score),
  C.calendar (month planner), C.heat (platform x keyword grids), C.meter (progress). Wherever Prezlo shows a chart,
  graph, score ring, progress bar, calendar or heatmap, draw it with these, with real-looking axes and labels.
  Never a bare sparkline, never fake decoration.
- Views inside a page (Prezlo's own sub-tabs/segmented buttons): P.views('uniqueId',[['Label',html],...]) and only
  the first is open. Expandable rows / "Show more": <details class="k-card p-fold"><summary><h2>Title</h2></summary>...</details>.
- Buttons: P.btn('Exact label',isPrimary). They open a harmless preview dialog. Links in text: <button class="k-link" data-k-action="Label">.

## Design rules (the founder was angry about these)
- Clean and calm. NO decorative icons, no icon in every row, no emoji, no coloured blobs, no stacked boxes in boxes.
  Logos only for real platforms (P.plat).
- White cards (k-card), thin lines, ink text, small status pills. One primary (dark) button per area at most.
- No fat buttons, no orange fills. Text never wraps awkwardly; tables scroll sideways on phones (K.table does this).
- Sample values: the demo profile is "Northstar Studio", a brand strategy studio in Dubai (services: Brand strategy,
  Rebrands, Brand workshops, Naming; site northstar.studio). Values must look like what that page would really hold:
  same formats Prezlo uses (dates, "#2", "3/7", "40 credits", percentages). Do not invent features or claims.
- No em dashes or en dashes anywhere in output text (use "—" ONLY where Prezlo shows an empty table cell; prefer "None").

## Checks before you finish
1. cd "C:\Users\Lopty\Desktop\App\prezlo ui" && npm run check  (must pass)
2. The dev server already runs at http://127.0.0.1:5204 . Do not start or stop servers. Do not use the browser pane;
   the parent agent verifies visually. Instead sanity-check your HTML with node: e.g.
   node -e "global.window={};..." is hard because of globals, so just keep strings balanced and run npm run check.
3. Report back: for each feature, the source file(s)+line ranges you copied from, the sections you rendered,
   and anything you could not reproduce. Keep the report short.
