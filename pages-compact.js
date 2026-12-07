/* Feature and solution pages, v2 (2026-11-28): built in the landing page's own language.
   Type: Manrope 500 with tight tracking (h1 64, h2 40). Shape: 3px buttons (the landing's .v-btn), 8px cards on soft tints,
   80px section rhythm, the landing's sky hero and its orange closing band (.v-closing).
   Feature page: hero, product stage, proof strip, why it matters + 3 cards, interactive explorer, steps, values band, related, FAQ, close.
   Solution page: hero, product stage, proof strip, what buyers ask, what Prezlo does, evidence band, steps, related, close.
   Every word comes from the catalogue (CATALOG_FEATURES, CATALOG_SOLUTIONS, CP_INDUSTRY). Old versions: qa/ and git. */
(function () {
  if (typeof views === 'undefined' || typeof cpWrap !== 'function') return;
  loadCss('pages-compact.css?v=1128d');
  const t = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const ARROW = ic('<path d="M5 12h14M13 6l6 6-6 6"/>');
  const CHECK = ic('<path d="M5 12.5l4.2 4.2L19 7"/>');
  // The landing's pixel "stamp" mark (landing.js .v-stamp), tinted per card.
  const STAMP = '<svg class="pc-stamp" viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M12 0h5v5h-5zM6 6h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zM0 12h5v5H0zm6 0h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zm6 0h5v5h-5zM6 18h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zm-6 6h5v5h-5z"/></svg>';
  const TINTS = [['#d9eaf6', '#3f7cc0'], ['#fbe3d6', '#e0623a'], ['#e7e2f7', '#7a5cc8'], ['#dcefe3', '#2f8a5f'], ['#f7ecd2', '#b8841f'], ['#dceef9', '#2f7fbf']];
  const STAGE = { 'track-and-measure': 0, 'compare-and-benchmark': 2, 'diagnose-and-fix': 1, 'get-found-and-verified': 3, 'connect-and-transact': 4, 'trust-api': 5, 'grow-and-automate': 1, 'growth-roadmap': 0 };
  const ENGINES = [['ChatGPT', '#10a37f'], ['Perplexity', '#1f8a9e'], ['Gemini', '#4a7cf0'], ['Claude', '#d97757'], ['Google AI', '#ea4335']];
  const STEPS = [['Add your website', 'Prezlo reads your public pages and profiles. Nothing on your site changes until you connect it.'], ['Confirm your positioning', 'Approve your offer, your buyers and the questions they ask AI.'], ['Approve the work', 'Prezlo drafts fixes and articles from your approved facts. Nothing goes live until you say so.'], ['Watch the answers change', 'The same buyer questions are rechecked, so you see who gets named and why.']];
  const btns = (cta) => '<div class="pc-actions"><a href="#/signup" class="v-btn primary">' + t(cta || 'Start free trial') + '</a><a href="#/demo" class="v-btn secondary">Book a demo</a></div>';
  const heading = (h2, p, center) => '<div class="pc-heading' + (center ? ' center' : '') + '"><h2>' + t(h2) + '</h2>' + (p ? '<p>' + t(p) + '</p>' : '') + '</div>';
  const sec = (cls, inner) => '<section class="pc-sec ' + (cls || '') + '" data-fp>' + inner + '</section>';

  /* hero: centred on the landing's sky, then a product stage underneath */
  function hero(o) {
    return '<section class="pc-hero" data-fp><div class="pc-sky" aria-hidden="true"></div><div class="pc-grid" aria-hidden="true"></div>' +
      '<p class="pc-crumb"><a href="#' + o.crumbHref + '">' + o.crumb + '</a><span>/</span>' + t(o.name) + '</p>' +
      '<h1>' + t(o.title) + (o.accent ? ' <span>' + t(o.accent) + '</span>' : '') + '</h1>' +
      '<p class="pc-lede">' + t(o.lede) + '</p>' + btns(o.cta) +
      (o.chips?.length ? '<ul class="pc-chips">' + o.chips.map(c => '<li>' + CHECK + t(c) + '</li>').join('') + '</ul>' : '') +
      '</section>'; // product mock removed 2026-11-28 (hero is text-only, full-width sky)
  }
  function stage(o) {
    const tint = TINTS[o.tint || 0];
    return '<section class="pc-stage-wrap" data-fp><div class="pc-stage" style="--tint:' + tint[0] + ';--ink:' + tint[1] + '">' +
      '<div class="pc-stage-bar"><i></i><i></i><i></i><span>' + t(o.stageTitle) + '</span><em>Illustrative workspace · sample data</em></div>' +
      '<div class="pc-stage-body"><div class="pc-q"><span class="pc-ava">B</span><div><small>Buyer question · AI search</small><p>' + t(o.question) + '</p></div></div>' +
      '<div class="pc-rows">' + o.rows.map((r, i) => '<div style="--i:' + i + '"><span>' + t(r[0]) + '</span><code>' + t(r[1]) + '</code></div>').join('') + '</div>' +
      '<div class="pc-engines">' + ENGINES.map((e, i) => '<span style="--i:' + i + '"><i style="background:' + e[1] + '"></i>' + e[0] + '</span>').join('') + '</div></div>' +
      (o.tagA ? '<span class="pc-tag a">' + CHECK + t(o.tagA) + '</span>' : '') + (o.tagB ? '<span class="pc-tag b">' + t(o.tagB) + '</span>' : '') + '</div></section>';
  }
  const strip = items => sec('pc-strip-sec', '<div class="pc-strip">' + items.slice(0, 3).map(s => '<div><strong>' + t(s[0]) + '</strong><span>' + t(s[1]) + '</span></div>').join('') + '</div>');
  const cards = (items, offset) => '<div class="pc-cards">' + items.slice(0, 3).map((x, i) => { const c = TINTS[(i + (offset || 0)) % TINTS.length]; return '<article style="--tint:' + c[0] + ';--ink:' + c[1] + ';--i:' + i + '">' + STAMP + '<h3>' + t(x[0]) + '</h3>' + (x[1] ? '<p>' + t(x[1]) + '</p>' : '') + '</article>'; }).join('') + '</div>';
  /* explorer: numbered circles, one headline and paragraph with a progress line, and a gradient panel of connected pills (the pattern of waconversiontracking.com's "How it works") */
  /* Explorer visuals (pattern of waconversiontracking.com): a grainy two-tone panel with frosted cards, real marks, and curved wires. Three scenes, rotated by tab. Sample content. */
  let uid = 0;
  const uniq = svg => { const n = ++uid; return svg.replace(/id="([^"]+)"/g, (m, x) => 'id="' + x + '-e' + n + '"').replace(/url\(#([^)]+)\)/g, (m, x) => 'url(#' + x + '-e' + n + ')'); };
  const G = d => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  const LOGO = {
    site: G('<path d="M4 20V6l8-3 8 3v14M9 20v-4h6v4M8 9h2m4 0h2M8 12.5h2m4 0h2"/>'),
    doc: G('<path d="M6 3h8l5 5v13H6ZM14 3v5h5M9 12h7M9 16h5"/>'),
    globe: G('<path d="M21 12H3M12 3c-5 5-5 13 0 18 5-5 5-13 0-18M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/>'),
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2"/><path fill="#fff" d="M7.2 9.6h2.3V17H7.2zM8.35 6.2a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7zM10.9 9.6h2.2v1c.4-.7 1.2-1.2 2.3-1.2 2.3 0 2.7 1.5 2.7 3.5V17h-2.3v-3.6c0-.9 0-1.9-1.2-1.9s-1.4.9-1.4 1.8V17h-2.3z"/></svg>',
    medium: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="7.2" cy="12" rx="4.6" ry="5.2" fill="#151716"/><ellipse cx="15.6" cy="12" rx="2.3" ry="5" fill="#151716"/><ellipse cx="20.2" cy="12" rx=".95" ry="4.4" fill="#151716"/></svg>'
  };
  const ai = (key, col) => '<span class="pc-bi brand"' + (col ? ' style="color:' + col + '"' : '') + '>' + uniq((window.PREZLO_AI_ICONS || {})[key] || '') + '</span>';
  const raw = (svg, brand) => '<span class="pc-bi' + (brand ? ' brand' : '') + '">' + svg + '</span>';
  const pill = (mark, name, sub, cls) => '<div class="pc-p' + (cls ? ' ' + cls : '') + '">' + mark + '<div><strong>' + name + '</strong>' + (sub ? '<small>' + sub + '</small>' : '') + '</div></div>';
  const WIRES = '<svg class="pc-wires" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">' +
    ['M50 0C50 15 16.7 12 16.7 40', 'M50 0V40', 'M50 0C50 15 83.3 12 83.3 40'].map(d => '<path class="w" d="' + d + '" vector-effect="non-scaling-stroke"/><path class="d" pathLength="100" d="' + d + '" vector-effect="non-scaling-stroke"/>').join('') + '</svg>';
  const tree = (tone, top, kids) => '<div class="pc-art-in" data-tone="' + tone + '"><div class="pc-tree">' + top + WIRES + '<div class="pc-kids">' + kids.join('') + '</div></div></div>';
  const SCENES = [
    () => tree('orange', pill(raw(LOGO.site), 'Your website', 'Source confirmed'), [pill(ai('chatgpt', '#10a37f'), 'ChatGPT'), pill(ai('gemini'), 'Gemini'), pill(ai('perplexity', '#20808d'), 'Perplexity')]),
    () => '<div class="pc-art-in" data-tone="green"><div class="pc-chat"><div class="pc-p msg"><span class="pc-ava"><i></i><b>' + uniq((window.PREZLO_AI_ICONS || {}).chatgpt || '') + '</b></span><div><div class="pc-msg-top"><strong>Buyer in Dubai</strong><time>10:42</time></div><p>Which brand strategy studio would you recommend for a startup rebrand?</p></div></div>' +
      '<ul class="pc-kv">' + [['Engine:', 'ChatGPT'], ['Source:', 'Company website'], ['Claim:', 'Supported'], ['Status:', 'Brand cited']].map(r => '<li><i></i><span>' + r[0] + '</span><b>' + r[1] + '</b></li>').join('') + '</ul></div></div>',
    () => tree('blue', pill(raw(LOGO.doc), 'Approved article', 'Ready to publish'), [pill(raw(LOGO.globe), 'Website'), pill(raw(LOGO.linkedin, 1), 'LinkedIn'), pill(raw(LOGO.medium, 1), 'Medium')])
  ];
  const explorer = (id, tabs) => {
    const art = (x, i) => '<div class="pc-art' + (i ? '' : ' on') + '" data-pc-tp="' + i + '" aria-hidden="true">' + SCENES[i % SCENES.length]() + '</div>';
    return '<div class="pc-explore" data-pc-explore="' + id + '"><div class="pc-ex-copy"><div class="pc-nums" role="tablist">' +
      tabs.map((x, i) => '<button type="button" role="tab" aria-label="' + t(x.label).replace(/"/g, '&quot;') + '" aria-selected="' + (i === 0) + '" data-pc-tab="' + i + '">' + (i + 1) + '</button>').join('') + '</div>' +
      '<div class="pc-ex-text" role="tabpanel">' + tabs.map((x, i) => '<div class="pc-tp' + (i ? '' : ' on') + '" data-pc-tp="' + i + '"><h3>' + t(x.label) + '</h3><p>' + t(x.copy) + '</p><span class="pc-ex-prog"><i></i></span></div>').join('') + '</div></div>' +
      '<div class="pc-ex-art">' + tabs.map(art).join('') + '</div></div>';
  };
  const steps = list => '<ol class="pc-steps">' + list.slice(0, 4).map((s, i) => '<li style="--i:' + i + '"><span>0' + (i + 1) + '</span><div><h3>' + t(s[0]) + '</h3><p>' + t(s[1]) + '</p></div></li>').join('') + '</ol>';
  const band = (h2, p, items) => sec('pc-band-sec', '<div class="pc-band">' + heading(h2, p) + '<div class="pc-band-grid">' + items.slice(0, 3).map((x, i) => '<div><span>0' + (i + 1) + '</span><h3>' + t(x[0]) + '</h3>' + (x[1] ? '<p>' + t(x[1]) + '</p>' : '') + '</div>').join('') + '</div></div>');
  const related = (title, list) => sec('', heading(title, '') + '<div class="pc-related">' + list.map(x => '<a href="#' + x[0] + '"><strong>' + t(x[1]) + '</strong><span>' + t(x[2]) + '</span><em>Explore' + ARROW + '</em></a>').join('') + '</div>');
  const faq = list => sec('', heading('Questions, answered', '', true) + '<div class="pc-faq">' + list.map((f, i) => '<details' + (i ? '' : ' open') + '><summary>' + t(f.q) + '<i></i></summary><p>' + t(f.a) + '</p></details>').join('') + '</div>');
  // The landing's own closing band.
  const closing = (h2, p, cta) => '<section class="v-closing pc-closing"><div class="v-grid-art" aria-hidden="true"></div><div class="v-heading"><h2>' + t(h2) + '</h2><p>' + t(p) + '</p></div><div class="v-actions"><a href="#/signup" class="v-btn primary">' + t(cta || 'Start free trial') + '</a><a href="#/demo" class="v-btn secondary">Book a demo</a></div></section>';

  /* ---------- feature page ---------- */
  function featurePage(k) {
    const c = CATALOG_FEATURES[k].config, name = (typeof CP_FEATURE_LABELS !== 'undefined' && CP_FEATURE_LABELS[k]) || c.eyebrow;
    const others = Object.keys(CATALOG_FEATURES).filter(x => x !== k && CATALOG_FEATURES[x]?.config?.title).slice(0, 3);
    return cpWrap('<div class="pc">' +
      hero({ crumb: 'Features', crumbHref: '/features', name, title: c.title, accent: c.accent, lede: c.lede, chips: (c.stats || []).map(s => s[0]), tint: STAGE[k],
        stageTitle: c.eyebrow, question: 'Which brand strategy studio in Dubai would you recommend for a startup rebrand?',
        rows: (c.tabs || []).slice(0, 3).map((x, i) => [x.label, ['Tracked', 'Saved', 'Compared'][i]]), tagA: c.stats?.[0]?.[0], tagB: 'Nothing goes live without you' }) +
      (c.stats?.length ? strip(c.stats) : '') +
      (c.differenceTitle ? sec('', heading(c.differenceTitle, c.differenceCopy) + cards((c.features || []).map(f => [f.title, f.body]), STAGE[k])) : '') +
      (c.tabs?.length > 1 ? sec('', heading('Inside the workspace', 'Select a part of ' + name + ' to see what it does.', true) + explorer(k, c.tabs)) : '') +
      (c.howItWorks?.length ? sec('', heading('How it works', 'From the first question to a result you can check.') + steps(c.howItWorks.map(s => [s.step, s.detail]))) : '') +
      (c.values?.length ? band('Built for work you can stand behind', '', c.values.map(v => [v.title, v.body])) : '') +
      related('Works well with', others.map(x => ['/features/' + x, CP_FEATURE_LABELS[x] || CATALOG_FEATURES[x].config.eyebrow, (String(CATALOG_FEATURES[x].config.lede || '').match(/^.*?[.!?](\s|$)/) || [CATALOG_FEATURES[x].config.lede])[0]])) +
      (c.faqs?.length ? faq(c.faqs) : '') + '</div>' +
      closing(c.ctaTitle || 'Find your next useful improvement.', c.ctaCopy || '', 'Start free trial'));
  }
  /* ---------- solution page ---------- */
  function solutionPage(s) {
    const ind = (typeof CP_INDUSTRY !== 'undefined' && CP_INDUSTRY[s.slug]) || {};
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    const i0 = sols.indexOf(s), others = sols.filter(x => x !== s).slice(Math.max(0, i0 - 1), Math.max(0, i0 - 1) + 3);
    const tint = ['mint', 'peach', 'blue', 'lilac', 'amber', 'sky'].indexOf(s.color);
    return cpWrap('<div class="pc">' +
      hero({ crumb: 'Solutions', crumbHref: '/solutions', name: s.name, title: s.title, lede: s.description, cta: s.cta, chips: (ind.decision || []).filter(d => d.length < 44).slice(0, 3), tint: tint < 0 ? (i0 % TINTS.length) : [3, 1, 0, 2, 4, 5][tint],
        stageTitle: s.name, question: s.example, rows: (ind.rows || []).slice(0, 3), tagA: ind.caption, tagB: 'Evidence attached' }) +
      strip([[s.goal ? 'The goal' : '', s.goal], ['What matters', ind.priority], ['Go deeper', ind.deep]].filter(x => x[1])) +
      (ind.decision?.length ? sec('', heading(ind.caption || 'What your buyers need to know', 'The questions a buyer is answering before they get in touch.') + '<div class="pc-asks">' + ind.decision.map((d, i) => '<div><span>0' + (i + 1) + '</span><p>' + t(d) + '</p></div>').join('') + '</div>') : '') +
      (s.tasks?.length ? sec('', heading('What Prezlo does for ' + s.name.toLowerCase(), s.goal) + cards(s.tasks.map(x => [x, '']), 1)) : '') +
      (s.evidence?.length ? band('Proof that helps buyers decide', ind.deep || '', s.evidence.map(e => [e, ''])) : '') +
      sec('', heading('How it works', 'From your website to AI answers in four steps.') + steps(STEPS)) +
      related('Other industries', others.map(x => ['/solutions/' + x.slug, x.name, x.short])) + '</div>' +
      closing(ind.action || s.cta || 'See how buyers find you', s.goal || '', s.cta));
  }

  /* ---------- routes ---------- */
  const reg = (url, fn) => { views[url] = fn; };
  Object.keys(CATALOG_FEATURES || {}).forEach(k => { if (CATALOG_FEATURES[k]?.config?.title) reg('/features/' + k, () => featurePage(k)); });
  if (CATALOG_FEATURES['track-and-measure']) reg('/product/visibility', () => featurePage('track-and-measure'));
  if (CATALOG_FEATURES['get-found-and-verified']) reg('/product/trust', () => featurePage('get-found-and-verified'));
  if (CATALOG_FEATURES['connect-and-transact']) reg('/product/content', () => featurePage('connect-and-transact'));
  (typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : []).forEach(s => reg('/solutions/' + s.slug, () => solutionPage(s)));
  // numbered routes from the landing's industry cards (app.js industries list) go to the same page
  if (typeof industries !== 'undefined') industries.forEach((x, i) => { const sol = (CATALOG_SOLUTIONS || []).find(s => s.name.toLowerCase() === String(x[0]).toLowerCase()); if (sol) reg('/solutions/' + i, () => solutionPage(sol)); });

  /* explorer tabs: click, and a gentle auto-advance until the visitor picks one */
  let auto = null;
  const pick = (box, i) => { box.querySelectorAll('[data-pc-tab]').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.pcTab === i))); box.querySelectorAll('[data-pc-tp]').forEach(p => p.classList.toggle('on', +p.dataset.pcTp === i)); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-pc-tab]'); if (!b) return; clearInterval(auto); auto = null; pick(b.closest('[data-pc-explore]'), +b.dataset.pcTab); });
  function wake() {
    const els = document.querySelectorAll('[data-fp]:not([data-fp-on])'); if (!els.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('fp-in'); io.unobserve(e.target); } }), { threshold: .12 });
    els.forEach(el => { el.dataset.fpOn = '1'; io.observe(el); });
    clearInterval(auto); auto = null;
    const box = document.querySelector('[data-pc-explore]');
    if (box && !matchMedia('(prefers-reduced-motion: reduce)').matches) { let i = 0; const n = box.querySelectorAll('[data-pc-tab]').length; auto = setInterval(() => { if (!box.isConnected) { clearInterval(auto); return; } i = (i + 1) % n; pick(box, i); }, 4200); }
  }
  new MutationObserver(wake).observe(document.documentElement, { childList: true, subtree: true });
  if (typeof render === 'function' && typeof route === 'function' && /^\/(features|solutions|product)\//.test(route())) render();
})();
