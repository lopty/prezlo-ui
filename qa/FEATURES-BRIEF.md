# Feature build brief (2026-11-27): every Prezlo screen, in the new design

The founder: "everything should be there, in a good quality design. No noise, no crowd. Consistent, simple, nice. The UI is
already 98% good: fix, balance, and make every other feature available." Also: one icon language (a round tick: filled
dark green = done, soft green = guidance; never crossed-out text), no boxed buttons in the middle of sentences, no
decorative icons, no emoji, one primary (dark) button per area at most, no orange fills.

Read first: qa/REBUILD-BRIEF.md (copy Prezlo's real wording; replace em/en dashes with commas or "to"), qa/POLISH-BRIEF.md
(type scale and layout patterns), qa/missing-screens.md (the inventory: what exists in Prezlo, file:line, and what the
prototype lacks). Prezlo's source (read only): C:\Users\Lopty\Desktop\App\prezlo\client\src.

## Shared pieces you must use (C:\Users\Lopty\Desktop\App\prezlo ui\dialogs.js, read it)
- D.open({title, desc, body, actions, size:'sm'|'md'|'lg'|'xl', side:true for a right side panel, eyebrow, onOpen(el)})
  D.close(), D.btn(label, 'primary'|''|'quiet'|'danger', attrs), D.closeBtn('Cancel'), D.toast('Saved'), D.menu(anchorEl, [[label, fn], '-', [label, '#/route']]).
  Field markup: <label class="dz-field">Label<input ...><small>hint</small></label>, rows: <div class="dz-row">, soft panel:
  <div class="dz-soft">, key/value: <dl class="dz-kv">, danger zone: <div class="dz-danger">. Round tick: <span class="dz-tick on">✓</span>.
- K_ACTIONS['Exact button label'] = (btn, event) => D.open(...)  gives an existing button (data-k-action or its text) its real
  screen. This is how you wire dead buttons WITHOUT editing the page files. For buttons with other markup (rows with "›",
  data-action="profile-switch", etc.) add your own document click listener matching that element.
- New pages/routes: views['/your/route'] = () => appShell(html) for signed-in pages (appShell from prezlo-real.js), or
  views['/route'] = () => html for full-screen pages (auth, onboarding, public pages). Read app.js route()/render to see how.
- Styles: put your CSS in <yourfile>.css and call loadCss('<yourfile>.css') at the top of your JS. Prefix every class with
  your own prefix (given in your task) so nothing collides. Do not edit other files' CSS.

## Where you write
ONLY your own JS file (named in your task, already created as a stub and already loaded by index.html) and your own CSS
file. Do NOT edit any other file: other people (another session) are editing prezlo-real.js, real-*.js, cozy-workspace.*,
clarity.*, focus-pass.*, compact-workspace.* right now. If something can only be fixed in another file, say so in your
report instead. Wrap your JS in an IIFE.

## Quality bar
- Every dialog/screen copies the real Prezlo fields, labels, steps, buttons and notes (from the file:line in the
  inventory). Sample values for the demo profile "Northstar Studio" (brand strategy studio in Dubai; owner Amira Mansour,
  amira@northstar.studio; username northstar-studio; Growth plan; 2,000 credits).
- Buttons inside your screens work: steps advance, tabs switch, toggles toggle, Save shows D.toast and closes, destructive
  actions ask for confirmation first. Nothing is sent anywhere.
- Responsive: check at 320px, 768px and 1280px. Dialogs become bottom sheets on phones automatically (dialogs.css).
- Check in the browser pane with YOUR OWN tab (mcp__Claude_Browser__tabs_create, then navigate it to
  http://127.0.0.1:5204/?v=<random>#/route ; after edits run javascript `location.reload()` in your tab). Use
  resize_window on your tab for phone/tablet, reset to preset 'desktop' at the end, close your tab when done. Never touch
  tabs you did not create.
- Before finishing: cd "C:\Users\Lopty\Desktop\App\prezlo ui" && npm run check  passes; no console errors on your screens.
- Report: what you built (one line each), which buttons you wired, and anything you could not do.
