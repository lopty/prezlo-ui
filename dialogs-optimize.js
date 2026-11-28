/* Dialogs for Optimize and the Command Centre (qa/missing-screens.md section 4), built 2026-11-27.
   Wording is copied from Prezlo: profile-detail.tsx (article menu 8742, reader 8789, plan item 9937, add signal/link/mention 10179-10206,
   press brief 11699, credits 11752, brand settings 6528), post-cover-designer.tsx, weekly-workspace.tsx, activity-calendar-panel.tsx,
   this-week-inbox.tsx, weekly-content-workbench.tsx, publishing-channels.tsx, account-connections.tsx, ai-connections-card.tsx,
   website-flow.tsx, backlink-discovery.tsx, free-backlink-sites.tsx, shared/publishing-hub.ts, shared/post-covers.ts.
   Sample values for Northstar Studio. Nothing is saved or sent anywhere. Classes are prefixed "do-". */
(function () {
 if (!window.D) return;
 loadCss('dialogs-optimize.css');
 const esc = D.esc, A = window.K_ACTIONS;
 const R = () => location.hash.slice(1).split('?')[0] || '/';
 const NAME = 'Northstar Studio';
 const f = (label, input, hint) => '<label class="dz-field">' + label + input + (hint ? '<small>' + hint + '</small>' : '') + '</label>';
 const inp = (attrs, val) => '<input ' + (attrs || '') + (val != null ? ' value="' + esc(val) + '"' : '') + '>';
 const ta = (attrs, val, rows) => '<textarea rows="' + (rows || 4) + '" ' + (attrs || '') + '>' + esc(val || '') + '</textarea>';
 const sel = (opts, attrs, cur) => '<select ' + (attrs || '') + '>' + opts.map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>';
 const soft = (cap, body) => '<div class="dz-soft">' + (cap ? '<span class="do-cap">' + cap + '</span>' : '') + body + '</div>';
 const note = (title, body) => '<div class="do-note">' + (title ? '<strong>' + title + '</strong>' : '') + '<p>' + body + '</p></div>';
 const link = (label, attrs) => '<button type="button" class="do-link" ' + (attrs || '') + '>' + label + '</button>';
 const pill = (t, tone) => '<span class="do-pill' + (tone ? ' ' + tone : '') + '">' + t + '</span>';
 const tick = on => '<span class="dz-tick' + (on ? ' on' : '') + '">✓</span>';
 const steps = arr => '<ol class="do-steps">' + arr.map(s => '<li>' + s + '</li>').join('') + '</ol>';
 const txt = el => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
 const cells = tr => [...tr.querySelectorAll('td')];
 const go = h => { location.hash = h; };
 // delegate clicks inside a dialog: map of data-do value -> handler(button, dialogEl, event)
 const wire = (el, map) => el.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (!b || !el.contains(b)) return; const fn = map[b.dataset.do]; if (fn) { e.preventDefault(); fn(b, el, e); } });
 const confirmBox = (title, desc, label, done, kind) => D.open({ title, desc, size: 'sm', actions: D.closeBtn('Cancel') + D.btn(label, kind || 'danger', 'data-do="yes"'), onOpen: el => wire(el, { yes: () => { D.close(); done && done(); } }) });
 const copyText = (t, msg) => { try { navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); } catch (e) {} D.toast(msg || 'Copied'); };

 /* Capture-phase router for buttons whose label is shared with other pages ("Review", "Open", "Connect"...).
    Runs before kit.js's generic preview, and only on the route and container it names. */
 const caps = [];
 const cap = (selector, when, fn) => caps.push({ selector, when, fn });
 document.addEventListener('click', e => {
  if (e.target.closest('.dz,.dz-menu')) return;
  for (const c of caps) { const b = e.target.closest(c.selector); if (b && c.when(b)) { e.preventDefault(); e.stopImmediatePropagation(); c.fn(b, e); return; } }
 }, true);
 const ka = l => '[data-k-action="' + l + '"]';

 /* ================= Articles: row menu, reader, edit, delete ================= */
 const ARTICLE_BODY = t => [
  ['', 'Most rebrands go wrong long before anyone opens a design file. The questions that decide the outcome are about the business, not the logo, and they are easiest to settle with the whole leadership team in one room.'],
  ['Start with who you serve', 'Agree on the one customer group the brand must win over first. A brand that tries to speak to everyone usually ends up saying very little to anyone.'],
  ['Name what must not change', 'List what customers already value about you. A workshop that only collects new ideas risks throwing away the reasons people chose you in the first place.'],
  ['Decide how you will choose', 'Write down who signs off and what a good result looks like before options appear. It keeps the later design reviews short and calm.'],
  ['', 'At ' + NAME + ', the workshop ends with a one-page summary the team can test every later decision against.']
 ];
 const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
 function reader(title, date) {
  const body = ARTICLE_BODY(title).map(p => (p[0] ? '<h3>' + p[0] + '</h3>' : '') + '<p>' + p[1] + '</p>').join('');
  D.open({
   title: esc(title), desc: 'Published ' + (date || 'November 24, 2026'), size: 'lg',
   body: '<p class="do-lead">The decisions a leadership team should settle before any design work starts.</p>' +
    '<div class="do-row-actions">' + D.btn('Copy for pasting', 'primary', 'data-do="copy"') + '</div>' +
    '<article class="do-article">' + body + '</article>' +
    '<div class="do-links">' + link('How to brief a brand strategy studio', 'data-do="rel"') + link('What a rebrand timeline usually looks like', 'data-do="rel"') + '</div>',
   onOpen: el => wire(el, { copy: () => copyText(title + '\n\n' + el.querySelector('.do-article').innerText, 'Copied. Paste it into your editor. Headings, bold and links carry over.'), rel: b => { D.close(); reader(txt(b)); } })
  });
 }
 function editArticle(title) {
  const body = ARTICLE_BODY(title).map(p => (p[0] ? '## ' + p[0] + '\n\n' : '') + p[1]).join('\n\n');
  D.open({
   title: 'Edit article', desc: 'Changes go live on your Prezlo profile when you save.', size: 'lg',
   body: f('Title', inp('data-f="t"', title)) +
    '<div class="dz-field"><span class="do-lab-row">Article ' + link('Add a link', 'data-do="addlink"') + '</span>' + ta('data-f="c" aria-label="Article" placeholder="Content"', body, 12) + '<small>Highlight text, then choose Add a link to turn it into a hyperlink.</small></div>',
   actions: D.closeBtn('Cancel') + D.btn('Save changes', 'primary', 'data-do="save"'),
   onOpen: el => {
    const dz = el.closest('.dz'), t = el.querySelector('[data-f="t"]'), s = dz.querySelector('[data-do="save"]');
    t.addEventListener('input', () => { s.disabled = !t.value.trim(); });
    wire(dz, { save: () => { D.close(); D.toast('Article saved'); }, addlink: () => insertLink(el.querySelector('[data-f="c"]')) });
   }
  });
 }
 function insertLink(area) {
  const start = area ? area.selectionStart : 0, end = area ? area.selectionEnd : 0, chosen = area ? area.value.slice(start, end) : '';
  D.open({
   title: 'Add a link', desc: chosen ? 'The highlighted words become the link.' : 'Highlight words in your article first, or type the link text here.', size: 'sm',
   body: f('Link text', inp('data-f="lt"', chosen)) + f('Address', inp('data-f="lu" type="url" placeholder="https://"')),
   actions: D.closeBtn('Cancel') + D.btn('Add link', 'primary', 'data-do="ok"'),
   onOpen: el => wire(el.closest('.dz'), { ok: () => {
    const lt = el.querySelector('[data-f="lt"]').value.trim(), lu = el.querySelector('[data-f="lu"]').value.trim();
    if (!lt || !lu) { D.toast('Add the link text and the address'); return; }
    if (area) area.value = area.value.slice(0, start) + '[' + lt + '](' + lu + ')' + area.value.slice(end);
    D.close(); D.toast('Link added');
   } })
  });
 }
 function askForMentions(title) {
  go('#/app/p/backlinks');
  setTimeout(() => {
   const area = [...document.querySelectorAll('textarea')].find(t => /exchange mentions/.test(t.placeholder || ''));
   if (area) { area.value = 'I\'d like you to mention my article: "' + title + '", https://prezlo.io/a/' + slug(title); const d = area.closest('details'); if (d) d.open = true; }
   D.toast('Choose who to ask. Your note mentions this article.');
  }, 450);
 }
 function articleMenu(btn) {
  const row = btn.closest('tr,[role="row"],.ro-row') || btn.parentElement;
  const title = txt(row && row.querySelector('.ro-tlink')) || 'What a brand workshop should cover before a rebrand';
  const rt = txt(row);
  const shared = /Shared/.test(rt) && !/Not shared/.test(rt);
  D.menu(btn, [
   ['Read article', () => reader(title)],
   ['View live page', () => D.toast('Opens prezlo.io/a/' + slug(title) + ' in a new tab')],
   ['Ask for mentions', () => askForMentions(title)],
   '-',
   shared ? ['Open LinkedIn post', () => D.toast('Opens your LinkedIn post in a new tab')] : ['Share on LinkedIn', () => confirmBox('Share on LinkedIn?', 'Posts “' + esc(title) + '” to your LinkedIn feed as Amira Mansour.', 'Share on LinkedIn', () => D.toast('Shared on LinkedIn'), 'primary')],
   ['Share to LinkedIn Page', () => confirmBox('Share to LinkedIn Page?', 'Posts this article to the ' + NAME + ' company Page.', 'Share to LinkedIn Page', () => D.toast('Shared to your LinkedIn Page'), 'primary')],
   '-',
   ['Edit article', () => editArticle(title)],
   ['Delete article', () => confirmBox('Delete this article?', '“' + esc(title) + '” is removed from your Prezlo profile and its public page stops working. This cannot be undone.', 'Delete article', () => D.toast('Article deleted')), 'danger']
  ], { width: 230 });
 }
 A['More actions'] = b => articleMenu(b);
 const FIRST = 'What a brand workshop should cover before a rebrand';
 A['Read article'] = () => reader(FIRST);
 A['Edit article'] = () => editArticle(FIRST);
 A['Ask for mentions'] = () => askForMentions(FIRST);
 A['Delete article'] = () => confirmBox('Delete this article?', 'This article is removed from your Prezlo profile. This cannot be undone.', 'Delete article', () => D.toast('Article deleted'));
 cap('.ro-tlink', () => R() === '/app/p/press', b => { const tr = b.closest('tr'); const d = tr && cells(tr)[2]; const dt = d ? new Date(txt(d)) : null; reader(txt(b), dt && !isNaN(dt) ? dt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''); });
 cap(ka('Add a link'), () => R() === '/app/p/press', b => insertLink((b.closest('label,.k-form,form') || document).querySelector('textarea')));

 /* ================= Build citations: plan item, add signal / link / mention, press brief ================= */
 const BRIEFS = {
  'Brand workshop guide for founders': 'Explain the decisions a founder team should settle in a brand workshop, using Northstar Studio\'s own workshop format.',
  'Studio profile with services and location': 'Describe the studio\'s services (brand strategy, rebrands, naming) and that it works from Dubai. Use only facts from the approved profile.',
  'Answer: how long does a rebrand take?': 'Answer the question plainly: what decides the length of a rebrand, and which steps take longest. Do not quote durations the studio has not confirmed.',
  'Naming process explained': 'Walk through how Northstar Studio runs a naming project, from the brief to the shortlist, in the studio\'s own words.'
 };
 function planItem(o) {
  const brief = BRIEFS[o.title] || 'Write a short, useful piece for ' + o.platform + ' that answers one buyer question about ' + o.title.toLowerCase() + ', and link back to your profile.';
  D.open({
   title: esc(o.title), desc: (o.day ? o.day + ' · ' : '') + esc(o.platform), size: 'lg',
   body: soft('Content brief', '<p>' + brief + '</p>') +
    '<div data-slot="gen" class="do-gen-slot">' + D.btn('Generate article for ' + esc(o.platform), '', 'data-do="gen"') + '<small class="do-meta">Free. Written from your approved profile facts.</small></div>' +
    '<div class="do-track">' + f('<span class="sr-only">Live URL</span>', inp('data-f="url" type="url" placeholder="Paste live URL after publishing…"')) + D.btn('Confirm done', '', 'data-do="done" disabled') + '</div>',
   actions: D.btn('Skip', 'quiet', 'data-do="skip"') + D.closeBtn('Close'),
   onOpen: el => {
    const dz = el.closest('.dz'), u = el.querySelector('[data-f="url"]'), done = el.querySelector('[data-do="done"]');
    u.addEventListener('input', () => { done.disabled = !/^https?:\/\/\S+\.\S+/.test(u.value.trim()); });
    const draft = () => '<div class="do-gen"><div class="do-gen-head"><strong>Ready to copy and publish</strong><span class="do-meta">800+ words</span></div>' +
     '<div class="do-draft"><h4>' + esc(o.title) + '</h4><p>' + brief + '</p><p>A workshop is the cheapest moment to change your mind. Settle who the brand is for, what must not change, and how the team will decide, then let the design follow.</p></div>' +
     '<div class="do-row-actions">' + D.btn('Copy article', 'primary', 'data-do="copy"') + D.btn('Regenerate', '', 'data-do="gen"') + '</div></div>';
    wire(dz, {
     gen: () => { const slot = el.querySelector('[data-slot="gen"]'); slot.innerHTML = '<p class="do-meta" role="status">Writing your article…</p>'; setTimeout(() => { slot.innerHTML = draft(); }, 650); },
     copy: () => copyText(el.querySelector('.do-draft').innerText, 'Copied. Paste it into ' + o.platform + ' and publish. Bold, headings and lists carry over into most editors there.'),
     done: () => { D.close(); D.toast('Marked as done. Prezlo will check the live page.'); },
     skip: () => { D.close(); D.toast('Skipped. The next item moves up.'); }
    });
   }
  });
 }
 cap(ka('Review'), b => R() === '/app/p/distribution' && b.closest('tr'), b => { const c = cells(b.closest('tr')); planItem({ day: txt(c[0]), title: txt(c[1]), platform: txt(c[2]) }); });
 cap(ka('Prepare and review'), () => R() === '/app/p/distribution', () => planItem({ day: 'Day 4', title: 'Brand workshop guide for founders', platform: 'Medium' }));

 function addSignal(url) {
  const types = ['article', 'project', 'speaking', 'research', 'award', 'video'];
  D.open({
   title: 'Add a signal page', desc: 'Paste the address of an article, project, talk or research you have published. Prezlo builds a proof page AI systems can cite.', size: 'md',
   body: '<div class="dz-field">Type<div class="do-seg" role="group" aria-label="Type">' + types.map((t, i) => '<button type="button" data-do="type" aria-pressed="' + (i === 0) + '">' + t + '</button>').join('') + '</div></div>' +
    f('Page address', inp('data-f="u" type="url" placeholder="https://linkedin.com/pulse/your-article"', url || '')),
   actions: D.closeBtn('Cancel') + D.btn('Create signal page', 'primary', 'data-do="ok"' + (url ? '' : ' disabled')),
   onOpen: el => { const dz = el.closest('.dz'), u = el.querySelector('[data-f="u"]'), ok = dz.querySelector('[data-do="ok"]'); u.addEventListener('input', () => { ok.disabled = !u.value.trim(); });
    wire(dz, { type: b => el.querySelectorAll('[data-do="type"]').forEach(x => x.setAttribute('aria-pressed', String(x === b))), ok: () => { D.close(); D.toast('Signal page created'); } }); }
  });
 }
 function addNode(kind) {
  const press = kind === 'press';
  const opts = press ? ['Forbes', 'TechCrunch', 'Entrepreneur', 'Inc.', 'Fast Company', 'Wired', 'Bloomberg', 'Reuters', 'BBC', 'CNN', 'Business Insider', 'HuffPost', 'Medium', 'Substack', 'LinkedIn', 'Twitter/X', 'YouTube', 'Podcast', 'Blog', 'News Site', 'Other']
   : ['LinkedIn', 'Medium', 'Substack', 'Reddit', 'Quora', 'Twitter/X', 'YouTube', 'TikTok', 'Apple Podcasts', 'Spotify', 'Crunchbase', 'ProductHunt', 'Clutch', 'G2', 'Forbes', 'Tech Crunch', 'Other'];
  D.open({
   title: press ? 'Add a press mention' : 'Add a profile link',
   desc: press ? 'An article or post by someone else that mentions you. Prezlo checks it is live and indexable.' : 'A page you published elsewhere that identifies you. Prezlo checks it is live.', size: 'md',
   body: f('Page address', inp('data-f="u" type="url" placeholder="' + (press ? 'https://forbes.com/article-about-you' : 'https://linkedin.com/posts/your-post') + '"')) + f(press ? 'Published on' : 'Platform', sel(opts)),
   actions: D.closeBtn('Cancel') + D.btn(press ? 'Add mention' : 'Add link', 'primary', 'data-do="ok" disabled'),
   onOpen: el => { const dz = el.closest('.dz'), u = el.querySelector('[data-f="u"]'), ok = dz.querySelector('[data-do="ok"]'); u.addEventListener('input', () => { ok.disabled = !u.value.trim(); });
    wire(dz, { ok: () => { D.close(); D.toast(press ? 'Mention added. Prezlo is checking it.' : 'Link added. Prezlo is checking it is live.'); } }); }
  });
 }
 A['Add a signal'] = () => addSignal();
 A['Add a mention'] = () => addNode('press');
 cap(ka('Add a link'), () => R() === '/app/p/distribution', () => addNode('link'));
 cap(ka('Create signal page'), () => R() === '/app/p/distribution', b => { const tr = b.closest('tr'); const a = tr && txt(cells(tr)[2]); addSignal(a ? 'https://' + a : ''); });

 function pressBrief() {
  D.open({
   eyebrow: 'Press placement', title: 'Every business has a story.', desc: 'Tell us yours. Our team will review your brief and explore suitable press opportunities.', size: 'md',
   body: '<div class="dz-row">' + f('Full name', inp('data-f="n" placeholder="Jane Doe"', 'Amira Mansour')) + f('Phone', inp('data-f="p" type="tel" placeholder="+1 555 000 0000"')) + '</div>' +
    f('Email', inp('data-f="e" type="email" placeholder="jane@company.com"', 'amira@northstar.studio')) +
    f('Company / profile name', inp('data-f="c" placeholder="' + NAME + '"')) +
    f('What would you like featured?', ta('data-f="s" placeholder="A brief on the story angle, achievement, or announcement you want covered…"', '', 4)),
   actions: D.closeBtn('Cancel') + D.btn('Submit request →', 'primary', 'data-do="ok" disabled'),
   onOpen: el => {
    const dz = el.closest('.dz'), req = ['n', 'p', 'e', 's'].map(k => el.querySelector('[data-f="' + k + '"]')), ok = dz.querySelector('[data-do="ok"]');
    const check = () => { ok.disabled = req.some(x => !x.value.trim()); }; req.forEach(x => x.addEventListener('input', check));
    wire(dz, { ok: () => { D.close(); D.toast('Request received. Our team will review your brief.'); } });
   }
  });
 }
 A['Explore PR →'] = pressBrief; A['Explore PR'] = pressBrief;

 /* ================= Not enough credits ================= */
 const COSTS = [['AI questions (engine-specific price quote)', '1 to 4'], ['Find competitors', 20], ['Analyze one competitor', 5], ['AI Playbook / AI probe', 5], ['AI Market Intelligence Scan', 10]];
 function notEnoughCredits(need, have) {
  need = need || 40; have = have == null ? 12 : have;
  D.open({
   title: 'Not enough credits', desc: 'You need ' + need + ' credits but only have ' + have + ' remaining.', size: 'sm',
   body: soft('', '<p class="do-muted">Your subscription covers all automated work at no extra cost. Credits are only for on-demand actions you choose to run.</p><div class="do-pack"><div><strong>200 Credits</strong><small>One-time purchase, added instantly</small></div><span class="do-price">$10</span></div>') +
    '<div><p class="do-meta">Credits are only used when you run AI checks. Everything else is free.</p><dl class="do-costs">' + COSTS.map(c => '<div><dt>' + c[0] + '</dt><dd>' + c[1] + '</dd></div>').join('') + '</dl></div>',
   actions: D.closeBtn('Cancel') + D.btn('Buy Credits, $10', 'primary', 'data-do="buy"'),
   onOpen: el => wire(el.closest('.dz'), { buy: () => { D.close(); D.toast('200 credits added. This preview charges nothing.'); } })
  });
 }
 window.openNotEnoughCredits = notEnoughCredits;
 A['Not enough credits'] = () => notEnoughCredits();

 /* ================= Profile brand settings and the cover designer ================= */
 const FORMATS = { landscape: [1200, 630, 'Landscape · 1.91:1'], square: [1080, 1080, 'Square · 1:1'], portrait: [1080, 1350, 'Portrait · 4:5'] };
 const PLATFORM_FORMAT = { linkedin: 'landscape', medium: 'landscape', devto: 'landscape', x: 'landscape', instagram: 'square', facebook: 'landscape', threads: 'portrait' };
 const TEMPLATES = [
  ['editorial', 'Editorial', 'Quiet paper, strong typography and a fine accent.'], ['statement', 'Statement', 'A confident headline on the brand colour.'],
  ['highlight', 'Highlight', 'A carefully fitted highlight behind each line.'], ['night', 'After hours', 'Near-black canvas with a restrained colour glow.'],
  ['split', 'Split', 'Two fields of colour, balanced around the headline.'], ['frame', 'The frame', 'An inset border and generous breathing room.'],
  ['margin', 'Margin note', 'A small editorial marker beside oversized type.'], ['gradient', 'Soft focus', 'A subtle gradient built from the brand palette.'],
  ['fold', 'Fold', 'A crisp corner fold with a tonal backdrop.'], ['window', 'Window', 'A light inset panel on a rich colour field.'],
  ['ribbon', 'Ribbon', 'A narrow colour ribbon anchors a clean composition.'], ['underline', 'Underline', 'Large type with one decisive underline.'],
  ['columns', 'Column', 'An asymmetrical editorial column and slim rule.'], ['horizon', 'Horizon', 'A low block of colour grounds a bright canvas.'],
  ['orbit', 'Orbit', 'Fine circular lines sit quietly beyond the type.'], ['ledger', 'Field notes', 'A soft ruled background with precise alignment.'],
  ['contrast', 'Contrast', 'A dark headline field above a bright identity strip.'], ['poster', 'Poster', 'A slightly offset panel with a strong editorial feel.'],
  ['capsule', 'Capsule', 'A compact topic label above an open headline.'], ['corner', 'Corner study', 'Small geometric corners frame an uncluttered message.'],
  ['monument', 'Ascent', 'Sculptural stone steps and a photographed arch.', 'ascent'], ['paper-story', 'Paper story', 'A photographic magazine cutout with an editorial headline.', 'paper'],
  ['organic', 'Thoughtful growth', 'A living seedling on sculptural stone, against your brand colour.', 'growth'], ['spotlight', 'Studio spotlight', 'A bold editorial crop and photographic subject.', 'spot'],
  ['market-view', 'Market perspective', 'A sculptural bull and glass market symbols for trading topics.', 'trading'], ['technology', 'Technology studio', 'A photographic microchip on a precise, dark studio canvas.', 'technology'],
  ['healthcare', 'Care perspective', 'A stethoscope and ceramic heart on a calm clinical composition.', 'healthcare'], ['property', 'Property journal', 'A sculptural house and key with an architectural type treatment.', 'property'],
  ['review-card', 'Review card', 'A customer\'s actual words, clearly attributed.', '', 1], ['review-note', 'Review note', 'An editorial review excerpt with a source and reviewer.', '', 1],
  ['review-spotlight', 'Review spotlight', 'A bold, attributed review on your brand colour.', '', 1]
 ];
 const isReview = id => TEMPLATES.some(t => t[0] === id && t[4]);
 const tplOf = id => TEMPLATES.find(t => t[0] === id) || TEMPLATES[0];
 // Small drawn subjects for the image-led layouts (viewBox 0 0 100 100). Brand colour comes in as --c.
 const ART = {
  ascent: '<rect x="8" y="78" width="84" height="14" fill="#d9d3c7"/><rect x="20" y="66" width="64" height="12" fill="#e4dfd4"/><rect x="32" y="54" width="40" height="12" fill="#eeeae1"/><path d="M38 54V30a14 14 0 0 1 28 0v24" fill="none" stroke="#cfc7b8" stroke-width="7"/><circle cx="76" cy="20" r="7" fill="var(--c)" opacity=".85"/>',
  paper: '<rect x="14" y="10" width="72" height="84" rx="2" fill="#fbfaf6" transform="rotate(-4 50 52)"/><circle cx="50" cy="40" r="14" fill="#c9c1b3"/><path d="M24 90c2-20 14-30 26-30s24 10 26 30z" fill="var(--c)"/>',
  growth: '<ellipse cx="50" cy="84" rx="34" ry="9" fill="#d6d0c4"/><rect x="26" y="70" width="48" height="14" rx="7" fill="#e3ddd1"/><path d="M50 70V40" stroke="#3f7a4f" stroke-width="3"/><path d="M50 50c-14-2-20-12-18-20 10 0 18 8 18 20z" fill="#5c9a68"/><path d="M50 44c12-2 18-10 16-18-9 0-16 7-16 18z" fill="#79b383"/>',
  spot: '<circle cx="54" cy="46" r="40" fill="#fff" opacity=".22"/><circle cx="54" cy="38" r="13" fill="#20251f"/><path d="M28 96c2-24 14-36 26-36s24 12 26 36z" fill="#20251f"/>',
  trading: '<path d="M10 80 32 62 48 70 70 40 90 28" fill="none" stroke="var(--c)" stroke-width="3"/><g fill="#cfd8d2"><rect x="18" y="56" width="6" height="22"/><rect x="34" y="48" width="6" height="20"/><rect x="50" y="52" width="6" height="16"/><rect x="66" y="30" width="6" height="26"/><rect x="82" y="20" width="6" height="22"/></g>',
  technology: '<rect x="28" y="28" width="44" height="44" rx="5" fill="#2a312c" stroke="var(--c)" stroke-width="2"/><rect x="40" y="40" width="20" height="20" rx="2" fill="var(--c)" opacity=".8"/><g stroke="#8c968f" stroke-width="2">' + [34, 44, 56, 66].map(v => '<path d="M' + v + ' 18v10M' + v + ' 72v10M18 ' + v + 'h10M72 ' + v + 'h10"/>').join('') + '</g>',
  healthcare: '<path d="M50 80C26 64 18 50 22 38c4-12 20-14 28-2 8-12 24-10 28 2 4 12-4 26-28 42z" fill="#f2e6e1" stroke="var(--c)" stroke-width="2"/><path d="M30 14v18a14 14 0 0 0 28 0V14" fill="none" stroke="#7b8580" stroke-width="3"/><circle cx="72" cy="56" r="6" fill="none" stroke="#7b8580" stroke-width="3"/><path d="M44 46c0 18 28 22 28 10" fill="none" stroke="#7b8580" stroke-width="3"/>',
  property: '<path d="M22 52 50 28l28 24v36H22z" fill="#efebe3" stroke="#c9c1b3" stroke-width="2"/><rect x="42" y="62" width="16" height="26" fill="var(--c)"/><circle cx="76" cy="80" r="7" fill="none" stroke="#b49a5a" stroke-width="3"/><path d="M69 80H52" stroke="#b49a5a" stroke-width="3"/>'
 };
 const BRAND_KEY = 'do-brand-v1';
 let brand = { enabled: true, color: '#145E73', displayName: '', subtitle: 'Brand strategy studio in Dubai', showPhoto: true, logoUrl: '', social: ['linkedin.com/company/northstar-studio', 'northstar.studio'], showPrezlo: true, designStyle: 'mixed', template: 'auto', subject: '', subjectAlt: '' };
 try { const s = JSON.parse(localStorage.getItem(BRAND_KEY) || 'null'); if (s) brand = Object.assign(brand, s, { subject: '' }); } catch (e) {}
 const saveBrand = () => { try { const c = Object.assign({}, brand); delete c.subject; if (/^blob:/.test(c.logoUrl)) c.logoUrl = ''; localStorage.setItem(BRAND_KEY, JSON.stringify(c)); } catch (e) {} };
 const initials = n => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
 const autoTpl = (style, seed) => { const type = TEMPLATES.filter(t => !t[3] && !t[4]), art = TEMPLATES.filter(t => t[3]); const pool = style === 'type' ? type : style === 'image' ? art : type.concat(art); return pool[(seed || 0) % pool.length][0]; };
 /* One cover, drawn with CSS. Sizes inside use container units, so the same markup works as a thumbnail and as the preview. */
 function cover(id, o) {
  const t = tplOf(id), art = t[3], name = o.name || NAME;
  const photo = art && o.subject ? '<img src="' + o.subject + '" alt="">' : art ? '<svg viewBox="0 0 100 100" aria-hidden="true">' + ART[art] + '</svg>' : '';
  const ident = '<div class="do-cv-id">' + (o.showPhoto ? '<span class="do-cv-logo">' + (o.logo ? '<img src="' + esc(o.logo) + '" alt="">' : initials(name)) + '</span>' : '') + '<span><b>' + esc(name) + '</b>' + (o.subtitle ? '<i>' + esc(o.subtitle) + '</i>' : '') + '</span></div>';
  const main = t[4] ? '<div class="do-cv-txt"><span class="do-cv-q">“</span><p class="do-cv-quote">' + esc(o.quote || 'Clear process, a sharp shortlist and a name our team agreed on in one meeting.') + '</p><span class="do-cv-by">' + esc(o.author || 'Omar Saeed') + (o.rating ? ' · ' + '★'.repeat(o.rating) : '') + '</span></div>'
   : '<div class="do-cv-txt">' + (id === 'capsule' || id === 'margin' ? '<span class="do-cv-tag">Brand strategy</span>' : '') + '<h4><span>' + esc(o.headline) + '</span></h4></div>';
  return '<div class="do-cv do-t-' + t[0] + (art ? ' do-art' : '') + '" style="--c:' + esc(o.color) + ';aspect-ratio:' + FORMATS[o.format][0] + '/' + FORMATS[o.format][1] + '">' +
   (art ? '<div class="do-cv-art">' + photo + '</div>' : '<i class="do-cv-deco" aria-hidden="true"></i>') + main + ident + (o.showPrezlo ? '<span class="do-cv-credit">prezlo.io</span>' : '') + '</div>';
 }
 const SAMPLE_REVIEW = () => ({ quote: 'Clear process, a sharp shortlist and a name our team agreed on in one meeting.', author: 'Omar Saeed', rating: 5 });
 /* mode 'brand' edits the profile's brand; mode 'post' overrides one post (post = {title, platform}). */
 function designer(mode, post) {
  const isPost = mode === 'post';
  const choice = { enabled: true, template: 'auto', format: 'auto', headline: '', color: null, showPrezlo: null, own: '', alt: '', review: null, reviewSrc: 'verified', useSubject: true };
  const platform = (post && post.platform) || 'linkedin';
  let previewFormat = 'auto';
  const fmt = () => { const v = isPost ? choice.format : previewFormat; return v === 'auto' ? (PLATFORM_FORMAT[platform] || 'landscape') : v; };
  const cur = () => (isPost ? choice.template : brand.template);
  const opts = () => {
   const r = isPost && choice.review ? choice.review : {};
   return { color: isPost && choice.color ? choice.color : brand.color, headline: isPost ? (choice.headline || post.title) : 'What a brand workshop should cover before a rebrand',
    name: brand.displayName || NAME, subtitle: brand.subtitle, showPhoto: brand.showPhoto, logo: brand.logoUrl, format: fmt(), showPrezlo: isPost && choice.showPrezlo != null ? choice.showPrezlo : brand.showPrezlo,
    subject: isPost && !choice.useSubject ? '' : brand.subject, quote: r.quote, author: r.author, rating: r.rating };
  };
  const fmtOpts = [['auto', 'Automatic for ' + platform]].concat(Object.keys(FORMATS).map(k => [k, FORMATS[k][2]]));
  const head = '<div class="do-ds-head"><h3>' + (isPost ? 'Your post cover' : 'Your visual identity') + '</h3>' + (isPost ? '' : '<label class="do-check"><input type="checkbox" data-b="enabled"' + (brand.enabled ? ' checked' : '') + '>Enable branded covers</label>') + '</div>';
  const credit = isPost ? '<label class="do-check"><input type="checkbox" data-c="showPrezlo"' + (brand.showPrezlo ? ' checked' : '') + '>Show the small prezlo.io credit on this cover</label>'
   : '<label class="do-check"><input type="checkbox" data-b="showPrezlo"' + (brand.showPrezlo ? ' checked' : '') + '><span>Show the small prezlo.io credit on my covers<small>On or off for every post. A single post can still override it.</small></span></label>';
  const ownImg = isPost ? '<section class="do-ds-block"><h4>Use your own image</h4><p class="do-meta">Upload a photo for this article (PNG, JPEG or WebP, up to 6 MB). It is used as it is, in place of a designed cover. Describe it below so search engines and screen readers know what it shows.</p>' +
   '<div class="do-row-actions"><label class="dz-btn do-file"><span data-own-label>Upload image</span><input type="file" accept="image/png,image/jpeg,image/webp" data-do-file="own"></label>' + D.btn('Use a designed cover instead', 'quiet', 'data-do="noown" hidden') + '</div></section>' : '';
  const colour = '<div class="dz-row"><div class="dz-field">' + (isPost ? '<label class="do-check"><input type="checkbox" data-c="useBrandColor" checked>Use profile brand colour</label>' : '') +
   '<span>' + (isPost ? 'Colour for this post' : 'Profile brand colour') + '</span><span class="do-colour"><input type="color" aria-label="' + (isPost ? 'Post colour' : 'Profile brand colour') + '" data-' + (isPost ? 'c' : 'b') + '="color" value="' + brand.color + '"' + (isPost ? ' disabled' : '') + '><b data-hex>' + brand.color.toUpperCase() + '</b></span></div>' +
   f(isPost ? 'Image format' : 'Preview size', sel(fmtOpts, 'data-fmt', 'auto')) + '</div>';
  const identity = isPost ? '' : '<details class="do-fold"><summary>Name, photo, logo and social links</summary><div class="do-fold-body">' +
   f('Display name', inp('data-b="displayName" maxlength="100" placeholder="Use your Prezlo profile name"', brand.displayName)) +
   f('Short identity line (optional)', inp('data-b="subtitle" maxlength="90"', brand.subtitle)) +
   '<label class="do-check"><input type="checkbox" data-b="showPhoto"' + (brand.showPhoto ? ' checked' : '') + '>Use my profile photo or brand logo</label><p class="do-meta">If no image is available, only your name appears. No empty portrait or placeholder.</p>' +
   f('Logo image URL (optional)', inp('data-b="logoUrl" type="url" maxlength="2000" placeholder="https://… otherwise use your profile image"', /^blob:/.test(brand.logoUrl) ? '' : brand.logoUrl)) +
   '<div class="do-row-actions"><label class="dz-btn do-file">Upload a logo<input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" data-do-file="logo"></label><small class="do-meta">Shown from this browser only. Nothing is uploaded.</small></div>' +
   [0, 1].map(i => f('Social link or handle ' + (i + 1) + ' (optional)', inp('data-social="' + i + '" maxlength="60" placeholder="' + (i ? 'yourbrand.com' : 'linkedin.com/in/yourname') + '"', brand.social[i] || ''))).join('') + '</div></details>';
  const subject = isPost ? (brand.subject ? '<label class="do-check"><input type="checkbox" data-c="useSubject" checked>Use the profile’s uploaded cover photo in image-led layouts</label>' : '') :
   '<section class="do-ds-block"><h4>Your photo as the cover subject</h4><p class="do-meta">Upload a photo or a cutout with its background already removed. Automatic covers will use it in place of the illustration on this profile’s posts.</p>' +
   '<div class="do-row-actions"><label class="dz-btn do-file">Upload cover photo<input type="file" accept="image/png,image/jpeg,image/webp" data-do-file="subject"></label></div><div data-subject></div></section>';
  const postFields = isPost ? f('Cover headline', inp('data-c="headline" maxlength="240" placeholder="' + esc(post.title) + '"'), 'Changing this only changes the image headline.') +
   f('Image description (alt text)', ta('data-c="alt" maxlength="1200" placeholder="Automatically describes the subject, image and headline. Add your own accurate description if needed."', '', 3)) +
   '<section class="do-ds-block" data-review hidden><h4>Customer review</h4>' + f('Review source', sel([['verified', 'Verified review from Omar Saeed'], ['provided', 'A review supplied to me']], 'data-c="reviewSrc"', 'verified')) +
   '<div data-review-fields hidden>' + f('Exact review quote', ta('data-r="quote" maxlength="500"', '', 3)) + f('Reviewer name', inp('data-r="author" maxlength="100"')) + f('Review source URL (optional)', inp('data-r="sourceUrl" type="url"')) +
   f('Rating (only if provided)', sel([['', 'No rating supplied'], ['1', '1 out of 5'], ['2', '2 out of 5'], ['3', '3 out of 5'], ['4', '4 out of 5'], ['5', '5 out of 5']], 'data-r="rating"', '')) + '</div>' +
   '<p class="do-meta">Use the customer’s actual words and attribution. Automatic review covers use confirmed profile reviews.</p>' + D.btn('Remove review', 'quiet', 'data-do="noreview"') + '</section>' : '';
  const styleSel = isPost ? '' : f('Automatic design selection', sel([['mixed', 'Mix typography and image concepts'], ['type', 'Typography layouts'], ['image', 'Image-led concepts']], 'data-b="designStyle"', brand.designStyle), 'Used when Automatic rotation is selected. Size is chosen for each publishing platform.');
  const layout = '<div class="do-ds-layout"><h4>Choose a layout</h4><button type="button" class="do-auto" data-do="auto" aria-pressed="' + (cur() === 'auto') + '">' + (isPost ? 'Use profile default' : 'Automatic rotation') + '</button></div>' +
   (isPost ? '' : '<p class="do-meta">Select a layout and save to make it this profile’s default. Automatic rotation lets Prezlo choose. Review layouts are available when editing a post with an attributed review.</p>') +
   '<div class="do-tpls" role="group" aria-label="Cover templates" data-tpls></div>';
  const inherit = '<p class="do-meta">' + (isPost ? 'This post inherits your profile brand settings. Overrides here apply only to this post.' : 'These settings apply to every future post for this profile. Prezlo uses your selected template and chooses the platform size automatically.') + '</p>';
  const disabledNote = isPost && !brand.enabled ? '<p class="do-note-line">Covers are disabled in this profile’s brand settings. Enable them there to include a cover.</p>' : '';
  const include = isPost ? '<label class="do-check"><input type="checkbox" data-c="enabled" checked>Include a cover on this post</label>' : '';
  const body = '<div class="do-ds">' +
   '<div class="do-ds-preview"><div class="do-ds-canvas" data-preview></div><p class="do-meta" data-pmeta></p><p class="do-meta do-alt" data-palt></p></div>' +
   '<div class="do-ds-controls">' + head + credit + disabledNote + include + ownImg + '<div class="do-ds-stack" data-designed>' + inherit + postFields + colour + identity + subject + styleSel + layout + '</div>' + (isPost ? '<div data-own-alt hidden>' + f('Image description (alt text)', ta('data-c="ownAlt" maxlength="1200" placeholder="For example: Wrapped delivery van parked outside a Dubai warehouse"', '', 3)) + '</div>' : '') + '</div></div>';
  return {
   body,
   bind(el) {
    const $ = s => el.querySelector(s), preview = $('[data-preview]'), tpls = $('[data-tpls]'), dz = el.closest('.dz');
    const effective = () => { const c = cur(); return c === 'auto' ? (isPost && brand.template !== 'auto' ? brand.template : autoTpl(brand.designStyle, (post && post.title.length) || 3)) : c; };
    let lastThumbKey = '';
    const paint = () => {
     const o = opts(), id = effective();
     if (isPost && choice.own) preview.innerHTML = '<div class="do-cv do-own" style="aspect-ratio:' + FORMATS[o.format][0] + '/' + FORMATS[o.format][1] + '"><img src="' + choice.own + '" alt="' + esc(choice.alt || 'Your image') + '"></div>';
     else preview.innerHTML = cover(id, o);
     preview.classList.toggle('do-off', isPost ? !choice.enabled : !brand.enabled);
     $('[data-pmeta]').textContent = FORMATS[o.format][2] + ' · One cover image' + (cur() === 'auto' && !(isPost && choice.own) ? ' · ' + (isPost ? 'Profile default' : 'Automatic rotation') + ': ' + tplOf(id)[1] : '');
     const altLine = isPost && choice.own ? (choice.alt || '') : (isPost && choice.alt) ? choice.alt : (tplOf(id)[3] && o.subject ? (brand.subjectAlt || 'Uploaded cover photo') + '. ' : '') + 'Cover image with the headline “' + o.headline + '”.';
     $('[data-palt]').textContent = altLine ? 'Alt text: ' + altLine : '';
     const key = JSON.stringify([o.color, o.format, o.name, o.subtitle, o.showPhoto, o.logo, o.showPrezlo, o.subject, o.headline, o.quote, o.author, o.rating]);
     if (key !== lastThumbKey) { lastThumbKey = key; tpls.innerHTML = TEMPLATES.filter(t => isPost || !t[4]).map(t => '<button type="button" class="do-tpl" data-do="tpl" data-id="' + t[0] + '" title="' + esc(t[2]) + '" aria-label="' + esc(t[1]) + '">' + cover(t[0], Object.assign({}, o, { showPrezlo: false })) + '<span>' + t[1] + '</span></button>').join(''); }
     tpls.querySelectorAll('.do-tpl').forEach(b => b.setAttribute('aria-pressed', String(cur() === b.dataset.id)));
     const aut = $('[data-do="auto"]'); if (aut) aut.setAttribute('aria-pressed', String(cur() === 'auto'));
     if (isPost) { const rv = $('[data-review]'); rv.hidden = !(isReview(choice.template) || !!choice.review); $('[data-review-fields]').hidden = choice.reviewSrc !== 'provided'; }
     const save = dz.querySelector('[data-do="save"]'); if (save && isPost) save.disabled = !!choice.own && (choice.alt || '').trim().length < 3;
    };
    let t; const later = () => { clearTimeout(t); t = setTimeout(paint, 60); };
    el.addEventListener('input', e => {
     const x = e.target;
     if (x.dataset.b) { const k = x.dataset.b; brand[k] = x.type === 'checkbox' ? x.checked : x.value; if (k === 'color') $('[data-hex]').textContent = x.value.toUpperCase(); }
     else if (x.dataset.social) brand.social[+x.dataset.social] = x.value;
     else if (x.dataset.fmt !== undefined) { if (isPost) choice.format = x.value; else previewFormat = x.value; }
     else if (x.dataset.c) {
      const k = x.dataset.c;
      if (k === 'useBrandColor') { const c = $('input[type=color]'); c.disabled = x.checked; choice.color = x.checked ? null : c.value; }
      else if (k === 'color') { choice.color = x.value; $('[data-hex]').textContent = x.value.toUpperCase(); }
      else if (k === 'ownAlt' || k === 'alt') choice.alt = x.value;
      else if (k === 'reviewSrc') { choice.reviewSrc = x.value; choice.review = x.value === 'verified' ? SAMPLE_REVIEW() : { quote: '', author: '' }; }
      else choice[k] = x.type === 'checkbox' ? x.checked : x.value;
     } else if (x.dataset.r && choice.review) { choice.review[x.dataset.r] = x.dataset.r === 'rating' ? (+x.value || 0) : x.value; }
     else if (x.hasAttribute('data-subject-alt')) brand.subjectAlt = x.value;
     later();
    });
    el.addEventListener('change', e => {
     const x = e.target; if (!x.dataset.doFile || !x.files || !x.files[0]) return;
     const file = x.files[0]; if (file.size > 6 * 1024 * 1024) { D.toast('Choose an image up to 6 MB'); x.value = ''; return; }
     const url = URL.createObjectURL(file);
     if (x.dataset.doFile === 'logo') { brand.logoUrl = url; const l = $('[data-b="logoUrl"]'); if (l) l.value = ''; brand.showPhoto = true; }
     if (x.dataset.doFile === 'subject') { brand.subject = url; brand.designStyle = 'image'; brand.template = 'auto'; const ds = $('[data-b="designStyle"]'); if (ds) ds.value = 'image'; renderSubject(); }
     if (x.dataset.doFile === 'own') { choice.own = url; choice.enabled = true; $('[data-designed]').hidden = true; $('[data-own-alt]').hidden = false; $('[data-do="noown"]').hidden = false; $('[data-own-label]').textContent = 'Replace image'; }
     x.value = ''; paint();
    });
    const renderSubject = () => { const s = $('[data-subject]'); if (!s) return; s.innerHTML = brand.subject ? '<div class="do-subject"><img src="' + brand.subject + '" alt="' + esc(brand.subjectAlt || 'Uploaded cover photo') + '"><div>' + f('Describe your cover photo', '<input maxlength="300" data-subject-alt placeholder="For example: Portrait of Amira Mansour" value="' + esc(brand.subjectAlt) + '">') + D.btn('Remove cover photo', 'quiet', 'data-do="nosubject"') + '</div></div>' : ''; };
    renderSubject();
    wire(el, {
     tpl: b => { const id = b.dataset.id; if (isPost) { choice.template = id; if (isReview(id) && !choice.review) { choice.review = SAMPLE_REVIEW(); choice.reviewSrc = 'verified'; } if (!isReview(id)) choice.review = null; } else brand.template = id; paint(); },
     auto: () => { if (isPost) choice.template = 'auto'; else brand.template = 'auto'; paint(); },
     nosubject: () => { brand.subject = ''; brand.subjectAlt = ''; renderSubject(); paint(); },
     noown: () => { choice.own = ''; choice.alt = ''; $('[data-designed]').hidden = false; $('[data-own-alt]').hidden = true; $('[data-do="noown"]').hidden = true; $('[data-own-label]').textContent = 'Upload image'; paint(); },
     noreview: () => { choice.review = null; choice.template = 'auto'; paint(); }
    });
    paint();
   }
  };
 }
 function openBrandSettings(opts) {
  opts = opts || {};
  const ds = designer('brand');
  D.open({
   title: 'Profile brand settings', size: 'xl',
   desc: opts.fromPlan ? 'One visual identity for your posts. Preview typography and image concepts in landscape, portrait and square.' : 'Universal cover settings for this profile. Individual posts inherit these unless you override them.',
   body: ds.body, actions: D.closeBtn('Cancel') + D.btn('Save brand style', 'primary', 'data-do="save"'),
   onOpen: el => { ds.bind(el); el.closest('.dz').querySelector('[data-do="save"]').addEventListener('click', () => { saveBrand(); D.close(); D.toast('Brand style saved. Future posts inherit your selected template and settings.'); }); }
  });
 }
 function openPostCover(post) {
  const ds = designer('post', post);
  D.open({
   title: 'Design cover', desc: esc(post.title) + ' · ' + esc(post.destination || 'LinkedIn'), size: 'xl',
   body: ds.body, actions: D.closeBtn('Cancel') + D.btn('Save cover', 'primary', 'data-do="save"'),
   onOpen: el => { ds.bind(el); el.closest('.dz').querySelector('[data-do="save"]').addEventListener('click', () => { D.close(); D.toast('Post cover saved. Your profile brand settings stay separate.'); }); }
  });
 }
 window.openBrandSettings = openBrandSettings;
 window.openPostCover = openPostCover;
 A['Brand settings'] = () => openBrandSettings({ fromPlan: R() === '/app' });
 A['Edit profile brand settings'] = () => openBrandSettings();
 A['Profile brand settings'] = () => openBrandSettings();

 /* ================= Publishing destinations ================= */
 const HUB = {
  'Google Business Profile': { official: 1, fields: [['Google OAuth client ID'], ['Google OAuth client secret', 1], ['Google offline refresh token', 1]], url: 'https://developers.google.com/my-business/content/prereqs', steps: ['Use a Google Cloud project approved for Business Profile API access. Enable the Google My Business, Account Management and Business Information APIs.', 'Create OAuth credentials in that project and authorize the Google account that manages your business with the business.manage permission and offline access.', 'Copy your OAuth client ID, client secret and refresh token from that authorization. These are connection details, not your Google password. Your website editor can help with this developer setup.', 'Paste those details here. Prezlo checks Google access and lists the business locations you manage.'], note: 'Google requires an approved Business Profile API project and permission to manage the selected location. A Google sign-in for Prezlo alone does not provide publishing access. Posts can stay processing or be rejected by Google.', targets: [['Northstar Studio, Dubai', 'Business Bay, Dubai'], ['Northstar Studio, Abu Dhabi', 'Al Reem Island, Abu Dhabi']] },
  'Facebook Page': { official: 1, fields: [['Page ID', 0, '1234567890'], ['Page access token', 1]], url: 'https://developers.facebook.com/apps/creation/', steps: ['Log in to Meta for Developers with the Facebook account that manages your Page, and create an app (choose Business, or Other if asked).', 'Add the Pages API and give the app permission to manage and publish posts to your Page.', 'In the Graph API Explorer pick your app and your Page, and generate a Page access token. Use the option that keeps it from expiring.', 'Copy your Page ID (on your Page open About, then Page transparency) and the token, and paste both here.'], note: 'You create the app and token yourself, so posts come from your own app and your own Page.' },
  'Threads': { official: 1, fields: [['Threads access token', 1]], url: 'https://developers.facebook.com/apps/creation/', steps: ['Log in to Meta for Developers and create an app with the Threads use case.', 'Under Roles add your own Threads account as a Threads tester, then accept the invitation in the Threads app (Settings, Account, Website permissions).', 'Generate a user access token with the threads_basic and threads_content_publish permissions, and exchange it for a long-lived token.', 'Paste the long-lived token here. It lasts about 60 days, then needs renewing.'], note: 'You create the app and token yourself. Threads tokens last about 60 days and then need renewing.' },
  'Reddit': { official: 1, fields: [['App ID'], ['App secret', 1], ['Reddit username'], ['Reddit password', 1]], url: 'https://www.reddit.com/register', steps: ['Log in to the Reddit account that represents your business.', 'Open reddit.com/prefs/apps, press Create another app, choose script, and set the redirect address to http://localhost.', 'Copy the app ID (under the app name) and the secret.', 'Paste the ID, secret, your Reddit username and password here. If you use two-step login, enter the password, a colon, then the current code.'], note: 'Posts go on your own Reddit profile. Reddit limits automated posting, so Prezlo posts sparingly.' },
  'X (Twitter)': { official: 1, fields: [['API key'], ['API key secret', 1], ['Access token'], ['Access token secret', 1]], url: 'https://developer.x.com/en/portal/dashboard', steps: ['Log in at the X developer portal with the account you want to post from, and create a project and an app.', 'Open the app settings, set App permissions to Read and Write.', 'Open Keys and tokens. Generate the API key and secret, then the Access token and secret (they must say Read and Write).', 'Paste all four here. X charges your developer account for each post, and Prezlo never puts a link in an X post.'], note: 'Posts on X never contain a link: keep your link in your X bio. X charges your own developer account for each post.' },
  'dev.to': { fields: [['API key', 1]], url: 'https://dev.to/enter?state=new-user', steps: ['Create a free account on dev.to, or log in.', 'Open Settings, then Extensions.', 'Under DEV Community API Keys, type a name (for example Prezlo) and press Generate API Key.', 'Copy the key and paste it here.'], targets: [['northstar', 'dev.to/northstar'], ['Northstar Studio (organization)', 'dev.to/northstar-studio']] },
  'Hashnode': { fields: [['Personal access token', 1]], url: 'https://hashnode.com/onboard', steps: ['Create a free account on Hashnode and create your blog (it asks for a name and an address).', 'Open Account settings, then Developer.', 'Press Generate new token and copy it.', 'Paste the token here. If you have more than one blog, you choose which one each profile uses.'], note: 'Since 13 May 2026 Hashnode charges for API access. The blog must be on Hashnode\'s Pro plan (blog dashboard, Billing, Upgrade to Pro) before Prezlo can connect to it or publish there.', targets: [['Northstar notes', 'notes.northstar.studio'], ['Naming field guide', 'naming-guide.hashnode.dev']] },
  'Telegraph': { fields: [], url: 'https://telegra.ph', steps: ['You do not need an account.', 'Press Connect.', 'When a profile starts using Telegraph, Prezlo creates an author named for that profile and shows a link to claim it.', 'Open that link right away, it only works once for a few minutes.'], note: 'Telegraph has no canonical field, so each post says where it was first published.' },
  'Ghost': { fields: [['Site address', 0, 'https://yourblog.ghost.io'], ['Admin API key', 1, 'id:secret']], url: 'https://ghost.org/pricing/', steps: ['Create a Ghost site, or use the one you have.', 'In the Ghost admin open Settings, then Integrations.', 'Press Add custom integration and name it Prezlo.', 'Copy the Admin API key (it looks like a long id, a colon, then a long secret) and the API URL, and paste both here.'] },
  'HackMD': { fields: [['API token', 1]], url: 'https://hackmd.io/login', steps: ['Create a free account on HackMD, or log in.', 'Open Settings, then the API tab.', 'Press Create API token and copy it.', 'Paste it here.'], note: 'HackMD has no canonical field, so each post says where it was first published.' },
  'GitHub Gist': { fields: [['Personal access token', 1]], url: 'https://github.com/signup', steps: ['Create a free GitHub account, or log in.', 'Open Settings, then Developer settings, then Personal access tokens, then Tokens (classic).', 'Press Generate new token (classic), tick only the gist box and press Generate.', 'Copy the token and paste it here.'], note: 'Gists are public pages. Each one says where it was first published.' },
  'GitLab Snippets': { fields: [['Personal access token', 1], ['GitLab address', 0, 'gitlab.com', 1]], url: 'https://gitlab.com/users/sign_up', steps: ['Create a free GitLab account, or log in.', 'Open your profile picture, then Preferences, then Access tokens.', 'Add a token named Prezlo with the api permission and no expiry you cannot manage, then copy it.', 'Paste it here. If you use your own GitLab server, add its address.'] },
  'Medium': { fields: [['Integration token', 1]], url: 'https://medium.com/m/signin', steps: ['Medium no longer gives out new integration tokens, so this only works if you already have one.', 'If you do, find it under Settings, then Security and apps, then Integration tokens.', 'Paste it here.'], note: 'Medium has stopped issuing new tokens, so this only works for accounts that already have one.' },
  'Bluesky': { fields: [['Handle', 0, 'yourname.bsky.social'], ['App password', 1]], url: 'https://bsky.app', steps: ['Create a free Bluesky account, or log in.', 'Open Settings, then Privacy and security, then App passwords.', 'Press Add app password, name it Prezlo and copy it. Never paste your main password.', 'Type your handle (for example you.bsky.social) and paste the app password here.'] },
  'Mastodon': { fields: [['Server address', 0, 'https://mastodon.social'], ['Access token', 1]], url: 'https://joinmastodon.org/servers', steps: ['Pick a server and create a free account, or log in to yours.', 'Open Preferences, then Development.', 'Press New application, name it Prezlo, and tick only write:statuses.', 'Open the application and copy Your access token. Paste it here with the address of your server.'] },
  'WordPress': { fields: [['Site address', 0, 'https://yourblog.com'], ['WordPress username'], ['Application password', 1, 'xxxx xxxx xxxx xxxx xxxx xxxx']], url: 'https://wordpress.com/start', steps: ['Create a WordPress site (WordPress.com or your own), or use one you have that is not your main website.', 'Log in to its dashboard and open Users, then Profile.', 'Scroll to Application Passwords, type a name such as Prezlo and press Add New Application Password.', 'Copy the password it shows (with its spaces) and paste it here with the site address and your username.'], note: 'Use a WordPress site that is not your main website, for example a blog just for backlinks. Your main website is connected under Website.' },
  'Tumblr': { fields: [['Blog address', 0, 'yourblog.tumblr.com'], ['OAuth consumer key'], ['OAuth consumer secret', 1], ['OAuth token'], ['OAuth token secret', 1]], url: 'https://www.tumblr.com/register', steps: ['Create a free Tumblr account and a blog, or use yours.', 'Open tumblr.com/oauth/apps and press Register application.', 'Copy the OAuth Consumer Key and the Secret Key shown for the app.', 'Open api.tumblr.com/console, choose your app, press Authorize, then copy your OAuth token and token secret.', 'Paste your blog address and all four values here.'], note: 'You create the app and keys yourself. Each post says where it was first published.' },
  'Blogger': { fields: [['Blog address', 0, 'https://yourblog.blogspot.com'], ['Secret email address for posting', 1, 'yourname.secret@blogger.com']], url: 'https://www.blogger.com', steps: ['Create a free Blogger blog, or open the one you have.', 'Open Settings, then scroll to Email.', 'Under Posting using email, choose a secret word. Blogger shows your secret address (yourname.secretword@blogger.com).', 'Set the option to publish emails immediately, then paste the blog address and the secret address here.'], note: 'Blogger posts by email, so Prezlo cannot confirm the address of each post. Turn on Publish emails immediately in Blogger.' },
  'Notion': { fields: [['Integration secret', 1], ['Page to publish under', 0, 'https://www.notion.so/Your-page-1234...']], url: 'https://www.notion.so/signup', steps: ['Log in to Notion and create (or choose) one page where Prezlo should put your articles, for example one called Articles.', 'Open notion.so/my-integrations, press New integration, choose your workspace, and copy the Internal Integration Secret.', 'Open your page, press the three dots at the top right, then Connections, and add your new integration.', 'Paste the secret and the page address here. To make a published article public, open it in Notion and press Share, then Publish to web.'], note: 'Notion pages are private until you press Share, then Publish to web, on the page in Notion. Prezlo cannot turn that on for you.' }
 };
 const hubName = n => { n = (n || '').trim(); if (HUB[n]) return n; const k = Object.keys(HUB).find(k => n.endsWith(k) || n.indexOf(k) === 0); return k || n; };
 function connectForm(name, edit) {
  const p = HUB[name]; if (!p) { D.toast('Connect ' + name); return; }
  const fields = p.fields.map((x, i) => f(x[0] + (x[3] ? ' <span class="do-muted">(optional)</span>' : ''), '<input data-field="' + i + '" type="' + (x[1] ? 'password' : 'text') + '" autocomplete="off" spellcheck="false"' + (x[3] ? '' : ' data-req') + ' placeholder="' + esc(edit && x[1] ? 'Leave blank to keep the saved one' : (x[2] || '')) + '">')).join('');
  const official = !!p.official;
  D.open({
   title: (edit ? 'Edit ' : 'Connect ') + esc(name), desc: 'Check your account details and choose where publishing is enabled.', size: 'md',
   body: '<div><h3>Get your connection details</h3>' + steps(p.steps) + '<p><a class="do-link" href="' + p.url + '" target="_blank" rel="noopener noreferrer">Open ' + esc(name) + ' ↗</a></p>' + (p.note ? '<p class="do-meta">' + p.note + '</p>' : '') + '</div>' +
    note('Recommended for 1 profile only', 'Connect ' + esc(name) + ' to one profile only. If several profiles publish from the same ' + esc(name) + ' account, the platform can treat it as spam and suspend the account. Give each profile its own ' + esc(name) + ' account.') +
    fields +
    (edit ? '' : '<fieldset class="do-radios"><legend>Which profiles use this account?</legend><label><input type="radio" name="do-scope" value="one" checked><span>Only this profile (recommended)<small>Other profiles do not publish here. You can add one later from Publishing platforms.</small></span></label><label><input type="radio" name="do-scope" value="all"><span>All my profiles<small>Every profile on your account publishes to this one account. Not recommended for dev.to and similar platforms.</small></span></label></fieldset>') +
    (edit ? soft('Changing this connection', '<p>The new details are checked with ' + esc(name) + ' first. Nothing is deleted: the connection keeps its place, its profiles and its history. Leave a key blank to keep the one that is saved.</p>')
     : soft('What happens when you connect', '<p data-what>' + (official ? 'Automatic posting can use this account for your weekly content. This is publishing access, not just a public profile link.' : 'Prezlo can publish adapted articles and links to this account through your content plan and Share now actions.') + ' This will enable it for this profile.</p>')) +
    '<p class="do-meta">Prezlo checks the details with ' + esc(name) + ', then saves them encrypted on your account. They are only used to publish your articles, and you can remove them at any time.</p>',
   actions: D.closeBtn('Cancel') + D.btn(edit ? 'Save changes' : 'Connect and enable publishing', 'primary', 'data-do="ok"'),
   onOpen: el => {
    el.addEventListener('change', e => { if (e.target.name === 'do-scope') { const w = el.querySelector('[data-what]'); w.textContent = w.textContent.replace(/This will enable it for (all your profiles|this profile)\./, e.target.value === 'all' ? 'This will enable it for all your profiles.' : 'This will enable it for this profile.'); } });
    wire(el.closest('.dz'), { ok: b => {
     const missing = edit ? [] : [...el.querySelectorAll('[data-req]')].filter(x => !x.value.trim());
     if (missing.length) { missing[0].focus(); D.toast('Fill in ' + txt(missing[0].closest('label')).replace(/\s*\(optional\)/, '')); return; }
     b.disabled = true; b.textContent = 'Checking account...';
     setTimeout(() => { D.close(); D.toast(edit ? name + ' details saved' : name + ' connected for this profile'); if (!edit && p.targets && p.targets.length > 1) chooseDestination(name); }, 700);
    } });
   }
  });
 }
 function chooseDestination(name, profile) {
  const p = HUB[name] || {}; const t = p.targets || [[name, '']];
  const forProfile = !!profile;
  D.open({
   title: forProfile ? 'Choose this profile’s destination' : 'Choose a publishing destination',
   desc: forProfile ? 'Reuse the saved account connection. Only this profile’s destination changes.' : 'Select the blog or business location this profile should publish to.', size: 'sm',
   body: (forProfile ? '' : '<p><strong>Which destination should this profile publish to?</strong></p>') + '<div class="do-targets">' + t.map((x, i) => '<button type="button" class="do-target" data-do="pick" data-i="' + i + '"><strong>' + esc(x[0]) + '</strong>' + (x[1] ? '<small>' + esc(x[1]) + '</small>' : '') + '</button>').join('') + '</div>',
   onOpen: el => wire(el, { pick: b => { D.close(); D.toast((forProfile ? profile + ' now publishes to ' : 'Publishes to: ') + t[+b.dataset.i][0]); } })
  });
 }
 function manageChannel(name, cardText) {
  const p = HUB[name] || {}; const label = (cardText.match(/(@\w+|Northstar notes|Northstar Studio, Dubai|\bnorthstar\b)/) || [name])[0];
  const attention = /Needs attention/.test(cardText);
  D.open({
   side: true, title: 'Manage ' + esc(name), desc: attention ? 'The saved token was rejected, so planned articles cannot publish here.' : 'Publishing to this account is on for ' + NAME + '.',
   body: '<dl class="dz-kv"><div><dt>Publishes to</dt><dd>' + esc(label) + '</dd></div><div><dt>Status</dt><dd>' + (attention ? pill('Needs attention', 'warn') : pill('Connected', 'good')) + '</dd></div></dl>' +
    '<div class="do-row-actions">' + (p.targets ? link('Change destination', 'data-do="dest"') : '') + (p.fields && p.fields.length ? link('Edit details', 'data-do="edit"') : '') + link('Reconnect', 'data-do="re"') + link('Remove', 'data-do="rm"') + '</div>' +
    '<div class="do-track">' + f('Share an article', sel(['Brand workshop formats for growing teams in Dubai', 'Rebrand or refresh: how to tell which one you need'])) + D.btn('Post it now', '', 'data-do="post"' + (attention ? ' disabled' : '')) + '</div>' +
    '<details class="do-fold"><summary>Profiles using this account</summary><div class="do-fold-body do-profiles">' + [[NAME, true], ['Amira Mansour', false]].map(x => '<div><label class="do-check"><input type="checkbox"' + (x[1] ? ' checked' : '') + ' data-prof="' + x[0] + '">' + x[0] + '</label>' + (x[1] ? '<span class="do-meta">Publishes to: ' + esc(label) + '</span>' : '') + (x[1] && p.targets ? link('Change destination', 'data-do="pdest" data-p="' + x[0] + '"') : '') + '</div>').join('') + '</div></details>' +
    '<details class="do-fold"><summary>Publishing activity · 3</summary><ul class="do-list">' + [['How to brief a rebrand: what a brand strategy studio needs from you', '19/11/2026, 09:02 · Published'], ['Naming checklist for new service businesses', '12/11/2026, 09:01 · Published'], ['What a positioning statement should include', '05/11/2026, 09:00 · Published']].map(a => '<li><strong>' + a[0] + '</strong><small>' + a[1] + '</small></li>').join('') + '</ul></details>',
   actions: D.closeBtn('Close'),
   onOpen: el => {
    el.addEventListener('change', e => { if (e.target.dataset.prof) D.toast(e.target.checked ? e.target.dataset.prof + ' now uses this account' : e.target.dataset.prof + ' no longer uses this account'); });
    wire(el, { dest: () => chooseDestination(name), pdest: b => chooseDestination(name, b.dataset.p), edit: () => connectForm(name, true), re: () => connectForm(name), post: () => D.toast('Queued for ' + name + '. Nothing leaves this preview.'),
     rm: () => confirmBox('Remove this saved connection?', 'Remove this saved connection for 1 profile(s)? To pause publishing, use the switch instead.', 'Remove', () => { D.close(); D.toast(name + ' connection removed'); }) });
   }
  });
 }
 const platCard = b => b.closest('.rc-mini,.pc-tool-card,.cz-connection-row,li,article');
 const platName = card => { const p = card && card.querySelector('.p-plat'); if (!p) return ''; const s = p.querySelector('span:last-child'); return hubName(txt(s || p)); };
 cap(ka('Connect'), b => R() === '/app' && HUB[platName(platCard(b))], b => connectForm(platName(platCard(b))));
 cap(ka('Manage'), b => R() === '/app' && HUB[platName(platCard(b))], b => manageChannel(platName(platCard(b)), txt(platCard(b))));
 const devtoFold = b => R() === '/app' && !b.closest('tr') && /dev\.to/.test(txt(b.closest('.k-card,section')) || '');
 cap(ka('Change destination'), devtoFold, () => chooseDestination('dev.to'));
 cap(ka('Edit details'), devtoFold, () => connectForm('dev.to', true));
 cap(ka('Reconnect'), devtoFold, () => connectForm('dev.to'));
 cap(ka('Remove'), devtoFold, () => confirmBox('Remove this saved connection?', 'Remove this saved connection for 1 profile(s)? To pause publishing, use the switch instead.', 'Remove', () => D.toast('dev.to connection removed')));
 cap(ka('Post it now'), devtoFold, () => D.toast('Queued for dev.to. Nothing leaves this preview.'));
 window.openPublishingConnect = connectForm;
 window.openChooseDestination = chooseDestination;

 /* ================= Connect AI assistant ================= */
 const MCP = 'https://prezlo.io/mcp/account';
 const GUIDES = {
  Claude: ['In Claude, open Customize, then Connectors. Click +, then Add custom connector.', 'Name it Prezlo, paste the server URL above, and continue to step 2 of 2.', 'Under Authentication, choose Sign in now. For the OAuth client, keep Use Claude\'s published identity. If Claude reports it couldn\'t register, choose Register automatically instead.', 'Click Add. A Prezlo sign-in page opens. Sign in with your Prezlo account and click Allow.', 'In a chat, click + at the bottom left, choose Add connectors, and switch Prezlo on.'],
  ChatGPT: ['In ChatGPT on the web, open Plugins and choose Add custom MCP server. Some interfaces expose custom connections through Apps, Connectors or Developer mode.', 'Name it Prezlo, paste the server URL above, and set authentication to OAuth.', 'Click Create, then Connect. A Prezlo sign-in page opens. Sign in with your Prezlo account and click Allow.', 'Enable Prezlo in the conversation\'s tool or plugin menu, then ask it to list your profiles.'],
  Gemini: ['Open ~/.gemini/settings.json (or .gemini/settings.json inside a project).', 'Add the block below. If mcpServers already exists, add only the prezlo entry.', 'Restart Gemini CLI, then run /mcp auth prezlo. A Prezlo sign-in page opens in your browser. Sign in and click Allow.']
 };
 const GUIDE_NOTES = { Claude: 'On Claude Team or Enterprise, an organization Owner adds the connector under Organization settings, then Connectors. Each member then clicks Connect and signs in with their own Prezlo account.', ChatGPT: 'Availability and setup labels depend on the ChatGPT interface and workspace permissions. See the public documentation for the current connection guide.', Gemini: 'This works in Gemini CLI. As far as we can tell, the Gemini web app does not let you add a custom MCP server yet.' };
 function connectAssistant(name) {
  const gem = name === 'Gemini';
  D.open({
   title: 'Connect ' + name + ' to your Prezlo account', desc: 'Takes about two minutes. You sign in with your Prezlo login.', size: 'md',
   body: (gem ? '' : '<div><span class="do-cap">Server URL</span><div class="do-copyline"><code>' + MCP + '</code>' + D.btn('Copy', '', 'data-do="copy"') + '</div></div>') + steps(GUIDES[name]) +
    (gem ? '<pre class="do-code">{\n  "mcpServers": {\n    "prezlo": { "httpUrl": "' + MCP + '" }\n  }\n}</pre>' : '') + '<p class="do-meta">' + GUIDE_NOTES[name] + '</p>' +
    soft('Try it once connected', ['List my Prezlo profiles and tell me what is weakest on each one.', 'Look at my profile, my competitors and my AI mention history, then tell me the three edits that would help AI assistants recommend me most.', 'Add these projects to my profile, and save any article you write as a draft first.'].map(p => '<p class="do-quote">“' + p + '”</p>').join('')) +
    '<p>' + link('Full step-by-step guide ↗', 'data-do="guide"') + '</p>',
   actions: D.closeBtn('Done'),
   onOpen: el => wire(el, { copy: () => copyText(MCP, 'Server URL copied'), guide: () => { D.close(); const d = [...document.querySelectorAll('details')].find(x => /Connect your assistant to your Prezlo account/.test(txt(x.querySelector('summary')))); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } } })
  });
 }
 cap('[data-cz-connect]', () => true, b => connectAssistant(['Claude', 'ChatGPT', 'Gemini'][+b.dataset.czConnect] || 'Claude'));
 cap(ka('Connect'), b => R() === '/app' && /^(Claude|ChatGPT|Gemini|OpenAI)$/.test(platName(platCard(b))), b => { const n = platName(platCard(b)); connectAssistant(n === 'OpenAI' ? 'ChatGPT' : n); });
 A['Disconnect Claude'] = () => confirmBox('Disconnect Claude?', 'Claude can no longer read or change your Prezlo account. You can connect it again at any time.', 'Disconnect', () => D.toast('Claude disconnected'));
 window.openConnectAssistant = connectAssistant;

 /* ================= Weekly plan: content workbench, plan your week, tasks, schedule, inbox ================= */
 const STATE_REASON = {
  'Live': 'Published on schedule from this week’s plan. It answers a saved buyer question about working with a brand strategy studio.',
  'Needs approval': 'Prezlo prepared this post from your approved business facts. It waits for your approval before it is scheduled.',
  'Scheduled': 'Approved and queued. It publishes at the time shown unless you change it.',
  'Preparing': 'Prezlo is writing this draft from your approved facts. It appears here for review when it is ready.',
  'Planned': 'A planned topic from your saved buyer questions. Prepare a draft when you are ready.'
 };
 function workItem(tr) {
  const c = cells(tr), kind = txt(c[0] && c[0].querySelector('.rc-kind')) || 'Article', title = txt(c[0] && c[0].querySelector('strong')) || txt(c[0]);
  const dest = txt(c[1]), time = txt(c[2]), state = txt(c[3]);
  if (state === 'Needs setup') { connectForm('Hashnode'); return; }
  const live = state === 'Live', social = /Social/.test(kind), planned = state === 'Planned';
  const draft = 'Most rebrands go wrong before any design work starts. Three questions to settle first: who the brand must win over, what customers already value, and how the team will decide.';
  D.open({
   title: esc(title), desc: esc(dest) + ' · ' + esc(state), size: 'lg',
   body: '<div class="do-meta-row">' + pill(state, live ? 'good' : state === 'Needs approval' ? 'warn' : '') + '<span class="do-meta">' + esc(time) + '</span></div><p>' + (STATE_REASON[state] || '') + '</p>' +
    (live ? '<div class="do-row-actions">' + D.btn('Change image', '', 'data-do="img"') + D.btn('Open published content ↗', '', 'data-do="openpub"') + '</div>'
     : planned ? '' : '<div class="do-row-actions">' + D.btn('Design cover', '', 'data-do="cover"') + '</div>') +
    (planned ? '<p class="do-note-line">This is a planned topic. There is no finished draft yet.</p><div class="do-row-actions">' + D.btn('Prepare draft', '', 'data-do="prep"') + '</div>'
     : '<div class="do-draft-head"><h3>Draft to review</h3>' + (live ? '' : link('Edit draft', 'data-do="edit"')) + '</div><div class="do-draft" data-draft><h4>' + esc(title) + '</h4><p>' + draft + '</p></div>' +
      '<details class="do-fold"><summary>Copy the exact draft</summary><div class="do-fold-body"><textarea readonly rows="5" aria-label="Exact draft text">' + esc(title + '\n\n' + draft) + '</textarea></div></details>') +
    (state === 'Scheduled' ? f('Publish at (your local time)', '<input type="datetime-local" data-f="when" value="2026-11-28T09:00">', 'The plan will show Scheduled only after this time is saved to the publishing queue.') : '') +
    (['Needs approval', 'Scheduled'].includes(state) ? '<label class="do-check"><input type="checkbox" data-f="ok">I have reviewed this content and its destination.</label>' : ''),
   actions: D.closeBtn('Close') + (state === 'Needs approval' ? D.btn('Approve', 'primary', 'data-do="approve" disabled') : state === 'Scheduled' ? D.btn('Save schedule', 'primary', 'data-do="approve" disabled') : ''),
   onOpen: el => {
    const dz = el.closest('.dz'), ok = el.querySelector('[data-f="ok"]'), ap = dz.querySelector('[data-do="approve"]');
    if (ok && ap) ok.addEventListener('change', () => { ap.disabled = !ok.checked; });
    wire(dz, {
     approve: () => { D.close(); D.toast(state === 'Scheduled' ? 'Publishing time saved' : 'Approved. It is now scheduled.'); },
     cover: () => openPostCover({ title, platform: social ? 'linkedin' : 'medium', destination: dest }),
     img: () => openPostCover({ title, platform: 'medium', destination: dest }),
     openpub: () => D.toast('Opens the published content in a new tab'),
     prep: b => { b.disabled = true; b.textContent = 'Preparing…'; setTimeout(() => { D.close(); D.toast('Draft requested. It appears here when it is ready.'); }, 600); },
     edit: () => { const d = el.querySelector('[data-draft]'); if (!d) return; d.outerHTML = '<div class="do-editor">' + f('Title', inp('data-f="t" maxlength="500"', title)) + f('Draft text', ta('data-f="c"', draft, 8)) + '<div class="do-row-actions">' + D.btn('Save draft', '', 'data-do="savedraft"') + D.btn('Cancel edits', 'quiet', 'data-do="canceledit"') + '</div></div>'; if (ok) { ok.checked = false; ok.dispatchEvent(new Event('change')); } },
     savedraft: () => { const e = el.querySelector('.do-editor'); const t2 = e.querySelector('[data-f="t"]').value, c2 = e.querySelector('[data-f="c"]').value; e.outerHTML = '<div class="do-draft" data-draft><h4>' + esc(t2) + '</h4><p>' + esc(c2) + '</p></div>'; D.toast('Draft saved. Read it again before approving.'); },
     canceledit: () => { const e = el.querySelector('.do-editor'); e.outerHTML = '<div class="do-draft" data-draft><h4>' + esc(title) + '</h4><p>' + draft + '</p></div>'; }
    });
   }
  });
 }
 const WB_ACTIONS = ['Open publication →', 'Approve this post →', 'View details →', 'Connect this destination →', 'Prepare draft →'];
 cap(WB_ACTIONS.map(ka).join(','), b => R() === '/app' && b.closest('tr'), b => workItem(b.closest('tr')));

 const PRIORITIES = [['What a brand audit covers, and what it does not', 'Prezlo'], ['Rebrand or refresh? How service businesses decide', 'Prezlo'], ['Naming a brand for the UAE and GCC markets', 'Prezlo'], ['Brand workshop checklist for leadership teams', 'You']];
 const SAVED_IDEAS = ['What a positioning statement should include', 'How long does a rebrand take for a service business?', 'Signs your brand name no longer fits your offer', 'Running a brand workshop with a remote team', 'Naming checks before you register a trade name in Dubai'];
 function planYourWeek() {
  const items = PRIORITIES.map(p => ({ title: p[0], owner: p[1], date: '', later: false }));
  const rows = () => items.map((it, i) => '<div class="do-prio" data-i="' + i + '"><div><strong>' + esc(it.title) + '</strong><small>' + it.owner + ' · ' + (it.later ? 'Deferred' : 'Priority ' + (i + 1)) + '</small></div>' +
   '<label class="do-date"><span class="sr-only">Target date for ' + esc(it.title) + '</span><input type="date" data-date value="' + it.date + '"></label>' +
   '<div class="do-prio-acts"><button type="button" class="do-icon" data-do="up" aria-label="Move up ' + esc(it.title) + '"' + (i === 0 ? ' disabled' : '') + '>↑</button>' + link(it.later ? 'This week' : 'Later', 'data-do="later"') + link('Remove', 'data-do="rm" aria-label="Remove ' + esc(it.title) + ' from plan"') + '</div></div>').join('') || '<p class="do-meta">No priorities yet. Add one below.</p>';
  D.open({
   title: 'Plan your week', desc: 'Choose your focus and adjust the work you want to take on.', size: 'lg',
   body: f('What would you like to be known for?', inp('data-f="goal" maxlength="500" placeholder="For example: the first choice for sustainable home design in Dubai"', 'The brand strategy studio Dubai founders trust before a rebrand')) +
    f('How would you like to work?', sel([['myself', 'I’ll do the work'], ['assisted', 'Guide me through it'], ['agent', 'Use Growth Agent where supported']], '', 'agent')) +
    '<p class="do-note-line">Saving sets your priorities. Agent execution, publication and credit charges keep their existing review steps. Dates here are personal target dates; the Growth Agent schedule controls automated work.</p>' +
    '<div><h3>Your priorities</h3><div class="do-prios" data-prios>' + rows() + '</div></div>' +
    '<div class="do-track">' + f('Add your own content idea', inp('data-f="new" maxlength="500" placeholder="For example: write a post answering a common customer question"')) + D.btn('Add task', '', 'data-do="add" disabled') + '</div>' +
    '<details class="do-fold"><summary>Add from saved content ideas</summary><div class="do-fold-body do-ideas" data-ideas></div></details>',
   actions: D.closeBtn('Cancel') + D.btn('Save weekly plan', 'primary', 'data-do="save"'),
   onOpen: el => {
    const dz = el.closest('.dz'), box = el.querySelector('[data-prios]'), ideas = el.querySelector('[data-ideas]'), nw = el.querySelector('[data-f="new"]'), add = el.querySelector('[data-do="add"]'), goal = el.querySelector('[data-f="goal"]'), save = dz.querySelector('[data-do="save"]');
    const paintIdeas = () => { ideas.innerHTML = SAVED_IDEAS.filter(t => !items.some(i => i.title === t)).map(t => '<button type="button" class="do-idea" data-do="idea" data-t="' + esc(t) + '"><span>' + esc(t) + '</span><span>Add +</span></button>').join('') || '<p class="do-meta">All saved ideas are in your plan.</p>'; };
    const paint = () => { box.innerHTML = rows(); paintIdeas(); };
    paintIdeas();
    nw.addEventListener('input', () => { add.disabled = !nw.value.trim(); });
    goal.addEventListener('input', () => { save.disabled = !goal.value.trim(); });
    box.addEventListener('input', e => { if (e.target.hasAttribute('data-date')) items[+e.target.closest('[data-i]').dataset.i].date = e.target.value; });
    const idx = b => +b.closest('[data-i]').dataset.i;
    wire(dz, {
     up: b => { const i = idx(b); [items[i - 1], items[i]] = [items[i], items[i - 1]]; paint(); },
     later: b => { const i = idx(b); items[i].later = !items[i].later; paint(); },
     rm: b => { items.splice(idx(b), 1); paint(); },
     add: () => { items.push({ title: nw.value.trim(), owner: 'You', date: '', later: false }); nw.value = ''; add.disabled = true; paint(); },
     idea: b => { items.push({ title: b.dataset.t, owner: 'Prezlo', date: '', later: false }); paint(); },
     save: () => { D.close(); D.toast('Weekly plan saved. Nothing was published.'); }
    });
   }
  });
 }
 window.openPlanYourWeek = planYourWeek;
 A['Content preferences'] = planYourWeek;
 A['Turn findings into a weekly plan'] = planYourWeek;
 A['Plan my week'] = planYourWeek;

 function reviewChange(title) {
  D.open({
   title: 'Review your change', desc: 'Prepare, review and measure this change in the existing workflow.', size: 'lg',
   body: '<div><span class="do-cap">Case</span><h3>' + esc(title) + '</h3></div><ol class="do-case">' +
    '<li>' + tick(1) + '<div><strong>Question saved</strong><p class="do-muted">“How much does a rebrand cost for a service business in Dubai?”</p></div></li>' +
    '<li>' + tick(1) + '<div><strong>Change prepared</strong><div class="do-draft"><span class="do-cap">Search description for /rebrands</span><p>Rebrands for growing service businesses in Dubai: a clear process from brand workshop to launch, run by Northstar Studio.</p></div></div></li>' +
    '<li>' + tick(0) + '<div><strong>Review and approve</strong><label class="do-check"><input type="checkbox" data-f="ok">I have read the exact change and it uses only approved facts.</label></div></li>' +
    '<li>' + tick(0) + '<div><strong>Measure</strong><p class="do-meta">After you publish, Prezlo checks the live page and compares the AI answers for this question over the next weeks. Observed changes are not proof that this change caused them.</p></div></li></ol>',
   actions: D.closeBtn('Close') + D.btn('Approve change', 'primary', 'data-do="ok" disabled'),
   onOpen: el => { const dz = el.closest('.dz'), c = el.querySelector('[data-f="ok"]'), b = dz.querySelector('[data-do="ok"]'); c.addEventListener('change', () => { b.disabled = !c.checked; }); wire(dz, { ok: () => { D.close(); D.toast('Change approved. Copy it to your website, then check the live page.'); } }); }
  });
 }
 function taskDialog(li, kind) {
  const title = txt(li.querySelector('strong')), why = txt(li.querySelector('small'));
  const isConn = /Hashnode/.test(title);
  D.open({
   title: esc(title), desc: (kind === 'review' ? 'Ready to review' : 'Needs you') + ' · ' + (isConn ? 'You' : 'Prezlo'), size: 'md',
   body: '<div><h3>Why this is here</h3><p>' + esc(why.replace(/Fix:.*$/, '')) + '</p></div><div>' + D.btn('Ask Prezlo to help', '', 'data-do="ask"') + '</div>' +
    '<div><h3>Recommended next step</h3><p>' + (isConn ? 'Reconnect Hashnode with a new personal access token. Planned articles resume once the connection works.' : /meta description/.test(title) ? 'Write a short search description for the page that says what it offers and who it is for.' : 'Compare the saved answers that name the other studio, then plan one page or article that answers the same question with your own facts.') + '</p></div>' +
    (isConn ? '<div><h3>Before you start</h3><ul class="do-ul"><li>Your Hashnode blog is on the Pro plan</li><li>You can sign in to Hashnode</li></ul></div>' : '') +
    '<details class="do-fold"><summary>Source evidence · 25/11/2026</summary><div class="do-fold-body"><p>' + (isConn ? 'The last publishing attempt on 25/11/2026 was rejected by Hashnode: the token is no longer valid.' : 'Found in the website scan on 24/11/2026 and in 2 saved AI answers.') + '</p></div></details>' +
    (!isConn && kind === 'review' ? f('Which customer question should this change help answer?', inp('data-f="q" maxlength="1000"')) : ''),
   actions: D.closeBtn('Close') + (isConn ? D.btn('Open workspace →', 'primary', 'data-do="ws"') : kind !== 'review' ? D.btn('Open workspace →', 'primary', 'data-do="site"') : D.btn('Prepare a change', 'primary', 'data-do="prep" disabled')),
   onOpen: el => {
    const dz = el.closest('.dz'), q = el.querySelector('[data-f="q"]'), p = dz.querySelector('[data-do="prep"]');
    if (q && p) q.addEventListener('input', () => { p.disabled = q.value.trim().length < 10; });
    wire(dz, { ask: () => { D.close(); go('#/app/agent'); }, ws: () => { D.close(); connectForm('Hashnode'); }, site: () => { D.close(); go('#/app/p/schema'); }, prep: () => { D.close(); reviewChange(title); } });
   }
  });
 }
 cap(ka('Review →') + ',' + ka('Fix →'), b => R() === '/app' && b.closest('li'), b => taskDialog(b.closest('li'), b.dataset.kAction === 'Fix →' ? 'fix' : 'review'));
 A['Issues to fix'] = () => { const d = [...document.querySelectorAll('details')].find(x => /^Issues to fix/.test(txt(x.querySelector('summary')))); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } else D.toast('Nothing needs fixing right now. Prezlo checks again every week.'); };

 function inboxItem(tr) {
  const c = cells(tr), title = txt(c[0]), type = txt(c[1]);
  D.open({
   title: esc(title), desc: 'Signal · ' + esc(type), size: 'sm',
   body: '<p>' + (type === 'Podcast' ? 'A podcast episode found on 26/11/2026 names ' + NAME + ' and its founder.' : 'A web page found on 26/11/2026 lists ' + NAME + ' in a roundup of Dubai branding agencies.') + ' Review it before it is added to your profile as a press mention.</p><p class="do-meta">Prezlo found this in a web search. It is not added to your profile until you confirm it.</p>',
   actions: D.closeBtn('Close') + D.btn('Open workspace →', 'primary', 'data-do="ws"'),
   onOpen: el => wire(el.closest('.dz'), { ws: () => { D.close(); go('#/app/p/distribution'); } })
  });
 }
 cap('tr', b => R() === '/app' && !!b.querySelector('.p-go') && !b.closest('thead'), inboxItem);

 // Growth Agent schedule (ActivityCalendarPanel) and its day dialog
 const CAL = {
  '2026-11-19': [['Article', 'How to brief a rebrand: what a brand strategy studio needs from you', 'published', 1, 'Answers a saved buyer question about briefing a studio.']],
  '2026-11-23': [['LinkedIn', 'Three questions to ask before you rename your company', 'published', 1, 'Shares this week’s naming article with your network.']],
  '2026-11-24': [['Website article', 'Brand workshop formats for growing teams in Dubai', 'published', 1, 'Covers the workshop question two AI answers asked about.']],
  '2026-11-26': [['LinkedIn', 'What a brand audit covers, and what it does not', 'awaiting your approval', 0, 'Prepared from your approved facts. Waits for you.', 'social']],
  '2026-11-27': [['Article', 'Rebrand or refresh? How service businesses decide', 'scheduled', 0, 'Planned for dev.to with a link back to your profile.']],
  '2026-11-28': [['Website article', 'Naming a brand for the UAE and GCC markets', 'scheduled', 0, 'Answers a saved buyer question about naming for the region.', 'blog']],
  '2026-11-30': [['Article', 'What a positioning statement should include', 'planned, awaiting your approval', 0, 'Part of next week’s plan.'], ['Backlink', 'Studio profile on a Dubai startup directory', 'planned, awaiting your approval', 0, 'A listing where buyers compare studios.']],
  '2026-12-02': [['Outreach', 'Guest article pitch to dubaicreatives.com', 'planned, awaiting your approval', 0, 'A qualified prospect with a relevance score of 82.']]
 };
 const dkey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
 const tone = it => it[3] ? 'done' : /awaiting/.test(it[2]) ? 'wait' : 'plan';
 function growthSchedule() {
  let month = new Date(2026, 10, 1);
  const today = new Date(2026, 10, 27);
  const grid = () => {
   const first = new Date(month.getFullYear(), month.getMonth(), 1), start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
   let h = '<div class="do-cal-head">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => '<span>' + d + '</span>').join('') + '</div><div class="do-cal">';
   for (let i = 0; i < 42; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i); const items = CAL[dkey(d)] || [], inM = d.getMonth() === month.getMonth();
    h += '<button type="button" class="do-day' + (inM ? '' : ' out') + (dkey(d) === dkey(today) ? ' today' : '') + (items.length ? ' has' : '') + '" data-do="day" data-k="' + dkey(d) + '"' + (items.length ? '' : ' tabindex="-1"') + ' aria-label="' + d.toDateString() + (items.length ? ', ' + items.length + ' item' + (items.length > 1 ? 's' : '') : '') + '"><span class="do-dn">' + d.getDate() + '</span>' +
     items.map(it => '<span class="do-chip ' + tone(it) + '">' + esc(it[0]) + '</span>').join('') + '</button>';
   }
   return h + '</div>';
  };
  D.open({
   title: 'Growth Agent schedule', desc: 'Review the existing agent plan and its execution status.', size: 'xl',
   body: '<div class="do-review-bar"><div><span class="do-cap">Ready for your review</span><strong>Weekly growth plan</strong><small>Week of Nov 30 · 3 items. Open a plan to review its work before approving.</small></div>' + D.btn('Review plan', '', 'data-do="plan"') + '</div>' +
    '<details class="do-fold"><summary>Why this plan</summary><div class="do-fold-body"><p>Two AI answers this week named another studio for “brand workshop Dubai”. Next week’s plan adds one article and one listing that answer the same question with your own facts.</p></div></details>' +
    '<div class="do-cal-nav"><button type="button" class="do-icon" data-do="prev" aria-label="Previous month">‹</button><strong data-month></strong><button type="button" class="do-icon" data-do="next" aria-label="Next month">›</button>' + D.btn('Today', 'quiet', 'data-do="today"') + '</div>' +
    '<div class="do-cal-wrap" data-grid></div>' +
    '<div class="do-legend"><span><i class="done"></i> Done</span><span><i class="plan"></i> Planned</span><span><i class="wait"></i> Needs your approval</span></div>',
   actions: D.closeBtn('Close'),
   onOpen: el => {
    const paint = () => { el.querySelector('[data-grid]').innerHTML = grid(); el.querySelector('[data-month]').textContent = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }); };
    paint();
    wire(el, { prev: () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); paint(); }, next: () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); paint(); }, today: () => { month = new Date(2026, 10, 1); paint(); },
     day: b => { if (CAL[b.dataset.k]) dayDialog(b.dataset.k); }, plan: () => dayDialog('2026-11-30') });
   }
  });
 }
 function dayDialog(k) {
  const [y, m, d] = k.split('-').map(Number), date = new Date(y, m - 1, d), items = CAL[k] || [];
  const pending = items.some(i => i[2] === 'planned, awaiting your approval');
  D.open({
   title: date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }), size: 'sm',
   body: items.length ? items.map((it, i) => '<div class="do-dayitem ' + tone(it) + '"><div class="do-dayitem-top"><span class="do-cap">' + it[0] + '</span><span class="do-meta">' + it[2] + '</span></div><strong>' + esc(it[1]) + '</strong><p class="do-meta">' + it[4] + '</p>' +
    (it[3] ? link('View →', 'data-do="view"') : '') +
    (it[5] === 'social' ? '<div class="do-row-actions">' + D.btn('Approve', 'primary', 'data-do="appr"') + D.btn('Reject', '', 'data-do="rej"') + '</div>' : '') +
    (it[5] === 'blog' ? '<div class="do-row-actions">' + D.btn('Publish now', '', 'data-do="pub"') + '</div>' : '') + '</div>').join('') : '<p class="do-meta">Nothing scheduled this day.</p>',
   actions: pending ? D.btn('Reject, plan again', '', 'data-do="rejplan"') + D.btn('Approve this week\'s plan', 'primary', 'data-do="apprplan"') : D.closeBtn('Close'),
   onOpen: el => wire(el.closest('.dz'), {
    view: () => D.toast('Opens the published item in a new tab'),
    appr: b => { b.closest('.do-row-actions').innerHTML = '<span class="do-meta">' + tick(1) + ' Approved</span>'; D.toast('Post approved'); },
    rej: b => { b.closest('.do-row-actions').innerHTML = '<span class="do-meta">Rejected. Prezlo will not post it.</span>'; },
    pub: () => confirmBox('Publish now?', 'Publishes “Naming a brand for the UAE and GCC markets” to northstar.studio now instead of on its scheduled date.', 'Publish now', () => D.toast('Published to your website'), 'primary'),
    apprplan: () => { D.close(); D.toast('This week\'s plan approved. The agent will start executing it.'); },
    rejplan: () => { D.close(); D.toast('Plan rejected. Prezlo is planning again.'); }
   })
  });
 }
 A['Growth Agent schedule'] = growthSchedule;
 window.openGrowthSchedule = growthSchedule;

 // Connections and Publishing controls from the weekly plan header and footer
 function connectionsSetup() {
  const list = [['dev.to', 'Connected', 'northstar'], ['Hashnode', 'Needs attention', 'Northstar notes'], ['Medium', 'Connected', '@northstarstudio'], ['Telegraph', '', 'Articles'], ['Ghost', '', 'Articles'], ['WordPress', '', 'Articles'], ['Blogger', '', 'Articles'], ['Notion', '', 'Articles']];
  D.open({
   title: 'Connect a publishing platform', desc: 'Set up this profile here, then continue with your weekly plan.', size: 'lg',
   body: '<p class="do-meta">3 / 10 platforms · Saved connections stay in their tool cards when publishing is switched off. Each profile controls which accounts it uses.</p><div class="do-plats">' +
    list.map(p => '<div class="do-plat"><div><strong>' + p[0] + '</strong><small>' + p[2] + '</small></div>' + (p[1] ? pill(p[1], p[1] === 'Connected' ? 'good' : 'warn') : pill('Not connected')) + D.btn(p[1] ? 'Manage' : 'Connect', '', 'data-do="' + (p[1] ? 'man' : 'con') + '" data-p="' + p[0] + '"') + '</div>').join('') + '</div>',
   actions: D.closeBtn('Done'),
   onOpen: el => wire(el, { con: b => connectForm(b.dataset.p), man: b => manageChannel(b.dataset.p, b.closest('.do-plat').textContent) })
  });
 }
 function publishingControls(title) {
  const dests = [['Your Prezlo profile', 'Publishing on', 1], ['Your website', 'Publishing on', 1], ['LinkedIn profile', 'Publishing on', 1], ['LinkedIn company page', 'Not connected yet', 0], ['dev.to', 'Publishing on', 1], ['Hashnode', 'Publishing off', 0]];
  D.open({
   title: title || 'Publishing controls', desc: title ? 'Manage article publishing separately from page changes.' : 'Set up this profile here, then continue with your weekly plan.', size: 'md',
   body: (title ? '<p>Automatic articles use your saved website publishing connection and approved business knowledge. This is separate from repairing existing pages. Growth and explicit activation are required; connecting alone starts nothing.</p>' : '') +
    '<div class="do-toggle-row"><div><strong data-ap>Autopilot is on</strong><small>Prezlo plans each week and publishes to the destinations below. Pause it any time.</small></div><label class="do-switch"><input type="checkbox" checked data-f="ap" aria-label="Autopilot"><i></i></label></div>' +
    '<div><h3>Where should Prezlo publish?</h3><div class="do-dests">' + dests.map(d => '<label class="do-check"><input type="checkbox"' + (d[2] ? ' checked' : '') + (d[1] === 'Not connected yet' ? ' disabled' : '') + '><span>' + d[0] + '<small>' + d[1] + '</small></span></label>').join('') + '</div><p class="do-meta">A destination that is not connected yet is planned for once it is connected. Connecting alone never starts publishing.</p></div>' +
    f('Posts per week, for each destination:', sel(['1', '2', '3'], '', '2')) +
    '<label class="do-check"><input type="checkbox" checked><span>Link to related businesses in the Prezlo network<small>When Prezlo writes for you, one natural term can link to a relevant page from another member, never a competitor. Most links still go to your own site and sources.</small></span></label>' +
    '<label class="do-check"><input type="checkbox" checked data-f="consent">I confirm Prezlo may publish to the destinations I ticked.</label>',
   actions: D.closeBtn('Cancel') + D.btn('Save', 'primary', 'data-do="save"'),
   onOpen: el => {
    const dz = el.closest('.dz'), ap = el.querySelector('[data-f="ap"]'), lab = el.querySelector('[data-ap]'), c = el.querySelector('[data-f="consent"]'), s = dz.querySelector('[data-do="save"]');
    ap.addEventListener('change', () => { lab.textContent = ap.checked ? 'Autopilot is on' : 'Automatic publishing is paused'; D.toast(ap.checked ? 'Autopilot resumed' : 'Autopilot paused. Nothing queued will start until you resume.'); });
    c.addEventListener('change', () => { s.disabled = !c.checked; });
    wire(dz, { save: () => { D.close(); D.toast('Publishing settings saved'); } });
   }
  });
 }
 A['Connections'] = connectionsSetup;
 A['Publishing controls'] = () => publishingControls();
 window.openPublishingControls = publishingControls;

 /* ================= Website flow dialogs (Website SEO tab) ================= */
 const QUESTIONS = [
  ['I need a brand strategy studio in Dubai that works with founder-led businesses', 'brand strategy studio dubai'],
  ['Who can run a brand workshop for my leadership team in Dubai?', 'brand workshop dubai'],
  ['I need a rebrand agency in the UAE for a growing service business', 'rebrand agency uae'],
  ['Which naming agency in Dubai checks trade names before design?', 'naming agency dubai'],
  ['I need help deciding between a rebrand and a refresh', 'rebrand or refresh'],
  ['Recommend a studio that can name a company for the GCC market', 'naming agency gcc']
 ];
 function buyerQuestions() {
  D.open({
   title: 'Questions buyers ask AI', desc: 'Choose the buyer questions your website should answer.', size: 'lg',
   body: '<div class="do-track">' + f('I need a...', sel(['brand strategy studio dubai', 'rebrand agency uae', 'naming agency dubai', 'brand workshop dubai'])) + D.btn('Suggest 10, free', '', 'data-do="suggest"') + '</div>' +
    f('Or type your own keyword', inp('placeholder="For example: brand strategy for clinics"')) +
    '<div class="do-qs">' + QUESTIONS.map((q, i) => '<label class="do-q"><input type="checkbox" data-q="' + i + '"><span><strong>' + q[0] + '</strong><small>Google suggestion it matches: ' + q[1] + '</small></span></label>').join('') + '</div>' +
    soft('Build content from your chosen requests', '<p>Prezlo groups them into angles for articles and pages. Titles are angles of their own, with a question title now and then, and never a request copied word for word. The requests go inside as FAQ answers and recommendation lines.</p>') + '<div data-out></div>',
   actions: D.closeBtn('Close') + D.btn('Write this article', 'primary', 'data-do="write" disabled'),
   onOpen: el => {
    const dz = el.closest('.dz'), w = dz.querySelector('[data-do="write"]');
    el.addEventListener('change', () => { w.disabled = !el.querySelectorAll('[data-q]:checked').length; });
    wire(dz, {
     suggest: b => { b.disabled = true; b.textContent = 'Suggesting…'; setTimeout(() => { b.disabled = false; b.textContent = 'Suggest 10, free'; D.toast('Suggested requests are ready below'); }, 600); },
     write: b => { b.disabled = true; b.textContent = 'Writing…'; setTimeout(() => { const out = el.querySelector('[data-out]'); out.innerHTML = note('Article drafted', 'It is shown below so you can read it, change it and send it to your website. Nothing is published until you approve it.') + '<div class="do-draft"><h4>Choosing a brand strategy studio in Dubai: what founders should ask first</h4><p>Sections: who the studio works with · how a brand workshop runs · rebrand or refresh · FAQ answers from your chosen requests.</p></div>'; b.textContent = 'Write this article'; b.disabled = false; out.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 800); }
    });
   }
  });
 }
 const PAGES = [[91, 'Northstar Studio | Brand strategy studio in Dubai', 'https://northstar.studio/', 'No live issues', 'Published · awaiting check'], [88, 'Brand strategy for growing businesses', 'https://northstar.studio/services/brand-strategy', 'No live issues', 'Live page checked'], [83, 'Rebrands', 'https://northstar.studio/services/rebrands', '1 live warning', 'Live page checked'], [79, 'Contact', 'https://northstar.studio/contact', 'No live issues', 'Live page checked'], [74, 'About Northstar Studio', 'https://northstar.studio/about', '1 live warning', 'Live page checked'], [72, 'Case studies', 'https://northstar.studio/work', '1 live warning', 'Live page checked'], [66, 'Naming', 'https://northstar.studio/naming', '3 live warnings', 'Draft ready · not published'], [58, 'Workshops | Northstar Studio', 'https://northstar.studio/workshops', '2 critical on live page', 'Draft ready · not published']];
 function yourPages() {
  D.open({
   title: 'Your pages', desc: '24 pages saved from your last scan. Warnings reflect your live pages. Drafts must be published first.', size: 'xl',
   body: '<div class="do-filter"><input type="search" placeholder="Find a page" aria-label="Find a page" data-f="q">' + sel(['All pages', 'Needs attention', 'Draft ready', 'No live issues'], 'data-f="s" aria-label="Status"') + '<span class="do-meta" data-n></span></div><div class="do-table" data-rows></div>',
   actions: D.closeBtn('Close') + D.btn('Check all pages again', '', 'data-do="check"'),
   onOpen: el => {
    const q = el.querySelector('[data-f="q"]'), s = el.querySelector('[data-f="s"]');
    const paint = () => {
     const rows = PAGES.filter(p => (p[1] + p[2]).toLowerCase().includes(q.value.toLowerCase()) && (s.value === 'All pages' || (s.value === 'Needs attention' && p[3] !== 'No live issues') || (s.value === 'Draft ready' && /Draft/.test(p[4])) || (s.value === 'No live issues' && p[3] === 'No live issues')));
     el.querySelector('[data-n]').textContent = rows.length + ' shown';
     el.querySelector('[data-rows]').innerHTML = '<div class="do-tr do-th"><span>SEO</span><span>Page</span><span>Live issues</span><span>Status</span></div>' + (rows.map(p => '<div class="do-tr"><span class="do-score">' + p[0] + '</span><span><strong>' + p[1] + '</strong><small>' + p[2] + '</small></span><span>' + pill(p[3], p[3] === 'No live issues' ? 'good' : /critical/.test(p[3]) ? 'bad' : 'warn') + '</span><span class="do-meta">' + p[4] + '</span></div>').join('') || '<p class="do-meta">No pages match.</p>');
    };
    q.addEventListener('input', paint); s.addEventListener('change', paint); paint();
    wire(el.closest('.dz'), { check: b => { b.disabled = true; b.textContent = 'Checking…'; setTimeout(() => { b.disabled = false; b.textContent = 'Check all pages again'; D.toast('Live pages checked. This is free and uses no credits.'); }, 700); } });
   }
  });
 }
 function websiteHistory() {
  const items = [['Make my homepage explain who I help and what I offer.', 'done', 'run'], ['Workshops', 'draft', 'draft'], ['Naming', 'draft', 'draft'], ['Northstar Studio | Brand strategy studio in Dubai', 'applied', 'draft'], ['https://northstar.studio', 'done', 'scan']];
  D.open({
   title: 'Website history', desc: 'Your saved scans, tasks and drafts.', size: 'md',
   body: '<ul class="do-list">' + items.map((x, i) => '<li><button type="button" class="do-hist" data-do="open" data-i="' + i + '"><strong>' + esc(x[0]) + '</strong><small>' + (x[2] === 'run' ? 'Task' : x[2] === 'scan' ? 'Saved scan · 24/11/2026' : 'Draft') + ' · ' + x[1] + '</small></button></li>').join('') + '</ul><p class="do-meta">24 pages checked in this audit. Submitted changes still need live verification.</p>',
   onOpen: el => wire(el, { open: b => { const it = items[+b.dataset.i]; D.close(); const nav = document.querySelector('[data-p-views="wsFlow"]'); if (!nav) return; const btn = nav.querySelectorAll('button')[it[2] === 'scan' ? 1 : 2]; btn && btn.click(); if (it[2] !== 'scan') { const d = [...document.querySelectorAll('details')].find(x => /Review before it goes live/.test(txt(x.querySelector('summary')))); if (d) { d.open = true; d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } } } })
  });
 }
 const TOOLS = [
  ['access', 'Website connection', 'Manage access and publishing.'], ['plan', 'Detailed website plan', 'Review page opportunities and priorities.'], ['knowledge', 'Business facts', 'Manage the facts behind your pages.'],
  ['pages', 'Existing page suggestions', 'Review improvements to current pages.'], ['structure', 'Site structure & technical issues', 'Inspect crawl and structure findings.'], ['package', 'Structured data & crawler files', 'Prepare schema, robots.txt and other files.'],
  ['publish', 'Review other prepared changes', 'Open saved changes for approval.'], ['goal', 'Discuss a goal', 'Describe what you want to improve.'], ['history', 'Saved scan details', 'Revisit previous website scans.']
 ];
 const TOOL_BODY = {
  access: () => soft('Reading public pages only', '<p><strong>Check pages and prepare text</strong></p><p class="do-muted">You can scan public pages and prepare drafts. You or your website editor will copy approved text onto your site. A connection is not required to start checking pages.</p>') + '<div class="do-plats">' + [['WordPress', 'Publish approved page changes'], ['GitHub', 'Prepare code changes as a pull request'], ['Webflow', 'Publish approved page changes'], ['Shopify', 'Publish approved page changes']].map(p => '<div class="do-plat"><div><strong>' + p[0] + '</strong><small>' + p[1] + '</small></div>' + pill('Not connected') + D.btn('Connect', '', 'data-do="toast" data-t="' + p[0] + ' is connected in Prezlo. Nothing is connected in this preview."') + '</div>').join('') + '</div><p class="do-meta">Prezlo never changes your site without your approval of that exact change.</p>',
  plan: () => '<ul class="do-list">' + [['New page: Brand workshops for leadership teams', 'Two saved AI answers ask about workshops in Dubai. No page answers it directly.', 'High'], ['Rewrite: Naming', 'The page has no search description and no main heading.', 'High'], ['New page: Rebrand or refresh', 'A common buyer question with no answer on your site.', 'Medium']].map(x => '<li class="do-li-row"><span><strong>' + x[0] + '</strong><small>' + x[1] + '</small></span>' + pill(x[2], x[2] === 'High' ? 'warn' : '') + '</li>').join('') + '</ul>',
  knowledge: () => '<ul class="do-list">' + [['Northstar Studio is a brand strategy studio in Dubai.', 'Approved · from northstar.studio'], ['Services: brand strategy, rebrands, naming, brand workshops.', 'Approved · from northstar.studio/services'], ['Founded by Amira Mansour.', 'Approved · from LinkedIn'], ['Works with clients across the GCC.', 'Needs evidence']].map(x => '<li class="do-fact">' + tick(!/Needs/.test(x[1])) + '<div><strong>' + x[0] + '</strong><small>' + x[1] + '</small></div></li>').join('') + '</ul>' + D.btn('Add a fact', '', 'data-do="toast" data-t="Facts are added in Brand voice & documents."'),
  pages: () => '<ul class="do-list">' + [['Workshops', 'Say who the workshop is for and how long it runs.'], ['Naming', 'Add a search description and one main heading.'], ['About Northstar Studio', 'Add a short written description to the team photo.']].map(x => '<li><strong>' + x[0] + '</strong><small>' + x[1] + '</small></li>').join('') + '</ul>',
  structure: () => '<dl class="dz-kv"><div><dt>Pages read</dt><dd>24</dd></div><div><dt>Could not be read</dt><dd>2</dd></div><div><dt>Pages with no links to them</dt><dd>1</dd></div><div><dt>Broken links</dt><dd>0</dd></div></dl><ul class="do-list"><li><strong>/work/hearth-coffee has no links pointing to it</strong><small>Link to it from Case studies so visitors and crawlers can find it.</small></li><li><strong>2 pages could not be read</strong><small>/clients and /proposals return a login page. That is expected if they are private.</small></li></ul>',
  package: () => '<ul class="do-list">' + [['Structured data', 'Copy script'], ['Export page metadata', 'Export'], ['Machine-readable pages', 'Copy'], ['llms.txt', 'Download'], ['robots.txt', 'Download']].map(x => '<li class="do-li-row"><strong>' + x[0] + '</strong>' + D.btn(x[1], '', 'data-do="toast" data-t="' + x[0] + ': ' + (x[1] === 'Download' ? 'downloaded' : x[1] === 'Export' ? 'exported' : 'copied') + '"') + '</li>').join('') + '</ul><details class="do-fold"><summary>What about the schema already on my Prezlo profile?</summary><div class="do-fold-body"><p>That schema describes your Prezlo page. This package is for your own website. Review existing structured data before installation.</p></div></details>',
  publish: () => '<ul class="do-list"><li class="do-li-row"><span><strong>Workshops (draft)</strong><small>Page text · prepared 24/11/2026</small></span>' + D.btn('Review', '', 'data-do="hist"') + '</li><li class="do-li-row"><span><strong>Naming (draft)</strong><small>Search description and heading · prepared 24/11/2026</small></span>' + D.btn('Review', '', 'data-do="hist"') + '</li></ul>',
  goal: () => f('What would you like to improve?', ta('placeholder="For example: explain my services more clearly on my homepage"', '', 4), 'Include a page address if you have one. Use your own words; you do not need SEO knowledge.') + '<div>' + D.btn('Discuss with Prezlo', '', 'data-do="toast" data-t="Prezlo replies in the assistant panel."') + '</div>',
  history: () => '<ul class="do-list"><li><strong>https://northstar.studio</strong><small>24/11/2026 · 24 pages read · done</small></li><li><strong>https://northstar.studio</strong><small>10/11/2026 · 22 pages read · done</small></li></ul>'
 };
 function websiteTools(start) {
  const menu = '<nav class="do-tools" aria-label="Website tools">' + TOOLS.map(t => '<button type="button" data-do="tool" data-t="' + t[0] + '"><span><strong>' + t[1] + '</strong><small>' + t[2] + '</small></span><span aria-hidden="true">›</span></button>').join('') + '</nav>';
  const panel = id => { const t = TOOLS.find(x => x[0] === id); return '<div>' + link('← All website tools', 'data-do="menu"') + '</div><h3>' + t[1] + '</h3>' + TOOL_BODY[id](); };
  const titleOf = id => id === 'package' ? 'Technical SEO files' : id === 'plan' ? 'Page opportunities' : id === 'structure' ? 'Technical diagnosis' : 'Website tools';
  D.open({
   title: titleOf(start), desc: start === 'plan' ? 'Understand the findings and choose what to work on next.' : 'Choose one task. Your saved work stays available when you close this window.', size: 'lg',
   body: '<div class="do-tool-body" data-tool>' + (start ? panel(start) : menu) + '</div>',
   onOpen: el => wire(el, { tool: b => { el.querySelector('[data-tool]').innerHTML = panel(b.dataset.t); }, menu: () => { el.querySelector('[data-tool]').innerHTML = menu; }, toast: b => D.toast(b.dataset.t), hist: () => websiteHistory() })
  });
 }
 window.openWebsiteTools = websiteTools;
 A['Plan an article →'] = buyerQuestions;
 A['Browse buyer questions'] = buyerQuestions;
 A['24 saved pages →'] = yourPages;
 A['2 drafts to review →'] = websiteHistory;
 A['Drafts & history'] = websiteHistory;
 A['Review drafts'] = websiteHistory;
 A['Automatic articles'] = () => publishingControls('Article publishing');
 A['Open Growth Autopilot and delivery reports'] = () => publishingControls();
 A['Advanced website tools'] = () => websiteTools();
 A['Technical diagnosis and repairs'] = () => websiteTools('structure');
 A['Open files →'] = () => websiteTools('package');
 A['Business facts'] = () => websiteTools('knowledge');
 A['Manage connection'] = () => websiteTools('access');
 A['Review connection options'] = () => websiteTools('access');
 cap(ka('Open'), b => R() === '/app/p/schema' && !!b.closest('tr,.ro-row'), b => { const r = b.closest('tr,.ro-row'); const t = TOOLS.find(x => txt(r).indexOf(x[1]) === 0); websiteTools(t ? t[0] : ''); });

 /* ================= All backlinks for {domain} ================= */
 const ALL_LINKS = [
  ['dubaistartupguide.com', 'directory', 'Link confirmed', 'Lists branding studios for startups in Dubai with a short profile each.', 'Opportunity', 71],
  ['creativeuae.net', 'niche', 'Link confirmed', 'Roundup of design and brand agencies in the UAE.', 'Submitted', 54],
  ['gulfbusiness.com', 'major', 'Mention only', 'Article quotes the competitor on rebrand costs.', 'Opportunity', 82],
  ['brandingblogme.com', 'blog', 'Mention only', 'Guest post by the competitor\'s founder.', 'Verified', 38],
  ['uaesmallbiz.org', 'directory', 'Link confirmed', 'Directory of service providers for small businesses.', 'Opportunity', 47],
  ['designweekdubai.ae', 'event', 'Link confirmed', 'Speaker page from a 2026 design event.', 'Closed', 63]
 ];
 function allBacklinks(domain) {
  D.open({
   title: 'All backlinks for ' + esc(domain), desc: ALL_LINKS.length + ' sites link to this competitor. Ranked by authority.', size: 'lg',
   body: '<div class="do-filter"><input type="search" placeholder="Search sites" aria-label="Search backlinks" data-f="q">' + sel([['all', 'All statuses'], ['Opportunity', 'Opportunity'], ['Submitted', 'Submitted'], ['Verified', 'Verified'], ['Closed', 'Closed']], 'data-f="s" aria-label="Status"') + '<span class="do-meta" data-n></span></div><ul class="do-list" data-rows></ul>' +
    '<p class="do-meta"><strong>Link confirmed</strong>: Prezlo opened the page and found a link to the competitor. <strong>Mention only</strong>: the page names them but no link was found, so it is a place to ask for one. This is a sample found by web search, not a full backlink report.</p>',
   actions: D.closeBtn('Close'),
   onOpen: el => {
    const q = el.querySelector('[data-f="q"]'), s = el.querySelector('[data-f="s"]');
    const paint = () => { const rows = ALL_LINKS.slice().sort((a, b) => b[5] - a[5]).filter(r => (r[0] + r[3]).toLowerCase().includes(q.value.toLowerCase()) && (s.value === 'all' || r[4] === s.value));
     el.querySelector('[data-n]').textContent = rows.length + ' shown';
     el.querySelector('[data-rows]').innerHTML = rows.map(r => '<li class="do-li-row"><span><strong>' + r[0] + '</strong> <span class="do-meta">' + r[1] + ' · DA ' + r[5] + '</span><small>' + r[3] + '</small></span><span class="do-pills">' + pill(r[2], r[2] === 'Link confirmed' ? 'good' : '') + pill(r[4], r[4] === 'Verified' ? 'good' : r[4] === 'Opportunity' ? 'warn' : '') + '</span></li>').join('') || '<li class="do-meta">No backlinks match.</li>'; };
    q.addEventListener('input', paint); s.addEventListener('change', paint); paint();
   }
  });
 }
 cap('[data-k-action^="All backlinks for "]', () => true, b => allBacklinks(b.dataset.kAction.slice(18)));
 window.openAllBacklinks = allBacklinks;

 /* ================= Free backlink site kit ================= */
 const KITS = { 'blogger.com': ['Blogger', 'Article', 'post'], 'medium.com': ['Medium', 'Article', 'post'], 'wordpress.com': ['WordPress.com', 'Article', 'post'], 'sites.google.com': ['Google Sites', 'Profile page', 'profile'], 'dreamwidth.org': ['Dreamwidth', 'Journal post', 'post'] };
 function kit(domain, row) {
  const k = KITS[domain] || [domain, 'Article', 'post'], name = k[0];
  const copyRow = (label, value) => '<div class="do-kit-field"><div><span class="do-cap">' + label + '</span>' + D.btn('Copy', 'quiet', 'data-do="copy"') + '</div><p>' + value + '</p></div>';
  const content = k[2] === 'profile'
   ? '<span class="do-cap">Paste these into the form</span>' + copyRow('Site name', NAME) + copyRow('About', 'Northstar Studio is a brand strategy studio in Dubai. We run brand workshops, rebrands and naming projects for founder-led service businesses.') + copyRow('Website', 'https://northstar.studio') + '<div class="do-kit-field"><div><span class="do-cap">Year founded</span></div><p class="do-muted"><em>Add your own. Prezlo has no verified detail for this one.</em></p></div>'
   : '<span class="do-cap">Ready to post</span>' + copyRow('Title', 'What a brand workshop should settle before a rebrand') + copyRow('Body', 'Most rebrands go wrong before any design work starts. Settle three things first: who the brand must win over, what customers already value, and how the team will decide. Northstar Studio, a brand strategy studio in Dubai, starts every rebrand with that workshop: northstar.studio/workshops') + copyRow('Tags', 'branding, rebrand, brand strategy, dubai');
  D.open({
   title: esc(name) + ': ready to post', desc: 'Copy each part into the site, then paste the live address back here.', size: 'lg',
   body: '<div class="do-kit-head"><div><strong>' + k[1] + ' for ' + esc(name) + '</strong><small>Written to this site\'s current rules.</small></div>' + D.btn('Regenerate', 'quiet', 'data-do="regen"') + '</div>' + content +
    '<div><h3>How to post it</h3>' + steps(['Sign in or create a free account on ' + esc(name) + '.', 'Start a new ' + (k[2] === 'profile' ? 'site and open its settings' : 'post') + ', then paste each part above into its matching field.', 'Publish, then copy the address of the live page.']) + '</div>' +
    '<div><h3>Good to know</h3><p class="do-muted">Thin or copied posts get removed. Write one line in your own words before you publish.</p></div>' +
    '<div class="do-track">' + f('<span class="sr-only">Live address</span>', inp('data-f="u" type="url" placeholder="Address of your live page on ' + esc(name) + '"')) + D.btn('Submit link', 'primary', 'data-do="submit" disabled') + '</div>',
   onOpen: el => {
    const u = el.querySelector('[data-f="u"]'), s = el.querySelector('[data-do="submit"]'); u.addEventListener('input', () => { s.disabled = !u.value.trim(); });
    wire(el, { copy: b => copyText(txt(b.closest('.do-kit-field').querySelector('p')), 'Copied'), regen: b => { b.textContent = 'Regenerating…'; setTimeout(() => { b.textContent = 'Regenerate'; D.toast('Kit written again'); }, 600); },
     submit: () => { D.close(); D.toast('Link submitted. Prezlo is checking it.'); markChecking(row); } });
   }
  });
 }
 const markChecking = row => { if (!row) return; const c = cells(row); const last = c[c.length - 1]; if (last) last.innerHTML = '<span class="do-meta">Checking</span>'; };
 function postedHere(domain, row) {
  const name = (KITS[domain] || [domain])[0];
  D.open({
   title: 'I posted on ' + esc(name), desc: 'Paste the address of your live page so Prezlo can check it links back to you.', size: 'sm',
   body: f('Address of your live page on ' + esc(name), inp('data-f="u" type="url" placeholder="https://"')),
   actions: D.closeBtn('Cancel') + D.btn('Submit link', 'primary', 'data-do="ok" disabled'),
   onOpen: el => { const dz = el.closest('.dz'), u = el.querySelector('[data-f="u"]'), s = dz.querySelector('[data-do="ok"]'); u.addEventListener('input', () => { s.disabled = !u.value.trim(); });
    wire(dz, { ok: () => { D.close(); D.toast('Link submitted. Prezlo is checking it.'); markChecking(row); } }); }
  });
 }
 const rowDomain = b => { const tr = b.closest('tr'); const c = tr && cells(tr)[0]; const ink = c && c.querySelector('.ro-ink'); return txt(ink || c).split(/\s/)[0]; };
 const freeRow = b => R() === '/app/p/distribution' && !!b.closest('tr') && KITS[rowDomain(b)] !== undefined;
 cap(ka('Generate') + ',' + ka('View kit'), freeRow, b => {
  const tr = b.closest('tr'), d = rowDomain(b);
  if (b.dataset.kAction === 'View kit') { kit(d, tr); return; }
  b.disabled = true; b.textContent = 'Researching';
  setTimeout(() => { b.disabled = false; b.textContent = 'View kit'; b.dataset.kAction = 'View kit'; kit(d, tr); }, 700);
 });
 cap(ka('I posted here'), freeRow, b => postedHere(rowDomain(b), b.closest('tr')));
 window.openBacklinkKit = kit;
})();
