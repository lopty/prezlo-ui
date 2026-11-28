/* Website health card for Website SEO (2026-11-28). Replaces the score card + stock-photo panel pair with one card built from
   the data itself: a health gauge, a map of every page the audit knows (read, not read, draft ready), and a next step that
   follows the tab. It keeps website-workspace.js's own buttons (data-ws-tab, data-ws-tool, data-ws-recheck) so their
   behaviour is unchanged. Runs after each render; does not edit website-workspace.js. */
(function () {
  loadCss('ws-hero.css');
  const SCORE = 72, READ = 24, NOT_READ = 2, FINDINGS = 9;
  // Pages the audit names (website-workspace.js sample). The rest are counted pages without a saved name in the prototype.
  const KNOWN = [['Workshops', '/workshops', 'draft'], ['Naming', '/naming', 'draft'], ['About Northstar Studio', '/about', 'read'], ['Brand strategy', '/services/brand-strategy', 'read'], ['Homepage', '/', 'read']];
  const arc = v => { // semi-circle gauge, 0 to 100
    const r = 52, c = Math.PI * r, off = c * (1 - v / 100);
    return '<svg class="wh-gauge" viewBox="0 0 128 72" aria-hidden="true"><path d="M12 64a52 52 0 0 1 104 0" class="wh-g-bg"/><path d="M12 64a52 52 0 0 1 104 0" class="wh-g-fg" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>';
  };
  const map = () => {
    let cells = '';
    for (let i = 0; i < READ + NOT_READ; i++) {
      const k = KNOWN[i], state = i >= READ ? 'off' : k ? k[2] : 'read';
      const tip = k ? k[0] + ' · ' + k[1] + (k[2] === 'draft' ? ' · Draft ready' : ' · Read') : state === 'off' ? 'Not read yet' : 'Read in the saved audit';
      cells += '<i class="wh-p ' + state + '" title="' + tip + '"></i>';
    }
    return '<div class="wh-map" role="img" aria-label="' + READ + ' pages read, ' + NOT_READ + ' not read, 2 with drafts ready">' + cells + '</div>' +
      '<div class="wh-key"><span><i class="wh-p read"></i>Read</span><span><i class="wh-p draft"></i>Draft ready</span><span><i class="wh-p off"></i>Not read</span></div>';
  };
  const next = audit => audit
    ? { eyebrow: 'After a fix', title: 'Check the live result', text: 'Recheck your live pages after a fix.', note: 'Free · No AI credits', btn: '<button type="button" class="wh-btn" data-ws-recheck>Recheck pages</button>' }
    : { eyebrow: 'Next step', title: 'Review 2 drafts', text: 'Workshops & Naming are ready. Nothing is published until you approve.', note: '2 saved drafts · Not published', btn: '<button type="button" class="wh-btn" data-ws-tab="2">Review drafts</button>' };
  function hero(audit) {
    const n = next(audit);
    return '<section class="wh" aria-label="Website health summary">' +
      '<div class="wh-health"><div class="wh-label"><h2>Website health</h2><span>Saved page checks</span></div>' +
      '<div class="wh-score"><div class="wh-dial">' + arc(SCORE) + '<div class="wh-num"><strong>' + SCORE + '</strong><span>/100</span></div></div>' +
      '<dl class="wh-facts"><div><dt>Pages read</dt><dd>' + READ + '</dd></div><div><dt>Not read</dt><dd>' + NOT_READ + '</dd></div><div><dt>Findings</dt><dd><button type="button" data-ws-tab="1">' + FINDINGS + '</button></dd></div></dl></div>' +
      '<button type="button" class="wh-link" data-ws-tool="coverage">Score details</button></div>' +
      '<div class="wh-pages"><div class="wh-label"><h2>Your pages</h2><span>' + (READ + NOT_READ) + ' found</span></div>' + map() + '</div>' +
      '<div class="wh-next"><span class="wh-eyebrow">' + n.eyebrow + '</span><h3>' + n.title + '</h3><p>' + n.text + '</p><small>' + n.note + '</small>' + n.btn + '</div>' +
      '</section>';
  }
  function swap() {
    document.querySelectorAll('.ws-summary-pair:not([data-wh])').forEach(pair => {
      const audit = /Check the live result/.test(pair.textContent);
      pair.dataset.wh = '1';
      pair.innerHTML = hero(audit);
    });
  }
  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
