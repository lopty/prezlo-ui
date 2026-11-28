/* Landing sections in the style of a clean product site (2026-11-28): pill label, short heading, one illustration that moves.
   1. AI engines: Prezlo in the middle, the engines it checks around it, a pulse travelling round the spokes.
   2. Three cards: trace an answer to its source, fix what the evidence says, see what changed.
   3. Publishing: a dark grid panel, platforms on stems, the highlight moves from one to the next.
   4. How it works: four steps with dark number tabs; the active step advances on its own.
   Inserted into the landing by its section headings; landing.js is not edited. Copy is Prezlo's own, figures are labelled illustrative. */
(function () {
  loadCss('landing-plus.css?v=1128g');
  const pill = (icon, text) => '<span class="lp-pill">' + icon + text + '</span>';
  const ic = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const I = {
    link: ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    spark: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
    send: ic('<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'),
    steps: ic('<path d="M4 6h16M4 12h10M4 18h6"/>'),
    globe: ic('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z"/>'),
    cursor: ic('<path d="M5 3l14 7-6 2-2 6z"/>'),
    tag: ic('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.3"/>'),
    quote: ic('<path d="M7 7h4v4H7c0 2 1 3 3 3v2c-3 0-5-2-5-5V7zM14 7h4v4h-4c0 2 1 3 3 3v2c-3 0-5-2-5-5V7z"/>')
  };

  /* 1. Engines */
  const ENGINES = [['ChatGPT', '#10a37f'], ['Perplexity', '#1f8a9e'], ['Gemini', '#4a7cf0'], ['Claude', '#d97757'], ['Grok', '#2b2f2d'], ['DeepSeek', '#4d6bfe'], ['Google AI Overviews', '#ea4335'], ['Bing', '#2b8bd6']];
  const engines = '<section class="v-section lp-engines" data-lp>' +
    '<div class="lp-head">' + pill(I.globe, 'AI engines') + '<h2>We check the AI engines your buyers already ask</h2><p>The same buyer questions, asked across every major assistant and AI search result, saved with the answer and the sources behind it.</p></div>' +
    '<div class="lp-orbit" aria-label="' + ENGINES.map(e => e[0]).join(', ') + '">' +
    '<div class="lp-glow" aria-hidden="true"></div>' +
    '<div class="lp-core"><img src="assets/mark.svg" alt="Prezlo"></div>' +
    ENGINES.map((e, i) => '<i class="lp-spoke" style="--a:' + (i * 45 - 90) + 'deg;--i:' + i + '" aria-hidden="true"></i>').join('') +
    // nodes on an ellipse (wider than tall), starting at the top and going clockwise
    // --x/--y are the unit position; CSS sets the radius per screen width
    ENGINES.map((e, i) => { const a = (i * 45 - 90) * Math.PI / 180; return '<span class="lp-node" style="--x:' + Math.cos(a).toFixed(3) + ';--y:' + Math.sin(a).toFixed(3) + ';--i:' + i + '"><i style="background:' + e[1] + '"></i>' + e[0].replace('Google ', '<span class="lp-long">Google </span>') + '</span>'; }).join('') +
    '</div></section>';

  /* 2. Three cards */
  const cards = '<section class="v-section lp-cards" data-lp>' +
    '<div class="lp-head">' + pill(I.spark, 'Why it works') + '<h2>Every answer, traced. Every fix, backed by evidence.</h2></div>' +
    '<div class="lp-card-grid">' +
    '<article class="lp-card"><div class="lp-art lp-art-trace" aria-hidden="true">' +
    [[I.quote, 'Question', 'Best brand studio in Dubai'], [I.globe, 'Engine', 'Perplexity'], [I.link, 'Cited source', 'clutch.co/profile/northstar…'], [I.tag, 'Named', 'Yes · 2nd of 4']].map((r, i) => '<div class="lp-chip" style="--i:' + i + '">' + r[0] + '<span>' + r[1] + '</span><b>' + r[2] + '</b></div>').join('') +
    '</div><h3>Trace every answer to its source</h3><p>Each check keeps the question, the engine, the answer and the sites it cited, so you know exactly why you were named, or why you were not.</p></article>' +
    '<article class="lp-card"><div class="lp-art lp-art-fix" aria-hidden="true"><div class="lp-ring"><i></i></div><span class="lp-fix-core"><img src="assets/mark.svg" alt=""></span>' +
    '<span class="lp-badge b1">✓ Proof attached</span><span class="lp-badge b2">Schema fixed</span><span class="lp-badge b3">FAQ answered</span></div>' +
    '<h3>Fix what the evidence says</h3><p>Prezlo turns gaps into specific work: a page fix, a missing answer, a source to earn. Each one is built from facts you approved.</p></article>' +
    '<article class="lp-card"><div class="lp-art lp-art-bars" aria-hidden="true"><div class="lp-bar before"><span>Before</span><b>Named in 1 engine</b></div><div class="lp-bar after"><span>After the work</span><b>Named in 4 engines</b></div><em>Illustrative</em></div>' +
    '<h3>See what changed</h3><p>Recheck the same questions after the work lands and compare the answers side by side. Progress you can show, not a score you have to trust.</p></article>' +
    '</div></section>';

  /* 3. Publishing (dark) */
  const PLATS = [['Medium', 'M', '#111'], ['dev.to', 'D', '#0a0a0a'], ['Google Business', 'G', '#4285f4'], ['LinkedIn', 'in', '#0a66c2'], ['WordPress', 'W', '#21759b']];
  const publish = '<section class="v-section lp-publish-wrap" data-lp><div class="lp-publish">' +
    '<div class="lp-head dark">' + pill(I.send, 'Publishing') + '<h2>Publish where buyers and AI read</h2><p>Approved articles go to your own accounts, adapted for each platform, with a link back to the original.</p></div>' +
    '<div class="lp-stems">' + PLATS.map((p, i) => '<div class="lp-stem" style="--i:' + i + '"><span class="lp-plat"><b style="background:' + p[2] + '">' + p[1] + '</b>' + p[0] + '</span><i></i></div>').join('') + '</div>' +
    '</div></section>';

  /* 4. How it works */
  const STEPS = [
    ['Add your website', 'Prezlo reads your public pages and profiles. Nothing on your site changes until you connect it.'],
    ['Confirm your positioning', 'Approve your offer, your buyers and the questions they ask AI. This becomes the brief for everything else.'],
    ['Approve the work', 'Prezlo drafts page fixes and articles from your approved facts. Nothing goes live until you say so.'],
    ['Watch the answers change', 'The same buyer questions are rechecked across AI engines, so you see who gets named and why.']
  ];
  const how = '<section class="v-section lp-how" data-lp>' +
    '<div class="lp-head">' + pill(I.steps, 'How it works') + '<h2>From your website to AI answers in four steps</h2></div>' +
    '<ol class="lp-steps">' + STEPS.map((s, i) => '<li style="--i:' + i + '"><span class="lp-num"><i></i>0' + (i + 1) + '</span><div><h3>' + s[0] + '</h3><p>' + s[1] + '</p></div></li>').join('') + '</ol>' +
    '</section>';

  /* insert by the landing's own section headings */
  const after = (doc, re, html) => {
    const h = [...doc.querySelectorAll('section h2')].find(x => re.test(x.textContent));
    const sec = h && h.closest('section');
    if (sec) sec.insertAdjacentHTML('afterend', html); return !!sec;
  };
  if (typeof views !== 'undefined' && typeof views['/'] === 'function') {
    const base = views['/'];
    views['/'] = function () {
      const html = base.apply(this, arguments);
      if (html.includes('lp-engines')) return html;
      const tpl = document.createElement('template'); tpl.innerHTML = html;
      const d = tpl.content;
      after(d, /Where visibility ends/, engines);
      after(d, /Built around the business/, how);
      after(d, /From a buyer question/, cards);
      after(d, /See what happens/, publish);
      return tpl.innerHTML;
    };
  }

  /* animation: start each section when it scrolls into view; steps and publish highlight advance on a timer */
  let timers = [];
  function wake() {
    const secs = document.querySelectorAll('[data-lp]:not([data-lp-on])');
    if (!secs.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lp-in'); io.unobserve(e.target); } }), { threshold: .2 });
    secs.forEach(s => { s.dataset.lpOn = '1'; io.observe(s); });
    timers.forEach(clearInterval); timers = [];
    // fill: earlier items stay lit (steps); otherwise only the current one is lit (platforms)
    const cycle = (sel, n, ms, fill) => { let k = 0; const tick = () => { const c = k % n; document.querySelectorAll(sel).forEach((el, i) => { el.classList.toggle('on', fill ? i <= c : i === c); el.classList.toggle('now', i === c); }); k++; }; tick(); timers.push(setInterval(tick, ms)); };
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { cycle('.lp-steps li', STEPS.length, 2600, true); cycle('.lp-stem', PLATS.length, 1900, false); }
    else { document.querySelectorAll('.lp-steps li').forEach(li => li.classList.add('on')); document.querySelectorAll('.lp-stem')[2]?.classList.add('on'); }
  }
  new MutationObserver(wake).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', wake);
  if (typeof render === 'function' && typeof route === 'function' && route() === '/') render();
})();
