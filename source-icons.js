/* Real source marks in Visitors (2026-11-28). clarity.js draws each session's source as its first letter; this layer swaps the
   letter for the real mark (Prezlo's own AI icon set, shared by hero-ai.js as window.PREZLO_AI_ICONS) or a clear generic icon
   for direct and social traffic. clarity.js is not edited. */
(function () {
  loadCss('source-icons.css?v=1128p');
  const g = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const GENERIC = {
    direct: g('<path d="M10 14L20 4"/><path d="M14 4h6v6"/><path d="M20 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h4"/>'),
    social: g('<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="18" cy="18" r="2.6"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>'),
    email: g('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>'),
    referral: g('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')
  };
  // source name → [icon key, colour for single-colour marks]
  const MAP = [
    [/chatgpt|openai/i, 'chatgpt', '#10a37f'], [/perplexity/i, 'perplexity', '#20808d'], [/gemini/i, 'gemini', ''],
    [/claude|anthropic/i, 'claude', '#d97757'], [/copilot/i, 'copilot', ''], [/bing/i, 'bing', '#0078d4'],
    [/google/i, 'google', ''], [/grok/i, 'grok', '#111'], [/deepseek/i, 'deepseek', '#4d6bfe'], [/meta/i, 'meta', '#0866ff'],
    [/direct/i, 'g:direct', '#5f6863'], [/social/i, 'g:social', '#7a5cc8'], [/mail/i, 'g:email', '#3f7cc0'], [/referr|link/i, 'g:referral', '#2f8a5f']
  ];
  let n = 0;
  const mark = name => {
    const hit = MAP.find(m => m[0].test(name));
    if (!hit) return null;
    const [, key, col] = hit;
    let svg = key.startsWith('g:') ? GENERIC[key.slice(2)] : (window.PREZLO_AI_ICONS || {})[key];
    if (!svg) return null;
    const id = ++n; // keep gradient ids unique per copy
    svg = svg.replace(/id="([^"]+)"/g, (m, x) => 'id="' + x + '-s' + id + '"').replace(/url\(#([^)]+)\)/g, (m, x) => 'url(#' + x + '-s' + id + ')');
    return [svg, col];
  };
  function swap() {
    document.querySelectorAll('.h-source-mark:not([data-si])').forEach(el => {
      el.dataset.si = '1';
      const name = el.closest('[data-h-source]')?.dataset.hSource || el.parentElement?.textContent || '';
      const m = mark(name);
      if (!m) return;
      el.innerHTML = m[0];
      el.classList.add('si-mark');
      if (m[1]) el.style.color = m[1];
    });
    flows();
  }

  /* ---- Visit journey: the main platform's node flow (profile-detail.tsx JourneyFlow + index.css .visitor-journey-*) ----
     Horizontal, compact, on a dotted panel. Page and click nodes, time spent above, source mark first, "Latest" last.
     Hovering or focusing a node opens a card with everything recorded for that step. Built from clarity.js's list items. */
  const SITE = 'northstar.studio';
  const slug = t => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const pageUrl = t => /^home(page)?$/i.test(t) ? SITE + '/' : SITE + '/' + slug(t);
  const IC = {
    page: g('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
    click: g('<path d="M9 9l5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2L8 5.1M5.1 8l-2.9-.8M14 4.1L12 6M6 12l-1.9 2"/>'),
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>'
  };
  const CONNECT = '<svg class="vj-conn" viewBox="0 0 40 12" aria-hidden="true"><path d="M0 6h40"/><path d="M22 3l3 3-3 3"/></svg>';
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function flows() {
    document.querySelectorAll('ol.h-journey:not([data-vj])').forEach(ol => {
      ol.dataset.vj = '1';
      const items = [...ol.children];
      const srcName = items[0]?.querySelector('strong')?.textContent.trim() || 'Visit';
      const raw = items.slice(1).map(li => ({ type: li.querySelector('small')?.textContent.trim() || '', title: li.querySelector('strong')?.textContent.trim() || '', note: li.querySelector(':scope > span:not(.cz-journey-symbol)')?.textContent.trim() || '' }));
      const steps = raw.map((s, i) => {
        const isClick = /click/i.test(s.type);
        const dur = (s.note.match(/(\d+m\s*\d+s|\d+m|\d+s|<1s)/) || [])[0] || '';
        const section = s.note.replace(dur, '').replace(/·\s*$/, '').trim();
        const next = raw.slice(i + 1).find(x => !/click/i.test(x.type));
        return isClick
          ? { kind: 'click', title: s.title, sub: next ? pageUrl(next.title) : section, dur, tip: [['Clicked', s.title], ['Element', 'Button · “' + s.title + '”'], ['On page', raw.slice(0, i).reverse().find(x => !/click/i.test(x.type))?.title || '—'], ['Leads to', next ? 'https://' + pageUrl(next.title) : (section || '—')]] }
          : { kind: 'page', title: s.title, sub: section || 'Page', dur, repeat: raw.slice(0, i).some(x => !/click/i.test(x.type) && x.title === s.title), tip: [['Page', s.title], ['Link', 'https://' + pageUrl(s.title)], ['Section', section || '—'], ['Time on page', dur || 'Under a second']] };
      });
      const m = mark(srcName);
      const node = (st, i) => '<div class="vj-step" data-kind="' + st.kind + '" tabindex="0" data-vj-tip="' + esc(JSON.stringify(st.tip)) + '" data-vj-label="' + esc(String(i + 1).padStart(2, '0') + ' · ' + (st.kind === 'click' ? 'Click' : st.repeat ? 'Return visit' : 'Page view')) + '">' +
        '<span class="vj-dur">' + (st.dur ? IC.clock + esc(st.dur) : '') + '</span>' +
        '<span class="vj-node">' + (st.kind === 'click' ? IC.click : IC.page) + '</span>' +
        '<small>' + String(i + 1).padStart(2, '0') + ' · ' + (st.kind === 'click' ? 'Click' : st.repeat ? 'Return visit' : 'Page view') + '</small>' +
        '<strong>' + esc(st.title) + '</strong><em>' + esc(st.sub) + '</em></div>';
      const flow = document.createElement('div');
      flow.className = 'vj-flow';
      flow.setAttribute('role', 'region'); flow.setAttribute('aria-label', 'Visit journey. Scroll sideways to see every step; hover or focus a step for details.');
      flow.innerHTML = '<div class="vj-track">' +
        '<div class="vj-end"><span class="vj-node vj-src"' + (m && m[1] ? ' style="color:' + m[1] + '"' : '') + '>' + (m ? m[0] : IC.page) + '</span><strong>' + esc(srcName) + '</strong></div>' + CONNECT +
        steps.map((s, i) => node(s, i) + CONNECT).join('') +
        '<div class="vj-end"><span class="vj-node vj-latest">' + IC.more + '</span><strong>Latest</strong></div></div>';
      ol.replaceWith(flow);
    });
  }
  // Hover card: one floating card on the page (so it is never clipped by the scrolling flow).
  let tip = null;
  const showTip = el => {
    if (!tip) { tip = document.createElement('div'); tip.className = 'vj-tip'; tip.setAttribute('role', 'tooltip'); document.body.append(tip); }
    const rows = JSON.parse(el.dataset.vjTip || '[]');
    tip.innerHTML = '<p class="vj-tip-k ' + (el.dataset.kind === 'click' ? 'click' : '') + '">' + esc(el.dataset.vjLabel) + '</p>' + rows.map(r => '<div><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>').join('');
    const r = el.querySelector('.vj-node').getBoundingClientRect();
    tip.style.visibility = 'hidden'; tip.classList.add('on');
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = r.left + r.width / 2 - w / 2; left = Math.max(10, Math.min(left, innerWidth - w - 10));
    let top = r.top - h - 10; if (top < 10) top = r.bottom + 10;
    tip.style.left = left + 'px'; tip.style.top = top + 'px'; tip.style.visibility = '';
  };
  const hideTip = () => tip?.classList.remove('on');
  document.addEventListener('mouseover', e => { const s = e.target.closest?.('.vj-step'); if (s) showTip(s); else if (!e.target.closest?.('.vj-tip')) hideTip(); });
  document.addEventListener('focusin', e => { const s = e.target.closest?.('.vj-step'); if (s) showTip(s); });
  document.addEventListener('focusout', e => { if (e.target.closest?.('.vj-step')) hideTip(); });
  addEventListener('scroll', hideTip, true);
  // drag to pan, like the main platform
  let drag = null;
  document.addEventListener('mousedown', e => { const f = e.target.closest?.('.vj-flow'); if (f) drag = { f, x: e.clientX, s: f.scrollLeft }; });
  document.addEventListener('mousemove', e => { if (drag) { drag.f.scrollLeft = drag.s - (e.clientX - drag.x); drag.f.classList.add('dragging'); } });
  document.addEventListener('mouseup', () => { if (drag) drag.f.classList.remove('dragging'); drag = null; });

  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
