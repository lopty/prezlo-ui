/* Command Centre, "Your journey" (v4, 2026-11-28): the first thing an owner sees, built as a hero.
   Left: greeting, where they are, the stage's next step and one strong action. Right: a living mockup of the page being worked on,
   tinted per stage. Bottom: the five stages as a track. Content (titles, text, links, focus) is read from the stage views
   cozy-workspace renders, so nothing is invented; their layout is hidden and this card is shown in its place.
   Clicking a stage switches the hero in place. No stock imagery. (Earlier variant kept in qa/cc-journey.codex.*) */
(function () {
  loadCss('cc-journey.css');
  const OWNER = 'Amira';
  const hello = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Per stage: the page shown in the mockup, its highlight tag, two status chips, and the panel's colour pair.
  const SCENES = [
    { url: 'northstar.studio', tag: 'Your offer', a: 'Positioning saved', b: 'Buyer search: brand strategy studio', c1: '#ffe6d8', c2: '#e9e0ff', g1: '#ffbfa3', g2: '#cbbcff' },
    { url: 'northstar.studio/work', tag: 'Proof', a: '6 approved statements', b: 'Evidence linked', c1: '#dff5ea', c2: '#dcecff', g1: '#a8e3c4', g2: '#a9cdfa' },
    { url: 'northstar.studio/services', tag: 'Buyer page', a: 'Answer the buyer question', b: 'Check unsupported claims', c1: '#ffe9dc', c2: '#ffdede', g1: '#ffc09c', g2: '#ffaaa6' },
    { url: 'northstar.studio/blog', tag: 'New article', a: 'Draft ready to review', b: 'Publishing to your site', c1: '#fff4d6', c2: '#ffe4d4', g1: '#ffe08a', g2: '#ffbf9a' },
    { url: 'AI answers', tag: 'What changed', a: '12 checks this month', b: 'Compare answers and citations', c1: '#ece4ff', c2: '#dcefff', g1: '#c9b6ff', g2: '#9fd2ff' }
  ];
  function read(layout) {
    const views = [...layout.querySelectorAll('.cz-entry-action .p-view')];
    const lis = [...layout.querySelectorAll('.cz-entry-rail .rc-path li')];
    const stages = lis.map((li, i) => {
      const v = views[i] || document.createElement('div'), a = v.querySelector('a.k-btn, .rc-actions a');
      const em = li.querySelector('em');
      return {
        num: li.querySelector('.rc-num')?.textContent.trim() || String(i + 1).padStart(2, '0'),
        name: li.querySelector('strong')?.textContent.trim() || '',
        status: em?.getAttribute('data-f-original') || em?.textContent.trim() || '',
        title: v.querySelector('.rc-h3')?.textContent.trim() || '',
        text: v.querySelector('.rc-p')?.textContent.trim() || '',
        cta: a ? a.textContent.replace(/→/g, '').trim() : '',
        href: a ? a.getAttribute('href') : '',
        focusTitle: v.querySelector('.cw-detail-body strong')?.textContent.trim() || '',
        focusText: v.querySelector('.cw-detail-body p')?.textContent.trim() || ''
      };
    });
    const cur = Math.max(0, stages.findIndex(s => /Next step/i.test(s.status)));
    return { stages, cur };
  }
  function scene(i) {
    const s = SCENES[i] || SCENES[0];
    return '<div class="jh-art" aria-hidden="true" style="--c1:' + s.c1 + ';--c2:' + s.c2 + ';--g1:' + s.g1 + ';--g2:' + s.g2 + '">' +
      '<span class="jh-blob b1"></span><span class="jh-blob b2"></span><span class="jh-grid"></span>' +
      '<div class="jh-back"></div>' +
      '<div class="jh-win"><div class="jh-bar"><i></i><i></i><i></i><span>' + esc(s.url) + '</span></div>' +
      '<div class="jh-page"><span class="jh-l w60"></span><span class="jh-l w85 thin"></span><span class="jh-l w70 thin"></span>' +
      '<div class="jh-hl"><span class="jh-tag">' + esc(s.tag) + '</span><span class="jh-l w90 thin"></span><span class="jh-l w75 thin"></span></div>' +
      '<div class="jh-row"><span></span><span></span><span></span></div></div>' +
      '<svg class="jh-cursor" viewBox="0 0 24 24"><path d="M5 3l14 7-6 2-2 6z" fill="#141a16" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg></div>' +
      '<div class="jh-chip c1"><b>✓</b>' + esc(s.a) + '</div><div class="jh-chip c2"><b class="warm"></b>' + esc(s.b) + '</div></div>';
  }
  function card(d, show) {
    const s = d.stages[show], pct = Math.round(d.cur / d.stages.length * 100);
    const steps = d.stages.map((x, i) => '<li class="' + (i < d.cur ? 'past' : i === d.cur ? 'now' : '') + (i === show ? ' on' : '') + '"><button type="button" data-jh-stage="' + i + '" aria-pressed="' + (i === show) + '"><span class="jh-dot"></span><small>' + esc(x.num) + '</small><strong>' + esc(x.name) + '</strong>' + (i === d.cur ? '<em>Next step</em>' : i < d.cur ? '<em class="ok">Done</em>' : '') + '</button></li>').join('');
    const state = show === d.cur ? ['now', 'Your next step'] : show < d.cur ? ['ok', 'Done'] : ['', 'Coming up'];
    return '<section class="jh" aria-label="Your journey">' +
      '<div class="jh-hero"><div class="jh-copy">' +
      '<p class="jh-hello">' + hello() + ', ' + OWNER + '</p>' +
      '<p class="jh-where"><span class="jh-pill ' + state[0] + '">' + state[1] + '</span>Stage ' + (show + 1) + ' of ' + d.stages.length + ' · ' + esc(s.name) + '</p>' +
      '<h2 class="jh-title">' + esc(s.title) + '</h2>' +
      '<p class="jh-text">' + esc(s.text) + '</p>' +
      '<div class="jh-act">' + (s.href ? '<a class="jh-cta" href="' + esc(s.href) + '">' + esc(s.cta) + '<span>→</span></a>' : '') +
      '<a class="jh-link" href="#/app/p/growth-guide">View roadmap</a></div>' +
      (s.focusTitle ? '<p class="jh-focus"><b>' + esc(s.focusTitle) + '</b><i>' + esc(s.focusText) + '</i></p>' : '') +
      '</div>' + scene(show) + '</div>' +
      '<div class="jh-track"><ol>' + steps + '</ol>' +
      '<div class="jh-pct" aria-label="Journey ' + pct + ' percent done"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="bg"/><circle cx="18" cy="18" r="15.5" class="fg" style="stroke-dasharray:' + (97.4 * pct / 100).toFixed(1) + ' 97.4"/></svg><span>' + pct + '%</span></div></div>' +
      '</section>';
  }
  function build() {
    const layout = document.querySelector('.cz-entry-layout:not([data-jh])');
    if (!layout) return;
    const d = read(layout);
    if (!d.stages.length) return;
    layout.dataset.jh = '1';
    layout.style.display = 'none';
    const host = document.createElement('div');
    host.className = 'jh-host';
    host.innerHTML = card(d, d.cur);
    layout.parentNode.insertBefore(host, layout);
    host.addEventListener('click', e => {
      const b = e.target.closest('[data-jh-stage]');
      if (!b) return;
      host.innerHTML = card(d, +b.dataset.jhStage);
      host.querySelector('.jh').classList.add('jh-switch');
    });
  }
  new MutationObserver(build).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', build);
})();
