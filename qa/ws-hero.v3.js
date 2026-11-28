/* Website health card for Website SEO (2026-11-28). Replaces the score card + stock-photo panel pair with one card built from
   the data itself: a health gauge, a map of every page the audit knows (read, not read, draft ready), and a next step that
   follows the tab. It keeps website-workspace.js's own buttons (data-ws-tab, data-ws-tool, data-ws-recheck) so their
   behaviour is unchanged. Runs after each render; does not edit website-workspace.js. */
(function () {
  loadCss('ws-hero.css');
  const SCORE = 72, READ = 24, NOT_READ = 2, FINDINGS = 9;
  // Pages the audit names (website-workspace.js sample). The rest are counted pages without a saved name in the prototype.
  const KNOWN = [['Workshops', '/workshops', 'draft'], ['Naming', '/naming', 'draft'], ['About Northstar Studio', '/about', 'read'], ['Brand strategy', '/services/brand-strategy', 'read'], ['Homepage', '/', 'read']];
  // Gauge: a segmented track, a gradient arc that sweeps in from zero, and a soft dot at its tip. Pure SVG, no library.
  let gid = 0;
  const arc = v => {
    const id = 'whg' + (++gid), r = 58, cx = 70, cy = 70, len = Math.PI * r, end = Math.PI * (1 - v / 100);
    const tip = [cx + r * Math.cos(end), cy - r * Math.sin(end)];
    return '<svg class="wh-gauge" viewBox="0 0 140 80" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ef7b5a"/><stop offset=".5" stop-color="#f0b44c"/><stop offset="1" stop-color="#2fae7c"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>' +
      '<path d="M12 70a58 58 0 0 1 116 0" class="wh-g-track"/>' +
      '<path d="M12 70a58 58 0 0 1 116 0" class="wh-g-fg" style="stroke:url(#' + id + ');--len:' + len.toFixed(1) + ';--off:' + (len * (1 - v / 100)).toFixed(1) + '"/>' +
      '<g class="wh-g-tip" style="--x:' + tip[0].toFixed(1) + 'px;--y:' + tip[1].toFixed(1) + 'px"><circle cx="' + tip[0].toFixed(1) + '" cy="' + tip[1].toFixed(1) + '" r="6" fill="#8fcf9f" filter="url(#' + id + 'g)" opacity=".7"/><circle cx="' + tip[0].toFixed(1) + '" cy="' + tip[1].toFixed(1) + '" r="4.5" fill="#fff" stroke="#6dbf8f" stroke-width="2.5"/></g>' +
      '<text x="12" y="79" class="wh-g-end" text-anchor="middle">0</text><text x="128" y="79" class="wh-g-end" text-anchor="middle">100</text></svg>';
  };
  const map = () => {
    let cells = '';
    for (let i = 0; i < READ + NOT_READ; i++) {
      const k = KNOWN[i], state = i >= READ ? 'off' : k ? k[2] : 'read';
      const tip = k ? k[0] + ' · ' + k[1] + (k[2] === 'draft' ? ' · Draft ready' : ' · Read') : state === 'off' ? 'Not read yet' : 'Read in the saved audit';
      cells += '<i class="wh-p ' + state + '" title="' + tip + '"></i>';
    }
    return '<div class="wh-map" role="img" aria-label="' + READ + ' pages read, ' + NOT_READ + ' not read, 2 with drafts ready">' + cells + '</div>';
  };
  const next = audit => audit
    ? { title: 'Check the live result', text: 'Recheck your live pages after a fix. Free, no AI credits.', btn: '<button type="button" class="wh-btn" data-ws-recheck>Recheck pages</button>' }
    : { title: 'Review 2 drafts', text: 'Workshops and Naming are ready. Nothing goes live until you approve.', btn: '<button type="button" class="wh-btn" data-ws-tab="2">Review drafts</button>' };
  function hero(audit) {
    const n = next(audit);
    return '<section class="wh" aria-label="Website health summary">' +
      '<div class="wh-col"><div class="wh-cap"><span>Website health</span><button type="button" class="wh-quiet" data-ws-tool="coverage">Details</button></div>' +
      '<div class="wh-dial">' + arc(SCORE) + '<div class="wh-num"><strong>' + SCORE + '</strong><span>/100</span></div></div>' +
      '<dl class="wh-facts"><div class="ok"><dd>' + READ + '</dd><dt>Read</dt></div><div class="off"><dd>' + NOT_READ + '</dd><dt>Not read</dt></div><button type="button" class="warn" data-ws-tab="1"><dd>' + FINDINGS + '</dd><dt>Findings</dt></button></dl></div>' +
      '<div class="wh-col"><div class="wh-cap"><span>Your pages</span><span class="wh-count">' + (READ + NOT_READ) + '</span></div>' + map() +
      '<p class="wh-legend"><span><i class="wh-p draft"></i>2 drafts ready</span><span><i class="wh-p off"></i>2 not read</span></p></div>' +
      '<div class="wh-col wh-next"><div class="wh-cap"><span>Next step</span></div><h3>' + n.title + '</h3><p>' + n.text + '</p>' + n.btn + '</div>' +
      '</section>';
  }
  function swap() {
    document.querySelectorAll('.ws-summary-pair:not([data-wh])').forEach(pair => {
      const audit = /Check the live result/.test(pair.textContent);
      pair.dataset.wh = '1';
      pair.innerHTML = hero(audit);
      const num = pair.querySelector(".wh-num strong");
      if (num && !matchMedia("(prefers-reduced-motion: reduce)").matches) { const t0 = performance.now(); const step = t => { const p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 3); num.textContent = Math.round(SCORE * e); if (p < 1) requestAnimationFrame(step); }; num.textContent = "0"; requestAnimationFrame(step); }
    });
  }
  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
