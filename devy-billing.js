/* Devy, plans & billing, add-ons, Partner Specs and Forum: the screens Prezlo has that the prototype lacked (qa/missing-screens.md section 5).
   Wording is copied from client/src: components/profile-ai-assistant.tsx, components/agent-mode-host.tsx, pages/pricing.tsx,
   components/subscription-invoices.tsx, pages/addons.tsx, pages/partners.tsx, pages/forum.tsx, pages/forum-question.tsx.
   Sample values only. Nothing is saved or sent anywhere. */
(function () {
  loadCss('devy-billing.css');
  const esc = s => D.esc(s);
  const $q = s => document.querySelector(s);
  const svg = p => '<svg class="dv-ic" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  const IC = {
    chevR: svg('<path d="m9 6 6 6-6 6"/>'), chevL: svg('<path d="m15 6-6 6 6 6"/>'), chevD: svg('<path d="m7 10 5 5 5-5"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'), trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'),
    chart: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'), clip: svg('<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 7"/>'),
    send: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'), menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'), out: svg('<path d="M7 17 17 7M9 7h8v8"/>'),
    setup: svg('<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>'),
    optimize: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>'),
    analyze: svg('<path d="M4 20V10M10 20V4M16 20v-7"/>'), lock: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    stop: svg('<rect x="7" y="7" width="10" height="10" rx="1.5"/>'), copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>')
  };

  Object.keys(IC).forEach(name=>{const custom=PrezloIcons.svg(name,'dv-ic');if(custom)IC[name]=custom;});  const tick = (on = true) => '<span class="dz-tick' + (on ? ' on' : '') + '" aria-hidden="true">✓</span>';
  function wrapPage(r, fn) { const p = P_PAGES[r]; if (!p) return; const orig = p.html; p.html = () => fn(orig()); }

  /* ===================================================================== Devy (#/app/agent) */
  const PROFILES = ['Northstar Studio', 'Amira Mansour'];
  const CHAT_SUGGESTIONS = ['Show me the Prezlo growth roadmap', 'How do I get mentioned by ChatGPT?', 'Explain my AI visibility score', 'What keywords should I track?'];
  const DIAGNOSE_SUGGESTIONS = ['Why am I not showing up when AI models get asked about my field?', 'What’s actually holding my AI Playbook score back?', 'Check my backlinks and tell me what’s missing', 'Which competitors keep showing up instead of me?'];
  const QUICK = [
    { key: 'setup', label: 'Setup', actions: ['Build or update my profile from links I’ll share', 'Is my website connected?', 'What do I need to set up first?', 'Connect my WordPress, Shopify, Wix, or GitHub site'],
      attention: [['missing', 'Add your business registration details'], ['weak', 'Add at least two customer reviews']] },
    { key: 'optimize', label: 'Optimize', actions: ['What should I fix first?', 'Optimize my worst-performing pages', 'Push my latest SEO fixes live'],
      attention: [['playbook', 'Service pages have no FAQ markup'], ['weak', 'Brand workshop page has no price range']] },
    { key: 'analyze', label: 'Analyze', actions: ['What’s my AI visibility score?', 'Run a full SEO audit', 'Check my backlinks', 'Who are my competitors?'],
      attention: [['playbook', 'Claude does not recognise your brand name']] }
  ];
  const REPLIES = {
    'Show me the Prezlo growth roadmap': { text: 'Your Growth Roadmap has 4 stages and 8 steps. You are on stage 1: build your evidence hub, then clarify your positioning. Open the roadmap to see what each step needs and when it counts as done.', follow: ['What do I need to set up first?'], actions: [['Open Growth Roadmap', 'roadmap']] },
    'Explain my AI visibility score': { text: 'In your latest scan, 4 of 7 platforms identified Northstar Studio by name, and 3 saved keywords were found in current answers. OpenAI, Gemini and Perplexity recommended you; Claude, Grok, DeepSeek and Meta AI did not. These are the latest answers, not lifetime mentions.', follow: ['Which competitors keep showing up instead of me?'], actions: [['Open AI mentions', '#/app/p/mentions']] },
    'Which buyer questions should we answer next?': { text: 'Two buyer questions missed you in the latest scan: “Best brand strategy agency for a startup in the UAE” and “How much does a rebrand cost in Dubai?”. Both sit close to services you already list. A page that explains your rebrand process and typical scope would answer the second one directly. Shall I draft it for your review?', follow: ['Draft the rebrand page', 'Show the full scan'], actions: [['Open AI mentions', '#/app/p/mentions']] }
  };
  const genericReply = () => ({ text: 'This is a sample reply. In Prezlo, Devy reads your saved profile, scans and audits, shows each step as it works, and suggests the next action for you to approve. Nothing is changed without your review.', follow: [], actions: [['Open Command Centre', '#/app']] });
  const dv = {
    profile: 'Northstar Studio', mode: 'chat', cat: null, sample: null, working: false, timer: 0, input: '', confirmDelete: false, cur: 'c1',
    chats: [
      { id: 'c1', title: 'Which buyer questions should we answer next?', msgs: [{ role: 'user', text: 'Which buyer questions should we answer next?' }, Object.assign({ role: 'assistant' }, REPLIES['Which buyer questions should we answer next?'])] },
      { id: 'c2', title: 'Review the brand strategy page', msgs: [{ role: 'user', text: 'Review the brand strategy page' }, { role: 'assistant', text: 'Your brand strategy page explains the process well but gives no outcomes or examples. Adding one short case study and a clear next step for enquiries would make it easier for AI answers to cite. I can draft both for your approval.', follow: ['Draft the case study section'], actions: [['Open Website SEO', '#/app/p/schema']] }] },
      { id: 'c3', title: 'Why is Claude not finding us?', msgs: [{ role: 'user', text: 'Why is Claude not finding us?' }, { role: 'assistant', text: 'Claude answered from model memory in your latest scan, so it only knows what was public before its training. Consistent listings on trusted directories and a verified profile help over time. Your citations plan lists the next sites to target.', follow: [], actions: [['Open Build citations', '#/app/p/distribution']] }] }
    ]
  };
  window.openDevy = function(options={}){
    const context=options.context||document.querySelector('main h1')?.textContent?.trim()||'Workspace';
    const source=route();
    if(source.startsWith('/app/agent')){if(options.prompt)fill(options.prompt);return;}
    const panel=document.querySelector('[data-cz-chat]');
    const draft=options.prompt??panel?.querySelector('textarea')?.value??'';
    const messages=panel?[...panel.querySelectorAll('.cz-chat-user,.cz-chat-answer')].map(n=>({role:n.classList.contains('cz-chat-user')?'user':'assistant',text:n.classList.contains('cz-chat-user')?n.textContent:n.querySelector('p')?.textContent||n.textContent})):[];
    const id='context-'+Date.now();
    dv.chats.unshift({id,title:context,msgs:messages,context,source});dv.cur=id;dv.input=draft;dv.mode=options.diagnose?'diagnose':'chat';dv.cat=null;dv.confirmDelete=false;
    D.closeAll();const dialog=document.getElementById('dialog');if(dialog?.open)dialog.close();
    location.hash='/app/agent';
  };
  const chat = () => dv.chats.find(c => c.id === dv.cur);
  const msgs = () => (chat() ? chat().msgs : []);
  const tier = () => (dv.sample === 'chat' ? 0 : 2);
  const chatLeft = () => (dv.sample === 'chat' ? 0 : null);
  const diagLeft = () => (dv.sample === 'diagnose' ? 0 : null);
  const exhausted = () => (dv.mode === 'diagnose' ? (tier() < 1 || diagLeft() === 0) : chatLeft() === 0);

  function railHtml() {
    const prof = '<div class="dv-rail-top"><button type="button" class="dv-prof" data-dv-prof aria-haspopup="menu"><span class="dv-av" aria-hidden="true">' + dv.profile[0] + '</span><span class="dv-prof-name">' + esc(dv.profile) + '</span>' + IC.chevD + '</button></div>';
    const active = QUICK.find(c => c.key === dv.cat);
    let quick;
    if (!active) quick = '<div class="dv-quick">' + QUICK.map(c => '<button type="button" class="dv-cat" data-dv-cat="' + c.key + '">' + IC[c.key] + '<span>' + c.label + '</span>' + IC.chevR + '</button>').join('') + '</div>';
    else quick = '<div class="dv-quick"><button type="button" class="dv-back" data-dv-cat="">' + IC.chevL + active.label + '</button>' +
      '<p class="dv-cap">Needs attention (' + active.attention.length + ')</p>' +
      active.attention.map(x => '<button type="button" class="dv-issue" data-dv-fill="' + esc(x[0] === 'playbook' ? 'Help me fix this AI Playbook finding: ' + x[1] + '.' : 'Help me fix this on my profile: ' + x[1]) + '"><i class="dv-dot ' + x[0] + '"></i><span>' + x[1] + '</span></button>').join('') +
      '<p class="dv-cap">Or ask</p>' + active.actions.map(s => '<button type="button" class="dv-ask" data-dv-fill="' + esc(s) + '">' + s + '</button>').join('') + '</div>';
    const list = '<p class="dv-cap">Chats</p><ul class="dv-chats">' + (dv.chats.length ? dv.chats.map(c => '<li><button type="button" data-dv-chat="' + c.id + '"' + (c.id === dv.cur ? ' aria-current="true"' : '') + '>' + esc(c.title) + '</button></li>').join('') : '<li class="dv-none">No chats yet</li>') + '</ul>';
    return prof + '<div class="dv-rail-body">' + quick + list + '</div>';
  }
  // Mode switch lives at the top of the panel (2026-11-28), not under the composer.
  function modesHtml() {
    const diagAllowed = tier() >= 1;
    return '<div class="dv-modes" role="group" aria-label="Devy mode"><button type="button" data-dv-mode="chat" aria-pressed="' + (dv.mode === 'chat') + '">Work with me</button><button type="button" data-dv-mode="diagnose" aria-pressed="' + (dv.mode === 'diagnose') + '" title="Reads and explains saved evidence. No new scans or profile changes."' + (diagAllowed ? '' : ' class="dv-locked"') + '>' + (diagAllowed ? '' : IC.lock) + 'Investigate</button></div>';
  }
  function headHtml() {
    const sub = tier() < 1 ? '<small class="dv-limit">5 messages / 6 hrs<b> · ' + chatLeft() + ' left</b></small>' : '';
    const ctl = msgs().length ? (dv.confirmDelete
      ? '<div class="dv-confirm" role="alert"><span>Delete this chat?</span><button type="button" class="dv-del-yes" data-dv-del-yes>Delete</button><button type="button" data-dv-del-no>Cancel</button></div>'
      : '<button type="button" class="dv-hbtn" data-dv-new aria-label="New chat"' + (dv.working ? ' disabled' : '') + '>' + IC.plus + '<span>New chat</span></button><button type="button" class="dv-icon-btn" data-dv-del title="Delete chat" aria-label="Delete chat"' + (dv.working ? ' disabled' : '') + '>' + IC.trash + '</button>') : '';
    return '<button type="button" class="dv-icon-btn dv-menu-btn" data-dv-open-rail aria-label="Open navigation">' + IC.menu + '</button>' +
      '<div class="dv-id"><img src="assets/devy.svg" alt="" width="22" height="22"><div><p>Devy</p><span>' + esc(dv.profile) + '</span>' + sub + '</div></div>' + modesHtml() +
      (dv.working ? '<span class="dv-working" role="status"><i></i>Working</span>' : '') +
      '<button type="button" class="dv-hbtn" data-dv-roadmap aria-label="Growth Roadmap" title="Growth Roadmap">' + IC.chart + '<span>Growth Roadmap</span></button>' + ctl;
  }
  function msgHtml(m, i, all) {
    if (m.role === 'user') return '<div class="dv-msg dv-user"><div>' + esc(m.text) + '</div></div>';
    const last = i === all.length - 1;
    return '<div class="dv-msg dv-bot"><p>' + esc(m.text) + '</p>' +
      (m.follow && m.follow.length && last ? '<div class="dv-chips">' + m.follow.map(f => '<button type="button" data-dv-fill="' + esc(f) + '">' + esc(f) + IC.chevR + '</button>').join('') + '</div>' : '') +
      (m.actions && m.actions.length ? '<div class="dv-chips">' + m.actions.map(x => x[1] === 'roadmap' ? '<button type="button" data-dv-roadmap>' + x[0] + IC.out + '</button>' : '<a href="' + x[1] + '">' + x[0] + IC.out + '</a>').join('') + '</div>' : '') + '</div>';
  }
  function threadHtml() {
    const list = msgs();
    let h = '';
    if (!list.length) {
      const diag = dv.mode === 'diagnose';
      const sugg = diag ? DIAGNOSE_SUGGESTIONS : CHAT_SUGGESTIONS;
      h = '<div class="dv-welcome"><img src="assets/devy.svg" alt="" width="36" height="36"><p class="dv-eyebrow">YOUR GROWTH, WITH DEVY</p><h2>' + (diag ? 'Let’s investigate what is holding you back.' : 'What shall we work on?') + '</h2>' +
        '<p class="dv-welcome-text">' + (diag ? 'Ask about your audits, competitors or results. I’ll explain the relevant saved evidence; this mode does not run new scans or change your profile.' : 'Let’s move ' + esc(dv.profile) + ' forward. Ask a question, investigate a gap, or put a plan into action.') + '</p>' +
        '<div class="dv-sugg">' + sugg.map(s => '<button type="button" data-dv-fill="' + esc(s) + '"' + (dv.working ? ' disabled' : '') + '><span>' + esc(s) + '</span>' + IC.chevR + '</button>').join('') + '</div></div>';
    } else h = list.map(msgHtml).join('');
    if (dv.working) h += '<div class="dv-msg dv-bot dv-thinking" role="status"><i></i><i></i><i></i><span>' + (dv.mode === 'diagnose' ? 'Reviewing your data and preparing a response…' : 'Working on it…') + '</span></div>';
    if (dv.mode === 'chat' && chatLeft() === 0) h += '<div class="dv-limit-note" role="status"><strong>Chat limit reached</strong><span>Resets in a few hours · <a href="#/app/billing">Upgrade for more</a></span></div>';
    if (dv.mode === 'diagnose' && diagLeft() === 0) h += '<div class="dv-limit-note" role="status"><strong>Daily Diagnose limit reached</strong><span>Resets at midnight UTC · <a href="#/app/billing">Upgrade for more</a></span></div>';
    if (dv.mode === 'diagnose' && tier() < 1) h += '<div class="dv-limit-note" role="status"><strong>Deep checks are a Pro feature</strong><span><a href="#/app/billing">Upgrade for more</a></span></div>';
    return (chat()?.context?'<div class="dv-page-context"><span>PAGE CONTEXT</span><a href="#'+esc(chat().source)+'">'+esc(chat().context)+IC.out+'</a></div>':'') + h;
  }
  function dockHtml() {
    const off = exhausted();
    const ph = dv.working ? 'Add to what I am doing…' : dv.mode === 'diagnose' ? 'What should I investigate?' : 'Message Devy…';
    const diagAllowed = tier() >= 1;
    return '<div class="dv-composer-shell"><div class="dv-composer">' +
      '<button type="button" class="dv-clip" data-dv-evidence aria-label="Upload images and documents" title="Brand voice: images & documents">' + IC.clip + '</button>' +
      '<textarea rows="1" data-dv-input aria-label="Message Devy" placeholder="' + ph + '"' + (off ? ' disabled' : '') + '>' + esc(dv.input) + '</textarea>' +
      (dv.working ? '<button type="button" class="dv-stop" data-dv-stop aria-label="Stop further actions">' + IC.stop + 'Stop</button>' : '') +
      '<button type="button" class="dv-send" data-dv-send aria-label="' + (dv.working ? 'Send a message while I work' : 'Send message') + '"' + (!dv.input.trim() || off ? ' disabled' : '') + '>' + IC.send + '</button></div>' +
      '<div class="dv-toolbar">' +
      '<span>' + (dv.mode === 'diagnose' ? 'Investigate · read only' : 'Check important details') + '</span></div></div>';
  }
  const MODE_SWITCH = '<div class="sidebar-mode-switch"><div class="mode-switch" role="radiogroup" aria-label="Workspace mode" data-mode="agent"><span class="mode-glider" aria-hidden="true"></span><a href="#/app" role="radio" aria-checked="false">' + icon('grid') + '<span>Dashboard</span></a><a href="#/app/agent" role="radio" aria-checked="true">'+icon('devy')+'<span>Devy</span></a></div></div>';

  /* prezlo-real.js hands /app/agent to the old app.js shell. Its outer frame (and every layer wrapped around appShell) matches the
     new shell, so keep that frame and replace the old sidebar, top bar and mobile nav with Devy's rail, as Prezlo's Layout does
     in agent mode (components/layout.tsx:543-556). */
  function dvShell(body, rail) {
    const html = appShell(body);
    const t = document.createElement('template'); t.innerHTML = html;
    const r = t.content, shell = r.querySelector('.app-shell');
    if (!shell) return html;
    shell.classList.add('dv-shell');
    r.querySelectorAll('.cz-assistant-dock,.app-topbar,.app-content-foot').forEach(n => n.remove());
    const side = r.querySelector('.sidebar');
    if (side) { const lg = side.querySelector('.logo'); side.innerHTML = ''; if (lg) side.append(lg); side.insertAdjacentHTML('beforeend', '<div class="dv-rail" data-dv-rail>' + rail + '</div>' + MODE_SWITCH); side.classList.add('dv-side'); }
    const mob = r.querySelector('.mobile-app-nav');
    if (mob) mob.innerHTML = [['/app', 'home', 'Command'], ['/app/p/growth-guide', 'sliders', 'Setup'], ['/app/p/mentions', 'chart', 'Analyze'], ['/app/p/schema', 'rocket', 'Optimize']].map(x => a(x[0], icon(x[1]) + '<span>' + x[2] + '</span>')).join('') + a('/app/agent', icon('devy')+'<span>Devy</span>', 'active');
    shell.insertAdjacentHTML('beforeend', '<div class="dv-scrim" data-dv-close-rail></div>');
    return t.innerHTML;
  }
  function devyPage() {
    const body = '<div class="dv-work"><header class="dv-head" data-dv-head>' + headHtml() + '</header>' +
      '<div class="dv-scroll" role="region" aria-label="Conversation" tabindex="0" data-dv-scroll><div class="dv-thread" data-dv-thread>' + threadHtml() + '</div></div>' +
      '<div class="dv-dock" data-dv-dock>' + dockHtml() + '</div></div>';
    return dvShell(body, railHtml());
  }
  function noProfilePage() {
    const body = '<div class="dv-work"><header class="dv-head"><button type="button" class="dv-icon-btn dv-menu-btn" data-dv-open-rail aria-label="Open navigation">' + IC.menu + '</button><div class="dv-id"><img src="assets/devy.svg" alt="" width="22" height="22"><div><p>Devy</p><span>Your workspace</span></div></div></header>' +
      '<div class="dv-empty-state"><div><h2>Create a profile to start working with Devy</h2><p>Devy works on one profile at a time: it reads your data, finds what’s holding you back, and fixes it with you.</p><a class="dv-dark" href="#/onboarding/business">Create a profile</a><a class="dv-quiet-link" href="#/app/agent">Back to the sample profile</a></div></div></div>';
    return dvShell(body, '<div class="dv-rail-body"><p class="dv-cap">Chats</p><ul class="dv-chats"><li class="dv-none">No chats yet</li></ul></div>');
  }
  views['/app/agent'] = devyPage;
  views['/app/agent/no-profile'] = noProfilePage;

  function fit() { const ta = $q('[data-dv-input]'); if (!ta) return; ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 180) + 'px'; }
  function refresh(parts = 'rail head thread dock') {
    if (!$q('[data-dv-thread]')) return;
    const map = { rail: ['[data-dv-rail]', railHtml], head: ['[data-dv-head]', headHtml], thread: ['[data-dv-thread]', threadHtml], dock: ['[data-dv-dock]', dockHtml] };
    parts.split(' ').forEach(p => { const el = $q(map[p][0]); if (el) el.innerHTML = map[p][1](); });
    const sc = $q('[data-dv-scroll]'); if (sc && parts.includes('thread')) sc.scrollTop = sc.scrollHeight;
    fit();
  }
  function openRail() { $q('.dv-shell')?.classList.add('dv-rail-open'); }
  function closeRail() { $q('.dv-shell')?.classList.remove('dv-rail-open'); }
  function fill(text) { dv.input = text; refresh('dock'); const ta = $q('[data-dv-input]'); if (ta && !ta.disabled) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); } closeRail(); }
  function send() {
    const text = dv.input.trim(); if (!text || exhausted()) return;
    if (!chat()) { const id = 'c' + Date.now(); dv.chats.unshift({ id, title: text.length > 52 ? text.slice(0, 50) + '…' : text, msgs: [] }); dv.cur = id; }
    chat().msgs.push({ role: 'user', text });
    dv.input = ''; dv.confirmDelete = false;
    if (!dv.working) {
      dv.working = true;
      const target = chat();
      dv.timer = setTimeout(() => { dv.working = false; target.msgs.push(Object.assign({ role: 'assistant' }, REPLIES[text] || genericReply())); refresh(); }, 1400);
    }
    refresh();
  }
  function stop() { clearTimeout(dv.timer); dv.working = false; refresh(); }
  function openRoadmap() {
    const inner = P_SCREENS['growth-guide'] ? P_SCREENS['growth-guide']() : '';
    D.open({ title: 'Growth Roadmap', desc: 'Your first week and a repeatable weekly routine.', body: '<div class="dv-roadmap">' + inner + '</div>', size: 'xl' });
  }
  function openEvidence() {
    D.open({ title: 'Brand voice · Images & documents', desc: 'Your shared brand reference library. Upload once, review the facts, and let Prezlo use approved evidence across your work.', size: 'lg',
      body: '<label class="dz-field">Upload images and documents<input type="file" multiple><small>Files stay on this device in the prototype.</small></label>' +
        '<div class="dz-list"><div class="dv-file"><strong>Northstar brand guidelines.pdf</strong><small>Reviewed · 12 facts approved</small></div><div class="dv-file"><strong>Workshop photos (6 images)</strong><small>Approved for articles</small></div></div>',
      actions: D.closeBtn('Close') + '<a class="dz-btn primary" href="#/app/p/rules">Open Brand voice & documents</a>' });
  }
  function openProfiles(btn) {
    const items = PROFILES.map(p => ['<span class="dv-mi">' + (p === dv.profile ? tick() : '<span class="dv-tick-space"></span>') + p + '</span>', () => { if (p === dv.profile) return; dv.profile = p; dv.cur = null; dv.cat = null; refresh(); }]);
    items.push('-', ['Sample: no profile yet', '#/app/agent/no-profile'],
      ['<span class="dv-mi">' + (dv.sample === 'chat' ? tick() : '<span class="dv-tick-space"></span>') + 'Sample: Free plan, chat limit reached</span>', () => { dv.sample = dv.sample === 'chat' ? null : 'chat'; dv.mode = 'chat'; refresh(); }],
      ['<span class="dv-mi">' + (dv.sample === 'diagnose' ? tick() : '<span class="dv-tick-space"></span>') + 'Sample: Daily Diagnose limit reached</span>', () => { dv.sample = dv.sample === 'diagnose' ? null : 'diagnose'; dv.mode = dv.sample ? 'diagnose' : 'chat'; refresh(); }]);
    D.menu(btn, items, { align: 'left', width: 270 });
  }

  document.addEventListener('click', e => {
    if (!e.target.closest('.dv-shell,.dz')) return;
    const by = s => e.target.closest(s);
    let b;
    if (by('[data-dv-close-rail]')) return closeRail();
    if (by('[data-dv-open-rail]')) return openRail();
    if ((b = by('[data-dv-prof]'))) return openProfiles(b);
    if ((b = by('[data-dv-cat]'))) { dv.cat = b.dataset.dvCat || null; return refresh('rail'); }
    if ((b = by('[data-dv-fill]'))) return fill(b.dataset.dvFill);
    if ((b = by('[data-dv-chat]'))) { if (dv.working) stop(); dv.cur = b.dataset.dvChat; dv.confirmDelete = false; closeRail(); return refresh(); }
    if (by('[data-dv-roadmap]')) return openRoadmap();
    if (by('[data-dv-evidence]')) return openEvidence();
    if (by('[data-dv-new]')) { dv.cur = null; dv.confirmDelete = false; dv.input = ''; return refresh(); }
    if (by('[data-dv-del]')) { dv.confirmDelete = true; return refresh('head'); }
    if (by('[data-dv-del-no]')) { dv.confirmDelete = false; return refresh('head'); }
    if (by('[data-dv-del-yes]')) { dv.chats = dv.chats.filter(c => c.id !== dv.cur); dv.cur = null; dv.confirmDelete = false; return refresh(); }
    if (by('[data-dv-send]')) return send();
    if (by('[data-dv-stop]')) return stop();
    if ((b = by('[data-dv-mode]'))) { dv.mode = b.dataset.dvMode; return refresh('head thread dock'); }
  });
  document.addEventListener('input', e => {
    if (!e.target.matches('[data-dv-input]')) return;
    dv.input = e.target.value; fit();
    const s = $q('[data-dv-send]'); if (s) s.disabled = !dv.input.trim() || exhausted();
  });
  document.addEventListener('keydown', e => {
    if (e.target.matches && e.target.matches('[data-dv-input]') && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    if (e.key === 'Escape' && $q('.dv-rail-open')) closeRail();
  });

  /* ===================================================================== Plans & billing */
  const bill = { state: 'active', invoices: [['INV-NS-0012', '26/11/2026', '$149.00']] };
  const CYC = { 'Monthly': ['Monthly', 1, 0], 'Quarterly · 5% off': ['Quarterly', 3, .05], 'Yearly · 10% off': ['Yearly', 12, .10] };
  function cycle() { const b = $q('[data-p-views="cycle"] [aria-pressed="true"]'); return CYC[b ? b.textContent.trim() : 'Monthly'] || CYC.Monthly; }
  const kbtn = (label, attrs = '', kind = '') => '<button type="button" class="k-btn' + (kind ? ' ' + kind : '') + '" ' + attrs + '>' + label + '</button>';
  function subHtml() {
    const s = bill.state;
    const pm = kbtn('Payment method & invoices', 'data-k-action="Payment method & invoices"');
    let title, text, acts, extra = '';
    if (s === 'direct') { title = 'Your plan'; text = 'This plan was set up directly by Prezlo, so there’s no card or subscription on file to cancel. You can still switch to the free plan at any time.'; acts = kbtn('Switch to free plan', 'data-dv-bill="free"', 'dv-k-danger'); }
    else if (s === 'ending') { title = 'Your subscription is set to end'; text = 'You keep full access until December 26, 2026, and you won’t be billed again.'; acts = pm + kbtn('Keep my subscription', 'data-dv-bill="keep"', 'primary'); }
    else if (s === 'trial' || s === 'trialPay') {
      title = 'You’re on a free trial'; text = 'Your card is charged when the trial ends on December 10, 2026. Cancel any time before then and you pay nothing.';
      if (s === 'trialPay') {
        const c = cycle(), total = (149 * (1 - c[2]) * c[1]).toFixed(2);
        acts = pm + kbtn('Cancel subscription', 'data-dv-bill="cancel"', 'dv-k-danger');
        extra = '<div class="dv-paynow"><p>Billing: <strong>' + c[0] + '</strong> (Growth). Your card is charged <strong>$' + total + '</strong> now, then every ' + (c[1] === 1 ? 'month' : c[1] + ' months') + '. To bill differently, change the Monthly / Quarterly / Yearly choice above first.</p><div class="rc-actions">' + kbtn('Yes, charge my card now', 'data-dv-bill="paynow-yes"', 'primary') + kbtn('Not now', 'data-dv-bill="paynow-no"') + '</div></div>';
      } else acts = pm + kbtn('Start paying now', 'data-dv-bill="paynow"', 'primary') + kbtn('Cancel subscription', 'data-dv-bill="cancel"', 'dv-k-danger');
    } else { title = 'Your subscription'; text = 'Renews on December 26, 2026.'; acts = pm + kbtn('Cancel subscription', 'data-dv-bill="cancel"', 'dv-k-danger'); }
    const inv = s === 'overdue' && bill.invoices.length ? '<section class="k-card dv-invoices" data-testid="outstanding-invoices"><h2>Outstanding invoices</h2><p>Paid features are paused until outstanding invoices are settled. Your plan and saved work are kept. Your original billing cycle stays the same; payment does not start a new month.</p><ul>' +
      bill.invoices.map((v, i) => '<li><div><strong>' + v[0] + '</strong><small>' + v[1] + ' · ' + v[2] + '</small></div>' + kbtn('Pay invoice', 'data-dv-pay="' + i + '"', 'primary') + '</li>').join('') + '</ul></section>' : '';
    const states = [['active', 'Active'], ['trial', 'Free trial'], ['direct', 'Set up by Prezlo'], ['overdue', 'Invoice overdue']];
    const on = st => st === s || (st === 'trial' && s === 'trialPay') || (st === 'active' && s === 'ending');
    return '<div class="dv-sub" data-dv-sub>' + inv + '<section class="k-card dv-sub-card' + (s === 'ending' ? ' warn' : '') + '"><div class="dv-sub-row"><div><strong class="rc-h3">' + title + '</strong><p class="rc-p">' + text + '</p></div><div class="rc-actions">' + acts + '</div></div>' + extra + '</section>' +
      '<p class="dv-sample" role="group" aria-label="Sample billing state"><span>Sample state</span>' + states.map(x => '<button type="button" data-dv-state="' + x[0] + '" aria-pressed="' + on(x[0]) + '">' + x[1] + '</button>').join('') + '</p></div>';
  }
  function setBill(state) { bill.state = state; const el = $q('[data-dv-sub]'); if (el) el.outerHTML = subHtml(); }
  function openCancel() {
    const trial = bill.state === 'trial' || bill.state === 'trialPay';
    D.open({ title: 'Cancel your subscription?', size: 'sm',
      desc: (trial ? 'You keep full access until your trial ends and you won’t be charged.' : 'You keep full access until the end of your current billing period, then you won’t be billed again.') + ' Your profiles and content stay saved. You can undo this any time before it ends.',
      actions: D.closeBtn('Keep my plan') + D.btn('Yes, cancel', 'danger', 'data-dv-bill="cancel-yes"') });
  }
  function openFree() {
    D.open({ title: 'Switch to the free plan?', size: 'sm', desc: 'The free plan includes one active profile. Pick the one to keep; your other profiles are deactivated (their content stays saved) and your paid credits are cleared. This takes effect right away.',
      body: '<label class="dz-field">Profile to keep<select data-testid="select-keep-profile">' + PROFILES.map(p => '<option>' + p + '</option>').join('') + '</select></label>',
      actions: D.closeBtn('Keep my plan') + D.btn('Switch to free', 'danger', 'data-dv-bill="free-yes"') });
  }
  function openEnterprise() {
    D.open({ title: 'Get started with Enterprise', size: 'sm', desc: 'Tell us how to reach you, we’ll follow up to scope the engagement.',
      body: '<form class="dv-form" data-dv-enterprise novalidate><label class="dz-field">Business name<input required placeholder="Business name" value="Northstar Studio"></label><label class="dz-field">Email<input type="email" required placeholder="Email" value="amira@northstar.studio"></label><label class="dz-field">Phone<input type="tel" required placeholder="Phone"></label><button type="submit" class="dz-btn primary dv-block">Request a call</button></form>' });
  }
  K_ACTIONS['Cancel subscription'] = openCancel;
  K_ACTIONS['Contact sales →'] = openEnterprise;
  document.addEventListener('submit', e => {
    if (!e.target.matches('[data-dv-enterprise]')) return; e.preventDefault(); e.stopImmediatePropagation();
    if (!e.target.reportValidity()) return; D.close(); D.toast('Request sent. We’ll reach out shortly to get started.');
  }, true);
  document.addEventListener('click', e => {
    let b = e.target.closest('[data-dv-state]'); if (b) return setBill(b.dataset.dvState);
    b = e.target.closest('[data-dv-pay]');
    if (b) {
      const v = bill.invoices[+b.dataset.dvPay];
      return D.open({ title: 'Pay invoice', size: 'sm', desc: 'Prezlo opens the secure Stripe page for this invoice. Nothing is charged in this preview.', body: '<dl class="dz-kv"><div><dt>Invoice</dt><dd>' + v[0] + '</dd></div><div><dt>Due</dt><dd>' + v[1] + '</dd></div><div><dt>Amount</dt><dd>' + v[2] + '</dd></div></dl>',
        actions: D.closeBtn('Cancel') + D.btn('Pay invoice', 'primary', 'data-dv-bill="pay-yes"') });
    }
    b = e.target.closest('[data-dv-bill]'); if (!b) return;
    const act = b.dataset.dvBill;
    if (act === 'cancel') return openCancel();
    if (act === 'free') return openFree();
    if (act === 'cancel-yes') { D.close(); setBill('ending'); return D.toast('Cancellation scheduled. You keep access until December 26, 2026.'); }
    if (act === 'keep') { setBill('active'); return D.toast('Subscription kept. Your plan will continue as normal.'); }
    if (act === 'paynow') return setBill('trialPay');
    if (act === 'paynow-no') return setBill('trial');
    if (act === 'paynow-yes') { setBill('active'); return D.toast('You are now subscribed. Your trial has ended and your first payment went through.'); }
    if (act === 'free-yes') { D.close(); return D.toast('Switched to the free plan. Your chosen profile stays active.'); }
    if (act === 'pay-yes') { D.close(); setBill('active'); return D.toast('Payment received'); }
  });
  wrapPage('/app/billing', html => {
    const t = document.createElement('template'); t.innerHTML = html;
    const sub = [...t.content.querySelectorAll('section.k-card')].find(s => (s.querySelector('strong') || {}).textContent === 'Your subscription');
    if (sub) { const tt = document.createElement('template'); tt.innerHTML = subHtml(); sub.replaceWith(tt.content); }
    return t.innerHTML;
  });

  /* ===================================================================== Add-ons: My services */
  const orders = { gm: { cancelled: false, brief: '', accepted: false }, content: { state: 'checkout' } };
  function ordersHtml() {
    const g = orders.gm, c = orders.content;
    const delivery = (month, status, inner, target) => '<section class="dv-delivery"><div class="dv-del-head"><h3>' + month + '</h3><span class="dv-tag">' + status + '</span>' + (target ? '<small>Target: ' + target + '</small>' : '') + '</div>' + inner + '</section>';
    const brief = g.brief
      ? '<details class="dv-brief"><summary>Your brief</summary><p>' + esc(g.brief) + '</p></details>'
      : '<label class="dz-field">Tell us what you need. Share links and goals; keep passwords out.<textarea data-dv-brief maxlength="12000" rows="4" placeholder="Your goals, links and priorities…"></textarea></label><div>' + kbtn('Send brief', 'data-dv-addon="brief" disabled') + '</div>';
    const gm = '<article class="k-card dv-order"><header><div><h2>Your growth manager</h2><p>Northstar Studio · $250.00 / month</p></div><span class="dv-tag">active</span></header>' +
      (g.cancelled ? '<p class="dv-notice">Future renewals are cancelled. Your paid work remains available through 26/12/2026.</p>' : '') +
      '<details class="dv-scope"><summary>Purchased scope</summary><ul><li>One 30-minute strategy and report walkthrough each month</li><li>A human-reviewed action plan, including up to five relevant competitors</li><li>Up to five agreed profile updates each month and email follow-up within two business days</li></ul><p>For one profile. Support hours: Monday to Friday, 09:00 to 18:00 Dubai time. Website development, content packs, outreach and publisher fees are not included. Renews monthly until cancelled.</p></details>' +
      delivery('December 2026', g.brief ? 'queued' : 'awaiting brief', brief, '10/12/2026') +
      delivery('November 2026', g.accepted ? 'completed' : 'review', '<details class="dv-brief"><summary>Your brief</summary><p>Focus on the startup rebrand questions where we are missing, and update our service list.</p></details><p class="dv-note">Your November action plan is ready: five priorities and the two profile updates we agreed.</p><div class="rc-actions"><button type="button" class="k-link" data-dv-addon="view">View delivery ↗</button>' + (g.accepted ? '' : kbtn('Accept delivery', 'data-dv-addon="accept"', 'primary')) + '</div>', '') +
      '<footer class="dv-order-foot"><button type="button" class="k-link" data-dv-addon="invoices">Invoices & payment details ↗</button>' + (g.cancelled ? '' : '<button type="button" class="k-link" data-dv-addon="cancel">Cancel renewal</button>') + '</footer></article>';
    const ct = '<article class="k-card dv-order"><header><div><h2>Content, handled</h2><p>Northstar Studio · $299.00 once</p></div><span class="dv-tag">' + c.state + '</span></header>' +
      (c.state !== 'paid' ? '<div class="dv-waiting"><p>Waiting for payment confirmation.</p><div class="rc-actions">' + (c.state === 'checkout' ? kbtn('Continue checkout', 'data-dv-addon="checkout"') : '') + kbtn('Refresh payment', 'data-dv-addon="refresh"') + '</div></div>' : '') +
      '<details class="dv-scope"><summary>Purchased scope</summary><ul><li>Four articles, FAQs or comparison pages, up to 1,000 words each</li><li>Human review of positioning, brand evidence, factual claims and relevant sources</li><li>One revision round per piece and publishing through a compatible authorized connection, or ready-to-publish files</li></ul><p>For one brand. You approve the topics and final drafts. Your plan’s content generation and publishing allowances are separate and unchanged.</p></details></article>';
    return '<div class="dv-orders" data-dv-orders>' + gm + ct + '</div>';
  }
  const rerenderOrders = () => { const el = $q('[data-dv-orders]'); if (el) el.outerHTML = ordersHtml(); };
  wrapPage('/app/addons', html => {
    const t = document.createElement('template'); t.innerHTML = html;
    const empty = [...t.content.querySelectorAll('section.k-card')].find(s => /Your services will appear here/.test(s.textContent));
    if (empty) { const tt = document.createElement('template'); tt.innerHTML = ordersHtml(); empty.replaceWith(tt.content); }
    return t.innerHTML;
  });
  document.addEventListener('input', e => { if (e.target.matches('[data-dv-brief]')) { const b = $q('[data-dv-addon="brief"]'); if (b) b.disabled = e.target.value.trim().length < 10; } });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-dv-addon]'); if (!b) return;
    const act = b.dataset.dvAddon;
    if (act === 'brief') { const ta = $q('[data-dv-brief]'); if (!ta || ta.value.trim().length < 10) return; orders.gm.brief = ta.value.trim(); rerenderOrders(); return D.toast('Brief sent to the team'); }
    if (act === 'accept') { orders.gm.accepted = true; rerenderOrders(); return D.toast('Delivery accepted'); }
    if (act === 'view') return D.toast('The delivery opens in a new tab in Prezlo.');
    if (act === 'invoices') return D.toast('Prezlo opens your Stripe billing page for invoices and payment details.');
    if (act === 'cancel') return D.open({ title: 'Cancel Your growth manager renewals?', size: 'sm', desc: 'Your existing paid work stays available. This cancels future charges for this service.', actions: D.closeBtn('Keep service') + D.btn('Confirm cancellation', 'danger', 'data-dv-addon="cancel-yes"') });
    if (act === 'cancel-yes') { orders.gm.cancelled = true; D.close(); rerenderOrders(); return D.toast('Future renewals cancelled'); }
    if (act === 'checkout') return D.open({ title: 'Continue checkout', size: 'sm', desc: 'Prezlo reopens your secure Stripe checkout for this pack. Work becomes available after payment is confirmed.', body: '<dl class="dz-kv"><div><dt>Pack</dt><dd>Content, handled</dd></div><div><dt>For profile</dt><dd>Northstar Studio</dd></div><div><dt>Price</dt><dd>$299.00 one time</dd></div></dl><p class="dz-muted">Nothing is charged in this preview.</p>', actions: D.closeBtn('Not now') + D.btn('Continue checkout', 'primary', 'data-dv-addon="checkout-yes"') });
    if (act === 'checkout-yes') { orders.content.state = 'processing'; D.close(); rerenderOrders(); return D.toast('Checking your payment with Stripe. Work becomes available after payment is confirmed.'); }
    if (act === 'refresh') { if (orders.content.state === 'processing') orders.content.state = 'paid'; rerenderOrders(); return D.toast('Payment status refreshed'); }
  });

  /* ===================================================================== Partner Specs: live count, empty state, Clear filters */
  function perksSync() {
    if (route() !== '/app/partner-specs') return;
    const q = (($q('input[aria-label="Search tools"]') || {}).value || '').trim().toLowerCase();
    document.querySelectorAll('[data-p-view-body^="perks-"]').forEach(body => {
      const cards = [...body.querySelectorAll('.cz-partner-card,article.rc-mini')];
      const shown = cards.filter(c => c.textContent.toLowerCase().includes(q));
      cards.forEach(c => { c.hidden = !shown.includes(c); });
      const count = [...body.querySelectorAll('p')].find(p => /^\d+ tools?$/.test(p.textContent.trim()));
      if (count) { count.textContent = shown.length + ' ' + (shown.length === 1 ? 'tool' : 'tools'); count.setAttribute('role', 'status'); }
      let empty = body.querySelector('.dv-perk-empty');
      if (!empty) { empty = document.createElement('div'); empty.className = 'dv-perk-empty'; empty.innerHTML = '<h2>No tools found</h2><p>Try a different tool name or category.</p>' + kbtn('Clear filters', 'data-dv-clear-perks'); body.append(empty); }
      empty.hidden = shown.length > 0;
      const grid = cards[0] && cards[0].parentElement; if (grid) grid.hidden = !shown.length;
    });
  }
  document.addEventListener('input', e => { if (e.target.matches('input[aria-label="Search tools"]')) setTimeout(perksSync); });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-p-views="perks"] [data-p-view]')) setTimeout(perksSync);
    if (!e.target.closest('[data-dv-clear-perks]')) return;
    const inp = $q('input[aria-label="Search tools"]'); if (inp) { inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); }
    $q('[data-p-views="perks"] [data-p-view="0"]')?.click();
    setTimeout(perksSync);
  });

  /* ===================================================================== Forum: Ask a question dialog and the question page */
  const IND = ['Digital Marketing', 'HR & Talent', 'PR & Communications', 'UX & Product Design', 'Finance', 'Law', 'Technology', 'Healthcare', 'Real Estate', 'Education', 'Consulting', 'Engineering', 'Sales', 'Accounting', 'Architecture', 'Media', 'Logistics', 'Hospitality', 'Other'];
  const ME = 'Northstar Studio', ME_LINE = 'Northstar Studio, Brand strategy studio';
  // [id, title, body, industry, location, author, votes, age, answers[[author, headline, body, votes, age, accepted, replies[[name, age, body]]]]]
  const FQ = [
    ['rebrand-pricing', 'How do service businesses in Dubai usually price a rebrand?', 'We are a 12-person consultancy planning a rebrand next quarter. Is it more common to pay a fixed project fee or to split strategy and design into separate phases?', 'Consulting', 'Dubai, UAE', ME, 7, '2 days ago', [
      ['Layla H.', 'Brand consultant, Abu Dhabi', 'Most studios here quote strategy as its own phase with a fixed fee, then price identity and rollout once the direction is agreed. It protects you from paying for design before the positioning is settled. Ask for the deliverables of each phase in writing.', 6, '1 day ago', true, [['Northstar Studio', '1 day ago', 'Thank you, splitting the phases is what we will ask for.']]],
      ['Omar K.', 'Commercial lawyer, Dubai', 'Whichever model you choose, make sure the contract says who owns the final files and the trademark search results. That is where most disputes start.', 3, '1 day ago', false, []],
      ['Priya S.', 'Marketing lead', 'We paid a fixed fee for everything and regretted it. The design phase ran long because the strategy questions were never closed.', 1, '20 hours ago', false, []]]],
    ['naming-workshop', 'What should a founder prepare before a naming workshop?', 'We have a shortlist of directions but no criteria yet. What inputs make a naming session productive?', 'PR & Communications', 'Abu Dhabi, UAE', 'Layla H.', 4, '4 days ago', [
      ['Northstar Studio', 'Brand strategy studio, Dubai', 'Bring three things: who the name must speak to, the markets and languages it has to work in, and the names you already dislike and why. Criteria first, ideas second. Check domain and trade name availability before you fall for a favourite.', 5, '3 days ago', true, []],
      ['Faisal A.', 'Founder', 'Agree in advance who makes the final call. Our first session ended in a tie.', 2, '3 days ago', false, []]]],
    ['trade-name-rules', 'Do trade name rules in the UAE affect which English names we can register?', 'Our preferred name includes a word that might be restricted. How early should we check this?', 'Law', 'Dubai, UAE', 'Omar K.', 5, '6 days ago', [
      ['Sara M.', 'Corporate services advisor', 'Check before you brief a designer. Some words need approval from a specific authority, and the licensing portal will tell you quickly whether a name is reserved.', 4, '5 days ago', false, []]]],
    ['measure-refresh', 'How do you measure whether a brand refresh worked?', 'Beyond survey scores, which signals do teams track in the first six months after a refresh?', 'Digital Marketing', '', 'Priya S.', 3, '7 days ago', []],
    ['strategist-or-designer', 'When should a startup hire a brand strategist instead of a designer?', 'We have a logo but our message changes every time someone pitches. Who should we bring in first?', 'Consulting', 'Riyadh, KSA', 'Faisal A.', 9, '14 days ago', [
      ['Northstar Studio', 'Brand strategy studio, Dubai', 'If the message changes with every pitch, start with strategy. A designer can only express a position that already exists. A short positioning sprint usually settles the audience, the promise and the proof before any visual work.', 8, '13 days ago', true, [['Faisal A.', '12 days ago', 'That matches what we saw. Booking a sprint.']]],
      ['Layla H.', 'Brand consultant, Abu Dhabi', 'Agree with the above. Write down the three questions your buyers ask most and test whether your current message answers them.', 4, '12 days ago', false, []],
      ['Hana R.', 'Product designer', 'From the design side: we can help, but we will ask the strategy questions anyway. Better to answer them first.', 3, '12 days ago', false, []],
      ['Priya S.', 'Marketing lead', 'Budget for both, but in that order.', 1, '10 days ago', false, []]]],
    ['procurement-case-study', 'What makes a case study credible to procurement teams?', 'Our B2B buyers ask for proof. Which details do procurement reviewers actually look for?', 'Sales', '', ME, 2, '21 days ago', [
      ['Sara M.', 'Procurement advisor', 'Named client (or a clear reason it cannot be named), scope, dates, the measurable result, and a contact who can confirm it. Vague outcomes are discounted.', 3, '20 days ago', false, []]]]
  ];
  const fq = id => FQ.find(q => q[0] === id);
  const voted = new Set();
  const shareBtn = (id, label) => '<button type="button" class="dv-fbar-btn" data-dv-share="' + id + '" data-label="' + esc(label) + '">Share</button>';
  function answerHtml(q, x, i) {
    const own = x[0] === ME, key = q[0] + ':a' + i, v = x[3] + (voted.has(key) ? 1 : 0), replies = x[6];
    return '<article class="dv-answer' + (x[5] ? ' accepted' : '') + '" id="answer-' + q[0] + '-' + i + '">' +
      (x[5] ? '<div class="dv-accepted">' + tick() + '<span>Accepted answer</span></div>' : '') +
      '<div class="dv-qrow"><div class="dv-vote"><button type="button" data-dv-vote="' + key + '" aria-pressed="' + voted.has(key) + '" title="' + (voted.has(key) ? 'Remove vote' : 'Upvote this answer') + '" aria-label="' + (voted.has(key) ? 'Remove vote' : 'Upvote this answer') + '">▲</button><strong>' + v + '</strong><small>votes</small></div>' +
      '<div class="dv-qbody"><div class="dv-text" data-dv-text="' + key + '">' + esc(x[2]) + '</div>' +
      '<div class="dv-fbar"><div class="dv-fbar-acts"><button type="button" class="dv-fbar-btn" data-dv-reply="' + key + '">Reply</button>' + shareBtn(key, q[1]) +
      (own ? '<button type="button" class="dv-fbar-btn" data-dv-edit="' + key + '">Edit</button><button type="button" class="dv-fbar-btn dv-del" data-dv-fdel="' + key + '">Delete</button>' : '') +
      (replies.length ? '<span class="dv-fmeta">' + replies.length + ' ' + (replies.length === 1 ? 'reply' : 'replies') + '</span>' : '') + '</div>' +
      '<div class="dv-author"><small>answered ' + x[4] + '</small><strong>' + esc(x[0]) + '</strong><small>' + esc(x[1]) + '</small></div></div>' +
      '<div class="dv-replies">' + replies.map((r, ri) => '<div class="dv-reply"><p><strong>' + esc(r[0]) + '</strong><small>' + r[1] + '</small>' + (r[0] === ME ? '<button type="button" class="dv-fbar-btn dv-del" data-dv-rdel="' + key + ':' + ri + '">Delete</button>' : '') + '</p><span>' + esc(r[2]) + '</span></div>').join('') +
      '<form class="dv-reply-form" data-dv-reply-form="' + key + '" hidden><input placeholder="Write a reply…" aria-label="Write a reply"><button type="submit" class="k-btn" disabled>Reply</button></form></div></div></div></article>';
  }
  function questionPage(id) {
    const q = fq(id);
    if (!q) return appShell('<div class="k-page p-page dv-forum"><p>Question not found.</p><a class="k-link" href="#/app/forum">Back to forum</a></div>');
    const own = q[5] === ME, qv = q[6] + (voted.has(q[0]) ? 1 : 0), ans = q[8];
    const qcard = '<section class="dv-question"><div class="dv-qrow"><div class="dv-vote"><button type="button" data-dv-vote="' + q[0] + '" aria-pressed="' + voted.has(q[0]) + '" title="' + (voted.has(q[0]) ? 'Remove vote' : 'Upvote') + '" aria-label="' + (voted.has(q[0]) ? 'Remove vote' : 'Upvote') + '">▲</button><strong>' + qv + '</strong><small>vote' + (qv !== 1 ? 's' : '') + '</small></div>' +
      '<div class="dv-qbody">' + ((q[3] || q[4]) ? '<div class="dv-tags">' + (q[3] ? '<a href="#/app/forum">' + q[3] + '</a>' : '') + (q[4] ? '<span>' + q[4] + '</span>' : '') + '</div>' : '') +
      '<h1>' + esc(q[1]) + '</h1><div class="dv-text dv-qtext" data-dv-text="' + q[0] + '">' + esc(q[2]) + '</div>' +
      '<div class="dv-fbar"><div class="dv-fbar-acts">' + shareBtn(q[0], q[1]) + '<button type="button" class="dv-fbar-btn" data-dv-answer-jump>Answer</button>' +
      (own ? '<button type="button" class="dv-fbar-btn" data-dv-edit="' + q[0] + '">Edit</button><button type="button" class="dv-fbar-btn dv-del" data-dv-fdel="' + q[0] + '">Delete</button>' : '') + '</div>' +
      '<div class="dv-author"><small>asked ' + q[7] + '</small><strong>' + esc(q[5]) + '</strong></div></div></div></div></section>';
    const list = ans.length ? '<div class="dv-answers">' + ans.map((x, i) => answerHtml(q, x, i)).join('') + '</div>' : '<div class="dv-noanswers"><p>No answers yet. Be the first expert to respond.</p></div>';
    const form = '<section class="k-card dv-your-answer" id="dv-answer-form"><div class="p-sec-head"><div><h2>Your Answer</h2><p>Share practical expertise. Your answer will be publicly attributed and indexed by AI.</p></div></div>' +
      '<label class="dz-field">Answer as<select data-dv-answer-as><option>My account</option><option selected>' + ME_LINE + '</option></select></label>' +
      '<div class="dv-answer-box"><textarea rows="6" data-dv-answer-body aria-label="Your answer" placeholder="Share your expert knowledge. Be specific, practical, and thorough. No links, just expertise."></textarea><span class="dv-count" data-dv-answer-count></span></div>' +
      '<div class="dv-answer-foot"><small>Links are not allowed. Expertise only.</small>' + kbtn('Post answer', 'data-dv-post-answer="' + q[0] + '" disabled', 'primary') + '</div></section>';
    return appShell('<div class="k-page p-page dv-forum"><a class="dv-backlink" href="#/app/forum">' + IC.chevL + 'Back to forum</a>' + qcard +
      '<h2 class="dv-acount">' + ans.length + ' ' + (ans.length === 1 ? 'Answer' : 'Answers') + '</h2>' + list + form + '</div>');
  }
  const regQ = id => { views['/forum/q/' + id] = () => questionPage(id); };
  FQ.forEach(q => regQ(q[0]));
  // The question page sits outside /app (as in Prezlo) but is viewed signed in, so it keeps the workspace look.
  const markApp = () => { if (route().startsWith('/forum/q/')) document.body.dataset.screen = 'app'; };
  addEventListener('hashchange', markApp);
  const rerenderQ = () => { if (!route().startsWith('/forum/q/')) return; const y = scrollY; render(); markApp(); scrollTo(0, y); };

  function openAsk() {
    D.open({ title: 'Ask a question', size: 'lg', desc: 'Share what you need help with. No links, just plain expertise. Your question will be publicly indexed.',
      body: '<label class="dz-field">Post as<select data-dv-ask-as><option>My account</option><option selected>' + ME_LINE + '</option></select><small>Posting as your profile creates an indexed citation linked to your expert page.</small></label>' +
        '<label class="dz-field">Question title *<input maxlength="200" data-dv-ask-title placeholder="e.g. How do law firms in the UAE typically structure retainer fees?"><small class="dv-split"><span>Minimum 10 characters.</span><span data-dv-ask-count>0/200</span></small></label>' +
        '<label class="dz-field">Details *<textarea rows="5" data-dv-ask-body placeholder="Describe the context, what you’ve already tried, or what specific aspect you need help with. No links, expertise only."></textarea></label>' +
        '<div class="dz-row"><label class="dz-field">Industry<select data-dv-ask-ind><option value="">Select industry</option>' + IND.map(i => '<option>' + i + '</option>').join('') + '</select></label><label class="dz-field">Location<input data-dv-ask-loc placeholder="e.g. Dubai, UAE"></label></div>',
      actions: D.closeBtn('Cancel') + D.btn('Post question', 'primary', 'data-dv-ask-post disabled') });
  }
  K_ACTIONS['Ask a question'] = openAsk;
  wrapPage('/app/forum', html => {
    const t = document.createElement('template'); t.innerHTML = html;
    t.content.querySelectorAll('details').forEach(d => { const s = d.querySelector('summary'); if (s && s.textContent.trim() === 'Ask a question') d.remove(); });
    t.content.querySelectorAll('.rc-q h3').forEach(h => { const q = FQ.find(x => x[1] === h.textContent.trim()); if (q) h.innerHTML = '<a href="#/forum/q/' + q[0] + '">' + esc(q[1]) + '</a>'; });
    return t.innerHTML;
  });
  const askValid = () => { const ti = $q('[data-dv-ask-title]'), bo = $q('[data-dv-ask-body]'); return !!(ti && bo && ti.value.trim().length >= 10 && bo.value.trim().length >= 10); };
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.matches('[data-dv-ask-title],[data-dv-ask-body]')) { const c = $q('[data-dv-ask-count]'), ti = $q('[data-dv-ask-title]'); if (c) { c.textContent = ti.value.length + '/200'; c.classList.toggle('warn', ti.value.length > 180); } const p = $q('[data-dv-ask-post]'); if (p) p.disabled = !askValid(); }
    if (el.matches('[data-dv-answer-body]')) { const n = el.value.trim().length, c = $q('[data-dv-answer-count]'); if (c) c.innerHTML = !el.value.length ? '' : n < 20 ? (20 - n) + ' more' : tick() + ' ready'; const p = $q('[data-dv-post-answer]'); if (p) p.disabled = n < 20; }
    if (el.closest('[data-dv-reply-form]')) el.closest('form').querySelector('button').disabled = el.value.trim().length < 3;
  });
  let sharePop = null;
  const closeShare = () => { if (sharePop) { sharePop.remove(); sharePop = null; } };
  function openShare(btn) {
    closeShare();
    const k = btn.dataset.dvShare, qid = k.split(':')[0];
    const url = 'https://prezlo.io/forum/q/' + qid + (k.includes(':a') ? '#answer-' + k.split(':a')[1] : '');
    const p = document.createElement('div'); p.className = 'dv-share'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Share this post'); p.dataset.for = k;
    p.innerHTML = '<div class="dv-share-head"><span>Share this post</span><button type="button" data-dv-share-close aria-label="Close">&times;</button></div>' +
      '<div class="dv-share-url"><span>' + url + '</span><button type="button" data-dv-copy aria-label="Copy link">' + IC.copy + '</button></div><p class="dv-copied" hidden>Link copied!</p>' +
      '<div class="dv-share-grid"><button type="button" data-dv-net="X"><b>𝕏</b>Post on X</button><button type="button" data-dv-net="LinkedIn"><b>in</b>LinkedIn</button><button type="button" data-dv-net="Facebook"><b>f</b>Facebook</button></div>' +
      '<button type="button" class="dv-repost" data-dv-repost>Repost to forum</button>';
    document.body.append(p); sharePop = p;
    const r = btn.getBoundingClientRect(), w = Math.min(288, innerWidth - 24);
    p.style.width = w + 'px'; p.style.left = Math.max(12, Math.min(r.left, innerWidth - w - 12)) + 'px';
    let top = r.top - p.offsetHeight - 8; if (top < 8) top = r.bottom + 8; p.style.top = top + 'px';
  }
  const findAnswer = key => { const [qid, ai] = key.split(':a'); return { q: fq(qid), i: +ai }; };
  let pendingDelete = null;
  function confirmDelete(title, fn, toastText) { pendingDelete = () => { fn(); D.toast(toastText); }; D.open({ title, size: 'sm', desc: 'This cannot be undone.', actions: D.closeBtn('Cancel') + D.btn('Delete', 'danger', 'data-dv-confirm-del') }); }
  document.addEventListener('click', e => {
    if (sharePop && !e.target.closest('.dv-share') && !e.target.closest('[data-dv-share]')) closeShare();
    let b;
    if (e.target.closest('[data-dv-confirm-del]')) { D.close(); const f = pendingDelete; pendingDelete = null; if (f) f(); return; }
    if (e.target.closest('[data-dv-ask-post]')) {
      if (!askValid()) return;
      const id = 'q' + Date.now(), asMe = $q('[data-dv-ask-as]').value !== 'My account';
      FQ.unshift([id, $q('[data-dv-ask-title]').value.trim(), $q('[data-dv-ask-body]').value.trim(), $q('[data-dv-ask-ind]').value, $q('[data-dv-ask-loc]').value.trim(), asMe ? ME : 'Amira Mansour', 0, 'just now', []]);
      regQ(id); D.close(); D.toast('Question posted'); location.hash = '/forum/q/' + id; return;
    }
    if (!e.target.closest('.dv-forum,.dv-share')) return;
    if ((b = e.target.closest('[data-dv-share]'))) { const same = sharePop && sharePop.dataset.for === b.dataset.dvShare; closeShare(); if (!same) openShare(b); return; }
    if (e.target.closest('[data-dv-share-close]')) return closeShare();
    if (e.target.closest('[data-dv-copy]')) { const u = sharePop.querySelector('.dv-share-url span').textContent; try { navigator.clipboard && navigator.clipboard.writeText(u).catch(() => {}); } catch (_) { } sharePop.querySelector('.dv-copied').hidden = false; sharePop.querySelector('[data-dv-copy]').innerHTML = tick(); return; }
    if ((b = e.target.closest('[data-dv-net]'))) { closeShare(); return D.toast('Prezlo opens ' + b.dataset.dvNet + ' in a new tab to share this post.'); }
    if (e.target.closest('[data-dv-repost]')) { closeShare(); return openAsk(); }
    if ((b = e.target.closest('[data-dv-vote]'))) { const k = b.dataset.dvVote; if (voted.has(k)) voted.delete(k); else voted.add(k); return rerenderQ(); }
    if (e.target.closest('[data-dv-answer-jump]')) { const f = document.getElementById('dv-answer-form'); if (f) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => $q('[data-dv-answer-body]')?.focus({ preventScroll: true }), 350); return; }
    if ((b = e.target.closest('[data-dv-reply]'))) { const f = $q('[data-dv-reply-form="' + b.dataset.dvReply + '"]'); f.hidden = !f.hidden; b.textContent = f.hidden ? 'Reply' : 'Cancel reply'; if (!f.hidden) f.querySelector('input').focus(); return; }
    if ((b = e.target.closest('[data-dv-edit]'))) {
      const k = b.dataset.dvEdit, box = $q('[data-dv-text="' + k + '"]'); if (!box || box.querySelector('textarea')) return;
      box.innerHTML = '<textarea rows="5" aria-label="Edit">' + esc(box.textContent) + '</textarea><div class="rc-actions">' + kbtn('Save', 'data-dv-edit-save="' + k + '"', 'primary') + kbtn('Cancel', 'data-dv-edit-cancel') + '</div>';
      box.querySelector('textarea').focus(); return;
    }
    if (e.target.closest('[data-dv-edit-cancel]')) return rerenderQ();
    if ((b = e.target.closest('[data-dv-edit-save]'))) {
      const k = b.dataset.dvEditSave, val = b.closest('[data-dv-text]').querySelector('textarea').value.trim(); if (val.length < 10) return D.toast('Minimum 10 characters.');
      if (k.includes(':a')) { const { q, i } = findAnswer(k); q[8][i][2] = val; rerenderQ(); return D.toast('Answer updated'); }
      fq(k)[2] = val; rerenderQ(); return D.toast('Question updated');
    }
    if ((b = e.target.closest('[data-dv-fdel]'))) {
      const k = b.dataset.dvFdel;
      if (k.includes(':a')) { const { q, i } = findAnswer(k); return confirmDelete('Delete this answer?', () => { q[8].splice(i, 1); rerenderQ(); }, 'Answer deleted'); }
      return confirmDelete('Delete this question and all its answers?', () => { FQ.splice(FQ.indexOf(fq(k)), 1); location.hash = '/app/forum'; }, 'Question deleted');
    }
    if ((b = e.target.closest('[data-dv-rdel]'))) { const parts = b.dataset.dvRdel.split(':'); const { q, i } = findAnswer(parts[0] + ':' + parts[1]); const ri = +parts[2]; return confirmDelete('Delete this reply?', () => { q[8][i][6].splice(ri, 1); rerenderQ(); }, 'Reply deleted'); }
    if ((b = e.target.closest('[data-dv-post-answer]'))) {
      const body = $q('[data-dv-answer-body]').value.trim(); if (body.length < 20) return;
      const asMe = $q('[data-dv-answer-as]').value !== 'My account';
      fq(b.dataset.dvPostAnswer)[8].push([asMe ? ME : 'Amira Mansour', asMe ? 'Brand strategy studio, Dubai' : 'Founder, Northstar Studio', body, 0, 'just now', false, []]);
      rerenderQ(); D.toast('Answer posted');
    }
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-dv-reply-form]'); if (!f) return; e.preventDefault(); e.stopImmediatePropagation();
    const v = f.querySelector('input').value.trim(); if (v.length < 3) return;
    const { q, i } = findAnswer(f.dataset.dvReplyForm); q[8][i][6].push([ME, 'just now', v]); rerenderQ();
  }, true);
  addEventListener('scroll', closeShare, { passive: true });
  addEventListener('hashchange', () => { closeShare(); closeRail(); });

  const r0 = route();
  if (r0 === '/app/agent' || r0.startsWith('/app/agent/') || r0.startsWith('/forum/q/') || ['/app/billing', '/app/addons', '/app/forum', '/app/partner-specs'].includes(r0)) { render(); markApp(); }
})();
