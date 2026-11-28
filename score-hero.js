/* Score breakdown hero (2026-11-28). Replaces the gauge + two stat boxes of "Recommendation readiness" with one picture of
   how the score is made: the number and its band, the distance to the next milestone, and a 100-point bar split into the
   five signals in their own colours, with the 61 and 81 milestones marked. Keeps the original "How it works" and
   "Explore your score" buttons (data-k-action) and the "About your readiness score" details, so their behaviour is unchanged.
   Legend items open the matching signal through cozy-workspace's own [data-cz-signal] buttons. Does not edit other files. */
(function () {
  loadCss('score-hero.css?v=1128d');
  // Same sample as real-command.js scoreView(): name, earned, available, colour (cozy-workspace order).
  const SIG = [['Identity Confidence', 26, 39, '#6488d5'], ['Authority Confidence', 10, 31, '#df835f'], ['Cross-Source Agreement', 6, 9, '#8b7dc8'], ['Citation Quality', 2, 4, '#58a092'], ['Semantic Clarity', 14, 17, '#d5ac5d']];
  const MILESTONES = [[61, 'Retrieval Ready'], [81, 'Strong']];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function body(total) {
    const next = MILESTONES.find(m => m[0] > total);
    const strongest = SIG.slice().sort((a, b) => b[1] / b[2] - a[1] / a[2])[0];
    const room = SIG.slice().sort((a, b) => (b[2] - b[1]) - (a[2] - a[1]))[0];
    let x = 0;
    const segs = SIG.map((s, i) => { const seg = '<i class="sh-seg" style="left:' + x + '%;width:' + s[1] + '%;--c:' + s[3] + ';--d:' + (i * 90) + 'ms" title="' + esc(s[0]) + ': ' + s[1] + ' of ' + s[2] + ' points"></i>'; x += s[1]; return seg; }).join('');
    const marks = MILESTONES.map(m => '<span class="sh-mark" style="left:' + m[0] + '%" title="' + m[0] + ': ' + esc(m[1]) + '"><b>' + m[0] + '</b><em>' + esc(m[1]) + '</em></span>').join('');
    const legend = SIG.map((s, i) => '<li><button type="button" data-sh-signal="' + i + '" style="--c:' + s[3] + '"><span class="sh-dot"></span><span class="sh-name">' + esc(s[0]) + '</span><span class="sh-pts"><b>' + s[1] + '</b>/' + s[2] + '</span></button></li>').join('');
    return '<div class="sh">' +
      '<div class="sh-top"><span class="sh-eyebrow">Recommendation readiness</span><span class="sh-how"></span></div>' +
      '<div class="sh-main">' +
      '<div class="sh-score"><div class="sh-num"><strong data-sh-count>' + total + '</strong><span>/100</span></div>' +
      '<div class="sh-band"><span class="sh-pill">Emerging</span>' + (next ? '<span class="sh-next"><b>' + (next[0] - total) + ' points</b> to ' + esc(next[1]) + '</span>' : '') + '</div></div>' +
      '<div class="sh-viz"><div class="sh-bar" role="img" aria-label="' + SIG.map(s => s[0] + ' ' + s[1]).join(', ') + ', total ' + total + ' of 100">' + segs + marks + '</div>' +
      '<ul class="sh-legend">' + legend + '</ul></div>' +
      '</div>' +
      '<div class="sh-foot"><p><span>Strongest</span><b>' + esc(strongest[0]) + '</b> ' + strongest[1] + ' of ' + strongest[2] + '</p><p><span>Most room</span><b>' + esc(room[0]) + '</b> ' + (room[2] - room[1]) + ' points left</p><span class="sh-explore"></span></div>' +
      '</div>';
  }
  function swap() {
    document.querySelectorAll('.cz-readiness:not([data-sh])').forEach(card => {
      const total = +(card.querySelector('.c-gauge strong')?.textContent || SIG.reduce((n, s) => n + s[1], 0));
      const how = card.querySelector('[data-k-action="How it works"]');
      const explore = card.querySelector('[data-k-action^="Explore your score"]');
      const about = card.querySelector('.cz-score-explainer');
      card.dataset.sh = '1';
      card.innerHTML = body(total);
      if (how) { how.className = 'sh-quiet'; card.querySelector('.sh-how').replaceWith(how); } else card.querySelector('.sh-how').remove();
      if (explore) { explore.className = 'sh-link'; explore.textContent = 'Explore your score'; card.querySelector('.sh-explore').replaceWith(explore); } else card.querySelector('.sh-explore').remove();
      if (about) card.querySelector('.sh').append(about);
      card.addEventListener('click', e => {
        const b = e.target.closest('[data-sh-signal]');
        if (!b) return;
        const target = document.querySelector('[data-cz-signal="' + b.dataset.shSignal + '"]');
        if (target) target.click(); // cozy-workspace opens that signal's dialog
      });
      const num = card.querySelector('[data-sh-count]');
      if (num && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const t0 = performance.now();
        const step = t => { const p = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - p, 3); num.textContent = Math.round(total * e); if (p < 1) requestAnimationFrame(step); };
        num.textContent = '0'; requestAnimationFrame(step);
        setTimeout(() => { num.textContent = total; }, 1200); // in case the tab is hidden and frames are paused
      }
    });
  }
  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
