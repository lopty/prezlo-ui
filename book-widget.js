/* Book-a-meeting panel on the public site (2026-11-28). Same copy, behaviour and Calendly link as prezlo.io's LiveChatWidget.tsx:
   a "Request a demo" launcher bottom right, a "Prezlo team" panel that opens once per session after a few seconds on the landing,
   closes on outside click or Escape, and a "Book a meeting" button. Not shown inside the app or on sign-in pages. */
(function () {
  loadCss('book-widget.css?v=1128m');
  const CALENDLY = 'https://calendly.com/prezlosupport/30min?utm_source=prezlo_website&utm_medium=live_chat_widget&utm_campaign=prezlo_website_visitor_demo_call';
  const AUTO_MS = 6000;
  const ic = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const I = {
    chat: ic('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'),
    x: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M12 13.5v2.5l1.6 1"/>'),
    arrow: ic('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    min: ic('<path d="M5 12h14"/>'),
    video: ic('<rect x="2.75" y="6" width="12.5" height="12" rx="3"/><path d="M15.25 10.2l4.6-2.9c.6-.4 1.4.05 1.4.75v7.9c0 .7-.8 1.15-1.4.75l-4.6-2.9z"/>')
  };
  const route = () => (location.hash || '#/').slice(1).split('?')[0] || '/';
  const hidden = () => /^\/(app|auth|login|signup|reset-password|onboard)/.test(route());
  let open = false, dismissed = false, timer = null;
  // Panel: the live site's demo dialog (client/src/components/landing-studio/DemoModal.tsx + demo-modal.css), same words,
  // same photo, same Calendly link with utm_medium=demo_popup. Launcher: side tab on desktop, video-call button on phones.
  const BOOK = CALENDLY.replace('utm_medium=live_chat_widget', 'utm_medium=demo_popup');
  const html = () => '<div class="pz-chat">' +
    (open ? '<div role="dialog" aria-labelledby="prezlo-demo-title" class="pz-chat-panel prezlo-demo-dialog"><div class="prezlo-demo-content">' +
      '<header class="prezlo-demo-header"><div><h2 id="prezlo-demo-title">Book a demo</h2><p>Prezlo team</p></div>' +
      '<button type="button" data-bw-close aria-label="Close demo dialog" class="prezlo-demo-close">' + I.x + '</button></header>' +
      '<figure class="prezlo-demo-portrait"><img src="assets/demo-support.webp" width="768" height="432" alt="Illustrative portrait of a customer support representative"></figure>' +
      '<p class="prezlo-demo-intro">See how buyers find your business in AI answers and what you can improve. We’ll walk through Prezlo with your goals in mind.</p>' +
      '<div class="prezlo-demo-actions"><a href="' + BOOK + '" target="_blank" rel="noopener noreferrer" data-bw-book>Book a meeting<span class="sr-only"> (opens in a new tab)</span></a><a href="#/docs" data-bw-book>Request support</a></div>' +
      '<footer><a href="#/brand" data-bw-book>Privacy policy</a></footer></div></div>' : '') +
    '<button type="button" data-bw-toggle aria-label="' + (open ? 'Close demo dialog' : 'Request a demo') + '" aria-expanded="' + open + '" class="pz-chat-launcher' + (open ? ' is-open' : '') + '">' +
    (open ? I.x : '<span class="pz-chat-live" aria-hidden="true"><i></i></span><span class="pz-chat-label">Request a demo</span><span class="pz-chat-icon">' + I.video + '</span>') + '</button></div>';
  let host = null;
  function paint() {
    if (hidden()) { host?.remove(); host = null; return; }
    if (!host || !host.isConnected) { host = document.createElement('div'); host.className = 'bw-host'; document.body.append(host); }
    host.innerHTML = html();
  }
  function setOpen(v) { open = v; paint(); }
  function schedule() {
    clearTimeout(timer);
    if (hidden() || dismissed) return;
    let seen = false; try { seen = sessionStorage.getItem('pz_chat_auto') === '1'; } catch (e) { /* storage blocked */ }
    if (seen) return;
    timer = setTimeout(() => { if (!dismissed && !hidden()) { setOpen(true); try { sessionStorage.setItem('pz_chat_auto', '1'); } catch (e) { /* ignore */ } } }, AUTO_MS);
  }
  document.addEventListener('click', e => {
    if (!host) return;
    if (e.target.closest('[data-bw-toggle]')) { dismissed = true; setOpen(!open); return; }
    if (e.target.closest('[data-bw-close]')) { dismissed = true; setOpen(false); return; }
    if (e.target.closest('[data-bw-book]')) { setTimeout(() => setOpen(false), 150); return; }
    if (open && !e.target.closest('.pz-chat-panel')) setOpen(false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) { dismissed = true; setOpen(false); } });
  addEventListener('hashchange', () => { open = false; paint(); schedule(); });
  addEventListener('load', () => { paint(); schedule(); });
  if (document.readyState === 'complete') { paint(); schedule(); }
})();
