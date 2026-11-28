/* Marketing site additions (2026-11-28). Loads after marketing-pages.js and landing.js and wraps their output, so those files stay as they are.
   1. Nav: proper chevrons, a compact mega menu (icon tiles + a featured card, flags for markets), and a Partners link.
   2. /partners: the partner directory, same partners, groups and wording as Prezlo's real page (shared/partners.ts, pages/partners.tsx).
   3. Landing: the "Milestones" row of programmes above the footer, as on prezlo.io (PartnersSection.tsx).
   Styling lives in site-plus.css (also skins the feature and solution pages to match the landing). */
(function () {
  loadCss('site-plus.css?v=1128f');
  const t = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CHEV = '<svg class="sp-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg>';
  const ARROW = '<svg class="sp-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  const ic = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const ICON = {
    'track-and-measure': ['#e8f0fd', '#3f6fd1', ic('<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15l3.5-4 3 2.5L19 8"/>')],
    'compare-and-benchmark': ['#efebfb', '#7a5cc8', ic('<path d="M6 20V11"/><path d="M12 20V5"/><path d="M18 20v-6"/>')],
    'diagnose-and-fix': ['#fdeee6', '#d0603a', ic('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/><path d="M11 8.5v5M8.5 11h5"/>')],
    'get-found-and-verified': ['#e6f4ec', '#2f8a5f', ic('<path d="M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9L3.3 14.7l1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2z"/><path d="M9 12l2 2 4-4"/>')],
    'connect-and-transact': ['#fdf4e1', '#b8841f', ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')],
    'trust-api': ['#e3f4f3', '#2a8c86', ic('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9.5 12l1.8 1.8 3.4-3.6"/>')],
    'grow-and-automate': ['#fdece4', '#e2552d', ic('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8.5l1.2 2.3 2.3 1.2-2.3 1.2L12 15.5l-1.2-2.3L8.5 12l2.3-1.2z"/>')],
    'growth-roadmap': ['#e5f1fb', '#2f7fbf', ic('<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>')]
  };
  const SOL_IC = ic('<path d="M4 20V8l8-4 8 4v12"/><path d="M9 20v-6h6v6"/>');
  const FEAT_ORDER = ['track-and-measure', 'compare-and-benchmark', 'diagnose-and-fix', 'get-found-and-verified', 'connect-and-transact', 'trust-api', 'grow-and-automate', 'growth-roadmap'];

  /* Mega menus v2 (2026-11-28): a slim list on the left, a live preview on the right that changes with hover or focus. */
  const cfg = k => (typeof CATALOG_FEATURES !== 'undefined' && CATALOG_FEATURES[k]?.config) || {};
  const firstSentence = s => { const m = String(s || '').match(/^.*?[.!?](\s|$)/); return (m ? m[0] : String(s || '')).trim(); };
  const FEAT_GROUPS = [['Measure', ['track-and-measure', 'compare-and-benchmark', 'diagnose-and-fix']], ['Build', ['get-found-and-verified', 'connect-and-transact', 'trust-api']], ['Move forward', ['grow-and-automate', 'growth-roadmap']]];
  function featPreview(k) {
    const c = cfg(k), col = ICON[k] || ICON['track-and-measure'];
    return '<a class="sp-pv" href="#/features/' + k + '" style="--bg:' + col[0] + ';--fg:' + col[1] + '">' +
      '<span class="sp-pv-art" aria-hidden="true"><i class="sp-pv-blob"></i><i class="sp-pv-win"><b></b><b></b><b></b><span class="sp-pv-bar"></span></i><i class="sp-pv-icon">' + col[2] + '</i><i class="sp-pv-chip">' + t(c.eyebrow || CP_FEATURE_LABELS[k]) + '</i></span>' +
      '<span class="sp-pv-copy"><strong>' + t((c.title || '') + ' ' + (c.accent || '')) + '</strong><span>' + t(firstSentence(c.lede)) + '</span><em>Explore ' + t(CP_FEATURE_LABELS[k]) + ARROW + '</em></span></a>';
  }
  function featuresMega() {
    if (typeof CP_FEATURE_LABELS === 'undefined') return '';
    const rows = FEAT_GROUPS.map(g => '<p class="sp-mega-cap">' + g[0] + '</p>' + g[1].filter(k => CP_FEATURE_LABELS[k]).map((k, i) =>
      '<a class="sp-li' + (k === 'track-and-measure' ? ' on' : '') + '" href="#/features/' + k + '" data-sp-feat="' + k + '" style="--bg:' + ICON[k][0] + ';--fg:' + ICON[k][1] + '"><span class="sp-li-ic">' + ICON[k][2] + '</span>' + t(CP_FEATURE_LABELS[k]) + '</a>').join('')).join('');
    return '<div class="sp-mega sp-mega2"><div class="sp-mega-list">' + rows + '<a class="sp-mega-all" href="#/features">All features' + ARROW + '</a></div>' +
      '<div class="sp-mega-pv" data-sp-pv="feat">' + featPreview('track-and-measure') + '</div></div>';
  }
  const SOL_GROUPS = [
    ['pro', 'Professional services', 'Firms whose buyers check credentials before they call.', '#efebfb', '#7a5cc8', ic('<path d="M4 8h16v11H4z"/><path d="M9 8V5h6v3"/><path d="M4 13h16"/>')],
    ['ind', 'Industries', 'Local and sector businesses, each with its own buying questions.', '#e6f4ec', '#2f8a5f', SOL_IC],
    ['mkt', 'AI visibility by market', 'Country pages for the places your buyers search from.', '#e5f1fb', '#2f7fbf', ic('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/>')]
  ];
  function solItems(id) {
    const pro = ['legal', 'accounting', 'financial-services', 'marketing-agencies'];
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    if (id === 'mkt') return (typeof CP_MARKETS !== 'undefined' ? Object.entries(CP_MARKETS) : []).map(([k, m]) =>
      // Country code badge from the flag's letters: flag emoji do not render on Windows, a badge looks the same everywhere.
      '<a class="sp-item" href="#/ai-visibility-tool-' + k + '"><span class="sp-cc">' + [...(m.flag || '')].map(c => String.fromCharCode(c.codePointAt(0) - 127397)).join('') + '</span><span><strong>' + t(m.short) + '</strong><small>By ' + t(m.noun) + '</small></span></a>').join('');
    return sols.filter(s => id === 'pro' ? pro.includes(s.slug) : !pro.includes(s.slug)).map(s => '<a class="sp-item" href="#/solutions/' + s.slug + '"><span><strong>' + t(s.name) + '</strong><small>' + t(s.short) + '</small></span></a>').join('');
  }
  function solPreview(id) {
    const g = SOL_GROUPS.find(x => x[0] === id);
    return '<div class="sp-sol" style="--bg:' + g[3] + ';--fg:' + g[4] + '"><div class="sp-sol-head"><span class="sp-li-ic">' + g[5] + '</span><div><strong>' + g[1] + '</strong><small>' + g[2] + '</small></div></div>' +
      '<div class="sp-sol-grid">' + solItems(id) + '</div>' +
      '<a class="sp-mega-all" href="#/' + (id === 'mkt' ? 'markets' : 'solutions') + '">' + (id === 'mkt' ? 'All markets' : 'All solutions') + ARROW + '</a></div>';
  }
  function solutionsMega() {
    return '<div class="sp-mega sp-mega2 sp-mega-sol"><div class="sp-mega-list"><p class="sp-mega-cap">Solutions</p>' +
      SOL_GROUPS.map((g, i) => '<button type="button" class="sp-li' + (i ? '' : ' on') + '" data-sp-sol="' + g[0] + '" style="--bg:' + g[3] + ';--fg:' + g[4] + '"><span class="sp-li-ic">' + g[5] + '</span>' + g[1] + '</button>').join('') +
      '<a class="sp-help" href="#/demo"><strong>Not sure where you fit?</strong><span>Book a demo' + ARROW + '</span></a>' +
      '</div><div class="sp-mega-pv" data-sp-pv="sol">' + solPreview('pro') + '</div></div>';
  }
  // Hover or focus a list item: swap the preview, keep it on the last one hovered.
  const swapPv = e => {
    const f = e.target.closest?.('[data-sp-feat]'), s = e.target.closest?.('[data-sp-sol]'), it = f || s;
    if (!it || it.classList.contains('on')) return;
    const mega = it.closest('.sp-mega'), pv = mega?.querySelector('.sp-mega-pv');
    if (!pv) return;
    mega.querySelectorAll('.sp-li').forEach(x => x.classList.toggle('on', x === it));
    pv.innerHTML = f ? featPreview(f.dataset.spFeat) : solPreview(s.dataset.spSol);
  };
  document.addEventListener('mouseover', swapPv);
  document.addEventListener('focusin', swapPv);
  document.addEventListener('click', e => { const s = e.target.closest('[data-sp-sol]'); if (s) { e.preventDefault(); swapPv({ target: s }); } });
  // Wrap the nav every page uses.
  /* Mega menus v3 (2026-11-28): compact dark panels anchored under their trigger, icon + title + one short line, a footer strip. */
  const FEAT_DESC = {
    'track-and-measure': 'See which buyer questions name you', 'compare-and-benchmark': 'Compare who AI recommends instead',
    'diagnose-and-fix': 'Find why an answer skips you', 'get-found-and-verified': 'Make your offer clear and consistent',
    'connect-and-transact': 'Earn sources AI already trusts', 'trust-api': 'Attach proof to every claim',
    'grow-and-automate': 'Weekly work, done and reported', 'growth-roadmap': 'Your next steps, in order'
  };
  const row3 = (href, icon, col, title, desc) => '<a class="m3-row" href="' + href + '" style="--fg:' + col + '"><span class="m3-ic">' + icon + '</span><span><strong>' + t(title) + '</strong>' + (desc ? '<small>' + t(desc) + '</small>' : '') + '</span></a>';
  function featuresMega3() {
    if (typeof CP_FEATURE_LABELS === 'undefined') return '';
    const col = (cap, keys) => '<div class="m3-col"><p class="m3-cap">' + cap + '</p>' + keys.filter(k => CP_FEATURE_LABELS[k]).map(k => row3('#/features/' + k, ICON[k][2], ICON[k][1], CP_FEATURE_LABELS[k], FEAT_DESC[k])).join('') + '</div>';
    return '<div class="sp-mega m3 m3-feat"><div class="m3-cols">' +
      col('Measure & diagnose', ['track-and-measure', 'compare-and-benchmark', 'diagnose-and-fix', 'growth-roadmap']) +
      col('Build & grow', ['get-found-and-verified', 'connect-and-transact', 'trust-api', 'grow-and-automate']) + '</div>' +
      '<div class="m3-foot"><a href="#/app/agent" class="m3-new"><b>New</b>Devy, your AI growth teammate' + ARROW + '</a><a href="#/features" class="m3-all">All features' + ARROW + '</a></div></div>';
  }
  function solutionsMega3() {
    const pro = ['legal', 'accounting', 'financial-services', 'marketing-agencies'];
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    const markets = typeof CP_MARKETS !== 'undefined' ? Object.entries(CP_MARKETS) : [];
    return '<div class="sp-mega m3 m3-sol"><div class="m3-cols">' +
      '<div class="m3-col"><p class="m3-cap">Professional services</p>' + sols.filter(s => pro.includes(s.slug)).map(s => row3('#/solutions/' + s.slug, SOL_GROUPS[0][5], '#b9a6f2', s.name, s.short)).join('') + '</div>' +
      '<div class="m3-col"><p class="m3-cap">Industries</p><div class="m3-plain">' + sols.filter(s => !pro.includes(s.slug)).map(s => '<a href="#/solutions/' + s.slug + '">' + t(s.name) + '</a>').join('') + '</div></div></div>' +
      '<div class="m3-foot"><div class="m3-markets"><span>Markets</span>' + markets.map(([k, m]) => '<a href="#/ai-visibility-tool-' + k + '" title="' + t(m.name) + '">' + [...(m.flag || '')].map(c => String.fromCharCode(c.codePointAt(0) - 127397)).join('') + '</a>').join('') + '</div><a href="#/solutions" class="m3-all">All solutions' + ARROW + '</a></div></div>';
  }

  /* Mega menus v4 (2026-11-28): airy light panel like a design-tool menu. Two highlight cards with a small visual on the left,
     then plain text columns: a bold heading, links with room to breathe, no icon boxes. */
  const lk = (href, label, badge) => '<a class="m4-link" href="' + href + '">' + t(label) + (badge ? '<b class="m4-badge">' + badge + '</b>' : '') + '</a>';
  const card4 = (href, title, desc, art, badge) => '<a class="m4-card" href="' + href + '"><span class="m4-card-copy"><strong>' + t(title) + (badge ? '<b class="m4-badge">' + badge + '</b>' : '') + '</strong><small>' + t(desc) + '</small></span><span class="m4-thumb ' + art + '" aria-hidden="true"><i></i><i></i><i></i></span></a>';
  const col4 = (h, links) => '<div class="m4-col"><p class="m4-h">' + h + '</p>' + links.join('') + '</div>';
  function featuresMega4() {
    if (typeof CP_FEATURE_LABELS === 'undefined') return '';
    const L = k => CP_FEATURE_LABELS[k] ? lk('#/features/' + k, CP_FEATURE_LABELS[k]) : '';
    return '<div class="sp-mega m4"><div class="m4-cards">' +
      card4('#/features/track-and-measure', 'AI visibility', 'See which buyer questions name you, and who gets named instead', 'th-blue') +
      card4('#/app/agent', 'Devy', 'Your AI growth teammate. Weekly work, done and reported', 'th-peach', 'New') + '</div>' +
      col4('Measure & diagnose', ['track-and-measure', 'compare-and-benchmark', 'diagnose-and-fix', 'growth-roadmap'].map(L)) +
      col4('Build & grow', ['get-found-and-verified', 'connect-and-transact', 'trust-api', 'grow-and-automate'].map(L)) +
      col4('Explore', [lk('#/features', 'All features'), lk('#/app', 'Sample workspace'), lk('#/partners', 'Partners'), lk('#/docs', 'Docs'), lk('#/pricing', 'Pricing')]) + '</div>';
  }
  function solutionsMega4() {
    const pro = ['legal', 'accounting', 'financial-services', 'marketing-agencies'];
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    const markets = typeof CP_MARKETS !== 'undefined' ? Object.entries(CP_MARKETS) : [];
    return '<div class="sp-mega m4"><div class="m4-cards">' +
      card4('#/solutions', 'For your industry', 'Pages built around the questions your buyers ask', 'th-lilac') +
      card4('#/markets', 'By market', 'Country pages for the places your buyers search from', 'th-sky') + '</div>' +
      col4('Professional services', sols.filter(x => pro.includes(x.slug)).map(x => lk('#/solutions/' + x.slug, x.name))) +
      col4('Industries', sols.filter(x => !pro.includes(x.slug)).map(x => lk('#/solutions/' + x.slug, x.name))) +
      col4('Markets', markets.map(([k, m]) => lk('#/ai-visibility-tool-' + k, m.name))) + '</div>';
  }

  /* Mega menus v5 (2026-11-28): compact. Two link columns where each link carries one quiet line, a small sky card, a slim footer. */
  const FDESC = { 'track-and-measure': 'Buyer questions that name you', 'compare-and-benchmark': 'Who AI recommends instead', 'diagnose-and-fix': 'Why an answer skips you', 'growth-roadmap': 'Your next steps, in order', 'get-found-and-verified': 'A clear, consistent offer', 'connect-and-transact': 'Sources AI already trusts', 'trust-api': 'Proof behind every claim', 'grow-and-automate': 'Weekly work, done for you' };
  const l5 = (href, title, desc) => '<a class="m5-link" href="' + href + '"><strong>' + t(title) + '</strong>' + (desc ? '<small>' + t(desc) + '</small>' : '') + '</a>';
  const sky5 = (href, tag, title, cta) => '<a class="m5-sky" href="' + href + '"><span class="m5-sky-art" aria-hidden="true"><i><b></b><b></b></i></span><span class="m5-sky-copy"><em>' + tag + '</em><strong>' + t(title) + '</strong><span>' + cta + ARROW + '</span></span></a>';
  function featuresMega5() {
    if (typeof CP_FEATURE_LABELS === 'undefined') return '';
    const L = k => CP_FEATURE_LABELS[k] ? l5('#/features/' + k, CP_FEATURE_LABELS[k], FDESC[k]) : '';
    return '<div class="sp-mega m5"><div class="m5-cols"><div class="m5-col"><p class="m5-h">Measure & diagnose</p>' + ['track-and-measure', 'compare-and-benchmark', 'diagnose-and-fix', 'growth-roadmap'].map(L).join('') + '</div>' +
      '<div class="m5-col"><p class="m5-h">Build & grow</p>' + ['get-found-and-verified', 'connect-and-transact', 'trust-api', 'grow-and-automate'].map(L).join('') + '</div>' +
      sky5('#/app/agent', 'New', 'Meet Devy, your AI growth teammate', 'Try Devy') + '</div>' +
      '<div class="m5-foot"><a href="#/features">All features' + ARROW + '</a><span><a href="#/app">Sample workspace</a><a href="#/docs">Docs</a><a href="#/pricing">Pricing</a></span></div></div>';
  }
  function solutionsMega5() {
    const pro = ['legal', 'accounting', 'financial-services', 'marketing-agencies'];
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    const markets = typeof CP_MARKETS !== 'undefined' ? Object.entries(CP_MARKETS) : [];
    return '<div class="sp-mega m5"><div class="m5-cols"><div class="m5-col"><p class="m5-h">Professional services</p>' + sols.filter(x => pro.includes(x.slug)).map(x => l5('#/solutions/' + x.slug, x.name, x.short)).join('') + '</div>' +
      '<div class="m5-col"><p class="m5-h">Industries</p><div class="m5-plain">' + sols.filter(x => !pro.includes(x.slug)).map(x => '<a href="#/solutions/' + x.slug + '">' + t(x.name) + '</a>').join('') + '</div></div>' +
      sky5('#/demo', 'Not sure?', 'See Prezlo on your own business', 'Book a demo') + '</div>' +
      '<div class="m5-foot"><a href="#/solutions">All solutions' + ARROW + '</a><span class="m5-mk">' + markets.map(([k, m]) => '<a href="#/ai-visibility-tool-' + k + '">' + t(m.short) + '</a>').join('') + '</span></div></div>';
  }

  /* Mega menus v6 (2026-11-28), on the Asana pattern: three columns under small captions, generous spacing, colour only in one
     small tile per main item (the landing's pixel stamp), a plain-link third column, a soft grey footer of quick actions,
     and the page behind dimmed so the menu reads as a layer. */
  const STAMP6 = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M12 0h5v5h-5zM6 6h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zM0 12h5v5H0zm6 0h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zm6 0h5v5h-5zM6 18h5v5H6zm6 0h5v5h-5zm6 0h5v5h-5zm-6 6h5v5h-5z"/></svg>';
  const T6 = { blue: ['#dbe9f7', '#3f7cc0'], lilac: ['#ebe5fb', '#7a5cc8'], peach: ['#fde4d8', '#e0623a'], mint: ['#dcf0e4', '#2f8a5f'], amber: ['#f8edd3', '#b8841f'], teal: ['#dbf1ef', '#2a8c86'], sky: ['#dcedf9', '#2f7fbf'], rose: ['#fbe1e6', '#c4456a'] };
  const it6 = (href, title, sub, tone) => '<a class="m6-item" href="' + href + '">' + (tone ? '<span class="m6-tile" style="--bg:' + T6[tone][0] + ';--fg:' + T6[tone][1] + '">' + STAMP6 + '</span>' : '<span class="m6-dot">' + STAMP6 + '</span>') + '<span><strong>' + t(title) + '</strong>' + (sub ? '<small>' + t(sub) + '</small>' : '') + '</span></a>';
  const pl6 = (href, label) => '<a class="m6-plain" href="' + href + '">' + t(label) + '</a>';
  const IC6 = {
    demo: ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    screen: ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    spark: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
    grid: ic('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>')
  };
  const foot6 = links => '<div class="m6-foot">' + links.map(l => '<a href="' + l[0] + '">' + l[2] + t(l[1]) + '</a>').join('') + '</div>';
  function featuresMega6() {
    if (typeof CP_FEATURE_LABELS === 'undefined') return '';
    const F = (k, sub, tone) => CP_FEATURE_LABELS[k] ? it6('#/features/' + k, CP_FEATURE_LABELS[k], sub, tone) : '';
    return '<div class="sp-mega m6"><div class="m6-cols">' +
      '<div class="m6-col"><p class="m6-cap">Features</p>' + F('track-and-measure', 'See which buyer questions name you', 'blue') + F('compare-and-benchmark', 'Who AI recommends instead of you', 'lilac') + F('diagnose-and-fix', 'Why an answer skips you, and the fix', 'peach') + F('get-found-and-verified', 'A clear, consistent offer everywhere', 'mint') + F('connect-and-transact', 'Earn the sources AI already trusts', 'amber') + '</div>' +
      '<div class="m6-col"><p class="m6-cap">AI teammate</p>' + it6('#/app/agent', 'Devy', 'Your AI growth teammate') + F('grow-and-automate', 'Weekly work, done and reported') + F('trust-api', 'Proof attached to every claim') + '</div>' +
      '<div class="m6-col m6-col-plain"><p class="m6-cap">Prezlo foundations</p>' + pl6('#/features/growth-roadmap', 'Growth roadmap') + pl6('#/partners', 'Partners') + pl6('#/docs', 'Docs') + pl6('#/journal', 'Latest updates') + pl6('#/features', 'All features') + '</div></div>' +
      foot6([['#/demo', 'Book a demo', IC6.demo], ['#/app', 'Sample workspace', IC6.screen], ['#/signup', 'Start free trial', IC6.spark]]) + '</div>';
  }
  function solutionsMega6() {
    const pro = ['legal', 'accounting', 'financial-services', 'marketing-agencies'];
    const sols = typeof CATALOG_SOLUTIONS !== 'undefined' ? CATALOG_SOLUTIONS : [];
    const markets = typeof CP_MARKETS !== 'undefined' ? Object.entries(CP_MARKETS) : [];
    const tones = ['lilac', 'blue', 'teal', 'rose'];
    return '<div class="sp-mega m6"><div class="m6-cols">' +
      '<div class="m6-col"><p class="m6-cap">Professional services</p>' + sols.filter(x => pro.includes(x.slug)).map((x, i) => it6('#/solutions/' + x.slug, x.name, x.short, tones[i % tones.length])).join('') + '</div>' +
      '<div class="m6-col"><p class="m6-cap">Industries</p><div class="m6-tight">' + sols.filter(x => !pro.includes(x.slug)).map(x => it6('#/solutions/' + x.slug, x.name, x.short)).join('') + '</div></div>' +
      '<div class="m6-col m6-col-plain"><p class="m6-cap">By market</p>' + markets.map(([k, m]) => pl6('#/ai-visibility-tool-' + k, m.name)).join('') + '</div></div>' +
      foot6([['#/demo', 'Book a demo', IC6.demo], ['#/app', 'Sample workspace', IC6.screen], ['#/solutions', 'All solutions', IC6.grid]]) + '</div>';
  }
  // A click outside an open menu closes it (the dim layer goes with it).
  document.addEventListener('click', e => { if (e.target.closest('.cp-nav-menu')) return; document.querySelectorAll('.cp-nav-menu[open]').forEach(d => { d.open = false; }); });
  // Dim the page under the nav while a menu is open.
  document.addEventListener('toggle', e => {
    if (!e.target.matches?.('.cp-nav-menu')) return;
    const nav = e.target.closest('.v-nav');
    if (nav) document.documentElement.style.setProperty('--sp-navb', Math.round(nav.getBoundingClientRect().bottom) + 'px');
    document.documentElement.classList.toggle('sp-menu-open', !!document.querySelector('.cp-nav-menu[open]'));
  }, true);
  if (typeof vNav === 'function') {
    const baseNav = vNav;
    vNav = function () {
      const tpl = document.createElement('template'); tpl.innerHTML = baseNav.apply(this, arguments);
      const menus = tpl.content.querySelectorAll('.cp-nav-menu');
      menus.forEach((d, i) => {
        const sum = d.querySelector('summary'); if (sum) sum.innerHTML = sum.textContent.replace(/[⌄˅v]\s*$/, '').trim() + CHEV;
        const old = d.querySelector('.cp-mega'); if (old) old.outerHTML = i === 0 ? featuresMega6() : solutionsMega6();
      });
      const docs = tpl.content.querySelector('nav > a[href="#/docs"]');
      if (docs && !tpl.content.querySelector('nav > a[href="#/partners"]')) { const p = docs.cloneNode(); p.href = '#/partners'; p.textContent = 'Partners'; docs.before(p); }
      const mdocs = tpl.content.querySelector('.v-mobile-nav a[href="#/docs"]');
      if (mdocs) { const p = mdocs.cloneNode(); p.href = '#/partners'; p.textContent = 'Partners'; mdocs.before(p); }
      return tpl.innerHTML;
    };
  }

  /* ---------- Partners (same data as shared/partners.ts) ---------- */
  const CATS = [
    ['media', 'Brand & media', 'Support for your brand, presence, and next story.'],
    ['technology', 'Technology & tools', 'Connect with tools and teams for your next stage.'],
    ['community', 'Community & workspaces', 'Places and networks to build alongside others.'],
    ['business', 'Business services', 'Support for setting up, funding, and growing your business.']
  ];
  const P = [
    ['nxtstar', 'NXTSTAR', 'business', 'UAE business setup', 'Get support with UAE company formation, licensing, and business setup.', 'nxtstar.png', 'https://www.nxtstar.ae/'],
    ['linkit', 'Linkit', 'business', 'Business funding', 'Explore funding readiness and lender matching for UAE businesses.', 'linkit.png', 'https://letslinkit.com/'],
    ['beevvy', 'Beevvy', 'community', 'Business opportunities', 'Discover relevant local customers, partners, creators, and opportunities.', 'beevvy.png', 'https://beevvy.com/'],
    ['techxoetic', 'TechXoetic', 'technology', 'IT & cloud services', 'Modernize your business with cloud and custom technology.', 'techxoetic.svg', 'https://techxoetic.com/'],
    ['presence', 'Feel Your Presence', 'media', 'Brand & growth', 'Build your brand through strategy, content, and automation.', 'presence-blue.png', 'https://feelyourpresence.com/'],
    ['ninedots', 'Nine Dots', 'technology', 'Digital development', 'Create websites, mobile apps, and digital experiences.', 'nine-dots-marketing.png', 'https://www.9dotsmarketing.com/'],
    ['slide', 'Slide', 'technology', 'Messaging automation', 'Automate Instagram and WhatsApp conversations and follow-ups.', 'slide.png', 'https://slide.synquic.com/'],
    ['joblynn', 'Joblynn', 'technology', 'Hiring & careers', 'Connect with candidates, jobs, and internships.', 'joblynn.svg', 'https://www.joblynn.com/'],
    ['prnews', 'PRNEWS.IO', 'media', 'Media placement', 'Find and book sponsored articles in online publications.', 'prnews.jpg', 'https://prnews.io/'],
    ['prsoname', 'Prsoname', 'media', 'PR & media outreach', 'Get PR advisory and media outreach support for your next story.', 'prsoname-logo.png', 'https://prsoname.com/'],
    ['vyzr', 'Vyzr.ai', 'technology', 'Voice & customer support', 'Handle customer calls, WhatsApp, and chat with AI.', 'vyzr.png', 'https://vyzr.ai/'],
    ['ignyte', 'Ignyte', 'community', 'Startup network', 'Connect with investors, mentors, and startup opportunities.', 'ignyte-logo.png', 'https://www.ignyte.ae/'],
    ['dfhq', 'DFHQ', 'community', 'Founder community', 'Find workspaces and connect with Dubai’s founder community.', 'dfhq-logo.png', 'https://dfhq.spaces.nexudus.com/home?&v=latest'],
    ['cence', 'Cence', 'technology', 'Offers & card rewards app', 'Find offers and discounts across the UAE and see which of your cards to use before you spend.', 'cence.png', 'https://cencepay.com/'],
    ['wavelink', 'Wavelink', 'business', 'NFC cards & review stands', 'Share your details or review page with one tap, using NFC smart cards and review stands.', 'wavelink.png', 'https://getwaved.ai/'],
    ['sleek', 'Sleek Solutions', 'media', 'Media agency', 'Explore Sleek Solutions’ work on Instagram.', 'sleek-solutions.jpg', 'https://www.instagram.com/sleeksolutionssltd/']
  ];
  const logo = p => {
    const src = 'assets/partners/' + p[5];
    // Two supplied files have large transparent canvases; crop them the same way prezlo.io does.
    if (p[0] === 'nxtstar') return '<svg viewBox="0 175 500 150" role="img" aria-label="' + t(p[1]) + ' logo"><image href="' + src + '" width="500" height="500"/></svg>';
    if (p[0] === 'presence') return '<svg viewBox="867 1860 1716 479" role="img" aria-label="' + t(p[1]) + ' logo"><image href="' + src + '" width="3375" height="4219"/></svg>';
    return '<img src="' + src + '" alt="' + t(p[1]) + ' logo" loading="lazy">';
  };
  function partnersPage() {
    const byId = id => P.find(p => p[0] === id);
    const hero = '<section class="sp-p-hero"><div class="sp-p-copy"><span class="sp-eyebrow">The Prezlo network</span><h1>Better, together.</h1><p>Tools, teams, and communities to support your next step.</p>' +
      '<div class="sp-p-actions"><a class="v-btn primary" href="#partner-directory">Meet our partners</a><a class="sp-textlink" href="#/app/partner-specs">Explore Partner Specs' + ARROW + '</a></div></div>' +
      '<div class="sp-p-marks" aria-hidden="true">' + ['slide', 'prnews', 'vyzr'].map((id, i) => '<div class="sp-p-mark m' + i + '">' + logo(byId(id)) + '</div>').join('') + '</div></section>';
    const groups = CATS.map(c => {
      const list = P.filter(p => p[2] === c[0]);
      return '<section class="sp-p-group" aria-labelledby="pc-' + c[0] + '"><div class="sp-p-head"><div><h2 id="pc-' + c[0] + '">' + c[1] + '</h2><p>' + c[2] + '</p></div><span>' + list.length + ' partners</span></div>' +
        '<div class="sp-p-grid">' + list.map(p => '<article class="sp-p-card"><div class="sp-p-logo sp-logo-' + p[0] + '">' + logo(p) + '</div><span class="sp-p-label">' + t(p[3]) + '</span><h3>' + t(p[1]) + '</h3><p>' + t(p[4]) + '</p>' +
          '<a class="sp-textlink" href="' + p[6] + '" target="_blank" rel="noopener">Visit website ↗</a></article>').join('') + '</div></section>';
    }).join('');
    const note = '<section class="sp-p-note"><div><span class="sp-p-gift" aria-hidden="true">' + ic('<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13"/><path d="M12 8c-2-3-6-3-6-.5S10 8 12 8c2 0 6-.5 6-.5S14 5 12 8z"/>') + '</span><div><h2>More to discover in your workspace</h2><p>Explore partner benefits in Partner Specs. Offers are coming soon.</p></div></div><a class="sp-textlink" href="#/app/partner-specs">Explore Partner Specs' + ARROW + '</a></section>';
    return cpWrap('<div class="sp-partners">' + hero + '<div id="partner-directory" class="sp-p-groups">' + groups + '</div>' + note + '</div>');
  }
  if (typeof views !== 'undefined' && typeof cpWrap === 'function') {
    views['/partners'] = partnersPage;
    if (typeof screenDirectory !== 'undefined' && !screenDirectory.some(x => x[0] === '/partners')) screenDirectory.push(['/partners', 'Partners']);
  }

  /* ---------- Landing: Milestones above the footer (prezlo.io PartnersSection) ---------- */
  const PROGRAMS = [['Google for Startups', 'google-for-startups.jpg', 'tall'], ['Microsoft for Startups', 'microsoft-for-startups-lockup.png', 'tall'], ['AWS', 'aws.webp', ''], ['iGNYTE', 'ignyte-logo.png', ''], ['Dubai Founders HQ', 'dfhq-logo.png', ''], ['Shams, Sharjah Media City', 'shams.webp', 'mark']];
  const milestones = '<section class="sp-milestones" aria-label="Milestones"><p>Milestones</p><div class="sp-ms-grid">' +
    PROGRAMS.map(p => '<div class="sp-ms ' + p[2] + '"><img src="assets/programs/' + p[1] + '" alt="' + t(p[0]) + '" loading="lazy"></div>').join('') + '</div></section>';
  if (typeof views !== 'undefined' && typeof views['/'] === 'function') {
    const baseLanding = views['/'];
    views['/'] = function () {
      const html = baseLanding.apply(this, arguments);
      const at = html.indexOf('<footer class="v-footer"');
      return at < 0 || html.includes('sp-milestones') ? html : html.slice(0, at) + milestones + html.slice(at);
    };
  }
  if (typeof render === 'function' && /^(\/|\/partners|\/features.*|\/solutions.*)$/.test(typeof route === 'function' ? route() : '')) render();
})();
