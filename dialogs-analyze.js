/* Dialogs for the Setup and Analyze tabs (qa/missing-screens.md section 3), copied from Prezlo:
   keyword detail (profile-detail.tsx 6948), scan question detail (9392), keyword "What AI said" (9456),
   platform breakdown (keyword-position-tracker.tsx 380), "Analyze this competitor" (11809) and the competitor
   side panel (11833-12000), names per search (10779), AI Playbook model detail and Expert diagnosis
   (AiPlaybookCard.tsx 380, 509), case detail (PlaybookCases.tsx), recommendation detail (NextActions.tsx 40),
   brand signal (SentimentResearch.tsx 28), "Your intended positioning" (positioning-monitor.tsx 40),
   "Brand voice · Images & documents" (profile-ai-assistant.tsx 977), "Transcript & understanding"
   (trust-evidence-library.tsx 109), trust tools (trust-api-connections.tsx, trust-api-workbench.tsx,
   trust-content-tools.tsx), "Add Hub numbers" (chatgpt-hub-panel.tsx 126), "Return inputs" (roi-panel.tsx 131)
   and "Want us to handle this?" (service-addon-ui.tsx). Sample values for Northstar Studio. Nothing is sent anywhere. */
(function () {
  if (!window.D || !window.K_ACTIONS) return;
  loadCss('dialogs-analyze.css');
  const esc = D.esc;
  const R = () => (typeof route === 'function' ? route() : location.hash.slice(1).split('?')[0]);
  const plat = n => (typeof P !== 'undefined' ? P.plat('', n) : '<span>' + n + '</span>');
  const platGpt = n => plat(n === 'ChatGPT' ? 'OpenAI' : n).replace('<span>OpenAI</span>', '<span>ChatGPT</span>');
  const pill = (t, k) => '<span class="da-pill ' + (k || '') + '">' + t + '</span>';
  const tick = (on, t) => '<span class="da-tickline"><span class="dz-tick' + (on ? ' on' : '') + '">✓</span><span>' + t + '</span></span>';
  const chips = list => '<div class="da-chips">' + list.map(x => '<span>' + x + '</span>').join('') + '</div>';
  const sec = (h, body, cls) => '<section class="da-sec' + (cls ? ' ' + cls : '') + '"><h3>' + h + '</h3>' + body + '</section>';
  const fold = (summary, body, open) => '<details class="da-fold"' + (open ? ' open' : '') + '><summary>' + summary + '</summary><div>' + body + '</div></details>';
  const field = (label, input, hint) => '<label class="dz-field">' + label + input + (hint ? '<small>' + hint + '</small>' : '') + '</label>';
  const inp = (v, attrs) => '<input type="text" value="' + esc(v || '') + '" ' + (attrs || '') + '>';
  /* tabs inside one dialog: tabs('id', [['Label', html], ...]) */
  const tabs = (id, items) => '<nav class="da-tabs" role="group">' + items.map((x, i) => '<button type="button" aria-pressed="' + (i === 0) + '" data-da-tab="' + id + '-' + i + '">' + x[0] + '</button>').join('') + '</nav>' +
    items.map((x, i) => '<div class="da-panel" data-da-panel="' + id + '-' + i + '"' + (i ? ' hidden' : '') + '>' + x[1] + '</div>').join('');
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-da-tab]'); if (!b) return;
    const box = b.closest('.dz') || document; const id = b.dataset.daTab.replace(/-\d+$/, '');
    b.parentElement.querySelectorAll('[data-da-tab]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    box.querySelectorAll('[data-da-panel^="' + id + '-"]').forEach(p => { p.hidden = p.dataset.daPanel !== b.dataset.daTab; });
  });
  /* buttons in our dialogs that save something: toast and close */
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-da-save]'); if (!s || s.disabled) return;
    D.close(); D.toast(s.dataset.daSave);
  });
  const cellText = el => { if (!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('small,.p-sub,.k-pill').forEach(x => x.remove()); return c.textContent.replace(/\s+/g, ' ').trim(); };
  /* the visible name of the row an element sits in, on desktop tables, phone record cards and list rows */
  const rowName = el => {
    const tr = el.closest('tr'); if (tr) return cellText(tr.querySelector('td'));
    const rec = el.closest('.f-record'); if (rec) return cellText(rec.querySelector('summary strong'));
    const row = el.closest('.ra-row'); if (row) { const s = row.querySelector('strong'); return s ? cellText(s) : cellText(row.firstElementChild); }
    return '';
  };
  const rowCells = el => {
    const tr = el.closest('tr'); if (tr) return [...tr.children].map(td => cellText(td));
    const rec = el.closest('.f-record'); if (rec) return [cellText(rec.querySelector('summary strong'))].concat([...rec.querySelectorAll('.f-fact-value')].map(v => cellText(v)));
    return [];
  };

  /* ================= Keywords & specialties: keyword detail ================= */
  const KW_VOL = { 'brand strategy studio Dubai': [210, 'Medium'], 'rebranding agency Dubai': [170, 'High'], 'brand workshop Dubai': [40, 'Low'], 'naming agency UAE': [30, 'Low'], 'brand positioning consultant': [90, 'Medium'], 'branding agency for startups Dubai': [110, 'High'], 'corporate rebrand UAE': [50, 'Medium'], 'brand identity design Dubai': [320, 'High'], 'company naming service': [70, 'Medium'], 'brand audit': [140, 'Medium'], 'brand guidelines agency': [60, 'Low'] };
  const keywordDetail = (btn, mode) => {
    const name = rowName(btn).replace(/\s*custom$/, '');
    const v = KW_VOL[name]; const custom = mode === 'custom'; const active = mode !== 'suggested';
    const diff = v ? '<span class="da-diff ' + v[1].toLowerCase() + '">' + v[1] + '</span>' : '<span class="da-none">-</span>';
    D.open({
      size: 'sm', title: esc(name),
      eyebrow: '<span class="da-dot ' + (active ? (custom ? 'custom' : 'on') : '') + '"></span>' + (custom ? 'custom · ' : '') + (active ? 'Active' : 'Suggested'),
      body: '<div class="da-tiles"><div><span>Monthly Volume</span><strong class="da-big">' + (v ? v[0] : '-') + '</strong></div><div><span>Difficulty</span>' + diff + '</div></div>' +
        '<p class="dz-muted">8 of 12 keyword slots in use on Growth.</p>',
      actions: D.closeBtn('Close') + (custom ? D.btn('Remove', 'danger', 'data-da-save="Custom term removed"') : active ? D.btn('Deactivate', '', 'data-da-save="Keyword deactivated"') : D.btn('Activate', 'primary', 'data-da-save="Keyword activated"'))
    });
  };
  K_ACTIONS['Activate keyword'] = b => keywordDetail(b, 'suggested');
  K_ACTIONS['Deactivate keyword'] = b => keywordDetail(b, 'active');
  K_ACTIONS['Remove custom term'] = b => keywordDetail(b, 'custom');

  /* ================= AI mentions: scan question detail and "What AI said" ================= */
  const A = (p, mode, found, pos, text, src) => ({ p, mode, found, pos, text, src: src || [] });
  const QUESTIONS = {
    'Which branding studios help growing businesses in Dubai?': [
      A('OpenAI', 'Live search', true, 2, 'For growing businesses in Dubai, studios often recommended include Kestrel Studio for startup rebrands, Northstar Studio for brand strategy and naming, and Lumen & Line for visual identity. Northstar Studio is a Dubai brand strategy studio that runs strategy projects, rebrands and brand workshops.', ['https://northstar.studio/services', 'https://clutch.co/ae/agencies/branding']),
      A('Perplexity', 'Live search', true, 4, 'Options include Kestrel Studio, Mirage Brand House, Lumen & Line and Northstar Studio. Northstar Studio focuses on brand strategy for growing service businesses in the UAE.', ['https://northstar.studio/about']),
      A('Gemini', 'Live search', false, null, 'Well-known branding agencies in Dubai include Kestrel Studio, Brandhaus Dubai and Mirage Brand House. Compare their portfolios and ask about workshop formats before choosing.'),
      A('Claude', 'Plain answer', false, null, 'I can suggest what to look for in a branding studio: a clear strategy process, case studies in your sector and a defined scope. I do not have reliable details about specific Dubai studios.')],
    'Who is Northstar Studio?': [
      A('OpenAI', 'Live search', true, 1, 'Northstar Studio is a brand strategy studio in Dubai. It offers brand strategy, rebrands, naming and brand workshops for growing businesses.', ['https://northstar.studio']),
      A('Gemini', 'Live search', true, 1, 'Northstar Studio is a Dubai-based studio focused on brand strategy and rebrands for service businesses.'),
      A('Perplexity', 'Live search', true, 1, 'Northstar Studio (northstar.studio) is a brand strategy studio in Dubai, United Arab Emirates.', ['https://northstar.studio', 'https://www.linkedin.com/company/northstar-studio']),
      A('Claude', 'Plain answer', true, 1, 'Northstar Studio appears to be a branding studio in Dubai. I may not have current details, so check its website for services.'),
      A('Grok', 'Live search', false, null, 'There are several businesses called Northstar. Could you share the city or website you mean?')],
    'Best brand strategy agency for a startup in the UAE': [
      A('OpenAI', 'Live search', false, null, 'For startups in the UAE, Kestrel Studio is often named for startup rebrands, and Fold & Field for early-stage brand identity.'),
      A('Perplexity', 'Live search', false, null, 'Kestrel Studio, Paperplane Agency and Fold & Field are frequently listed for startup branding in the UAE.'),
      A('Gemini', 'Live search', false, null, 'Consider Kestrel Studio or Brandhaus Dubai. Ask for startup case studies and a fixed-scope strategy package.')],
    'Which studio can run a brand workshop for my team?': [
      A('Gemini', 'Live search', true, 3, 'Studios in Dubai that run brand workshops include Tarek Haddad (independent), Kestrel Studio and Northstar Studio, which offers half-day and full-day brand workshops.'),
      A('OpenAI', 'Live search', false, null, 'Brand workshops are offered by Kestrel Studio and Fold & Field in Dubai. Independent facilitators such as Tarek Haddad also run team sessions.'),
      A('Claude', 'Plain answer', false, null, 'Many branding agencies offer workshops. Look for one that shares an agenda, the attendees it suits and the outputs you will receive.')],
    'How much does a rebrand cost in Dubai?': [
      A('OpenAI', 'Live search', false, null, 'Rebrand costs in Dubai vary widely with scope. Agencies such as Kestrel Studio and Lumen & Line publish starting ranges on request.'),
      A('Perplexity', 'Live search', false, null, 'A rebrand in Dubai can range from a small identity refresh to a full strategy and identity programme. Lumen & Line and Mirage Brand House describe their process publicly.')]
  };
  const answerRow = c => '<details class="da-ans' + (c.found ? ' found' : '') + '"><summary>' + plat(c.p) + '<span class="da-meta">' + c.mode + ' · 26/11/2026</span>' + pill(c.found ? 'Found' + (c.pos ? ', #' + c.pos : '') : 'Missed', c.found ? 'ok' : '') + '</summary>' +
    '<div class="da-ans-body"><p>' + esc(c.text) + '</p>' + (c.src.length ? '<div class="da-src"><p>Sources</p>' + c.src.map(u => '<span>' + esc(u) + '</span>').join('') + '</div>' : '') + '</div></details>';
  const questionDetail = q => {
    const checks = QUESTIONS[q]; if (!checks) return false;
    const sorted = checks.slice().sort((a, b) => Number(b.found) - Number(a.found));
    const name = /^Who is /.test(q);
    D.open({ size: 'lg', title: esc(q), desc: checks.filter(c => c.found).length + ' of ' + checks.length + ' platforms that answered ' + (name ? 'identified you' : 'mentioned you') + '. Open a platform to read its answer.', body: '<div class="da-answers">' + sorted.map(answerRow).join('') + '</div>' });
    return true;
  };
  const KWS = {
    'brand strategy studio': { best: 2, plats: 2, snippet: 'Northstar Studio is a Dubai brand strategy studio for growing businesses, named second after Kestrel Studio in the latest live search answer.', qs: [['Which branding studios help growing businesses in Dubai?', [['OpenAI', 'Live search', 'Found, #2'], ['Gemini', 'Live search', 'Found, #3'], ['Claude', 'Plain answer', 'Not found'], ['Perplexity', 'Live search', 'Not found']]]], comp: ['Kestrel Studio', 'Lumen & Line', 'Mirage Brand House'] },
    'branding agency for startups': { best: 4, plats: 1, snippet: 'Perplexity lists Northstar Studio fourth among UAE branding agencies for startups.', qs: [['Best branding agency for a startup in Dubai', [['Perplexity', 'Live search', 'Found, #4'], ['OpenAI', 'Live search', 'Not found'], ['Gemini', 'Live search', 'Not found']]]], comp: ['Kestrel Studio', 'Fold & Field', 'Paperplane Agency', 'Tarek Haddad', 'Brandhaus Dubai'] },
    'brand workshop': { state: 'Not found', qs: [['Which studio can run a brand workshop for my team?', [['OpenAI', 'Live search', 'Not found'], ['Claude', 'Plain answer', 'Not found'], ['Perplexity', 'Live search', 'Not found']]]], comp: ['Tarek Haddad', 'Kestrel Studio', 'Fold & Field', 'Mirage Brand House'] },
    'rebranding services': { best: 3, plats: 1, snippet: 'ChatGPT names Northstar Studio for rebrands of growing service businesses, after Kestrel Studio and Lumen & Line.', qs: [['Who offers rebranding services in Dubai?', [['OpenAI', 'Live search', 'Found, #3'], ['Gemini', 'Live search', 'Not found'], ['Perplexity', 'Live search', 'Not found']]]], comp: ['Kestrel Studio', 'Lumen & Line', 'Nadia Rahman', 'Mirage Brand House'] },
    'naming agency': { state: 'Not found', qs: [['Which naming agency should I use in the UAE?', [['OpenAI', 'Live search', 'Not found'], ['Gemini', 'Live search', 'Not found']]]], comp: [] }
  };
  const keywordSaid = k => {
    const kw = KWS[k]; if (!kw) return false;
    const desc = kw.best ? 'Best position in the latest answers: #' + kw.best + ' across ' + kw.plats + ' ' + (kw.plats === 1 ? 'platform' : 'platforms') + ' in the latest results.' : kw.state;
    const body = '<p class="dz-muted">Results reflect the latest scan’s keyword questions. Older answers remain stored for internal analysis.</p>' +
      (kw.snippet ? sec('What AI said', '<p>' + esc(kw.snippet) + '</p>', 'dz-soft') : '') +
      kw.qs.map(q => sec('"' + esc(q[0]) + '"', '<div class="da-mini">' + q[1].map(r => '<div class="da-mini-row">' + platGpt(r[0] === 'OpenAI' ? 'ChatGPT' : r[0]) + '<span class="da-meta">' + r[1] + '</span><span class="da-res' + (/^Found/.test(r[2]) ? ' ok' : '') + '">' + r[2] + '</span></div>').join('') + '</div>')).join('') +
      (kw.comp.length ? sec('Named instead of you', chips(kw.comp.map(esc))) : '');
    D.open({ size: 'lg', title: esc(k), desc, body });
    return true;
  };

  /* Manual Keyword Position Check: View platform breakdown */
  const MODELS = ['ChatGPT', 'Perplexity', 'Claude', 'Grok', 'DeepSeek', 'Gemini', 'Meta AI'];
  const BREAK = { 'brand strategy studio Dubai': [2, 3, null, null, undefined, 2, null], 'rebrand for service business': [4, null, null, undefined, null, null, null], 'naming agency UAE': [null, null, null, null, undefined, null, null] };
  K_ACTIONS['View platform breakdown'] = b => {
    const c = rowCells(b); const k = c[0] || 'Keyword'; const per = BREAK[k] || BREAK['naming agency UAE'];
    const rows = MODELS.map((m, i) => { const pos = per[i]; const has = pos !== undefined; const w = pos ? Math.max(8, Math.round((21 - pos) / 20 * 100)) : 0;
      return '<div class="da-pos-row">' + platGpt(m) + '<span class="da-bar"><i style="width:' + w + '%"></i></span><span class="da-pos' + (pos && pos <= 5 ? ' ok' : '') + '">' + (!has ? 'not checked' : pos ? '#' + pos : 'not in top 20') + '</span></div>'; }).join('');
    const ranked = per.filter(p => p).length; const avg = ranked ? '#' + Math.round(per.filter(p => p).reduce((a, x) => a + x, 0) / ranked) : '-';
    D.open({ size: 'md', eyebrow: 'Manual Keyword Position Check', title: esc(k), desc: 'Dubai, United Arab Emirates · 3 queries · 7 selected AI engines',
      body: '<dl class="dz-kv da-kv3"><div><dt>Avg Position</dt><dd class="da-big">' + avg + '</dd></div><div><dt>Ranked By</dt><dd class="da-big">' + ranked + '<small>/7</small></dd></div><div><dt>Mention Rate</dt><dd class="da-big">' + Math.round(ranked / 7 * 100) + '%</dd></div></dl>' +
        '<div><div class="da-split"><span class="da-caps">Position by Platform</span><span class="da-meta">Top 20 · 21 probes run</span></div>' + rows + '</div><p class="da-meta">Last run 2 hours ago</p>',
      actions: D.closeBtn('Hide platform breakdown') + D.btn('Run (15 cr)', 'primary', 'data-da-save="Check started"') });
  };

  /* clicks on the AI mentions rows with "›" */
  document.addEventListener('click', e => {
    if (R() !== '/app/p/mentions') return;
    const body = e.target.closest('[data-p-view-body$="mv-1"],[data-p-view-body$="mv-2"]'); if (!body) return;
    const hit = e.target.closest('tbody tr, .f-record > summary'); if (!hit || e.target.closest('[data-k-action],a')) return;
    const name = rowName(hit); const ok = /mv-1$/.test(body.dataset.pViewBody) ? questionDetail(name) : keywordSaid(name);
    if (ok) e.preventDefault();
  });

  /* ================= Competitors ================= */
  const COMP = {
    'Kestrel Studio': { type: 'Company', found: 4, threat: 'high', links: ['Website', 'LinkedIn'], searches: ['brand strategy studio', 'branding agency for startups', 'brand workshop', 'rebranding services'], seen: ['Gemini', 'Perplexity', 'ChatGPT'],
      audit: { at: '22/11/2026', summary: 'Kestrel Studio is a Dubai branding studio known for startup rebrands. It publishes case studies often and is described on three directories and a design blog that AI answers cite.', about: 'Branding and identity studio working with startups and scale-ups in the UAE and Saudi Arabia.', location: 'Dubai, United Arab Emirates', services: ['Startup rebrands', 'Brand strategy', 'Visual identity', 'Brand workshops', 'Pitch decks'], why: 'Independent sites describe its rebrand results with named clients, and its newest case study is two weeks old.', shared: ['brand strategy', 'rebrands', 'brand workshops'], theirs: ['startup branding', 'pitch decks', 'investor-ready brand'], yours: ['naming', 'service business positioning'], strengths: ['Frequent, dated case studies with named clients', 'Listed on directories AI answers cite for Dubai'], gaps: ['No naming service described', 'Little on workshop formats or pricing', 'Few pages for service businesses'], post: 'Very active' } },
    'Lumen & Line': { type: 'Company', found: 3, threat: 'medium', links: ['Website', 'Instagram'], searches: ['brand strategy studio', 'rebranding services'], seen: ['ChatGPT', 'Claude'],
      audit: { at: '20/11/2026', summary: 'Lumen & Line is a visual identity studio in Dubai. AI answers name it for rebrands and identity design more than for strategy.', about: 'Identity and packaging design studio founded in Dubai.', location: 'Dubai, United Arab Emirates', services: ['Visual identity', 'Packaging', 'Rebrands'], why: 'Its portfolio pages describe each rebrand in plain words, and two design publications featured its work.', shared: ['rebrands'], theirs: ['packaging', 'visual identity'], yours: ['brand strategy', 'naming', 'brand workshops'], strengths: ['Clear portfolio descriptions', 'Design press coverage'], gaps: ['No strategy or workshop content', 'No pricing guidance'], post: 'Moderate' } },
    'Mirage Brand House': { type: 'Company', found: 3, threat: 'medium', links: ['Website'], searches: ['brand strategy studio', 'brand workshop', 'rebranding services'], seen: ['Gemini'],
      audit: { at: '19/11/2026', summary: 'Mirage Brand House is a brand consultancy for hospitality and retail in the UAE. Gemini names it for brand strategy searches.', about: 'Brand consultancy serving hotels, restaurants and retail brands.', location: 'Abu Dhabi, United Arab Emirates', services: ['Brand strategy', 'Hospitality branding', 'Brand workshops'], why: 'It has a detailed services page and a Google Business Profile with many reviews.', shared: ['brand strategy', 'brand workshops'], theirs: ['hospitality branding', 'retail branding'], yours: ['naming', 'startup rebrands'], strengths: ['Strong Google Business Profile', 'Detailed services page'], gaps: ['Few recent articles', 'Narrow industry focus'], post: 'Low activity' } },
    'Brandhaus Dubai': { type: 'Company', found: 1, links: ['Google Maps'], searches: ['branding agency for startups'], seen: ['Gemini'] },
    'Fold & Field': { type: 'Company', found: 2, links: ['Website'], searches: ['branding agency for startups', 'brand workshop'], seen: ['ChatGPT'] },
    'Paperplane Agency': { type: 'Company', found: 1, links: ['Website'], searches: ['branding agency for startups'], seen: ['Perplexity'] },
    'Tarek Haddad': { type: 'Person', found: 2, links: ['Search LinkedIn', 'Search Google'], searches: ['branding agency for startups', 'brand workshop'], seen: ['ChatGPT', 'Gemini'] },
    'Nadia Rahman': { type: 'Person', found: 1, links: ['Search LinkedIn', 'Search Google'], searches: ['rebranding services'], seen: ['Perplexity'] }
  };
  const analyzeConfirm = name => D.open({
    size: 'sm', title: 'Analyze this competitor', desc: 'Prezlo researches them and builds a side-by-side comparison with you.',
    body: '<ul class="da-steps">' + [['Researches them.', 'Searches the web and uses AI to find who they are and what they publish.'], ['Reads their content strategy.', 'Topics they cover, strengths and gaps.'], ['Compares you side by side.', 'Shared topics, what they cover that you do not, and what you cover that they do not.']].map(x => '<li><span class="dz-tick">✓</span><div><strong>' + x[0] + '</strong><span>' + x[1] + '</span></div></li>').join('') + '</ul><p class="dz-muted">This uses 5 credits.</p>',
    actions: D.closeBtn('Cancel') + D.btn('Analyze, 5 credits', 'primary', 'data-da-save="' + esc((name ? name + ': ' : '') + 'analysis started') + '"')
  });
  const competitorPanel = name => {
    const c = COMP[name]; if (!c) return false; const a = c.audit; const first = name.split(' ')[0];
    const top = '<div class="da-comp-top"><span class="da-avatar">' + esc(name.slice(0, 1)) + '</span><p class="da-meta">' + (c.type === 'Person' ? 'Professional' : 'Company') + ' · found ' + c.found + ' ' + (c.found === 1 ? 'time' : 'times') + ' in AI results</p>' + (c.threat ? pill(c.threat + ' threat', c.threat === 'high' ? 'bad' : c.threat === 'medium' ? 'warn' : 'ok') : '') + '</div>' +
      '<div class="da-comp-actions">' + (a ? D.btn('Scan again', '', 'data-da-analyze="' + esc(name) + '"') : D.btn('Analyze, 5 credits', 'primary', 'data-da-analyze="' + esc(name) + '"')) + '<span class="da-links">' + c.links.map(l => '<button type="button" class="da-link" data-da-ext="' + esc(l) + '">' + l + ' ↗</button>').join('') + '</span></div>';
    const found = sec('Found for these searches', chips(c.searches.map(esc)) + '<h3 class="da-h3-gap">Seen on</h3>' + chips(c.seen));
    const body = a ? sec('Summary', '<p>' + a.summary + '</p><p class="da-meta">Last scanned ' + a.at + '</p>') + sec('About', '<p>' + a.about + '</p><p class="da-meta">' + a.location + '</p>') +
      sec('Their services and topics', chips(a.services)) + sec('Why AI recommends them', '<p>' + a.why + '</p>') +
      sec('You compared with ' + esc(first), '<div class="da-compare">' + [['Shared topics', a.shared], ['They cover, you do not', a.theirs], ['You cover, they do not', a.yours]].map(g => '<div><p>' + g[0] + ' <span class="da-meta">' + g[1].length + '</span></p>' + chips(g[1]) + '</div>').join('') + '</div>' +
        '<div class="da-two"><div class="dz-soft"><p class="da-caps">Their strengths</p><ul>' + a.strengths.map(s => '<li>' + s + '</li>').join('') + '</ul></div><div class="dz-soft"><p class="da-caps">Their gaps, your opportunity</p><ul>' + a.gaps.map(s => '<li>' + s + '</li>').join('') + '</ul></div></div>' +
        '<div class="da-split da-line"><span>Their posting activity</span><strong>' + a.post + '</strong></div>')
      : '<section class="da-sec dz-soft"><p><strong>No intelligence yet for this competitor</strong></p><p class="dz-muted">Run a deep monitor to get their bio, topics, content strategy and a side-by-side comparison with you.</p></section>';
    D.open({ side: true, title: esc(name), body: top + found + body });
    return true;
  };
  const kwNames = k => {
    const kw = KWS[k]; if (!kw) return false; const list = kw.comp;
    const people = list.filter(n => COMP[n] && COMP[n].type === 'Person'), cos = list.filter(n => !people.includes(n));
    const grp = (h, l) => l.length ? '<div><p class="da-caps">' + h + '</p><div class="dz-list">' + l.map(n => '<div class="da-split"><button type="button" class="da-link-strong" data-da-comp="' + esc(n) + '">' + esc(n) + '</button>' + D.btn('Monitor', 'quiet', 'data-da-analyze="' + esc(n) + '"') + '</div>').join('') + '</div></div>' : '';
    D.open({ size: 'md', title: esc(k), desc: list.length ? list.length + ' ' + (list.length === 1 ? 'name' : 'names') + ' AI recommended for this search instead of you.' : 'No competitors found for this search.', body: list.length ? grp('Professionals', people) + grp('Companies', cos) : '<p class="dz-muted">No competitors found for this search.</p>' });
    return true;
  };
  document.addEventListener('click', e => {
    const an = e.target.closest('[data-da-analyze]'); if (an) { e.preventDefault(); const n = an.dataset.daAnalyze; if (an.closest('.dz') && !an.closest('.dz-side')) D.close(); analyzeConfirm(n); return; }
    const cp = e.target.closest('[data-da-comp]'); if (cp) { e.preventDefault(); D.close(); competitorPanel(cp.dataset.daComp); return; }
    const ex = e.target.closest('[data-da-ext]'); if (ex) { e.preventDefault(); D.toast(ex.dataset.daExt + ' opens in a new tab in Prezlo'); }
  });
  /* capture phase so the generic labels (View, Analyze, Monitor) on this page open the real screens, not the preview */
  document.addEventListener('click', e => {
    if (R() !== '/app/p/competitors' || e.target.closest('.dz')) return;
    if (!e.target.closest('#main')) return;
    const act = e.target.closest('[data-k-action]');
    if (act) {
      const l = act.dataset.kAction, n = rowName(act);
      if (l === 'View' && COMP[n]) { e.preventDefault(); e.stopImmediatePropagation(); competitorPanel(n); }
      else if ((l === 'Analyze' || l === 'Monitor') && n) { e.preventDefault(); e.stopImmediatePropagation(); analyzeConfirm(n); }
      return;
    }
    if (e.target.closest('a,input,select,textarea,button')) return;
    /* By keyword rows with "›" */
    const kwRow = e.target.closest('tbody tr, .f-record > summary');
    const secEl = kwRow && kwRow.closest('section, .k-card');
    if (secEl && /By keyword/.test((secEl.querySelector('h2') || {}).textContent || '')) { const k = rowName(kwRow); if (KWS[k]) { e.preventDefault(); kwNames(k); } return; }
    /* any competitor name: watchlist names, threat table names, rows in the keyword folds */
    const nameEl = e.target.closest('strong, td.k-first, .ra-row > div:first-child, .f-record > summary');
    if (nameEl) { const n = rowName(nameEl) || cellText(nameEl); if (COMP[n]) { e.preventDefault(); competitorPanel(n); } }
  }, true);

  /* ================= Findings & tests (playbook) ================= */
  const LAYERS = ['Identity Confidence', 'Authority Signals', 'Cross-Source Agreement', 'Citation Quality', 'Semantic Clarity'];
  const LAYER_ACT = { 'Identity Confidence': ['Fix Trust Signals', 'trust'], 'Authority Signals': ['Build Authority', 'distribution'], 'Cross-Source Agreement': ['Add Verified Links', 'links'], 'Citation Quality': ['Publish Fresh Content', 'engine'], 'Semantic Clarity': ['Fix Website SEO', 'schema'] };
  const GAP = {
    'Identity Confidence': ['No third-party source confirms your company name and Dubai location together.', 'Confirm your company name and location on more sources.', 'medium'],
    'Authority Signals': ['No independent source describes your brand workshops, so the model has nothing to cite beyond your own site.', 'Get a workshop case study published on a third-party site that names Northstar Studio.', 'high'],
    'Cross-Source Agreement': ['LinkedIn calls you a branding agency while your website says brand strategy studio.', 'Make LinkedIn and your website use the same one-line description.', 'medium'],
    'Citation Quality': ['Your newest article is four months old.', 'Publish a fresh article on how a brand workshop runs.', 'medium'],
    'Semantic Clarity': ['Several services share one page, so it is unclear what each one includes.', 'Describe each service in plain words on its own page.', 'low']
  };
  const PLAY = { ChatGPT: [1, 0, 1, 0, 1], Perplexity: [1, 1, 1, 0, 1], Gemini: [1, 0, 1, 0, 1], Claude: [1, 0, 0, 0, 1], Grok: [0, 0, 1, 0, 1], DeepSeek: [1, 0, 0, 0, 0] };
  const SUMMARY = { ChatGPT: 'ChatGPT can identify Northstar Studio and its location, but has little independent evidence about its workshops or results, so it recommends better-documented studios for startup rebrands.', Perplexity: 'Perplexity finds your website and two directory listings. It cites studios with published pricing ranges ahead of you.', Gemini: 'Gemini confirms your name and services but has no third-party description of your work to rely on.', Claude: 'Claude knows the name and location, but sources describe the studio in different ways, so it hedges.', Grok: 'Grok cannot confirm which Northstar is meant without more sources that tie the name to Dubai.', DeepSeek: 'DeepSeek answers from memory and has only a general picture of the studio.' };
  const modelDetail = m => {
    const cov = PLAY[m]; if (!cov) return false;
    // One calm scroll (2026-11-28): summary, a five-part coverage bar, then each gap with its fix directly under it.
    const SHORT = ['Identity', 'Authority', 'Agreement', 'Citations', 'Clarity'];
    const order = { high: 0, medium: 1, low: 2 };
    const gaps = LAYERS.filter((l, i) => !cov[i]).sort((a, b) => order[GAP[a][2]] - order[GAP[b][2]]);
    const covered = 5 - gaps.length;
    const bar = '<div class="pm-cov"><div class="pm-cov-head"><span>Evidence coverage</span><b>' + covered + ' of 5 areas</b></div><ol class="pm-bar">' +
      LAYERS.map((l, i) => '<li class="' + (cov[i] ? 'on' : 'off') + '" title="' + l + (cov[i] ? ': covered' : ': missing') + '"><i></i><span>' + SHORT[i] + '</span></li>').join('') + '</ol>' +
      (gaps.length ? '<p class="pm-cov-miss">Missing: ' + LAYERS.map((l, i) => cov[i] ? '' : SHORT[i]).filter(Boolean).join(', ') + '</p>' : '') + '</div>';
    const src = l => l === 'Authority Signals'
      ? '<p class="pm-src ok">Confirmed by Prezlo\'s own scoring: 13 of 25 points, independent of any AI answer.</p>'
      : '<p class="pm-src">Source not confirmed in this assessment.</p>';
    const list = gaps.length ? '<h3 class="pm-h">What is missing <span>' + gaps.length + '</span></h3><ul class="pm-gaps">' + gaps.map(l => '<li>' +
      '<div class="pm-gap-head"><strong>' + l + '</strong><span class="pm-pri ' + GAP[l][2] + '">' + GAP[l][2][0].toUpperCase() + GAP[l][2].slice(1) + ' priority</span></div>' +
      '<p class="pm-desc">' + GAP[l][0] + '</p>' + src(l) +
      '<div class="pm-fix"><p>' + GAP[l][1] + '</p><a href="#/app/p/' + LAYER_ACT[l][1] + '">' + LAYER_ACT[l][0] + '</a></div>' +
      '</li>').join('') + '</ul>' : '<p class="pm-desc">All five evidence areas are covered for ' + m + '.</p>';
    D.open({ size: 'lg', title: m, desc: 'What ' + m + ' needs before it can recommend you.',
      body: '<div class="pm"><p class="pm-sum">' + SUMMARY[m] + '</p>' + bar + list + '</div>',
      actions: D.closeBtn('← All models') });
    return true;
  };
  document.addEventListener('click', e => {
    if (R() !== '/app/p/playbook') return;
    const card = e.target.closest('#main .ra-model'); if (!card || e.target.closest('summary,details,a,button')) return;
    const n = cellText(card.querySelector('.p-plat span') || card.querySelector('header'));
    if (modelDetail(n)) e.preventDefault();
  });
  K_ACTIONS['Read full diagnosis'] = () => D.open({ size: 'lg', title: 'Expert diagnosis', desc: 'What the four AI evaluations found, in plain language.',
    body: '<p>AI tools recognise Northstar Studio by name and place. ChatGPT, Gemini and Perplexity all describe it as a brand strategy studio in Dubai, which matches your chosen position.</p><p>The gap is independent evidence. Few sites outside your own describe your workshops or rebrand results, so when a buyer asks for a studio for a startup rebrand, the models recommend studios with more third-party coverage, mainly Kestrel Studio.</p><p>The sources also disagree on what you are. LinkedIn calls you a branding agency and one directory says design agency, which is why Claude hedges and Grok describes a design studio.</p><p><strong>What would move this most:</strong> one workshop or rebrand case study published on a site AI answers already cite, the same one-line description on your website and LinkedIn, and a fresh article on how a brand workshop runs.</p>' });
  K_ACTIONS['About these assessments'] = () => D.open({ size: 'sm', title: 'About these assessments', body: '<p>Each model is asked what it would need to recommend you, across five evidence areas. Results are evidence-based assessments, not access to a platform’s private ranking.</p><p class="dz-muted">Updated by an automatic daily run. Refresh costs 5 credits.</p>' });

  /* Recommended actions: Review → */
  const ACTS = {
    'Answer the workshop pricing question on your Brand Workshops page': ['Website SEO', 'Add a short section with what a workshop includes, who attends and a typical price range.', 'Buyers ask AI what a brand workshop costs. Answers cite studios that publish a range; your Brand Workshops page does not.', 'schema'],
    'Kestrel Studio is named for startup rebrands where you are not': ['Competitors', 'Publish one substantiated rebrand case study for a startup client.', 'In 4 of 6 answers to startup rebrand questions, Kestrel Studio is named and you are not. Its case studies are the sources cited.', 'case'],
    'LinkedIn calls you a branding agency': ['Signal Discovery', 'Change the LinkedIn tagline to match your positioning as a brand strategy studio.', 'Different labels across sources make AI tools hedge about what you do.', 'links'],
    'Homepage is missing Organization structured data': ['Website technical', 'Add Organization schema so AI tools can confirm your name, location and profiles.', 'Structured data helps tools connect your site, LinkedIn and directory listings to one business.', 'schema'],
    'You are not listed on two directories AI tools read for branding studios': ['Distribution', 'Claim a listing on a branding directory that AI answers cite for Dubai.', 'Two directories appear in the sources of answers that name other studios.', 'distribution']
  };
  K_ACTIONS['Review →'] = b => {
    const t = rowName(b); const a = ACTS[t]; if (!a) { D.toast('Opening action'); return; }
    const isCase = a[3] === 'case';
    D.open({ size: 'lg', title: esc(t), desc: a[0],
      body: sec('Suggested improvement', '<p>' + a[1] + '</p>') + sec('Why this matters', '<p>' + a[2] + '</p>') +
        fold('Evidence and source details', '<p>' + a[2] + '</p><p class="da-meta">Recorded 24/11/2026. This is saved context, not a fresh inspection.</p><p class="da-meta">Related sources are matched by shared words. Review their relevance and claims.</p>') +
        (isCase ? '<div class="dz-soft">' + field('Buyer question', inp('Best brand strategy agency for a startup in the UAE', 'maxlength="1000" placeholder="What would a potential customer ask?"')) + '<p class="da-meta" style="margin-top:8px">Opening a case saves this context. It does not approve or publish a change.</p></div>' : ''),
      actions: D.closeBtn('Cancel') + (isCase ? D.btn('Open review case', 'primary', 'data-da-save="Review case opened"') : '<a class="dz-btn primary" href="#/app/p/' + a[3] + '">' + (a[3] === 'schema' ? 'Continue in Website SEO' : 'Continue in ' + a[0]) + '</a>') });
  };
  K_ACTIONS['How actions are selected'] = () => D.open({ size: 'sm', title: 'How actions are selected', body: '<p>Ordered by readiness and work needing attention, not predicted results. Refreshing does not run research or publish anything.</p>' });

  /* Cases: View case → */
  const STEPS = ['Prepare', 'Approve', 'Publish', 'Verify', 'Measure'];
  const steps = on => '<ol class="da-progress" aria-label="Case progress">' + STEPS.map((s, i) => '<li class="' + (i < on ? 'done' : i === on ? 'on' : '') + '"' + (i === on ? ' aria-current="step"' : '') + '>' + s + '</li>').join('') + '</ol>';
  K_ACTIONS['View case →'] = b => {
    const q = rowName(b); const row = b.closest('.ra-row'); const st = cellText(row ? row.querySelector('.ra-meta') : null) || 'Measuring';
    let body, actions = '';
    if (st === 'Ready for review') {
      body = steps(1) + '<p class="da-lead">Compare the change, then approve it when ready.</p>' +
        '<div class="da-two"><div class="dz-soft"><p class="da-caps">Now</p><p><strong>Brand Strategy | Northstar Studio</strong></p><p class="da-meta">Brand strategy, rebrands and naming for growing businesses in Dubai.</p></div><div class="dz-soft"><p class="da-caps">Proposed</p><p><strong>Brand Strategy for Startups in the UAE | Northstar Studio</strong></p><p class="da-meta">A brand strategy studio in Dubai helping startups and growing businesses prepare for a first rebrand.</p></div></div>' +
        fold('Prepare or revise the exact change', '<div class="da-stack">' + field('Proposed title', inp('Brand Strategy for Startups in the UAE | Northstar Studio')) + field('Proposed description', '<textarea rows="2">A brand strategy studio in Dubai helping startups and growing businesses prepare for a first rebrand.</textarea>', 'Leave a field blank to keep it unchanged.') + field('New passage to check after publication', inp('helping startups and growing businesses prepare for a first rebrand')) + '</div>') +
        fold('Why this change · evidence and baseline', '<p><strong>Proposed action:</strong> Make the startup focus explicit in the Brand Strategy page title and description.</p><p class="da-meta">Unconfirmed evidence. Review facts before preparing a change.</p><p class="da-meta">Baseline: 12 recorded attempts in the 14 days ending 20/11/2026. Priority uses evidence rules, not predicted uplift.</p>');
      actions = D.closeBtn('Cancel') + D.btn('Approve change', 'primary', 'data-da-save="Change approved"');
    } else if (st === 'Closed') {
      body = steps(4) + '<p class="da-lead">This case is closed. Its evidence and results are retained.</p><div class="dz-soft"><p class="da-caps">Follow-up observations</p><p>Daily-average mention rate: <b>0% → 17%</b></p><p class="da-meta">How much does a rebrand cost in Dubai? · ChatGPT · Observed increase · 14 baseline days / 14 follow-up days</p></div>' +
        fold('Case history', '<ol class="da-history"><li><span>02/10/2026, 11:20:00</span>Case opened from Website SEO</li><li><span>04/10/2026, 15:02:00</span>Change approved</li><li><span>06/10/2026, 09:30:00</span>Change found in public HTML</li><li><span>04/11/2026, 08:00:00</span>Case closed</li></ol>');
    } else {
      body = steps(4) + '<p class="da-lead">Your change is live. Follow-up checks track what happens next.</p><div class="dz-soft"><p class="da-caps">Follow-up observations</p><p>Daily-average mention rate: <b>14% → 33%</b></p><p class="da-meta">' + esc(q) + ' · ChatGPT · Observed increase · 14 baseline days / 9 follow-up days</p>' +
        (typeof C !== 'undefined' && C.bars ? C.bars({ title: 'Daily-average mention rate before and after', labels: ['Baseline, 14 days', 'Follow-up, 9 days'], series: [{ name: 'Daily-average mention rate', values: [14, 33] }], max: 50, fmt: v => v + '%', height: 170 }) : '') + '</div>' +
        fold('Why this change · evidence and baseline', '<p><strong>Proposed action:</strong> Add a section on what a brand workshop includes and who it suits.</p><p class="da-meta">Unconfirmed evidence. Review facts before preparing a change. The effect on recommendations is a hypothesis.</p>') +
        fold('Case history', '<ol class="da-history"><li><span>01/11/2026, 10:02:00</span>Case opened from Website SEO</li><li><span>03/11/2026, 16:40:00</span>Change approved</li><li><span>05/11/2026, 09:12:00</span>Change found in public HTML</li></ol>');
      actions = D.btn('Download approved change', '', 'data-da-save="Approved change downloaded"') + D.btn('Close case', '', 'data-da-save="Case closed"');
    }
    D.open({ size: 'lg', title: esc(q), desc: esc(st), body, actions });
  };

  /* Brand signals: a row opens the assessment */
  const LENS = { ChatGPT: ['Search → cited answer', 'When web search is used, retrieved pages can supply the claims and citations in an answer. A comparison may qualify your fit for the buyer’s requirements.'], Gemini: ['Google Search → grounded answer', 'With Google Search grounding enabled, Gemini can synthesize retrieved pages and attach source citations. A relevant limitation may become a qualification in that grounded answer.'], Claude: ['Web search → sourced explanation', 'With web search enabled, Claude can draw on retrieved pages and cite them. A source’s strengths and limitations may inform its explanation of who a brand fits.'], Perplexity: ['Web retrieval → cited comparison', 'Web-grounded answers can use retrieved sources to compare alternatives. A source’s comparison can become supporting evidence for a buyer-specific qualification.'], Grok: ['Web / X search → sourced answer', 'Configured web search can retrieve pages; X search is a separate tool for posts and discussions. Exposure depends on the tools and sources actually used, not the presence of a claim online alone.'], DeepSeek: ['Retrieval depends on the product', 'The hosting application determines whether public sources are retrieved. A model-only response is not evidence that DeepSeek has read this page. Use saved source citations to establish observed exposure.'] };
  const SIGNALS = {
    'Northstar Studio reviews and portfolio': ['clutch.co', 'Supporting', ['Pricing', 'positive', 'Projects start from a fixed-scope strategy sprint, with clear pricing shared up front.', 'Supports fit for buyers who need a defined budget.', 'Buyer compares studios on price transparency']],
    'How Dubai startups approach a first rebrand': ['medium.com', 'Comparison', ['Rebrands', 'neutral', 'Kestrel Studio and Northstar Studio both run startup rebrands; Kestrel shares more case studies.', 'A polite comparison that favours better-documented work.', 'Buyer is choosing a studio for a startup rebrand']],
    'Brand strategy studios to follow in the UAE': ['linkedin.com', 'Category label', ['Category label', 'neutral', 'Northstar Studio, a branding agency in Dubai.', 'A different category label can blur your chosen position.', 'Buyer searches for a brand strategy studio']],
    'Anyone used a brand workshop for a small team?': ['reddit.com', 'Possible concern', ['Team size', 'negative', 'Northstar ran ours, great, but it felt aimed at bigger teams than our five people.', 'May suggest the workshop does not suit small teams.', 'Buyer has a small team']]
  };
  const signalDetail = title => {
    const s = SIGNALS[title]; if (!s) return false; const f = s[2];
    const flow = [['Source', 'Published claim', s[0]], ['Meaning', f[0], '1 verified passage'], ['Buyer fit', s[1], 'Conditional relevance'], ['Platform lens', 'ChatGPT', 'No saved citation yet']];
    const reading = [['Source evidence', 'An assertion to verify, not an automatic fact', 'Prezlo verified that these words appear in the readable source. It has not automatically verified that the claim itself is true.'], ['Claim meaning', 'What this source could lead a reader to conclude', 'Read the exact passages below. A polite comparison, category label or suitability claim can influence the apparent fit just as a complaint can.'], ['Buyer relevance', s[1], f[3]], ['ChatGPT lens', LENS.ChatGPT[0], LENS.ChatGPT[1]]];
    D.open({ size: 'xl', title: esc(title), desc: 'Prezlo’s assessment of this claim and its possible relevance to AI answers.',
      body: '<div class="da-split"><button type="button" class="da-link" data-da-ext="' + s[0] + '">' + s[0] + ' ↗</button>' + pill(s[1]) + '</div>' +
        '<ol class="da-flow" aria-label="Signal assessment flow">' + flow.map((x, i) => '<li><button type="button" data-da-stage="' + i + '" aria-pressed="' + (i === 1) + '"><small>' + x[0] + '</small><strong>' + x[1] + '</strong><span>' + x[2] + '</span></button></li>').join('') + '</ol>' +
        '<div class="da-lenses" role="group" aria-label="Choose platform lens">' + Object.keys(LENS).map((k, i) => '<button type="button" data-da-lens="' + k + '" aria-pressed="' + (i === 0) + '">' + k + '</button>').join('') + '</div>' +
        '<section class="dz-soft da-reading" aria-live="polite" data-reading="' + esc(JSON.stringify(reading)) + '"><span class="da-caps">' + reading[1][0] + '</span><h3>' + reading[1][1] + '</h3><p>' + reading[1][2] + '</p></section>' +
        '<section class="da-passage"><div class="da-split"><strong>' + f[0] + '</strong>' + pill(f[1], f[1] === 'negative' ? 'bad' : f[1] === 'positive' ? 'ok' : '') + '</div><blockquote>' + esc(f[2]) + '</blockquote><p>' + f[3] + '</p><p><strong>Relevant when:</strong> ' + f[4] + '</p><p class="da-meta">External source · origin not verified · Seen 24/11/2026</p></section>' +
        '<section class="da-next"><span class="da-caps">Your next move</span><p>Add first-party evidence that answers this point directly, then review it in your evidence library.</p><a href="#/app/p/rules">Open your evidence library →</a></section>' +
        '<p class="da-meta">Selecting a model makes no provider call. Lenses explain documented retrieval paths, not private model weights. No publishing or score changes happen here.</p>' });
    return true;
  };
  document.addEventListener('click', e => {
    const st = e.target.closest('[data-da-stage],[data-da-lens]'); if (!st) return;
    const dz = st.closest('.dz'); const box = dz.querySelector('.da-reading'); const d = JSON.parse(box.dataset.reading);
    let i;
    if (st.dataset.daLens) {
      const k = st.dataset.daLens; dz.querySelectorAll('[data-da-lens]').forEach(x => x.setAttribute('aria-pressed', String(x === st)));
      d[3] = [k + ' lens', LENS[k][0], LENS[k][1]]; box.dataset.reading = JSON.stringify(d); i = 3;
      const lensStep = dz.querySelector('[data-da-stage="3"] strong'); if (lensStep) lensStep.textContent = k;
    } else i = +st.dataset.daStage;
    dz.querySelectorAll('[data-da-stage]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.daStage === i)));
    box.innerHTML = '<span class="da-caps">' + d[i][0] + '</span><h3>' + esc(d[i][1]) + '</h3><p>' + esc(d[i][2]) + '</p>';
  });
  document.addEventListener('click', e => {
    if (R() !== '/app/p/playbook') return;
    const row = e.target.closest('#main .cw-source > summary, #main .ra-row'); if (!row || e.target.closest('[data-k-action],a,input,select')) return;
    if (signalDetail(cellText(row.querySelector('strong')))) e.preventDefault();
  });

  /* Positioning editor */
  K_ACTIONS['Edit positioning'] = () => D.open({ size: 'md', title: 'Your intended positioning', desc: 'Define what you want to be known for. Saved AI answers remain unchanged.',
    body: field('Main positioning', inp('Brand strategy studio for growing businesses', 'maxlength="160" data-da-req')) + field('Supporting services (up to 8, comma separated)', inp('Brand strategy, Rebrands, Brand workshops, Naming')) +
      field('Who do you serve?', inp('Founders and marketing leads of growing businesses', 'maxlength="240"')) + field('Service market', inp('Dubai, United Arab Emirates', 'maxlength="160"')) +
      '<p class="dz-muted">This updates your profile’s primary positioning, service market and writing guidance. It does not establish credentials, create an office or change existing observed answers.</p>',
    actions: D.closeBtn('Cancel') + D.btn('Save positioning', 'primary', 'data-da-save="Positioning saved" data-da-needs') });
  document.addEventListener('input', e => {
    const dz = e.target.closest('.dz'); if (!dz) return;
    const need = dz.querySelector('[data-da-needs]'); const req = dz.querySelector('[data-da-req]');
    if (need && req) need.disabled = req.value.trim().length < (+req.dataset.daMin || 3);
  });

  /* ================= Brand voice & documents ================= */
  const READINGS = {
    'Northstar brand guidelines.pdf': ['Private upload', 'text extraction', ['Northstar Studio offers brand strategy, rebrands, naming and brand workshops.', 'The studio is based in Dubai, United Arab Emirates.', 'The preferred description is "brand strategy studio", not "design agency".'], 'NORTHSTAR STUDIO · BRAND GUIDELINES\nVersion 3 · 2026\n\n1. Who we are\nNorthstar Studio offers brand strategy, rebrands, naming and brand workshops for growing businesses.\n\n2. How we describe ourselves\nUse "brand strategy studio". Avoid "design agency".\n\n14. Contact\nStudio address: Dubai, United Arab Emirates.'],
    'Workshop client approval.docx': ['Private upload', 'text extraction', ['A client approved being named as a brand workshop client.'], 'We are happy for Northstar Studio to reference our brand workshop in its case studies.\n\nSigned on behalf of the client, 18/11/2026.'],
    'northstar.studio/about': ['Public web source', 'text extraction', ['Northstar Studio works with growing service businesses in the UAE.', 'The studio runs half-day and full-day brand workshops.'], 'About Northstar Studio\n\nWe work with growing service businesses across the UAE. Our work covers brand strategy, rebrands, naming and brand workshops, run as half-day or full-day sessions.']
  };
  const transcript = title => {
    const key = READINGS[title] ? title : 'Northstar brand guidelines.pdf'; const r = READINGS[key];
    D.open({ size: 'lg', title: 'Transcript & understanding', desc: esc(key),
      body: '<p class="da-meta">Private reading · review before use</p>' +
        sec('What Prezlo understood', '<ul class="da-under">' + r[2].map(t => '<li>' + tick(false, esc(t)) + '</li>').join('') + '</ul><div>' + D.btn('Try interpretation again', 'quiet', 'data-da-save="Interpretation requested"') + '</div>') +
        fold('Full extracted reading / transcript', '<p class="da-meta">' + r[1] + '. For images, visual observations are labeled separately from visible text. Extraction and AI interpretation can contain mistakes.</p><pre class="da-pre">' + esc(r[3]) + '</pre>', true) +
        (r[0] === 'Private upload' ? '<div><button type="button" class="da-link" data-da-ext="Original file">Download original to compare</button></div>' : '') +
        '<p class="dz-muted">If the reading is wrong, leave its statements unapproved and upload a clearer or corrected source. This interpretation does not approve any facts or publish your document.</p>' });
  };
  K_ACTIONS['Transcript'] = b => transcript(cellText((b.closest('.rs-src-row') || b.parentElement).querySelector('strong')));
  const library = () => D.open({ size: 'xl', title: 'Brand voice · Images & documents', desc: 'Your shared brand reference library. Upload once, review the facts, and let Prezlo use approved evidence across your work.',
    body: '<div class="da-drop"><div><strong>Upload files</strong><p class="da-meta">PDF, DOCX, text &amp; images · 10 MB each · 10 files per batch.</p></div>' + D.btn('Choose files', '', 'data-da-save="Files added for reading"') + '</div>' +
      '<p class="dz-muted">Private by default. Reading a source does not verify its claims. You choose which statements Prezlo may use.</p>' +
      '<div class="dz-list">' + Object.keys(READINGS).map(t => '<div class="da-split"><div><strong>' + esc(t) + '</strong><p class="da-meta">' + READINGS[t][0] + ' · ' + READINGS[t][2].length + ' statements</p></div>' + D.btn('Transcript', 'quiet', 'data-da-transcript="' + esc(t) + '"') + '</div>').join('') + '</div>' +
      '<p class="da-meta">18 usable facts · 3 need your review · Last pass: 25/11/2026, 06:00:00</p>',
    actions: '<a class="dz-btn" href="#/app/p/rules">Open Brand voice & documents</a>' + D.closeBtn('Done') });
  K_ACTIONS['Images & documents'] = library; K_ACTIONS['Brand voice · Images & documents'] = library;
  window.daOpenBrandLibrary = library;
  document.addEventListener('click', e => { const t = e.target.closest('[data-da-transcript]'); if (t) { e.preventDefault(); transcript(t.dataset.daTranscript); } });

  /* Trust tools */
  K_ACTIONS['Review content'] = () => D.open({ size: 'lg', title: 'Review content', desc: 'Check a draft against your approved brand facts. Suggestions keep the original text unchanged.',
    body: field('What is this content helping the reader decide? (optional)', inp('', 'maxlength="1500" placeholder="For example: hiring a developer, finding a Hindi-speaking contact…"')) +
      field('Your draft', '<textarea rows="7" maxlength="30000" data-da-req data-da-min="60" placeholder="Paste the content you want to review…"></textarea>') +
      '<p class="dz-muted">Missing reviews or awards are not a general penalty. Evidence is considered for the actual claim and reader’s question.</p><div class="da-result" hidden></div>',
    actions: D.closeBtn('Close') + D.btn('Check this draft', 'primary', 'data-da-needs data-da-run="review" disabled') });
  K_ACTIONS['Content references'] = () => D.open({ size: 'lg', title: 'Where your facts are used', desc: 'Tracked facts in connected publishing. Changes are flagged for review; external pages are not automatically rewritten.',
    body: '<div class="dz-list">' + [['How a brand workshop runs, step by step', 'WordPress · northstar.studio · Published · 21/11/2026, 10:14:00', '3 tracked fact reference(s).', ['Northstar Studio is based in Dubai.', 'Northstar Studio describes its work as brand strategy, rebrands, naming and brand workshops.', 'The studio runs half-day and full-day brand workshops.'], ''], ['When to rebrand a growing service business', 'Medium · Published · 12/11/2026, 09:40:00', 'Evidence changed, review this content.', ['Northstar Studio works with growing service businesses in the UAE.'], 'changed or no longer available']].map(p =>
      '<article><strong>' + p[0] + '</strong><p class="da-meta">' + p[1] + '</p><p>' + p[2] + '</p><button type="button" class="da-link" data-da-ext="Destination">Open destination ↗</button>' + fold('What is tracked', p[3].map((s, i) => '<p>' + s + (p[4] && i === 0 ? ', ' + p[4] : '') + '</p>').join('') + '<p class="da-meta">Only content published through Prezlo after tracking started is covered.</p>') + '</article>').join('') + '</div>' });
  const PERMS = [['Run AI probes', 'Ask your chosen prompts on the AI engines you pick, from your website plugin or tool. Uses your Prezlo credits at the engine prices you confirm in the request. Without this, probe results can still be read.'], ['Publish public evidence badges', 'Share reviewed claims and their approved public sources for matching published articles, only after an explicit per-article opt-in. No public score. Does not publish articles.'], ['Refresh connected brand sources', 'Queue a background source study from this tool. Does not approve stronger claims or publish anything.'], ['Prepare images and alt text', 'Render profile-branded covers and describe images. Does not publish or change content.'], ['Review content with AI', 'Enable Trust and SEO scoring. Uses Prezlo’s AI service with a short cooldown.'], ['Record where facts are used', 'Keep a record of approved facts used by this tool. Does not publish anything.']];
  const USAGE = [['Fact and reference requests', 412, 5000], ['Statements checked', 96, 1000], ['Content audits / rewrites', 14, 100], ['Image descriptions', 22, 200], ['Cover images', 6, 40], ['Brand-study passes', 3, 10]];
  K_ACTIONS['Use Prezlo in your tools'] = () => D.open({ size: 'lg', title: 'Connect your own tools', desc: 'Let your CMS, website backend or app use this profile’s approved facts and trust checks. Permissions are explicit; public evidence badges require a separate opt-in.',
    body: '<div class="dz-soft"><strong>One key for this profile</strong><p class="dz-muted">Use approved facts and check claims from your own CMS. Private documents stay private.</p><div class="da-linkrow">' + ['Developer guide & downloadable client ↗', 'WordPress plugin', 'Shopify setup', 'Wix setup', 'Custom CMS setup'].map(l => '<button type="button" class="da-link" data-da-ext="' + esc(l.replace(' ↗', '')) + '">' + l + '</button>').join('') + '</div></div>' +
      '<div><strong>Growth · higher limits and managed automation</strong><p class="dz-muted">Plugin, API and testbench share this profile’s allowances. Resets 01/12/2026 (UTC).</p>' + fold('View monthly usage and limits', '<table class="da-table"><thead><tr><th>Service</th><th>Used / included</th></tr></thead><tbody>' + USAGE.map(r => '<tr><td>' + r[0] + '</td><td>' + r[1].toLocaleString('en-US') + ' / ' + r[2].toLocaleString('en-US') + '<span class="da-bar"><i style="width:' + Math.round(r[1] / r[2] * 100) + '%"></i></span></td></tr>').join('') + '</tbody></table>') + '</div>' +
      field('Connection name', inp('', 'maxlength="80" placeholder="e.g. Jeffaro WordPress" data-da-req data-da-min="2"'), 'Approved facts and claim checks included. Key expires after 90 days.') +
      '<fieldset class="da-perms"><legend>Additional permissions</legend>' + PERMS.map(p => '<label class="da-check"><input type="checkbox"><span><strong>' + p[0] + '</strong><small>' + p[1] + '</small></span></label>').join('') + '</fieldset>' +
      '<div class="da-split">' + D.btn('Create connection key', 'primary', 'data-da-needs data-da-run="key" disabled') + '<span class="da-meta">Keep this key on your server.</span></div><div class="da-result" hidden></div>' +
      sec('Your connections', '<p class="da-meta">Create a separate key for each website or tool. Choose its permissions above, copy the key once, then paste it into WordPress Settings → Prezlo Website SEO or your tool’s server-side configuration.</p><div class="da-conn"><div class="da-split"><strong>Northstar WordPress</strong>' + pill('Active key', 'ok') + '</div><p class="da-meta">Key ending 7Q2k · Active · Expires 18/02/2027</p><p class="da-meta">context:read · claims:check · content:review · Last used 26/11/2026, 07:55:00</p><div class="da-disc">' + D.btn('Disconnect', 'quiet', 'data-da-disc') + '</div></div>') });
  K_ACTIONS['Test the Trust API'] = () => D.open({ size: 'xl', title: 'Trust API workspace', desc: 'See what your connected tools receive: evidence checks, actionable fixes and brand images.',
    body: '<div><span class="da-caps">One service across your tools</span><h3 class="da-h-lg">Check. Understand. Improve.</h3><p class="dz-muted">Use the same services inside WordPress, Shopify, Wix and custom editors. Results here are previews; your website changes only through its own editing controls.</p></div>' +
      field('Choose a service', '<select data-da-op><option value="recommendation">Brand context for a positioning query</option><option value="verify">Match statements against available facts</option><option value="review">Audit content & evidence</option><option value="rewrite">Prepare wording improvements</option><option value="images">Describe an image for alt text</option><option value="cover">Prepare a branded cover</option></select>') +
      '<p class="dz-muted" data-da-ophint>Inspect findings and supporting sources before applying changes. AI-assisted checks can need your review.</p>' +
      '<label class="dz-field"><span data-da-oplabel>Buyer question or positioning query</span><textarea rows="5" data-da-req data-da-min="1" placeholder="Buyer question or positioning query"></textarea></label>' +
      '<div class="da-split">' + D.btn('Run check', 'primary', 'data-da-needs data-da-run="api" disabled') + '<span class="da-meta">Uses this profile’s shared API allowance.</span></div><div class="da-result" hidden></div>' });
  const OPS = { recommendation: 'Buyer question or positioning query', verify: 'One statement per line', review: 'Current page content or HTML', rewrite: 'Current page content or HTML', images: 'Public HTTPS image URL', cover: 'Cover headline' };
  document.addEventListener('change', e => {
    const s = e.target.closest('[data-da-op]'); if (!s) return; const dz = s.closest('.dz');
    dz.querySelector('[data-da-oplabel]').textContent = OPS[s.value]; const ta = dz.querySelector('textarea'); ta.placeholder = s.value === 'verify' ? 'Paste the statement you want to check.' : OPS[s.value]; ta.value = '';
    dz.querySelector('[data-da-ophint]').textContent = s.value === 'verify' ? 'Fast matching against current owner-approved or attributed facts. Unmatched does not mean false.' : 'Inspect findings and supporting sources before applying changes. AI-assisted checks can need your review.';
    dz.querySelector('[data-da-run]').disabled = true; dz.querySelector('.da-result').hidden = true;
  });
  const FACTS = ['Northstar Studio describes its work as brand strategy, rebrands, naming and brand workshops.', 'Northstar Studio is based in Dubai.', 'Northstar Studio works with growing service businesses in the UAE.'];
  document.addEventListener('click', e => {
    const d = e.target.closest('[data-da-disc]');
    if (d) { d.parentElement.innerHTML = '<p>Disconnect this tool? Its key will stop working.</p>' + D.btn('Confirm disconnect', 'danger', 'data-da-disc-yes') + D.btn('Cancel', 'quiet', 'data-da-disc-no'); return; }
    const y = e.target.closest('[data-da-disc-yes]'); if (y) { const c = y.closest('.da-conn'); const p = c.querySelector('.da-pill'); p.textContent = 'Disconnected'; p.className = 'da-pill'; y.parentElement.remove(); D.toast('Tool disconnected'); return; }
    const n = e.target.closest('[data-da-disc-no]'); if (n) { n.parentElement.innerHTML = D.btn('Disconnect', 'quiet', 'data-da-disc'); return; }
    const cp = e.target.closest('[data-da-copy]'); if (cp) { cp.textContent = 'Copied'; D.toast('Copied'); return; }
    const run = e.target.closest('[data-da-run]'); if (!run || run.disabled) return;
    const dz = run.closest('.dz'); const out = dz.querySelector('.da-result'); const kind = run.dataset.daRun; out.hidden = false;
    const text = (dz.querySelector('textarea') || {}).value || '';
    if (kind === 'key') { out.innerHTML = '<div class="dz-soft"><strong>Copy this key now</strong><p class="da-meta">Shown only in this dialog. It cannot be retrieved later. Never put it in browser code, content, a public repository or an AI chat.</p><div class="da-split"><input class="da-key" aria-label="New connection key" type="password" readonly value="sample-key-not-real"><button type="button" class="dz-btn" data-da-copy>Copy key</button></div></div>'; return; }
    if (kind === 'review') { out.innerHTML = '<p class="da-meta">Reviewed ' + text.length.toLocaleString('en-US') + ' readable characters. Checked against 18 approved facts.</p><article class="dz-soft da-stack"><blockquote>' + esc(text.slice(0, 90)) + (text.length > 90 ? '…' : '') + '</blockquote><p>This sentence makes a claim your approved facts do not cover yet.</p><p><strong>Suggested wording</strong></p><p>Northstar Studio is a brand strategy studio in Dubai working with growing service businesses.</p><div><button type="button" class="da-link" data-da-copy>Copy suggested wording</button></div><p class="da-meta">Add a supporting source in Brand voice & documents, or keep the suggested wording.</p></article>'; return; }
    const op = dz.querySelector('[data-da-op]').value;
    out.innerHTML = op === 'verify'
      ? '<div class="da-split"><div><span class="da-caps">Statement checks</span><h3>1 of 1 match available facts</h3></div>' + pill('Matches found', 'ok') + '</div><article class="dz-soft">' + pill('Approved statement match', 'ok') + '<blockquote>' + esc(text.split('\n')[0]) + '</blockquote></article>' + fold('Developer response · JSON', '<pre class="da-pre">{ "claims": [ { "support": "approved_statement_match" } ] }</pre>')
      : '<div class="da-split"><h3>3 available brand facts</h3>' + pill('Relevant to your query') + '</div>' + FACTS.map((f, i) => '<article class="dz-soft">' + pill(i === 2 ? 'Attributed first-party source' : 'Owner-approved') + '<p>' + f + '</p></article>').join('') + fold('Developer response · JSON', '<pre class="da-pre">{ "facts": [ 3 items ], "selection": "related_terms" }</pre>');
  });

  /* ================= Visitors · Conversions: Return and won revenue, ChatGPT Business Hub ================= */
  K_ACTIONS['Add numbers'] = () => D.open({ size: 'md', title: 'Add Hub numbers', desc: 'Copy the values from Hub Insights. Leave any metric the Hub didn’t show blank.',
    body: '<div class="dz-row">' + field('Window', '<select><option value="7">Last 7 days</option><option value="28" selected>Last 28 days</option></select>') + field('Last day covered', '<input type="date" value="2026-11-26" max="2026-11-27">') + '</div>' +
      '<div class="dz-row da-row3">' + field('Mentions', '<input inputmode="numeric">') + field('Profile views', '<input inputmode="numeric">') + field('Website clicks', '<input inputmode="numeric">') + '</div>' +
      fold('Discovery topics (optional)', field('Separate topics with commas or new lines', '<textarea rows="3"></textarea>')),
    actions: D.closeBtn('Cancel') + D.btn('Save numbers', 'primary', 'data-da-save="Hub numbers saved"') });
  const roiInputs = () => D.open({ size: 'md', title: 'Return inputs', desc: 'Leave unknown values blank. Add a margin to calculate return on profit.',
    body: '<div class="dz-row">' + field('Currency', inp('AED', 'maxlength="3"')) + field('Monthly programme cost', '<input inputmode="decimal" value="2200">') + field('Profit margin (%)', '<input inputmode="decimal">') + '</div>' +
      fold('Optional pipeline assumptions', '<div class="dz-row">' + field('Expected close rate (%)', '<input inputmode="decimal">') + field('Average sale value', '<input inputmode="decimal">') + '</div>'),
    actions: D.closeBtn('Cancel') + D.btn('Save inputs', 'primary', 'data-da-save="Inputs saved"') });
  K_ACTIONS['Edit inputs'] = roiInputs; K_ACTIONS['Set costs'] = roiInputs;
  const conversionsExtra = () => '<div class="da-extra" data-da-extra>' +
    '<details class="k-card p-fold"><summary><h2>Return and won revenue</h2></summary><div class="da-stack"><div class="da-split"><span class="da-seg" role="group" aria-label="Return period"><button type="button" aria-pressed="true" data-da-seg>30 days</button><button type="button" aria-pressed="false" data-da-seg>90 days</button></span><button type="button" class="k-btn" data-k-action="Edit inputs">Edit inputs</button></div>' +
    '<dl class="dz-kv da-kv3 da-line"><div><dt>Won value</dt><dd><strong>AED 18,500</strong></dd></div><div><dt>Programme cost</dt><dd><strong>AED 2,200</strong></dd></div><div><dt>Return on revenue</dt><dd><strong>741%</strong></dd></div></dl>' +
    fold('Calculation details', '<p class="da-meta">(Won value 18,500 minus cost 2,200) ÷ cost 2,200 = 741%. Includes wins traced to an AI engine. 62% of all won value came from wins traced to AI. This comparison uses the full programme cost.</p>') +
    fold('Open pipeline estimate', '<p class="da-meta">Add an expected close rate and average sale value in Edit inputs to estimate open pipeline.</p>') + '</div></details>' +
    '<details class="k-card p-fold"><summary><h2>ChatGPT Business Hub</h2></summary><div class="da-stack"><div class="da-split"><span class="da-meta">28 days ending 2026-11-23</span><button type="button" class="k-btn" data-k-action="Add numbers">Add numbers</button></div>' +
    '<dl class="dz-kv da-kv3 da-line"><div><dt>Mentions</dt><dd><strong>64</strong></dd><dd class="da-meta">+12 vs previous</dd></div><div><dt>Profile views</dt><dd><strong>41</strong></dd><dd class="da-meta">+5 vs previous</dd></div><div><dt>Website clicks</dt><dd><strong>9</strong></dd><dd class="da-meta">+2 vs previous</dd></div></dl>' +
    fold('Compare Hub clicks with tracked visits', '<p>28 days ending 2026-11-23 · 9 Hub clicks · 7 tracked ChatGPT visits</p><p class="da-meta">Hub clicks and tracked visits are counted differently, so small gaps are expected.</p>') +
    fold('Discovery topics', '<p class="da-meta">brand strategy · brand workshop · rebrand cost Dubai</p>') +
    fold('Setup checklist', '<p><button type="button" class="da-link" data-da-ext="OpenAI’s setup guide">OpenAI’s setup guide</button></p>' + ['Claim your business on ChatGPT', 'Add services and hours', 'Link your website', 'Check Hub Insights weekly'].map((t, i) => '<label class="da-check"><input type="checkbox"' + (i < 3 ? ' checked' : '') + '><span>' + t + '</span></label>').join('')) + '</div></details></div>';
  document.addEventListener('click', e => { const s = e.target.closest('[data-da-seg]'); if (!s) return; s.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === s))); });

  /* ================= Service add-on prompt "Want us to handle this?" ================= */
  const AREA = { company: 'setup', contact: 'setup', location: 'setup', rules: 'setup', backlinks: 'backlinks', testimonials: 'reviews', press: 'content', faq: 'content', schema: 'website', audit: 'website', trust: 'trust', credentials: 'trust', competitors: 'competitors', benchmark: 'competitors', analysis: 'strategy', playbook: 'strategy', distribution: 'distribution', mentions: 'competitors', 'growth-guide': 'strategy' };
  const decorate = () => {
    const r = R(); const page = document.querySelector('#main .p-page'); if (!page || !r.startsWith('/app/p/')) return;
    const tab = r.slice(7); const area = AREA[tab];
    if (area && !page.querySelector('[data-da-addon]')) {
      const label = area === 'website' ? 'website' : area === 'competitors' || area === 'strategy' ? 'expert-help' : area;
      const el = document.createElement('a'); el.className = 'da-addon'; el.href = '#/app/addons'; el.dataset.daAddon = '1';
      el.innerHTML = '<strong>Want us to handle this?</strong><span>See ' + label + ' packs</span><span class="da-addon-go" aria-hidden="true">↗</span>';
      const after = page.querySelector(':scope > .p-tabs') || page.querySelector(':scope > .p-head');
      if (after) after.after(el);
    }
    if (tab === 'visitors') {
      const conv = page.querySelector('[data-p-view-body$="vis-2"]');
      if (conv && !conv.querySelector('[data-da-extra]')) conv.insertAdjacentHTML('beforeend', conversionsExtra());
    }
  };
  const later = () => { [0, 150, 500].forEach(t => setTimeout(decorate, t)); };
  addEventListener('hashchange', later);
  if (document.readyState === 'complete') later(); else addEventListener('load', later);
})();
