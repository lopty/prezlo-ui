/* Command Centre, "Your journey" view (2026-11-28): the first thing an owner sees. One card: a warm greeting with where they are,
   the five stages as a track, and the current stage below with what to focus on beside it. Styling lives in cc-journey.css.
   This script adds the greeting, opens "What to focus on", and marks past / current stages. It does not change cozy-workspace or
   visual-workspace. */
(function () {
  loadCss('cc-journey.css');
  const OWNER = 'Amira';
  const hello = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
  function tidy() {
    const layout = document.querySelector('.cz-entry-layout:not([data-cc])');
    if (!layout) return;
    layout.dataset.cc = '1';
    layout.querySelectorAll('.cz-entry-detail').forEach(d => { d.open = true; d.classList.add('cc-focus'); });
    const steps = [...layout.querySelectorAll('.cz-entry-rail .rc-path li')];
    const cur = steps.findIndex(li => /Next step/.test(li.textContent));
    steps.forEach((li, i) => { li.classList.toggle('cc-past', cur > -1 && i < cur); li.classList.toggle('cc-now', i === cur); });
    const name = cur > -1 ? steps[cur].querySelector('strong')?.textContent.trim() : '';
    const pct = cur > -1 ? Math.round((cur + .5) / steps.length * 100) : 0;
    const rail = layout.querySelector('.cz-entry-rail');
    if (rail && !rail.querySelector('.cc-hello')) {
      rail.insertAdjacentHTML('afterbegin', '<div class="cc-hello"><div><p class="cc-greet">' + hello() + ', ' + OWNER + '</p>' +
        '<h2 class="cc-where">' + (name ? 'You are at stage ' + (cur + 1) + ' of ' + steps.length + ': <span>' + name + '</span>' : 'Your journey') + '</h2></div>' +
        '<div class="cc-side"><a class="cc-road" href="#/app/p/growth-guide">View roadmap</a>' + '<div class="cc-pct" aria-label="Journey progress ' + pct + ' percent"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15.5" class="cc-pct-bg"/><circle cx="18" cy="18" r="15.5" class="cc-pct-fg" style="stroke-dasharray:' + (97.4 * pct / 100).toFixed(1) + ' 97.4"/></svg><span>' + pct + '%</span></div></div></div>');
    }
  }
  new MutationObserver(tidy).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', tidy);
})();
