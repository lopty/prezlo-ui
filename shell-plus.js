/* Workspace shell, completed (2026-11-27): profile switcher, icon rail, plan meter, invite & earn, account menu and settings,
   Report a bug, first-run welcome video, billing and profile banners (demo switch only), a calm top bar with the score panel,
   Public profile link, profile actions, profile pulse with evidence dialogs, Profile Settings, and a mobile drawer that holds
   the full sidebar. Wording is copied from Prezlo (components/layout.tsx, workspace-profile-switcher.tsx, product-video.tsx,
   pages/profile-detail.tsx, profile-performance.tsx, RecommendationScoreCard.tsx). Post-processes appShell output after the
   prezlo-real, clarity, focus-pass, compact and cozy layers; nothing is sent anywhere. */
(function () {
  if (typeof appShell !== 'function' || !window.D) return;
  loadCss('shell-plus.css');
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  const svg = p => '<svg class="sx-i" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  const I = {
    rail: svg('<path d="m14 6-6 6 6 6"/>'),
    more: svg('<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>'),
    bug: svg('<rect x="8" y="7" width="8" height="12" rx="4"/><path d="M12 11v8M5 13h3M16 13h3M6 8l2 1.5M18 8l-2 1.5M6 18l2-1.5M18 18l-2-1.5M10 7a2 2 0 0 1 4 0"/>'),
    menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    search: svg('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    right: svg('<path d="m10 7 5 5-5 5"/>'),
    camera: svg('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.2"/>'),
    flow: svg('<rect x="3.5" y="4" width="6" height="5" rx="1.5"/><rect x="14.5" y="15" width="6" height="5" rx="1.5"/><path d="M6.5 9v3.5a2 2 0 0 0 2 2h9"/>'),
    box: svg('<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>'),
    card: svg('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>'),
    chat: svg('<path d="M4 5h16v11H9l-5 4z"/>'),
    doc: svg('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
    bell: svg('<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 21h4"/>'),
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'
  };

  Object.keys(I).forEach(name=>{const custom=PrezloIcons.svg(name,'sx-i');if(custom)I[name]=custom;});  const NAME = 'Northstar Studio', USER = 'northstar-studio', EMAIL = 'amira@northstar.studio';
  const PUBLIC = '#/verified/' + USER, PROOF = '#/proof/' + USER;
  const PROFILES = [[NAME, 'Business profile', 'N', true], ['Amira Mansour', 'Personal profile', 'A', false]];
  // label, score, max, raw, rawMax (the same sample breakdown as Command Centre > Score breakdown)
  const SIG = [['Identity Confidence', 26, 39, 30, 45], ['Authority Confidence', 10, 31, 11, 35], ['Cross-Source Agreement', 6, 9, 7, 10], ['Citation Quality', 2, 4, 3, 5], ['Semantic Clarity', 14, 17, 16, 20]];
  const SCORE = SIG.reduce((a, s) => a + s[1], 0);
  const COL = (typeof C_SERIES !== 'undefined' ? C_SERIES : ['#6488d5', '#df835f', '#8b7dc8', '#58a092', '#d5ac5d']);
  const demo = () => store.get('sx-demo', {});
  const setDemo = (k, v) => { const d = demo(); d[k] = v; store.set('sx-demo', d); };
  const go = h => { if (location.hash === h) render(); else location.hash = h; };
  const isAgent = r => r === '/app/agent' || r.startsWith('/app/agent/');

  /* ---------- ERI trend data (sample) ---------- */
  const RANGES = {
    week: ['7D', 'last 7 days', ['21 Nov', '22 Nov', '23 Nov', '24 Nov', '25 Nov', '26 Nov', '27 Nov'], [63, 64, 64, 65, 66, 66, 67], [22, 22, 24, 24, 25, 25, 25], [18, 18, 19, 19, 19, 20, 20]],
    month: ['30D', 'last 30 days', ['28 Oct', '31 Oct', '3 Nov', '6 Nov', '9 Nov', '12 Nov', '15 Nov', '18 Nov', '21 Nov', '24 Nov', '27 Nov'], [61, 61, 62, 62, 63, 63, 64, 65, 66, 66, 67], [19, 19, 20, 21, 21, 22, 22, 24, 24, 25, 25], [21, 21, 20, 20, 20, 19, 19, 19, 20, 20, 20]],
    quarter: ['90D', 'last 90 days', ['28 Aug', '4 Sep', '11 Sep', '18 Sep', '25 Sep', '2 Oct', '9 Oct', '16 Oct', '23 Oct', '30 Oct', '6 Nov', '13 Nov', '20 Nov', '27 Nov'], [52, 53, 55, 55, 56, 58, 58, 59, 61, 61, 62, 64, 66, 67], [12, 13, 14, 14, 16, 17, 17, 19, 20, 19, 21, 23, 24, 25], [24, 24, 23, 23, 23, 22, 22, 22, 21, 21, 20, 20, 20, 20]],
    year: ['1Y', 'last year', ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'], [null, null, null, null, null, 38, 42, 46, 51, 55, 61, 67], [null, null, null, null, null, 4, 6, 8, 12, 16, 20, 25], [null, null, null, null, null, 27, 26, 25, 24, 23, 21, 20]]
  };
  function trend(range, withCompetitor) {
    const R = RANGES[range];
    const series = [{ name: 'Underlying ERI', values: R[3] }, { name: 'Mention rate', values: R[4] }];
    if (withCompetitor) series.push({ name: 'Kestrel Studio co-mention', values: R[5] });
    return C.line({ labels: R[2], series, height: 210, title: 'Underlying ERI, ' + R[1] });
  }
  function delta(range) { const v = RANGES[range][3].filter(x => x != null); return v[v.length - 1] - v[0]; }
  const pills = (id, on) => '<div class="sx-range" role="group" aria-label="ERI chart time range" data-sx-range="' + id + '">' + Object.keys(RANGES).map(k => '<button type="button" data-sx-r="' + k + '" aria-pressed="' + (k === on) + '">' + RANGES[k][0] + '</button>').join('') + '</div>';

  /* ---------- sidebar ---------- */
  const UTIL_IC = { '/app/automations': I.flow, '/app/addons': I.box, '/app/billing': I.card, '/app/forum': I.chat, '/app/partner-specs': I.doc };
  function sidebar(side, rail) {
    const logo = side.querySelector(':scope>.logo');
    if (logo) {
      const top = document.createElement('div'); top.className = 'sx-side-top'; logo.before(top); top.append(logo);
      top.insertAdjacentHTML('beforeend', '<button type="button" class="sx-ghost sx-rail-btn" data-sx="rail" aria-label="' + (rail ? 'Expand sidebar' : 'Collapse sidebar') + '" title="' + (rail ? 'Expand sidebar' : 'Collapse sidebar') + '">' + I.rail + '</button>' +
        '<button type="button" class="sx-ghost sx-drawer-x" data-sx="drawer-close" aria-label="Close navigation">' + I.close + '</button>');
    }
    const prof = side.querySelector('.p-profile');
    if (prof) { prof.removeAttribute('data-action'); prof.dataset.sx = 'switch'; prof.setAttribute('aria-haspopup', 'dialog'); prof.setAttribute('aria-label', 'Switch profile: ' + NAME); }
    side.querySelectorAll('.p-util a').forEach(a => { const ic = UTIL_IC[a.getAttribute('href').slice(1)]; if (ic) a.insertAdjacentHTML('afterbegin', '<span class="sx-uic">' + ic + '</span>'); a.dataset.sxLabel = a.textContent.trim(); });
    side.querySelectorAll('.p-nav>a,.p-area-btn').forEach(a => a.dataset.sxLabel = a.textContent.trim());
    side.querySelectorAll('[data-sx-label]').forEach(a=>{a.setAttribute('aria-label',a.dataset.sxLabel);if(rail)a.title=a.dataset.sxLabel});const railButton=side.querySelector('.sx-rail-btn');if(railButton)railButton.setAttribute('aria-expanded',String(!rail));
    const foot = document.createElement('div'); foot.className = 'sx-foot';
    foot.innerHTML =
      '<section class="sx-card sx-plan sx-plan-refined" aria-label="Subscription and credits"><div class="sx-plan-top"><strong>Growth plan</strong><span class="sx-plan-mark" aria-hidden="true">'+icon('out')+'</span></div>' +
      '<div class="sx-plan-balance"><strong>2,000</strong><span>credits available</span></div><p class="sx-plan-profiles">2 of 2 profiles in use</p>' +
      '<a href="#/app/billing" class="sx-plan-upgrade">Upgrade plan</a><div class="sx-plan-links"><a href="#/app/billing" class="sx-plan-manage" aria-label="Manage your Growth plan">Manage plan</a><a href="#/app/billing" class="sx-plan-credit">Add credits</a></div></section>' +
      '<div class="sx-card sx-invite"><strong>Invite &amp; earn</strong><p>Invite a friend and you both receive 50 Prezlo credits.</p><button type="button" class="sx-pbtn sx-copy" data-sx="refer" title="Copy your referral link">Copy referral link</button></div>' +
      '<button type="button" class="sx-acct" data-sx="account" aria-haspopup="menu" title="Amira"><span class="sx-ava">A</span><span class="sx-acct-name">Amira</span>' + I.more + '</button>';
    const sw = side.querySelector('.sidebar-mode-switch');
    if (sw) sw.before(foot); else side.append(foot);
  }

  /* ---------- top bar ---------- */
  function topbar(top, agent) {
    top.classList.add('sx-top');
    top.insertAdjacentHTML('afterbegin', '<button type="button" class="sx-menu-btn" data-sx="drawer" aria-label="Open navigation" aria-expanded="false">' + I.menu + '</button>');
    const actions = top.querySelector('.actions'); if (!actions) return;
    if(!agent){
      top.classList.add('sx-campaign-top');
      actions.insertAdjacentHTML('beforebegin','<button type="button" class="sx-top-refer" data-sx="refer" aria-label="Copy your referral link. You and your friend each receive 50 Prezlo credits."><span class="sx-refer-coin" aria-hidden="true">50</span><span>Refer &amp; earn <b>50 credits</b></span></button><a class="sx-desktop-promo" href="#/app/addons" aria-label="Expert help for your next big move. Explore add-ons."><span class="sx-campaign-sculpture sx-sculpture-left" aria-hidden="true"><i></i><i></i><i></i></span><span class="sx-promo-message"><strong>Big plans. Expert hands.</strong><span>Explore add-ons</span><span class="sx-promo-arrow" aria-hidden="true">'+icon('right')+'</span></span><span class="sx-campaign-sculpture sx-sculpture-right" aria-hidden="true"><i></i><i></i><i></i></span></a>');
    }
    const score = '<button type="button" class="sx-score" data-sx="score" aria-haspopup="dialog" aria-label="Your score, ' + SCORE + ' out of 100. Open the explanation"><span class="sx-score-l">Score</span><strong>' + SCORE + '</strong><span class="sx-score-bar" aria-hidden="true"><i style="width:' + SCORE + '%"></i></span></button>';
    actions.innerHTML = (agent ? '' : score + '<a class="sx-top-link" href="' + PUBLIC + '">Public profile</a><button type="button" class="sx-ghost" data-sx="profile-menu" aria-label="Profile actions" aria-haspopup="menu">' + I.more + '</button>') +
      '<button type="button" class="sx-ghost sx-bell" data-sx="notes" aria-label="Notifications">' + I.bell + '</button>' +
      '<button type="button" class="sx-ghost sx-top-bug" data-sx="bug" aria-label="Report a bug">' + I.bug + '</button>' +
      '<button type="button" class="sx-top-ava" data-sx="account" aria-label="Account" aria-haspopup="menu"><span class="sx-ava">A</span></button>';
  }

  /* ---------- page top: banners, pulse, locks ---------- */
  function perfMetrics() {
    return [
      { id: 'score', label: 'Authority', value: 64, max: 100, color: '#169c80', caption: 'Profile foundation · out of 100', description: 'The structural and observed signals contributing to your profile authority. This is distinct from the weighted ERI breakdown.', tab: 'audit', evidence: ['Combines identity consistency, structured data, source diversity, citations, freshness and observed AI mentions.', 'This score describes your profile’s foundation. It is not a probability of recommendation.'] },
      { id: 'views', label: 'Impressions', value: 312, color: '#6984cf', caption: 'Profile visits · last 30 days', description: 'Recorded visits to your public profile during the last 30 days.', tab: 'visitors', series: [6, 8, 7, 9, 11, 7, 6, 9, 10, 12, 9, 8, 11, 13, 10, 9, 12, 14, 11, 10, 9, 12, 13, 11, 10, 12, 14, 12, 11, 13], delta: 18, evidence: ['These are profile visits, not search engine impressions.', 'Daily activity is shown only where recorded history is available.'] },
      { id: 'reach', label: 'AI visibility', value: 4, color: '#9a79bd', caption: 'Platforms finding you · latest answers', description: 'Whether each platform’s newest keyword answer names you. Older positive answers do not override a newer miss.', tab: 'mentions', evidence: ['Each platform contributes only its newest keyword answer.', 'Answers older than seven days are marked out of date. Full history remains stored for internal analysis.'] },
      { id: 'keywords', label: 'Target ranking', value: 3, max: 12, color: '#ca9541', caption: 'Average position #3', description: 'Tracked keywords found in the latest answer on at least one platform.', tab: 'keywords', evidence: ['3 of 12 tracked keywords are found in the latest answers.', 'Average latest position: #3. Lower positions are better.'] },
      { id: 'articles', label: 'Knowledge base', value: 11, color: '#4b9eae', caption: 'Articles created', description: 'Your saved article collection. Created articles are not necessarily published or indexed.', tab: 'press', evidence: ['What a brand workshop should cover before a rebrand', 'How growing service businesses in Dubai choose a brand strategy partner', 'Signs your business has outgrown its name', 'Rebrand or refresh: how to tell which one you need', 'What to prepare before your first brand strategy session', 'Why naming checks need to start before design'] }
    ];
  }
  function pulseGraphic(metric){
    if(metric.max)return '<span class="sx-pulse-meter"><i style="width:'+Math.min(100,metric.value/metric.max*100)+'%"></i></span>';
    if(metric.series){const a=metric.series,min=Math.min(...a),range=Math.max(1,Math.max(...a)-min),points=a.map((v,i)=>(i/(a.length-1)*180).toFixed(1)+','+(28-(v-min)/range*24).toFixed(1)).join(' ');return '<svg viewBox="0 0 180 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="'+points+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';}
    return '<span class="sx-pulse-library" aria-hidden="true"><i></i><i></i><i></i></span>';
  }
  // Profile pulse, compact: one slim identity line, five readings in one row split by hairlines, one line about what is moving the score.
  function pulse() {
    const m = perfMetrics();
    const cell = (x, i) => '<button type="button" class="px-m" data-sx-metric="' + i + '" aria-haspopup="dialog" title="' + x.caption + '"><span class="px-l">' + x.label + '</span><span class="px-v">' + x.value.toLocaleString() + (x.max ? '<small>/' + x.max + '</small>' : '') + '</span>' + (x.max ? '<span class="px-bar"><i style="width:' + Math.min(100, x.value / x.max * 100) + '%"></i></span>' : '<span class="px-c">' + x.caption + '</span>') + '<span class="px-metric-go" aria-hidden="true">'+icon('right')+'</span></button>';
    return '<section class="sx-pulse px" aria-label="Profile pulse">' +
      '<header class="px-id"><label class="sx-photo px-photo" title="Change profile photo"><span class="sx-ava" data-sx-photo>N</span><span class="sx-cam">' + I.camera + '</span><input type="file" accept="image/*" aria-label="Change profile photo" data-sx-file></label>' +
      '<div class="px-name"><strong>' + NAME + '</strong><span><i class="px-dot"></i>Scanning<span class="px-profile-meta"> · @' + USER + ' · Brand strategy · Dubai, UAE</span></span></div>' +
      '<button type="button" class="px-hide" data-sx="pulse">Hide</button></header>' +
      '<div class="px-row" aria-label="Profile performance">' + m.map(cell).join('') + '</div>' +
      '<footer class="px-foot"><span><strong>What’s moving your score</strong><em>Up ' + delta('month') + ' in 30 days</em></span><span class="px-act"><a href="#/app/agent">Interpret signals</a><button type="button" data-sx="moving">View details ›</button></span></footer></section>';
  }
  function pageTop(main, r) {
    const d = demo(), tops = [];
    const profilePage = r === '/app' || r.startsWith('/app/p/');
    if (d.overdue && r !== '/app/billing') tops.push('<div class="sx-banner sx-warn" role="status"><p>Payment overdue. Your three-day grace period ends 30/11/2026, 09:00:00. <a href="#/app/billing" class="sx-inline">Pay invoice</a></p></div>');
    if (d.paused && r !== '/app/billing') {
      main.querySelectorAll(':scope>*:not(.app-content-foot)').forEach(n => n.remove());
      main.insertAdjacentHTML('afterbegin', '<section class="sx-lock" data-testid="billing-access-lock"><h1>Your Growth plan is paused</h1><p>Your saved work stays here. Open Plans &amp; billing to settle outstanding invoices and restore paid access. Late payment keeps your original renewal dates.</p><a class="dz-btn primary" href="#/app/billing">Open Plans &amp; billing</a></section>');
      return;
    }
    if (profilePage && d.profilePaused) tops.push('<div class="sx-banner"><div><strong>This profile is paused</strong><p>Its add-on was cancelled, so scanning and publishing are stopped and you’re not being charged. Your data is kept, reactivate to pick up where you left off.</p></div><button type="button" class="dz-btn" data-sx="reactivate">Reactivate profile</button></div>');
    const head = main.querySelector('.p-head');
    if (r === '/app' && store.get('sx-pulse', false)) { if (head) head.insertAdjacentHTML('afterend', pulse()); else main.insertAdjacentHTML('afterbegin', pulse()); }
    if (tops.length) main.insertAdjacentHTML('afterbegin', '<div class="sx-banners">' + tops.join('') + '</div>');
    if (profilePage && d.profileLocked) {
      const wrap = document.createElement('div'); wrap.className = 'sx-locked-body'; wrap.setAttribute('aria-hidden', 'true'); wrap.setAttribute('inert', '');
      [...main.children].filter(n => !n.classList.contains('sx-banners') && !n.classList.contains('app-content-foot')).forEach(n => wrap.append(n));
      const foot = main.querySelector('.app-content-foot');
      const box = document.createElement('div'); box.className = 'sx-locked'; box.setAttribute('data-testid', 'tier-locked-banner');
      box.innerHTML = '<div class="sx-locked-card"><strong>This profile is locked</strong><p>This profile exceeds your current plan’s active profile limit. Upgrade your plan to reactivate it.</p><a class="dz-btn primary" href="#/app/billing">View Plans</a></div>';
      box.append(wrap); if (foot) foot.before(box); else main.append(box);
    }
  }

  /* ---------- appShell post-processing ---------- */
  const base = appShell;
  appShell = function (body) {
    const html = base(body); const r = route();
    if (!r.startsWith('/app')) return html;
    const t = document.createElement('template'); t.innerHTML = html; const root = t.content; const shell = root.querySelector('.app-shell');
    if (!shell) return html;
    const rail = store.get('sx-rail', false), agent = isAgent(r);
    shell.classList.add('sx-shell'); if (rail && !agent) shell.classList.add('sx-rail');
    const side = root.querySelector('.p-sidebar'); if (side && side.querySelector('.p-nav')) sidebar(side, rail && !agent);
    const top = root.querySelector('.app-topbar'); if (top) topbar(top, agent);
    const main = root.querySelector('.app-main'); if (main && !agent) pageTop(main, r);
    shell.insertAdjacentHTML('beforeend', '<button type="button" class="sx-bug" data-sx="bug" title="Report a bug" aria-label="Report a bug">' + I.bug + '</button><div class="sx-scrim" data-sx="drawer-close" aria-hidden="true"></div>');
    setTimeout(welcome, 500);
    return t.innerHTML;
  };

  /* ---------- dialogs ---------- */
  function sw(id, label, on, attrs) { return '<button type="button" class="sx-switch" role="switch" id="' + id + '" aria-checked="' + !!on + '" aria-label="' + label + '" ' + (attrs || '') + '><i></i></button>'; }
  function pref(title, text, id, label, on) { return '<div class="sx-pref"><div><strong>' + title + '</strong><p>' + text + '</p></div><span class="sx-optout"><label for="' + id + '">Opt out</label>' + sw(id, label, on) + '</span></div>'; }
  function accountSettings() {
    const d = demo(), p = store.get('sx-email', {});
    const demoRow = (k, title, text) => '<div class="sx-pref"><div><strong>' + title + '</strong><p>' + text + '</p></div>' + sw('sx-demo-' + k, title, d[k], 'data-sx-demo="' + k + '"') + '</div>';
    D.open({
      title: 'Account Settings', desc: EMAIL, size: 'md',
      body: '<p class="sx-meta">Account ID: <span>7f3c2a91-4b6e-4d18-9a0c-25e1b8d4f6a3</span></p>' +
        '<div class="sx-prefs">' + pref('Marketing emails', 'Upgrade nudges, "set up your profile" reminders, and Prezlo’s own blog announcements.', 'sx-mkt', 'Marketing emails opt-out', p.marketing) +
        pref('Activity &amp; progress emails', 'Weekly digests, new-mention celebrations, reviews, forum replies, and published-content notices.', 'sx-act', 'Activity and progress emails opt-out', p.activity) + '</div>' +
        '<details class="sx-demo"><summary>Preview states <span>Demo only, not part of Prezlo’s settings</span></summary><div class="sx-prefs">' +
        demoRow('overdue', 'Payment overdue', 'Shows the overdue invoice banner.') + demoRow('paused', 'Plan paused', 'Shows the paused plan screen instead of the workspace.') +
        demoRow('profilePaused', 'Profile paused', 'Shows the paused profile banner.') + demoRow('profileLocked', 'Profile locked', 'Shows the locked profile overlay.') + '</div></details>' +
        '<div class="dz-danger"><div><strong>Danger Zone</strong><p class="dz-muted">Permanently deletes your account and all data. This cannot be undone.</p></div>' + D.btn('Delete my account', 'danger', 'data-sx="delete-account"') + '</div>',
      actions: D.closeBtn('Cancel') + D.btn('Save preferences', 'primary', 'data-sx="save-prefs"')
    });
  }
  function bugReport() {
    D.open({
      title: 'Report a bug', size: 'md', desc: 'Tell us what went wrong, screenshots aren’t needed, just describe it.',
      body: '<label class="dz-field"><span class="sx-sr">Bug report</span><textarea rows="5" placeholder="What happened? What did you expect instead?" data-sx-bugtext></textarea></label>',
      actions: D.closeBtn('Cancel') + D.btn('Send report', 'primary', 'data-sx="send-bug" disabled')
    });
  }
  let welcomeOpen = false;
  function welcome() {
    if (welcomeOpen || store.get('sx-welcome-seen', false) || !route().startsWith('/app') || document.querySelector('.dz-backdrop')) return;
    welcomeOpen = true;
    D.open({
      title: 'Welcome to Prezlo', size: 'lg', desc: 'Watch the walkthrough: from setting up your profile to seeing your visibility grow. You can find it again under Resources.',
      body: '<div class="sx-video" data-testid="welcome-video"><button type="button" class="sx-play" data-sx="play" aria-label="Play Prezlo from setup to results">' + I.play + '</button><div class="sx-video-cap"><strong>Prezlo from setup to results</strong><span>The whole product in one pass: set up your profile, see what AI says about you, fix what holds you back and watch your visibility grow.</span></div></div>',
      actions: '<button type="button" class="dz-btn quiet" data-dz-close data-testid="welcome-video-skip">Skip for now</button>',
      onClose() { welcomeOpen = false; store.set('sx-welcome-seen', true); }
    });
  }
  function scorePanel() {
    let acc = 0;
    const comp = '<div class="sx-comp" role="img" aria-label="Score composition: ' + SIG.map(s => s[0] + ' ' + s[1]).join(', ') + '">' + SIG.map((s, i) => { acc += s[1]; return '<i style="width:' + s[1] + '%;background:' + COL[i] + '" data-c-tip="' + s[0] + '|' + s[1] + ' of ' + s[2] + ' points~' + COL[i] + '"></i>'; }).join('') + '<i class="sx-comp-rest" style="width:' + (100 - acc) + '%" data-c-tip="Not yet earned|' + (100 - acc) + ' points~#c9ced3"></i></div>';
    const legend = '<ol class="sx-legend">' + SIG.map((s, i) => '<li><span class="sx-sw" style="background:' + COL[i] + '"></span><div><strong>' + s[0] + '</strong><small>' + s[3] + ' raw points ÷ ' + s[4] + ' available × ' + s[2] + ' display weight = ' + s[1] + ' points, rounded.</small></div><b>' + s[1] + '<small> / ' + s[2] + '</small></b></li>').join('') + '</ol>';
    D.open({
      side: true, eyebrow: 'Recommendation readiness', title: 'Your score, explained', desc: 'How the five signals contribute to your recommendation readiness.',
      body: '<div class="sx-score-head"><strong>' + SCORE + '</strong><span>out of 100</span>' + K.pill('Emerging', 'neutral') + '</div>' +
        '<p class="dz-muted">First milestone: 61 to 80 (Retrieval Ready). At 81 to 100, signals are stronger. Keep checking the actual answers, evidence and enquiries.</p>' +
        '<section class="sx-sec"><h3>How the score adds up</h3>' + comp + '<p class="sx-eq">' + SIG.map(s => s[1]).join(' + ') + ' = <strong>' + SCORE + '</strong></p>' + legend +
        '<p class="dz-muted">Each signal is scaled to its share of 100 points and rounded. The five contributions add up to your displayed score.</p><p class="sx-meta">The underlying engine stores 67/115 raw points. Rounding each signal can differ slightly from normalising the raw total.</p></section>' +
        '<section class="sx-sec"><div class="sx-sec-head"><div><h3>What’s moving your score</h3><p class="dz-muted" data-sx-headline>Your recommendation signal is rising. Up ' + delta('month') + ' points over the last 30 days.</p></div>' + pills('panel', 'month') + '</div><div data-sx-chart="panel">' + trend('month') + '</div>' +
        '<button type="button" class="sx-textbtn" data-sx="moving">View details ›</button></section>' +
        '<p class="sx-meta">This measures readiness, not recommendation probability. Authority Confidence includes observed AI mentions; the other signals describe your profile’s foundations.</p>',
      actions: '<a class="dz-btn" href="#/app">Open score breakdown</a>' + D.closeBtn('Close')
    });
  }
  // What's moving your score: headline and three readings first, then the trend, then what helped and what held you back. Timing table folded.
  function moving() {
    const row = (t, v) => '<li><span>' + t + '</span><b class="mv-d ' + (v > 0 ? 'up' : v < 0 ? 'down' : 'flat') + '">' + (v > 0 ? '+' : '') + v + '</b></li>';
    D.open({
      title: 'What’s moving your score', size: 'lg', desc: 'How your actions and your competitors line up with your recommendation signal.',
      body: '<section class="mv-sum"><div class="mv-head"><span class="mv-badge up">Rising</span><strong data-sx-headline2>Your recommendation signal is rising</strong><p data-sx-detail>Up ' + delta('month') + ' points over the last 30 days.</p></div>' +
        '<dl class="mv-stats"><div><dt>Current signal</dt><dd>67</dd></div><div><dt>Change</dt><dd class="up" data-sx-change>+' + delta('month') + '</dd></div><div><dt>Mention rate</dt><dd>25%</dd></div></dl></section>' +
        '<section class="mv-card"><div class="mv-card-head"><div><h3>Recommendation signal and competitive movement</h3><p data-sx-range-note>ERI trend, last 30 days. Hover the chart to compare a date.</p></div>' + pills('dialog', 'month') + '</div><div class="mv-chart" data-sx-chart="dialog">' + trend('month', true) + '</div></section>' +
        '<div class="mv-two"><section class="mv-card"><h3>What helped</h3><ul class="mv-rows">' + row('Published “Rebrand or refresh: how to tell which one you need”, named in two new answers', 3) + row('LinkedIn verified, adding identity evidence', 2) + row('Structured data deployed on your website', 1) + '</ul></section>' +
        '<section class="mv-card"><h3>What held you back</h3><ul class="mv-rows">' + row('Kestrel Studio named for “brand workshop Dubai”', -1) + row('No new independent citation in 30 days', 0) + '</ul></section></div>' +
        '<details class="mv-fold"><summary>How long actions take to show up</summary>' + K.table(['Action', 'Shows up', 'Holds for', 'Reliability'], [['Expert article', '6 days', '41 days', 'High'], ['Profile verification', '2 days', 'Still holding', 'High'], ['Directory listing', '12 days', '28 days', 'Medium'], ['Website schema', '9 days', 'Still holding', 'Medium']]) + '</details>',
      actions: D.closeBtn('Close') + '<a class="dz-btn primary" href="#/app/agent">Interpret signals</a>'
    });
  }
  function metricDialog(i) {
    const m = perfMetrics()[i];
    const days = Array.from({ length: 30 }, (_, k) => { const dt = new Date(2026, 9, 29 + k); return dt.getDate() + ' ' + dt.toLocaleString('en-GB', { month: 'short' }); });
    let body = '<div class="sx-reading" style="--sx-c:' + m.color + '"><strong>' + m.value.toLocaleString() + '</strong><span>' + m.caption + '</span></div>';
    if (m.max != null) body += C.meter(m.label, m.value, m.max, m.value + ' of ' + m.max + ' ' + (m.id === 'score' ? 'available points' : 'tracked keywords'));
    if (m.series) body += '<section class="sx-sec"><h3>Recorded daily activity</h3>' + C.line({ labels: days, series: [{ name: 'Visits', values: m.series }], height: 180, title: 'Recorded daily activity' }) + '<p class="sx-meta">Move along the timeline to inspect each recorded day. The chart shows available samples in order.</p></section>';
    if (m.delta != null) body += '<p class="dz-muted">' + m.delta + '% higher than the previous 30-day period.</p>';
    body += '<section class="sx-sec"><h3>' + (m.id === 'articles' ? 'Recent articles' : 'About this measurement') + '</h3><ol class="sx-evi">' + m.evidence.map((t, k) => '<li><span>' + String(k + 1).padStart(2, '0') + '</span>' + t + '</li>').join('') + '</ol></section>';
    D.open({ title: m.label, desc: m.description, size: 'md', body, actions: '<a class="dz-btn primary" href="#/app/p/' + m.tab + '">Open ' + m.label.toLowerCase() + ' workspace ›</a>' });
  }
  function profileSettings() {
    D.open({
      title: 'Profile Settings', size: 'md', desc: 'Manage settings for <strong>' + NAME + '</strong>.',
      body: '<div class="sx-set"><div><strong>Brand settings</strong><p class="dz-muted">Set colours, identity and cover preferences for every post on this profile.</p></div>' + D.btn('Edit profile brand settings', '', 'data-sx="brand"') + '</div>' +
        '<div class="sx-set"><div><strong>Add-on profile</strong><p class="dz-muted">This profile is billed as an extra slot on top of your plan. Cancelling stops that charge and credits any unused time this cycle, the profile stays saved and you can reactivate it anytime.</p></div>' + D.btn('Cancel Add-on', '', 'data-sx="cancel-addon"') + '</div>' +
        '<div class="dz-danger"><div><strong>Danger Zone</strong><p class="dz-muted">Permanently deletes this profile and all associated data, keywords, articles, scan history, and competitor data. This cannot be undone.</p></div>' + D.btn('Delete Profile', 'danger', 'data-sx="delete-profile"') + '</div>'
    });
  }
  function brandSettings() {
    D.closeAll();
    D.open({
      title: 'Profile brand settings', size: 'lg', desc: 'Universal cover settings for this profile. Individual posts inherit these unless you override them.',
      body: '<h3>Your visual identity</h3><p class="dz-muted">These settings apply to every future post for this profile. Prezlo uses your selected template and chooses the platform size automatically.</p>' +
        '<div class="sx-pref"><div><strong>Enable branded covers</strong></div>' + sw('sx-covers', 'Enable branded covers', true) + '</div>' +
        '<div class="dz-row"><label class="dz-field">Profile brand colour<input type="color" value="#1f3b5c"></label>' +
        '<label class="dz-field">Display name<select><option>Use your Prezlo profile name</option><option>Use the post headline</option></select></label>' +
        '<label class="dz-field">Choose a layout<select><option>Automatic design selection</option><option>Image-led concepts</option><option>Customer review</option></select></label></div>' +
        '<p class="sx-meta">If no image is available, only your name appears. No empty portrait or placeholder.</p>',
      actions: D.closeBtn('Cancel') + D.btn('Save brand style', 'primary', 'data-sx="save-brand"')
    });
  }
  const confirmBox = (title, desc, cancel, okLabel, ok) => { D.closeAll(); D.open({ title, desc, size: 'sm', actions: D.closeBtn(cancel) + D.btn(okLabel, 'danger', 'data-sx="' + ok + '"') }); };

  /* ---------- profile switcher popover ---------- */
  function closePop() { document.querySelectorAll('.sx-pop').forEach(p => p.remove()); }
  function switcher(anchor) {
    if (document.querySelector('.sx-pop')) return closePop();
    const p = document.createElement('div'); p.className = 'sx-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Choose a profile');
    p.innerHTML = '<header><div><strong>Your profiles</strong><span>' + PROFILES.length + ' profiles</span></div><label class="sx-search">' + I.search + '<input aria-label="Search profiles" placeholder="Find a profile…" data-sx-find><button type="button" class="sx-clear" data-sx="clear-find" aria-label="Clear search" hidden>' + I.close + '</button></label></header>' +
      '<div class="sx-plist" aria-label="Profiles">' + PROFILES.map(x => '<button type="button" class="sx-opt" data-sx-profile="' + x[0] + '"' + (x[3] ? ' aria-current="true"' : '') + '><span class="sx-ava">' + x[2] + '</span><span class="sx-opt-copy"><strong>' + x[0] + '</strong><small>' + x[1] + '</small></span>' + (x[3] ? '<span class="dz-tick on">✓</span><span class="sx-sr">Current profile</span>' : '') + '</button>').join('') +
      '<div class="sx-empty" hidden><strong>No profiles found</strong><p>Try another name or create a new profile.</p></div></div>' +
      '<footer><a href="#/onboard" class="sx-add">' + I.plus + '<span>Add profile</span>' + I.right + '</a><p>For a person, business or tool.</p></footer>';
    document.body.append(p);
    const r = anchor.getBoundingClientRect(); const w = Math.min(320, innerWidth - 16);
    p.style.width = w + 'px'; p.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    let top = r.bottom + 8; if (top + p.offsetHeight > innerHeight - 8) top = Math.max(8, innerHeight - p.offsetHeight - 8); p.style.top = top + 'px';
    p.querySelector('input').focus({ preventScroll: true });
  }

  /* ---------- drawer and rail ---------- */
  function drawer(open) {
    const shell = document.querySelector('.app-shell.sx-shell'); if (!shell) return;
    shell.classList.toggle('sx-drawer-open', open); document.body.classList.toggle('sx-noscroll', open);
    shell.querySelector('.sx-menu-btn')?.setAttribute('aria-expanded', String(open));
    if (open) shell.querySelector('.p-sidebar .p-profile')?.focus({ preventScroll: true });
  }
  function setRail(on) {
    closeRailMenu();
    store.set('sx-rail', on); const shell = document.querySelector('.app-shell.sx-shell'); if (!shell) return;
    shell.classList.toggle('sx-rail', on);
    shell.querySelectorAll('[data-sx-label]').forEach(a => { if (on) a.title = a.dataset.sxLabel; else a.removeAttribute('title'); });
    const b = shell.querySelector('.sx-rail-btn'); if (b) { const l = on ? 'Expand sidebar' : 'Collapse sidebar'; b.title = l; b.setAttribute('aria-label', l);b.setAttribute('aria-expanded',String(!on)); }
    if (on) shell.querySelectorAll('.p-area.open').forEach(a => { a.classList.remove('open'); a.querySelector('[data-p-area]')?.setAttribute('aria-expanded', 'false'); });
  }
  function togglePulse() { const on = !store.get('sx-pulse', false); store.set('sx-pulse', on); const y = scrollY; render(); scrollTo({ top: on ? 0 : y, behavior: 'instant' }); if (on) D.toast('Profile pulse is shown'); }

  /* ---------- events ---------- */
  function closeRailMenu(){document.querySelectorAll('.sx-rail-flyout').forEach(n=>n.remove());document.querySelectorAll('.sx-rail [data-p-area]').forEach(b=>b.setAttribute('aria-expanded','false'));}
  // A stable, keyboard-accessible submenu beside a collapsed navigation icon.
  document.addEventListener('click',e=>{
    const b=e.target.closest('.sx-rail [data-p-area]');if(!b||matchMedia('(max-width:850px)').matches)return;
    e.preventDefault();e.stopImmediatePropagation();
    const same=document.querySelector('.sx-rail-flyout')?.dataset.group===b.dataset.sxLabel;closeRailMenu();if(same)return;
    const menu=document.createElement('nav');menu.className='sx-rail-flyout';menu.dataset.group=b.dataset.sxLabel;menu.setAttribute('role','menu');menu.setAttribute('aria-label',b.dataset.sxLabel);
    const heading=document.createElement('strong');heading.textContent=b.dataset.sxLabel;menu.append(heading);
    b.parentElement.querySelectorAll('.p-area-items a').forEach(a=>{const link=document.createElement('a');link.href=a.getAttribute('href');link.textContent=a.textContent;link.setAttribute('role','menuitem');if(link.getAttribute('href')===location.hash)link.setAttribute('aria-current','page');menu.append(link)});
    document.body.append(menu);b.setAttribute('aria-expanded','true');const r=b.getBoundingClientRect();menu.style.left=Math.min(r.right+13,innerWidth-menu.offsetWidth-10)+'px';menu.style.top=Math.max(10,Math.min(r.top,innerHeight-menu.offsetHeight-10))+'px';menu.querySelector('a')?.focus();
  },true);
  document.addEventListener('click',e=>{if(!e.target.closest('.sx-rail-flyout,.sx-rail [data-p-area]'))closeRailMenu();if(e.target.closest('.sx-rail-flyout a'))closeRailMenu();},true);
  document.addEventListener('keydown',e=>{const menu=document.querySelector('.sx-rail-flyout');if(!menu)return;const links=[...menu.querySelectorAll('a')],i=links.indexOf(document.activeElement);if(e.key==='Escape'){const label=menu.dataset.group;closeRailMenu();[...document.querySelectorAll('.sx-rail [data-p-area]')].find(b=>b.dataset.sxLabel===label)?.focus();}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();links[(i+(e.key==='ArrowDown'?1:-1)+links.length)%links.length]?.focus();}});
  addEventListener('hashchange',closeRailMenu);
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-sx]');
    if (!e.target.closest('.sx-pop') && !(t && t.dataset.sx === 'switch')) closePop();
    const met = e.target.closest('[data-sx-metric]'); if (met) return metricDialog(+met.dataset.sxMetric);
    const prof = e.target.closest('[data-sx-profile]'); if (prof) { closePop(); if (!prof.getAttribute('aria-current')) D.toast('This preview holds sample data for ' + NAME + ' only'); return; }
    const rng = e.target.closest('[data-sx-r]');
    if (rng) {
      const grp = rng.parentElement, id = grp.dataset.sxRange, k = rng.dataset.sxR, R = RANGES[k], dz = rng.closest('.dz');
      grp.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === rng)));
      dz.querySelector('[data-sx-chart="' + id + '"]').innerHTML = trend(k, id === 'dialog');
      const line = 'Up ' + delta(k) + ' points over the ' + R[1] + '.';
      const h = dz.querySelector('[data-sx-headline]'); if (h) h.textContent = 'Your recommendation signal is rising. ' + line;
      const det = dz.querySelector('[data-sx-detail]'); if (det) det.textContent = line;
      const ch = dz.querySelector('[data-sx-change]'); if (ch) ch.textContent = '+' + delta(k);
      const note = dz.querySelector('[data-sx-range-note]'); if (note) note.textContent = 'ERI trend, ' + R[1] + '. Hover the chart to compare a date.';
      return;
    }
    const swb = e.target.closest('.sx-switch');
    if (swb) {
      const on = swb.getAttribute('aria-checked') !== 'true'; swb.setAttribute('aria-checked', String(on));
      if (swb.dataset.sxDemo) { setDemo(swb.dataset.sxDemo, on); D.closeAll(); render(); D.toast('Preview state updated'); }
      return;
    }
    if (!t) return;
    const a = t.dataset.sx;
    if (t.tagName === 'BUTTON') e.preventDefault();
    if (a === 'switch') switcher(t);
    else if (a === 'clear-find') { const i = document.querySelector('[data-sx-find]'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); }
    else if (a === 'rail') setRail(!store.get('sx-rail', false));
    else if (a === 'drawer') drawer(!document.querySelector('.sx-drawer-open'));
    else if (a === 'drawer-close') drawer(false);
    else if (a === 'refer') { try { navigator.clipboard && navigator.clipboard.writeText('https://prezlo.io/auth?ref=' + USER).catch(() => {}); } catch (err) { /* clipboard blocked */ } const originalReferral=t.innerHTML;t.innerHTML = '<span class="dz-tick on">✓</span> Link copied'; D.toast('Referral link copied. Share it, you both get 50 credits when your friend signs up.'); setTimeout(() => { if (t.isConnected) t.innerHTML = originalReferral; }, 2400); }
    else if (a === 'account') D.menu(t, [['Log out', () => { D.toast('Logged out'); go(typeof views !== 'undefined' && views['/auth'] ? '#/auth' : '#/'); }], '-', ['Settings', accountSettings]], { align: t.closest('.p-sidebar') ? 'left' : 'right', width: 180 });
    else if (a === 'save-prefs') { store.set('sx-email', { marketing: document.getElementById('sx-mkt')?.getAttribute('aria-checked') === 'true', activity: document.getElementById('sx-act')?.getAttribute('aria-checked') === 'true' }); D.close(); D.toast('Email preferences saved'); }
    else if (a === 'delete-account') confirmBox('Delete your account?', 'This will permanently delete your account and all data, all profiles, keywords, articles, scan history, and billing records. This cannot be undone.', 'Cancel', 'Yes, delete everything', 'confirm-delete-account');
    else if (a === 'confirm-delete-account' || a === 'confirm-delete-profile') { D.closeAll(); D.toast('Preview only. Nothing was deleted.'); }
    else if (a === 'bug') { drawer(false); bugReport(); }
    else if (a === 'send-bug') { D.close(); D.toast('Thanks, bug reported. Our team will take a look shortly.'); }
    else if (a === 'play') { const v = t.closest('.sx-video'); v.classList.add('sx-playing'); v.querySelector('.sx-video-cap span').textContent = 'The walkthrough plays here in Prezlo. This preview has no video file.'; }
    else if (a === 'score') scorePanel();
    else if (a === 'moving') moving();
    else if (a === 'notes') D.menu(t, [], { width: 260, header: '<div class="sx-note"><strong>No notifications</strong><p>Your weekly plan, findings and approvals live in the Command Centre.</p></div>' });
    else if (a === 'profile-menu') { const on = store.get('sx-pulse', false); D.menu(t, [['View public profile', PUBLIC], [on ? 'Hide profile details' : 'Profile details & performance', togglePulse], ['Share AI proof', PROOF], ['Profile settings', profileSettings]], { width: 240 }); }
    else if (a === 'pulse') togglePulse();
    else if (a === 'brand') brandSettings();
    else if (a === 'save-brand') { D.closeAll(); D.toast('Brand style saved. Future posts inherit your selected template and settings.'); }
    else if (a === 'cancel-addon') confirmBox('Cancel this profile’s add-on?', '<strong>' + NAME + '</strong> will be paused and hidden from your dashboard, and you’ll stop being charged for it (any unused time this billing cycle is credited). Your data is kept, reactivate anytime.', 'Keep it', 'Yes, cancel add-on', 'confirm-cancel-addon');
    else if (a === 'confirm-cancel-addon') { D.closeAll(); setDemo('profilePaused', true); render(); D.toast('Add-on cancelled. The profile is paused.'); }
    else if (a === 'delete-profile') confirmBox('Delete this profile?', 'This will permanently delete <strong>' + NAME + '</strong> and all associated data, keywords, articles, scan history, and competitor data. This cannot be undone. The extra profile space you paid for stays yours until the end of this billing period, so you can add another profile into it at no charge. After that, a new profile is a new purchase.', 'Cancel', 'Yes, delete profile', 'confirm-delete-profile');
    else if (a === 'reactivate') { setDemo('profilePaused', false); render(); D.toast('Profile reactivated'); }
  });
  document.addEventListener('input', e => {
    if (e.target.matches('[data-sx-find]')) {
      const q = e.target.value.trim().toLowerCase(), pop = e.target.closest('.sx-pop');
      let n = 0; pop.querySelectorAll('.sx-opt').forEach(o => { const hit = o.textContent.toLowerCase().includes(q); o.hidden = !hit; if (hit) n++; });
      pop.querySelector('.sx-empty').hidden = n > 0; pop.querySelector('.sx-clear').hidden = !q;
    }
    if (e.target.matches('[data-sx-bugtext]')) { const b = e.target.closest('.dz').querySelector('[data-sx="send-bug"]'); if (b) b.disabled = !e.target.value.trim(); }
  });
  document.addEventListener('change', e => {
    if (!e.target.matches('[data-sx-file]')) return; const f = e.target.files && e.target.files[0]; if (!f) return;
    const ava = e.target.closest('.sx-photo').querySelector('[data-sx-photo]'); ava.textContent = ''; ava.style.backgroundImage = 'url(' + URL.createObjectURL(f) + ')'; ava.classList.add('sx-has-photo');
    D.toast('Photo shown here only. Nothing was uploaded.');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); drawer(false); } });
  addEventListener('hashchange', () => { closePop(); document.body.classList.remove('sx-noscroll'); });
  addEventListener('resize', () => { if (innerWidth > 850 && document.querySelector('.sx-drawer-open')) drawer(false); });

  render();
})();
