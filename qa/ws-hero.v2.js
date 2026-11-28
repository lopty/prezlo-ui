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
      '<dl class="wh-facts"><div><dd>' + READ + '</dd><dt>read</dt></div><div><dd>' + NOT_READ + '</dd><dt>not read</dt></div><div><dd><button type="button" data-ws-tab="1">' + FINDINGS + '</button></dd><dt>findings</dt></div></dl></div>' +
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
    });
  }
  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
