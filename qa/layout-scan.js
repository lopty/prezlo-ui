/* Layout scan for the workspace pages. Paste into the page (or run through the browser tool): window.__scan(routes) returns, per page,
   overflowing elements, squeezed text columns, overlapping controls and tall narrow paragraphs. Every view and fold is opened first. */
window.__scan = async function (routes) {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const scrollParent = el => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') && p.scrollWidth > p.clientWidth + 1) return p; } return null; };
  const name = el => (el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '') + ' "' + (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40) + '"');
  const out = {};
  for (const r of routes) {
    location.hash = '#' + r; await wait(160);
    const main = document.querySelector('.app-main'); if (!main) { out[r] = ['no main']; continue; }
    // open every view in turn and every fold, then inspect each view state
    const issues = new Set();
    const navs = [...main.querySelectorAll('[data-p-views]')];
    const states = [null]; navs.forEach(n => n.querySelectorAll('[data-p-view]').forEach((b, i) => { if (i) states.push(b); }));
    for (const st of states) {
      if (st) { st.click(); await wait(60); }
      main.querySelectorAll('details:not(.p-about):not(.h-page-jump)').forEach(d => d.open = true); await wait(40);
      const mr = main.getBoundingClientRect();
      const els = [...main.querySelectorAll('*')].filter(vis);
      for (const el of els) {
        const b = el.getBoundingClientRect();
        if (b.right > mr.right + 1 && !scrollParent(el) && !el.closest('pre,code,.k-table-wrap,.p-tabs,.p-views,.k-tabs,.k-chips')) issues.add('OVERFLOW ' + name(el));
      }
      // squeezed text: a text block much narrower than its card and many lines tall
      for (const el of main.querySelectorAll('p,strong,h2,h3,h4,small,span,li,dd,dt,label,a')) {
        if (!vis(el) || el.children.length > 2 || el.closest('.p-about,.h-page-jump')) continue; const t = (el.textContent || '').trim(); if (t.length < 25) continue;
        const b = el.getBoundingClientRect(); const card = el.closest('.k-card,section,.k-page') || main; const cw = card.getBoundingClientRect().width;
        const lh = parseFloat(getComputedStyle(el).lineHeight) || 18; const lines = b.height / lh;
        if (b.width < Math.min(170, cw * 0.5) && lines >= 4 && !el.closest('.k-table-wrap,td,th,.c-chart,svg,.c-cal,.c-heat')) issues.add(`SQUEEZED ${Math.round(b.width)}px x ${Math.round(lines)} lines ` + name(el));
      }
      // overlapping controls and text inside the same card
      const ctl = [...main.querySelectorAll('button,a,input,select,textarea,.k-pill,.p-result,strong,h2,h3')].filter(e => vis(e) && !e.closest('svg,.c-cal,.c-heat,.k-table-wrap,.p-about,.h-page-jump') && !e.closest('details:not([open])'));
      // dropdowns whose chosen text is cut off
      const cv = document.createElement('canvas').getContext('2d');
      for (const sel of main.querySelectorAll('select')) { if (!vis(sel)) continue; const st = getComputedStyle(sel); cv.font = st.fontSize + ' ' + st.fontFamily; const t = sel.options[sel.selectedIndex]?.text || ''; if (cv.measureText(t).width > sel.clientWidth - 34) issues.add('CUT SELECT ' + Math.round(sel.clientWidth) + 'px "' + t.slice(0, 30) + '"'); }
      for (let i = 0; i < ctl.length; i++) for (let j = i + 1; j < ctl.length && j < i + 40; j++) {
        const a = ctl[i], c = ctl[j]; if (a.contains(c) || c.contains(a)) continue;
        const x = a.getBoundingClientRect(), y = c.getBoundingClientRect();
        const ox = Math.min(x.right, y.right) - Math.max(x.left, y.left), oy = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top);
        if (ox > 4 && oy > 4) issues.add('OVERLAP ' + name(a) + ' <> ' + name(c));
      }
    }
    out[r] = [...issues].slice(0, 25);
  }
  return out;
};
window.__routes = () => ['/app', '/app/automations', '/app/addons', '/app/billing', '/app/forum', '/app/partner-specs', ...P_FEATURES.map(f => '/app/p/' + f[0])];
