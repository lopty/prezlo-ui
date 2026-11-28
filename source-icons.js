/* Real source marks in Visitors (2026-11-28). clarity.js draws each session's source as its first letter; this layer swaps the
   letter for the real mark (Prezlo's own AI icon set, shared by hero-ai.js as window.PREZLO_AI_ICONS) or a clear generic icon
   for direct and social traffic. clarity.js is not edited. */
(function () {
  loadCss('source-icons.css?v=1128n');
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
  }
  new MutationObserver(swap).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('load', swap);
})();
