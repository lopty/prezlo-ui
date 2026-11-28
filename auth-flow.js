/* Auth, onboarding and add-profile screens (section 2 of qa/missing-screens.md).
   Copied from Prezlo: pages/auth-page.tsx, pages/reset-password.tsx, components/account-gate.tsx,
   components/signup-pricing-modal.tsx, hooks/use-commitment-checkout.tsx, pages/onboard-ai.tsx,
   components/onboarding-positioning.tsx, components/icp-setup.tsx, components/journey-progress.tsx,
   components/approvals-prompt.tsx, pages/dashboard.tsx. Nothing is sent anywhere.
   Walk: #/auth?mode=register -> #/verify-email -> #/choose-plan -> #/survey -> #/app (empty) -> #/onboard -> #/app.
   Dialogs by URL for review: #/app?dialog=add-profile | avatar | choose-profiles | approvals | discovery | buyer-focus | pricing | nudge */
(function () {
  loadCss('auth-flow.css');
  const esc = s => D.esc(s);
  const KEY = 'af-state-v1';
  const fresh = () => ({ active: false, first: 'Amira', last: 'Mansour', email: 'amira@northstar.studio', phone: '+971 50 123 4567', oauth: false, verified: true, plan: 'Growth', trial: false, survey: true, profile: true, engine: false, basic: false, trialHidden: false, icpSkipped: false, icpSeen: false, approvalsSeen: true, approvals: [0, 1, 2], w: null });
  let S = fresh();
  try { const raw = sessionStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) { /* demo state only */ }
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* demo state only */ } };
  const qs = () => new URLSearchParams(location.hash.split('?')[1] || '');
  const go = r => { location.hash = r; };
  const root = () => document.getElementById('root');
  const tick = (on = true) => '<span class="dz-tick' + (on ? ' on' : '') + '" aria-hidden="true">✓</span>';
  const btn = (label, kind, attrs) => '<button type="button" class="af-btn' + (kind ? ' ' + kind : '') + '" ' + (attrs || '') + '>' + label + '</button>';
  const field = (label, input, hint) => '<label class="af-field"><span>' + label + '</span>' + input + (hint ? '<small>' + hint + '</small>' : '') + '</label>';
  const inp = attrs => '<input ' + attrs + '>';
  const sel = (name, opts, val, req = true) => '<select name="' + name + '"' + (req ? ' required' : '') + '><option value="" disabled' + (val ? '' : ' selected') + '>Select one</option>' + opts.map(o => '<option' + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
  const trialEnd = () => { const d = new Date(); d.setDate(d.getDate() + 14); return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); };

  const G_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>';
  const L_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.07 2.07 0 0 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>';
  const EYE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.8 8.4 2 12 2 12s4 7 10 7c1.7 0 3.2-.5 4.5-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

  /* ---------- page frame: the landing's sky and the white card the founder liked ---------- */
  const frame = (inner, opts = {}) => '<main id="main" tabindex="-1" class="v-site v-page v-auth af-page' + (opts.cls ? ' ' + opts.cls : '') + '"><header class="v-auth-top af-top">' + logo('/') + (opts.right || '') + '</header>' +
    '<div class="af-stage' + (opts.aside ? ' af-split' : '') + '"><div class="af-col">' + inner + '</div>' + (opts.aside || '') + '</div>' +
    (opts.foot === false ? '' : '<footer class="af-foot"><span>© Prezlo</span><nav aria-label="Support and legal"><a href="#/docs">Help</a><a href="#/brand">Privacy</a><a href="#/brand">Terms</a></nav></footer>') + '</main>';
  const card = (inner, cls = '', attrs = '') => '<section class="v-auth-card af-card ' + cls + '" ' + attrs + '>' + inner + '</section>';

  /* ---------- /auth : login, register, forgot (pages/auth-page.tsx) ---------- */
  const OAUTH_ERR = { linkedin_failed: 'LinkedIn sign-in could not be completed. Please try again, or sign in with Google or your email.', linkedin_email_missing: 'LinkedIn did not share your email address. Please sign in with Google or your Prezlo email instead. If you do not have a password, use Forgot password.', google_failed: 'Google sign-in could not be completed. Please try again, or sign in with your email.', session: 'Your sign-in session could not be saved. Please try again. If this continues, contact Prezlo support.' };
  function oauthButtons(mode) {
    const off = qs().get('oauth_off') === '1';
    const b = (svg, name, id) => off ? '<button type="button" class="af-oauth" disabled title="' + name + ' sign-in is not configured">' + svg + name + '</button>' : '<button type="button" class="af-oauth" data-af-oauth="' + id + '" data-mode="' + mode + '">' + svg + name + '</button>';
    return '<div class="af-oauth-row">' + b(G_SVG, 'Google', 'google') + b(L_SVG, 'LinkedIn', 'linkedin') + '</div><div class="v-auth-or af-or"><span>or with email</span></div>';
  }
  function authCard(mode, sent) {
    const q = qs();
    if (mode === 'forgot' && sent) return '<div class="af-center"><span class="af-done" aria-hidden="true">✓</span><h1>Check your email</h1><p class="af-lead">If an account exists with that address, we\'ve sent a password reset link. It expires in 1 hour.</p>' +
      '<button type="button" class="af-text" data-af-mode="login">Back to sign in</button><p class="af-proto">Prototype: <a href="#/reset-password">open the reset link</a></p></div>';
    const title = mode === 'login' ? 'Welcome back' : mode === 'register' ? 'Create your account' : 'Reset your password';
    const desc = mode === 'login' ? 'Sign in to your Prezlo workspace.' : mode === 'register' ? 'Start building your visibility with Prezlo.' : 'Enter your email and we\'ll send you a reset link.';
    let banners = '';
    const claim = q.get('claim');
    if (claim) banners += '<p class="af-banner">' + tick() + '<span>Sign in or create an account to claim <strong>' + esc(claim) + '</strong> and take control of how AI tools find and recommend you.</span></p>';
    if (mode === 'register' && q.get('audit')) banners += '<p class="af-banner">' + tick() + '<span>Your profile audit is ready, sign up and your profile will be pre-filled automatically.</span></p>';
    if (mode === 'register' && q.get('ref')) banners += '<p class="af-banner ok">' + tick() + '<span>You were referred by a friend, you\'re both in good hands.</span></p>';
    if (q.get('oauth')) banners += '<p class="af-banner err" role="alert">' + esc(OAUTH_ERR[q.get('oauth')] || 'Sign-in could not be completed. Please try again or use another sign-in method.') + '</p>';
    const reg = mode === 'register';
    const pw = mode === 'forgot' ? '' : '<div class="af-field"><span class="af-lab-row"><label for="af-pw">Password</label>' + (mode === 'login' ? '<button type="button" class="af-text quiet" data-af-mode="forgot">Forgot password?</button>' : '') + '</span>' +
      '<span class="af-pw"><input id="af-pw" name="password" type="password" required ' + (reg ? 'minlength="6" placeholder="At least 6 characters" autocomplete="new-password"' : 'placeholder="Your password" autocomplete="current-password"') + ' value="northstar-demo"><button type="button" class="af-eye" data-af-eye aria-pressed="false" aria-label="Show password">' + EYE + '</button></span></div>';
    const form = '<form class="af-form" data-af-form="' + mode + '" novalidate>' + (mode !== 'forgot' ? oauthButtons(mode) : '') +
      (reg ? '<div class="af-two">' + field('First name', inp('name="first" placeholder="John" autocomplete="given-name" value="' + esc(S.first) + '"')) + field('Last name', inp('name="last" placeholder="Doe" autocomplete="family-name" value="' + esc(S.last) + '"')) + '</div>' : '') +
      field('Email', inp('name="email" type="email" required placeholder="you@example.com" autocomplete="email" value="' + esc(S.email) + '"')) +
      (reg ? field('Phone number', inp('name="phone" type="tel" required placeholder="+1 555 123 4567" autocomplete="tel" value="' + esc(S.phone) + '"')) : '') +
      pw + '<p class="af-error" role="alert" hidden></p><button type="submit" class="af-btn primary block">' + (mode === 'login' ? 'Sign in' : reg ? 'Create account' : 'Send reset link') + '</button></form>';
    const sw = mode === 'login' ? 'Don\'t have an account? <button type="button" class="af-text" data-af-mode="register">Sign up</button>' : reg ? 'Already have an account? <button type="button" class="af-text" data-af-mode="login">Sign in</button>' : 'Remember your password? <button type="button" class="af-text" data-af-mode="login">Sign in</button>';
    return '<h1 id="af-auth-title">' + title + '</h1><p class="af-lead">' + desc + '</p>' + banners + form + '<p class="af-switch">' + sw + '</p>';
  }
  function reviewsPanel() {
    const list = (typeof landingReviews !== 'undefined' ? landingReviews : []).filter(r => r.avatar).slice(0, 4);
    if (!list.length) return '';
    const one = (r, i) => '<figure class="af-review" data-af-review="' + i + '"' + (i ? ' hidden' : '') + '><img src="' + r.avatar + '" alt="' + esc(r.name) + '" width="56" height="56"><blockquote>“' + esc(r.quote) + '”</blockquote><figcaption><strong>' + esc(r.name) + '</strong><span>' + esc(r.role) + '</span></figcaption></figure>';
    return '<aside class="af-reviews" aria-label="Customer reviews"><div aria-live="polite" aria-atomic="true">' + list.map(one).join('') + '</div><div class="af-dots" role="group" aria-label="Choose customer review">' + list.map((r, i) => '<button type="button" data-af-dot="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="Read review from ' + esc(r.name) + '"><span></span></button>').join('') + '</div></aside>';
  }
  function authPage(mode) {
    const m = qs().get('mode');
    if (m === 'login' || m === 'register' || m === 'forgot') mode = m;
    return frame(card(authCard(mode || 'login'), 'af-auth-card', 'aria-labelledby="af-auth-title"'), { cls: 'af-auth-page' }); // centred form only; reviews panel removed 2026-11-28
  }
  const swapCard = (mode, sent) => {
    const c = document.querySelector('.af-auth-card'); if (!c) return;
    if (!sent) { const p = qs(); p.set('mode', mode); const h = '#/auth?' + p.toString(); if (location.hash !== h) { location.replace(h); return; } }
    c.innerHTML = authCard(mode, sent);
    const f = c.querySelector('input, .af-text'); f && f.focus({ preventScroll: true });
  };

  /* ---------- /reset-password (pages/reset-password.tsx) ---------- */
  function resetPage() {
    return frame(card('<h1>Set new password</h1><p class="af-lead">Choose a new password for your account.</p><form class="af-form" data-af-form="reset" novalidate>' +
      field('New password', '<span class="af-pw"><input name="pw" type="password" required minlength="6" placeholder="At least 6 characters" autocomplete="new-password"><button type="button" class="af-eye" data-af-eye aria-pressed="false" aria-label="Show password">' + EYE + '</button></span>') +
      field('Confirm password', '<input name="pw2" type="password" required placeholder="Repeat your password" autocomplete="new-password">') +
      '<p class="af-error" role="alert" hidden></p><button type="submit" class="af-btn primary block">Update password</button></form>'));
  }

  /* ---------- account gate: verify email (components/account-gate.tsx) ---------- */
  function verifyPage() {
    return frame(card('<div class="af-center"><h1>Check your email</h1><p class="af-lead">We sent a verification link to <strong>' + esc(S.email) + '</strong>. Click it to unlock your dashboard.</p>' +
      btn('Resend verification email', '', 'data-af="resend"') +
      '<p class="af-proto">Prototype: <button type="button" class="af-text" data-af="verified">open the link from the email</button> or <button type="button" class="af-text" data-af="skip-verify">continue without verifying</button></p></div>'), { foot: false });
  }

  /* ---------- plan cards: account gate picker and pricing modal (shared/plan-cards.ts) ---------- */
  const PLAN = {
    Pro: { price: 89, desc: 'Everything you need to find what is holding you back and fix it yourself. Prezlo audits and drafts; you approve and publish.', feats: ['Audit your website and social profiles, with a step-by-step fix list (AI Playbook)', 'Fix your website: SEO audits and ready-to-apply fixes', 'Generate high quality authority articles, drafted for you to approve and publish', 'Build quality trust signals with a verified public profile AI can read', 'Monitor your competitors and see who AI recommends instead', 'Create backlink plans: find where to be listed and what to send', 'Ask any AI engine your own questions; pay only for answers that complete', '1 profile (+$20/mo per extra), 1,000 monthly credits (300 in the trial)'] },
    Growth: { price: 149, desc: 'Everything in Pro, done for you. Prezlo works on its own: it finds the issues, fixes them, publishes and tells you what it did.', feats: ['Everything in Pro, plus Prezlo does the work for you, automatically', 'Always-on agent: diagnoses issues and works through the fixes for you every week', 'SEO fix autopilot: website issues diagnosed and fixed for you (WordPress, Shopify, Wix)', 'Up to 4 articles a week, written and published to every platform you connect', 'Up to 3 LinkedIn posts a week, drafted and posted from your account', 'Twice-weekly keyword scans: 12 keywords, 3 locations, run automatically', 'Competitor movement alerts and a weekly "what Prezlo did for you" report', '2,000 monthly credits (500 in the trial), priority support, +$60/mo per extra profile'] }
  };
  const INTEGRATIONS = ['ChatGPT', 'Google', 'Perplexity', 'Microsoft Copilot', 'Bing', 'Gemini', 'Claude'];
  function planCards(label, ctx) {
    const integ = '<div class="af-integ"><p>Integrations included</p><div>' + INTEGRATIONS.map(n => typeof P !== 'undefined' ? P.plat('', n) : '<span>' + n + '</span>').join('') + '</div><p class="af-integ-note"><span>No extra add-ons</span></p></div>';
    return '<div class="af-plans">' + ['Pro', 'Growth'].map(name => {
      const p = PLAN[name], rec = name === 'Growth';
      return '<article class="af-plan' + (rec ? ' rec' : '') + '">' + (rec ? '<span class="af-rec">Recommended</span>' : '') + '<h3>' + name + '</h3><p class="af-price">$' + p.price + '<span>/mo</span></p><p class="af-plan-desc">' + p.desc + '</p>' +
        '<ul class="af-feats">' + p.feats.map(f => '<li>' + tick() + '<span>' + esc(f) + '</span></li>').join('') + '</ul>' + integ +
        btn(label, rec ? 'primary block' : 'block', 'data-af-plan="' + name + '" data-ctx="' + ctx + '"') + '</article>';
    }).join('') + '</div>';
  }
  const discount = () => '<div class="af-discount" data-af-discount><button type="button" class="af-text quiet" data-af="code-open">Have a discount code?</button></div>';
  function discountOpen(box) {
    box.innerHTML = '<div class="af-code-row"><input placeholder="Discount code" aria-label="Discount code" value="NORTHSTAR20"><button type="button" class="af-btn" data-af="code-apply">Apply</button></div>';
    box.querySelector('input').focus();
  }
  function discountApply(box) {
    const code = box.querySelector('input').value.trim().toUpperCase();
    if (!code) return;
    box.dataset.code = code;
    box.innerHTML = '<p class="af-code-ok">' + tick() + '<span>Commitment offer available: 20% off.</span><button type="button" class="af-text quiet" data-af="code-remove">Remove code</button></p>';
  }
  /* hooks/use-commitment-checkout.tsx + shared/plan-commitment.ts */
  function commitment(name, code, done) {
    const m = PLAN[name].price * 0.8, months = 12, money = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const summary = months + '-month commitment, billed ' + money(m) + ' monthly. Total minimum plan payments ' + money(m * months) + ', excluding tax and optional add-ons. The term starts with the first monthly payment under this offer. You can cancel during an existing free trial before the first payment. After paid billing begins, cancellation takes effect at the end of the commitment. After the term, your plan continues monthly at the same discounted price until you cancel.';
    D.open({ title: 'Review your commitment offer', desc: summary, size: 'md',
      body: '<p class="dz-muted">This applies to the ' + esc(code) + ' offer. Your payment method will be saved for automatic monthly payments.</p><label class="af-check"><input type="checkbox" data-af="commit-ok"><span>I accept the commitment terms and authorize the monthly payments shown above.</span></label>',
      actions: D.btn('Go back', '', 'data-af-commit="back"') + D.btn('Accept and continue', 'primary', 'data-af-commit="accept" disabled'),
      onOpen(el) {
        el.querySelector('[data-af="commit-ok"]').addEventListener('change', e => { el.querySelector('[data-af-commit="accept"]').disabled = !e.target.checked; });
        el.querySelector('[data-af-commit="back"]').addEventListener('click', () => { D.close(); D.toast('Commitment offer declined. Remove the code to continue with a standard plan.'); });
        el.querySelector('[data-af-commit="accept"]').addEventListener('click', () => { D.close(); done(); });
      } });
  }

  /* ---------- account gate: mandatory plan picker ---------- */
  function planPage() {
    const phone = S.oauth && !S.phone ? '<div class="af-card af-phone">' + field('Phone number', inp('type="tel" data-af-phone placeholder="+1 555 123 4567"'), 'We need this to reach you about your account.') + '</div>' : '';
    return frame('<div class="af-wide"><div class="af-head"><h1>Choose your plan</h1><p class="af-lead">Your 14-day free trial started the day you signed up and has 14 days left. Pick Pro or Growth to use it with no card. Add a card before the trial ends to keep your account.</p></div>' +
      phone + discount() + planCards('Start free trial', 'gate') + '</div>', { cls: 'af-wide-page', foot: false });
  }
  function choosePlan(b) {
    const name = b.dataset.afPlan, ctx = b.dataset.ctx;
    const scope = b.closest('.dz, .af-page') || document;
    const ph = scope.querySelector('[data-af-phone]');
    if (ph && ph.value.trim().length < 5) { D.toast('Phone number required. Please enter a valid phone number before continuing to checkout'); ph.focus(); return; }
    if (ph) S.phone = ph.value.trim();
    const box = scope.querySelector('[data-af-discount]');
    const finish = () => {
      S.plan = name; S.trial = true; S.basic = false; save();
      if (ctx === 'gate') go('/survey');
      else { D.closeAll(); D.toast(name + ' plan chosen'); if (route() === '/app') render(); }
    };
    if (box && box.dataset.code) commitment(name, box.dataset.code, finish); else finish();
  }
  /* components/signup-pricing-modal.tsx: "Choose your plan" after sign-up, "Get more out of Prezlo" as the free-tier nudge */
  function pricingModal(reason) {
    D.open({ title: reason === 'signup' ? 'Choose your plan' : 'Get more out of Prezlo', size: 'xl',
      desc: reason === 'signup' ? 'Your 14-day free trial starts today, the day you sign up. Pick Pro or Growth and use it with no card. Add one before the trial ends to keep your account. You can change plan later from Billing.' : 'You don\'t have an active plan. Choose Pro or Growth to keep scanning, publishing and tracking your visibility.',
      body: discount() + planCards('Choose plan', 'modal').replace('data-af-plan="' + (S.basic ? '' : S.plan || '') + '"', 'disabled data-af-current'),
      actions: D.closeBtn('Maybe later') + '<a class="dz-btn" href="#/app/billing" data-dz-close>See full plan details →</a>',
      onOpen(el) { el.querySelectorAll('[data-af-current]').forEach(x => { x.textContent = 'Current plan'; }); } });
  }

  /* ---------- account gate: onboarding survey ---------- */
  const SURVEY = ['Person', 'Company', 'Intent'];
  const O = {
    fn: ['Sales', 'Marketing', 'Management / Executive', 'Operations', 'Product', 'Engineering', 'Customer Success', 'Other'],
    ind: ['Marketing & Advertising', 'Real Estate', 'Consulting', 'E-commerce & Retail', 'Healthcare', 'Legal', 'Technology/SaaS', 'Finance', 'Other'],
    size: ['Just me', '2-10', '11-50', '51-200', '201-1000', '1000+'], mk: ['Local', 'National', 'Regional (multi-country)', 'Global'],
    rev: ['Prefer not to say', 'Pre-revenue', 'Under $100K', '$100K-$1M', '$1M-$10M', '$10M+'],
    why: ['Grow my personal brand', 'Grow my business/company', 'Manage clients\' visibility', 'Not sure yet, exploring'],
    goal: ['Rank higher in AI answers (ChatGPT, Perplexity, etc.)', 'Get more AI-referred traffic or leads', 'Build authority and credibility', 'Outrank competitors in AI mentions', 'Not sure yet'],
    exp: ['Completely new to this', 'I\'ve heard of it, still learning', 'I understand it well'], heard: ['Referral from a friend', 'Social media', 'Search engine', 'AI tool (ChatGPT, etc.)', 'Other']
  };
  let surveyStep = 0;
  function surveyPage() {
    const s = surveyStep, steps = '<ol class="af-steps" aria-label="Survey steps">' + SURVEY.map((l, i) => '<li class="' + (i < s ? 'af-d' : i === s ? 'af-on' : '') + '"' + (i === s ? ' aria-current="step"' : '') + '><i></i><span>' + l + '</span></li>').join('') + '</ol>';
    const f = [
      field('Designation / job title', inp('required placeholder="e.g. Marketing Director" value="Founder and Brand Strategist"')) + field('Function', sel('fn', O.fn, 'Management / Executive')) + field('Where are you based?', inp('required placeholder="City, country" value="Dubai, UAE"')),
      field('Company name', inp('required placeholder="Your company" value="Northstar Studio"')) + field('Website / domain', inp('required placeholder="yourcompany.com" value="northstar.studio"')) + field('Industry', sel('ind', O.ind, 'Marketing & Advertising')) + '<div class="af-two">' + field('Company size', sel('size', O.size, '2-10')) + field('Markets served', sel('mk', O.mk, 'Regional (multi-country)')) + '</div>' + field('Annual revenue (optional)', sel('rev', O.rev, '', false)),
      field('Why did you join Prezlo?', sel('why', O.why, 'Grow my business/company')) + field('Main AI visibility goal', sel('goal', O.goal, 'Get more AI-referred traffic or leads')) + field('How familiar are you with AI visibility?', sel('exp', O.exp, 'I\'ve heard of it, still learning')) + field('Any other SEO or AI-visibility platforms you\'ve used? (optional)', inp('placeholder="None, or name the platform(s)"')) + field('How did you hear about us?', sel('heard', O.heard, 'Search engine'))
    ][s];
    return frame(card('<h1>A few quick questions</h1><p class="af-lead">This helps us tailor Prezlo to you, takes about a minute.</p>' + steps +
      '<form class="af-form" data-af-form="survey">' + f + '<div class="af-actions">' + (s > 0 ? btn('Back', '', 'data-af="survey-back"') : '<span></span>') + '<button type="submit" class="af-btn primary">' + (s === 2 ? 'Continue to my dashboard' : 'Next') + '</button></div></form>', 'af-survey-card'), { foot: false });
  }

  /* ---------- /onboard : the 8-step wizard (pages/onboard-ai.tsx) ---------- */
  const STEP_LABELS = ['Your links', 'Confirm details', 'Brand guidance', 'First findings', 'Confirm positioning', 'Customer searches', 'Details', 'Ready'];
  const KW = [['brand strategy studio Dubai', 'High', 'Medium', true, ['brand strategy agency dubai', 'brand strategist near me', 'branding studio uae']], ['rebranding agency UAE', 'Medium', 'Medium', true, ['rebranding company dubai', 'rebrand cost uae', 'rebranding services for startups']], ['brand workshop for founders', 'Low', 'Low', true, ['brand workshop dubai', 'brand strategy workshop', 'brand sprint for startups']], ['naming agency Dubai', 'Medium', 'Low', true, ['company naming service', 'brand name agency uae', 'business name consultant']], ['brand positioning consultant', 'Medium', 'High', true, ['positioning strategy consultant', 'brand positioning expert dubai', 'brand positioning services']], ['startup branding Dubai', 'Medium', 'Medium', false, []], ['brand identity studio', 'High', 'High', false, []], ['brand audit services', 'Low', 'Low', false, []]];
  const newW = () => ({ step: 0, links: '', found: false, read: 0, match: true, claim: false, type: 'business', kind: 'none', name: 'Northstar Studio', headline: 'Brand strategy studio for growing businesses in Dubai', industry: 'Brand strategy', location: 'Dubai, UAE', rules: '', icpDone: false, kw: KW.map(k => ({ name: k[0], vol: k[1], comp: k[2], on: k[3], ppl: k[4] })), contact: null, cEmail: 'amira@northstar.studio', cPhone: '', avail: null, journey: 2, assess: 'partial' });
  const W = () => S.w || (S.w = newW());
  const busy = (label, detail) => '<div class="af-activity" role="status"><span class="af-spin" aria-hidden="true"></span><div><strong>' + label + '</strong><small>' + detail + '</small></div></div>';

  function stepLinks(w) {
    return '<h1>Start with your website</h1><p class="af-lead">Add a website or public profile. Review the details Prezlo finds before continuing. This reads public information; it does not grant website edit access. After setup, you can choose audits, site changes or article publishing.</p>' +
      '<form data-af-form="links" class="af-form"><label class="af-field"><span>Website or profile links</span><span class="af-link-input"><input id="onboard-links" placeholder="https://yourwebsite.com" value="' + esc(w.links || 'https://northstar.studio, linkedin.com/company/northstar-studio') + '"><button type="submit" class="af-btn primary" aria-label="Find profile details">Find</button></span></label></form>' +
      '<p class="af-quiet">Or <button type="button" class="af-text" data-af="manual">enter your details manually</button></p><div data-af-busy></div>';
  }
  function stepBasics(w) {
    const links = (w.links || '').split(/[\s,]+/).filter(Boolean);
    const found = w.found ? '<p class="af-banner ok">' + tick() + '<span>Found real content from ' + w.read + ' of ' + links.length + ' link' + (links.length !== 1 ? 's' : '') + ' and filled in what we could. Anything look off? Fix it below.</span></p>' : '<p class="af-banner">' + (links.length ? 'We couldn\'t read enough from those links. Enter your details below.' : 'Enter your details. You can add links later.') + '</p>';
    const match = w.found && w.match ? '<div class="af-soft"><div class="af-soft-head"><p>Found a profile already using this link, is one yours?</p><button type="button" class="af-text quiet" data-af="not-mine">Not mine</button></div><div class="af-row"><div><strong>Northstar Studio</strong><small>Brand strategy · Dubai, UAE</small></div>' + (w.claim ? '<span class="af-sent">' + tick() + 'Claim sent</span>' : btn('That\'s me', 'sm', 'data-af="claim"')) + '</div></div>' : '';
    const biz = w.type === 'business';
    const aliases = [w.name, 'Northstar', 'Northstar Studio Dubai'].filter((v, i, a) => v && a.indexOf(v) === i);
    return found + match + '<h2>Confirm the basics</h2><div class="af-form">' +
      '<div class="af-field"><span>You\'re setting this up as</span><div class="af-seg" role="radiogroup" aria-label="You\'re setting this up as">' + [['person', 'A person / expert'], ['business', 'A business / brand']].map(o => '<button type="button" role="radio" aria-checked="' + (w.type === o[0]) + '" data-af-type="' + o[0] + '">' + o[1] + '</button>').join('') + '</div></div>' +
      (biz ? field('What kind of business', '<select data-af-w="kind">' + [['none', 'Company / brand'], ['tool', 'Software / tool'], ['local_agency', 'Agency, local / in-person clients'], ['online_agency', 'Agency, remote / online clients']].map(o => '<option value="' + o[0] + '"' + (w.kind === o[0] ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>') : '') +
      field(biz ? 'Business name' : 'Full name', inp('data-af-w="name" value="' + esc(w.name) + '"')) +
      (w.found ? '<div class="af-soft"><p class="af-soft-title">How AI will recognise you</p><p class="af-meta">Reports look for you under these names, so spelling and punctuation do not matter. If an answer names something close but not certain, we ask the AI platform for the website to confirm it is you.</p><div class="af-chips">' + aliases.map(a => '<span>' + esc(a) + '</span>').join('') + '</div><p class="af-meta">Website: northstar.studio · LinkedIn found</p></div>' : '') +
      field('Headline', inp('data-af-w="headline" placeholder="What you do, in one line" value="' + esc(w.headline) + '"')) +
      '<div class="af-two">' + field('Industry', inp('data-af-w="industry" value="' + esc(w.industry) + '"'), 'Correct this if needed. Your category guides your AI checks and competitor comparisons.') + field('Location', inp('data-af-w="location" placeholder="City, country" value="' + esc(w.location) + '"')) + '</div></div>' +
      '<div class="af-actions end">' + btn('Looks right', 'primary', 'data-af-next="2"' + (w.name.trim() ? '' : ' disabled')) + '</div>';
  }
  function stepBrand(w) {
    return '<h1>How should we describe you?</h1><p class="af-lead">Add any naming rules, specialities or claims to avoid. You can update these later in Brand guidelines.</p>' +
      '<textarea class="af-area" rows="6" data-af-w="rules" aria-label="Brand guidance" placeholder="e.g. &quot;We are a market research company, NOT a coding tool.&#10;Always say we specialize in qualitative interview analysis.&#10;Never compare us to survey software.&quot;">' + esc(w.rules) + '</textarea>' +
      '<div class="af-actions end">' + btn('Skip for now', 'quiet', 'data-af="scan"') + btn('Continue', 'primary', 'data-af="scan"') + '</div><div data-af-busy></div>';
  }
  function stepDiagnosis() {
    const lb = [['Lumen Brand Co.', 9], ['Saffron & Stone', 7], ['Atlas Identity', 6], ['Northstar Studio (you)', 2], ['Kite Creative', 2]];
    const fixes = [['Critical', 'Your website has no Organization schema, so AI engines cannot confirm your name, location and services from your own site.', 'Add Organization schema to the home page with your legal name, address in Dubai, services and social links.'], ['Warning', 'Your services page does not name the city you serve.', 'Add "Dubai, UAE" to the services page title and first paragraph.'], ['Tip', 'Only one public source describes your rebrand work.', 'Publish one case study with the client\'s permission and link it from your LinkedIn company page.']];
    return '<div class="af-diag-head"><div><span class="af-eyebrow">Your diagnosis</span><h2>Your starting point</h2></div><div class="af-score"><b>34</b><span>/100</span><small>Emerging</small></div></div>' +
      '<p class="af-body">AI names other Dubai studios for brand strategy questions more often than Northstar Studio. Your name is recognised, but your services are not yet tied to your location.</p>' +
      '<div class="af-soft"><p class="af-soft-title">Who AI recommends right now</p><ol class="af-board">' + lb.map(e => '<li><span>' + e[0] + '</span><small>' + e[1] + ' mentions</small></li>').join('') + '</ol></div>' +
      '<p class="af-soft-title">Suggested improvements</p><ul class="af-fixes">' + fixes.map(f => '<li><span class="af-sev ' + f[0].toLowerCase() + '">' + f[0] + '</span><div><p>' + f[1] + '</p><details><summary>How to improve</summary><p>' + f[2] + '</p></details></div></li>').join('') + '</ul>' +
      '<div class="af-actions end">' + btn('Continue', 'primary', 'data-af-next="4"') + '</div>';
  }
  /* components/icp-setup.tsx + icp-audience-groups.tsx */
  function icpForm(embedded) {
    const svc = ['Brand strategy', 'Rebrands', 'Brand workshops', 'Naming'];
    return '<form class="af-form af-icp" data-af-form="icp" data-embedded="' + (embedded ? 1 : '') + '">' +
      (embedded ? '' : '<header class="af-sub-head"><h2>Buyer focus</h2><p>Choose your services and ideal customers. These settings stay private.</p></header>') +
      '<div class="af-field"><span>Your top services · up to 5</span><div class="af-chips pick">' + svc.map(s => '<button type="button" aria-pressed="true" data-af-chip>' + s + '</button>').join('') + '</div><input placeholder="Add a service, e.g. AI SEO" aria-label="Add a service"></div>' +
      field('Primary ideal customer', inp('required minlength="3" placeholder="e.g. Founders expanding their business into the UAE" value="Founders of growing service businesses in the UAE"')) +
      '<div class="af-three">' + field('Age from · optional', inp('type="number" min="13" max="100" placeholder="e.g. 25"')) + field('Age to · optional', inp('type="number" min="13" max="100" placeholder="e.g. 40"')) + field('Gender · optional', '<select><option>Any</option><option>Women</option><option>Men</option></select>') + '</div>' +
      '<details class="af-fold"><summary>Different customers for different services? <span>Optional</span></summary><p class="af-meta">If you sell to more than one kind of customer, for example founders and creators, describe each one here and choose the services each buys. Questions for a service are then written for the group that buys it, and never mix the groups. A service that no group buys is asked about for your main customer above.</p>' + btn('Add a customer group', 'sm', 'data-af-toast="Customer group added"') + '</details>' +
      '<div class="af-two">' + field('Client industries', inp('placeholder="Search or add an industry" value="Professional services, Hospitality"')) + field('Where your buyers are', inp('placeholder="Search a country, city or region" value="Dubai, Abu Dhabi"'), 'Choose or type a location. Buyer location is separate from your headquarters.') + '</div>' +
      '<details class="af-fold"><summary>More audience details <span>Optional</span></summary><div class="af-form">' + field('Secondary audiences · up to 3', inp('placeholder="e.g. Agencies setting up a regional office"')) + '<div class="af-two">' + field('Decision-maker roles', inp('placeholder="e.g. Founder, Marketing director"')) + field('Where you deliver the service', inp('placeholder="e.g. UAE, India"'), 'A buyer in Dubai needing legal work in India must not be directed to the wrong jurisdiction.') + '</div>' + field('Priority buying needs', inp('placeholder="e.g. Set up a mainland company"')) + field('What should Prezlo avoid targeting?', '<textarea maxlength="500" placeholder="e.g. We do not offer visa-only services"></textarea>') + '<p class="af-meta">Targeting is not proof of experience. Prezlo still uses your brand identity, evidence, competitors and AI Playbook. Reports can show tested buyer questions that reflect this targeting, while the settings remain private. Saving starts a new comparison baseline; it does not run paid checks or guarantee recommendations.</p></div></details>' +
      '<details class="af-fold"><summary>Client company details <span>Optional</span></summary><p class="af-meta">Use these filters when you target business clients. Leave them unspecified when they don\'t matter.</p><div class="af-form">' + field('Client type', '<select><option>Not specified</option><option>Businesses</option><option>Individuals</option><option>Businesses and individuals</option></select>') + field('Client company sizes or stages', inp('placeholder="Choose a range or enter your own"')) + '<div class="af-two">' + field('Turnover currency', inp('placeholder="Search or enter a currency code"'), 'Choose a currency when you add a range, e.g. AED or USD.') + field('Target client annual turnover', inp('placeholder="Choose or type an annual range"'), 'Optional. Select up to three ranges in your chosen currency.') + '</div></div></details>' +
      (embedded ? '' : '<div class="af-actions"><small class="af-meta">Private to your workspace.</small><span class="af-gap">' + btn('Not now', 'quiet', 'data-af="icp-skip"') + '<button type="submit" class="af-btn primary">Save and continue</button></span></div>') + '</form>';
  }
  /* components/onboarding-positioning.tsx */
  function positioning(w) {
    const cats = [['Brand strategy studio', 3, 60], ['Design agency', 2, 40]];
    const obs = [['ChatGPT', 'Described you', 'Northstar Studio is a Dubai brand strategy studio that works with founders on positioning and naming.'], ['Perplexity', 'Described you', 'A branding and design agency in Dubai.'], ['Gemini', 'Did not know you', '']];
    const flowSteps = [['Observe', 'Brand strategy studio', 'Neutral AI answers'], ['Choose', 'Brand strategy', 'Your intended focus'], ['Confirm', 'Review your facts', 'Owner-approved guidance'], ['Track', 'Positioning dashboard', 'Compare later descriptions']];
    return '<section class="af-sub" aria-labelledby="af-pos-h"><header class="af-sub-head"><h2 id="af-pos-h">How AI understands you</h2><p>Review the picture AI has today, then choose what you want your business to be known for.</p></header>' +
      '<ol class="af-flow" aria-label="Onboarding positioning journey">' + flowSteps.map((s, i) => '<li class="' + (i === 0 ? 'af-on' : '') + '"><i></i><strong>' + s[0] + '</strong><span>' + s[1] + '</span><small>' + s[2] + '</small></li>').join('') + '</ol>' +
      '<p class="af-meta">Start with the saved descriptions below; unknown identity is not a negative score.</p>' +
      '<div class="af-soft" data-af-perception><p class="af-soft-title">What the sampled answers say</p><p class="af-meta">5 distinct usable descriptions · 6 of 7 checks returned an answer</p>' +
      '<ul class="af-cats">' + cats.map(c => '<li><div><strong>' + c[0] + '</strong><span>' + c[1] + ' of 5 · ' + c[2] + '%</span></div><i><b style="width:' + c[2] + '%"></b></i></li>').join('') + '</ul>' +
      '<p class="af-meta">Percentages describe this small sample, not AI confidence or market share. These are API responses, which may differ from the consumer apps.</p>' +
      obs.map(o => '<details class="af-obs"><summary>' + o[0] + '<span>' + o[1] + '</span></summary>' + (o[2] ? '<blockquote>' + o[2] + '</blockquote>' : '') + '<p class="af-meta">Question asked: What is Northstar Studio and what does it do?</p></details>').join('') +
      '<p class="af-meta">Baseline saved ' + new Date().toLocaleDateString('en-GB') + '. Choosing your positioning below will not change these observed answers.</p><div>' + btn('Retry perception check', 'sm', 'data-af="retry-perception"') + '</div></div>' +
      '<form class="af-form" data-af-form="positioning"><h3>Your chosen positioning</h3><p class="af-meta">It\'s fine to offer several services. Choose the main focus you want Prezlo to prioritize.</p>' +
      '<fieldset class="af-radios"><legend>Does the AI description match your business?</legend>' + [['accurate', 'That\'s accurate'], ['partial', 'Partly accurate'], ['wrong', 'That\'s wrong'], ['unknown', 'Not enough evidence']].map(r => '<label><input type="radio" name="assess" value="' + r[0] + '"' + (w.assess === r[0] ? ' checked' : '') + '>' + r[1] + '</label>').join('') + '</fieldset>' +
      field('What should you be known for?', inp('required minlength="3" maxlength="160" placeholder="e.g. AI visibility consulting" value="Brand strategy for growing businesses"')) +
      field('Supporting services <em>(comma separated, up to 8)</em>', inp('placeholder="e.g. AI search audits, entity SEO" value="Rebrands, Brand workshops, Naming"')) +
      '<div class="af-two">' + field('Who do you serve?', inp('maxlength="240" placeholder="e.g. Professional service firms" value="Founders of growing service businesses"')) + field('Where do you serve them?', inp('maxlength="160" placeholder="e.g. Dubai, UAE or global" value="Dubai, UAE"')) + '</div>' +
      (w.assess === 'wrong' || w.assess === 'partial' ? '<p class="af-meta">We\'ll use your chosen focus for the next search suggestions and content guidance. External AI descriptions may take time to change.</p>' : '') +
      '<div class="af-actions end"><button type="submit" class="af-btn primary">Confirm positioning and see searches</button></div></form></section>';
  }
  function stepSearches(w) {
    const n = w.kw.filter(k => k.on).length;
    return '<div class="af-diag-head"><h2>Customer searches to focus on</h2><span class="af-count"><strong>' + n + '</strong>/12 selected</span></div>' +
      '<p class="af-lead">Suggested from your confirmed positioning. Choose the searches that fit your offer. Your plan determines how many stay active.</p>' +
      '<ul class="af-kws">' + w.kw.map((k, i) => '<li><button type="button" data-af-kw="' + i + '" aria-pressed="' + k.on + '"><span class="dz-tick' + (k.on ? ' on' : '') + '" aria-hidden="true">✓</span><span><strong>' + esc(k.name) + '</strong>' + (k.vol !== 'Unknown' ? '<small>' + k.vol + ' volume · ' + k.comp + ' competition</small>' : '') + (k.on && k.ppl.length ? '<small class="af-ppl">People type: ' + k.ppl.join(' · ') + '</small>' : '') + '</span></button></li>').join('') + '</ul>' +
      '<form class="af-form" data-af-form="kw"><label class="af-field"><span>Add a customer search</span><span class="af-link-input"><input maxlength="160" placeholder="What would a customer search for?"><button type="submit" class="af-btn">Add</button></span></label></form>' +
      '<div class="af-actions"><button type="button" class="af-text" data-af-next="4">Edit positioning</button>' + btn('Continue', 'primary', 'data-af-next="6"') + '</div>';
  }
  function stepDetails(w) {
    return '<h2>A couple last details</h2><div class="af-field"><span>Show contact details on your profile?</span><div class="af-seg" role="radiogroup" aria-label="Show contact details on your profile?">' +
      [[true, 'Yes, show it'], [false, 'Not for now']].map(o => '<button type="button" role="radio" aria-checked="' + (w.contact === o[0]) + '" data-af-contact="' + o[0] + '">' + o[1] + '</button>').join('') + '</div>' +
      (w.contact === true ? '<div class="af-two">' + inp('data-af-w="cEmail" placeholder="Contact email" aria-label="Contact email" value="' + esc(w.cEmail) + '"') + inp('data-af-w="cPhone" placeholder="Phone (optional)" aria-label="Phone (optional)" value="' + esc(w.cPhone) + '"') + '</div>' : '') + '</div>' +
      '<div class="af-field"><span>Availability</span><div class="af-options">' + [['always', 'Always available', 'Show as open to new inquiries anytime'], ['schedule', 'Set hours later', 'You\'ll set specific hours from your dashboard'], ['off', 'By appointment only', 'Don\'t show availability status']].map(o => '<button type="button" aria-pressed="' + (w.avail === o[0]) + '" data-af-avail="' + o[0] + '"><strong>' + o[1] + '</strong><small>' + o[2] + '</small></button>').join('') + '</div></div>' +
      '<div class="af-actions end">' + btn('Continue', 'primary', 'data-af="details-save"' + (w.contact === null || w.avail === null ? ' disabled' : '')) + '</div>';
  }
  /* components/journey-progress.tsx + shared/journey.ts */
  const JOURNEY = [['Your links', 'Your website is added. Adding a link does not let Prezlo change it: connect it in Website SEO when you want fixes applied.'], ['Keywords', null], ['Website scan', 'Your pages have been read.', 'Reading your pages. This takes a few minutes.'], ['Issues found', '7 things to fix, most serious first.', 'Listing what is holding you back.'], ['This week\'s plan', 'Drafted from your findings. Change anything you like.', 'Choosing this week\'s content and backlinks.']];
  function journey(w) {
    const n = w.kw.filter(k => k.on).length, j = w.journey;
    const rows = JOURNEY.map((s, i) => {
      const st = i < 2 || i < j ? 'done' : i === j ? 'running' : 'waiting';
      const detail = i === 1 ? n + ' keyword' + (n === 1 ? '' : 's') + ' chosen.' : st === 'done' ? s[1] : s[2];
      return '<li data-state="' + st + '">' + (st === 'done' ? tick() : st === 'running' ? '<span class="af-spin sm" aria-hidden="true"></span>' : '<span class="dz-tick" aria-hidden="true"></span>') + '<div><strong>' + s[0] + '</strong> <span class="af-meta">· ' + (st === 'done' ? 'Done' : st === 'running' ? 'In progress' : 'Waiting') + '</span><small>' + detail + '</small></div></li>';
    }).join('');
    const complete = j >= JOURNEY.length;
    return '<section class="af-soft af-journey" aria-label="Setting up your plan"><p class="af-soft-title">' + (complete ? 'Your first findings are ready' : 'Prezlo is setting up your plan') + '</p><ol>' + rows + '</ol>' + (complete ? '<div>' + btn('See what to fix', 'sm', 'data-af="open-workspace"') + '</div>' : '') + '</section>';
  }
  function stepReady(w) {
    const n = w.kw.filter(k => k.on).length;
    const paying = !!S.plan;
    return '<div class="af-ready"><span class="af-done" aria-hidden="true">✓</span><h1>Your workspace is ready</h1><p class="af-lead">Score 34/100, ' + n + ' keyword' + (n !== 1 ? 's' : '') + ' selected.' + (paying ? '' : ' Continue with your proof, then review and publish.') + '</p></div>' + journey(w) +
      (paying ? '<div class="af-soft"><p>This profile is saved under your <strong>' + S.plan + '</strong> plan. Continue to verify a signal and connect your evidence.</p><div class="af-actions end">' + btn('Open my workspace', 'primary', 'data-af="open-workspace"') + '</div></div>'
        : '<div class="af-plans"><article class="af-plan"><h3>Pro</h3><p class="af-price">$89<span>/mo</span></p><p class="af-plan-desc">Your identity, backlinks, and AI citations watched and refreshed on a schedule, Prezlo finds and drafts the work, you approve what goes out.</p>' + btn('Get Pro', 'block', 'data-af="ready-plan" data-plan="Pro"') + '</article><article class="af-plan rec"><span class="af-rec">Recommended</span><h3>Growth</h3><p class="af-price">$149<span>/mo</span></p><p class="af-plan-desc">Hire Prezlo as your growth team, it acts on its own across the board and hands you a weekly report instead of a to-do list.</p>' + btn('Hire Prezlo', 'primary block', 'data-af="ready-plan" data-plan="Growth"') + '</article></div><p class="af-quiet center"><button type="button" class="af-text" data-af="no-upgrade">Continue without upgrading</button></p>');
  }
  function onboardPage() {
    const w = W(), s = Math.min(w.step, 7);
    const rail = '<aside class="af-rail"><h2>Understand your brand</h2><p>First, confirm your offer and buyer questions. Next, connect your proof.</p><ol>' + STEP_LABELS.map((l, i) => '<li class="' + (i < s ? 'af-d' : i === s ? 'af-on' : '') + '"' + (i === s ? ' aria-current="step"' : '') + '><span>' + (i < s ? '✓' : i + 1) + '</span><div><strong>' + l + '</strong>' + (i === s ? '<small>Current step</small>' : '') + '</div></li>').join('') + '</ol></aside>';
    const body = [stepLinks, stepBasics, stepBrand, stepDiagnosis, w2 => w2.icpDone ? positioning(w2) : icpForm(false), stepSearches, stepDetails, stepReady][s](w);
    // Journey line and step number live inside the white card, never on the sky (2026-11-28).
    const main = '<div class="af-wiz-main">' + card('<div class="af-wiz-top"><p class="af-stepno">Step ' + (s + 1) + ' of ' + STEP_LABELS.length + ' · ' + STEP_LABELS[s] + '</p><p class="af-journey-line"><strong>Understand</strong> → Prove → Improve → Publish → Learn</p></div>' + body, 'af-wiz-card') + '</div>';
    return frame('<div class="af-wiz">' + rail + main + '</div>', { cls: 'af-wide-page', foot: false, right: '<a class="af-text quiet af-back" href="#/app">Back to workspace</a>' });
  }
  const reWizard = () => { save(); if (route() !== '/onboard') return; root().innerHTML = onboardPage(); };
  const setStep = n => { W().step = n; reWizard(); scrollTo({ top: 0, behavior: 'instant' }); if (n === 7) runJourney(); };
  let journeyTimer = null;
  function runJourney() {
    if (journeyTimer || W().journey >= JOURNEY.length) return;
    journeyTimer = setInterval(() => {
      if (route() !== '/onboard' || !S.w || S.w.step !== 7) { clearInterval(journeyTimer); journeyTimer = null; return; }
      S.w.journey++; if (S.w.journey >= JOURNEY.length) { clearInterval(journeyTimer); journeyTimer = null; }
      save(); const j = document.querySelector('.af-journey'); if (j) j.outerHTML = journey(S.w);
    }, 1500);
  }
  function runBusy(label, detail, ms, then) {
    const box = document.querySelector('[data-af-busy]'); if (box) box.innerHTML = busy(label, detail);
    document.querySelectorAll('.af-wiz-card button, .af-wiz-card input, .af-wiz-card textarea').forEach(x => { x.disabled = true; });
    setTimeout(() => { if (route() === '/onboard') then(); }, ms);
  }

  /* ---------- Command Centre: empty state, banners, approvals, discoveries (pages/dashboard.tsx) ---------- */
  function banners(top) {
    let h = '';
    if (top) {
      if (!S.verified) h += '<div class="af-note"><div><strong>Verify your email</strong><p>Confirm ' + esc(S.email) + ' to unlock all features and keep your account secure.</p></div>' + btn('Resend email', 'sm', 'data-af="banner-resend"') + '</div>';
      if (S.plan && S.trial && !S.trialHidden) h += '<div class="af-note"><div><strong>Free trial · 14 days left</strong><p>You have Pro-tier scanning and credits during your trial. Upgrade anytime to keep the perks.</p></div><span class="af-gap">' + btn('View plans', 'sm', 'data-af="trial-plans"') + '<button type="button" class="af-x" data-af="trial-hide" aria-label="Dismiss">&times;</button></span></div>';
    } else {
      if (S.engine) h += '<div class="af-note"><span class="af-pulse" aria-hidden="true"></span><div><strong>Engine starting up</strong><p>First results within ' + (S.plan === 'Pro' ? '3 days' : '24h') + ', visibility optimisation is running across AI platforms.</p></div></div>';
      if (S.basic) h += '<div class="af-note"><div><strong>Unlock full AI visibility</strong><p>Some profiles are on Basic. Upgrade to activate scanning, publishing, and AI detection.</p></div><button type="button" class="af-text" data-af="unlock">See plans →</button></div>';
    }
    return h ? '<div class="af-notes' + (top ? '' : ' bottom') + '">' + h + '</div>' : '';
  }
  function emptyDashboard() {
    return appShell('<div class="k-page p-page"><header class="p-head"><div><span class="k-eyebrow">Workspace</span><div class="p-title"><h1>Command Centre</h1></div></div></header>' + banners(true) +
      '<section class="k-card af-empty"><h2>Start building your AI presence</h2><p>Create a profile so Prezlo can review your public presence and help you choose your first improvement.</p><p class="af-meta">Start with a website or public profile link. Review the details before continuing.</p>' + btn('Create My Profile', 'primary', 'data-af="create-profile"') + '</section>' +
      '<p class="af-meta af-empty-foot">Your scores and recommendations will appear here as results become available. You can explore the evidence and choose what to work on next.</p></div>');
  }
  const APPROVALS = [
    { kind: 'Found online', title: 'Northstar Studio listed in a Dubai branding agency roundup', detail: 'A roundup of brand strategy studios in Dubai names Northstar Studio for rebrands.', source: 'gulfbusiness.com', yes: 'Yes, this is about me', no: 'Not me, remove' },
    { kind: 'About your business', title: 'Northstar Studio runs brand workshops for founding teams', detail: 'Read from your services page.', source: 'northstar.studio', yes: 'Approve', no: 'Reject' },
    { kind: 'A question from Prezlo', title: 'Do you have a client who would share a short review of a rebrand?', detail: '', source: '', yes: 'I will add it', no: 'Not now' }
  ];
  function approvalsBody() {
    if (!S.approvals.length) return '<p class="dz-muted">Nothing is waiting for your approval.</p>';
    return '<ul class="af-approvals">' + S.approvals.map(i => { const a = APPROVALS[i]; return '<li><span class="af-eyebrow">' + a.kind + '</span><p><strong>' + esc(a.title) + '</strong></p>' + (a.detail ? '<p class="dz-muted">' + esc(a.detail) + '</p>' : '') + (a.source ? '<button type="button" class="af-text quiet" data-af-toast="Opens the source in a new tab">See where it came from: ' + a.source + '</button>' : '') +
      '<div class="af-gap">' + D.btn(a.yes, '', 'data-af-approve="' + i + '" data-d="approve"') + D.btn(a.no, 'quiet', 'data-af-approve="' + i + '" data-d="reject"') + '</div></li>'; }).join('') + '</ul>';
  }
  function approvalsDialog() {
    D.open({ title: 'Waiting for your approval', size: 'md', desc: 'Prezlo found these about you. Look at where each came from, then approve it or remove it. Nothing is used in your content until you approve it.', body: approvalsBody() });
  }
  const approvalsBtn = () => S.approvals.length ? '<button type="button" class="af-approve-btn" data-af="approvals"><span>' + S.approvals.length + '</span> waiting for your approval</button>' : '<span></span>';
  function discoveryDialog(title, type) {
    const pod = /podcast/i.test(type || '');
    D.open({ title: title || 'Review discovery', size: 'md', desc: 'Review the evidence before adding this discovery to your profile.',
      body: '<p>' + (pod ? 'Amira Mansour talks about naming for UAE startups and how Northstar Studio runs naming sprints.' : 'Northstar Studio is listed among Dubai studios that help growing businesses with brand strategy and rebrands.') + '</p><dl class="dz-kv"><dt>Type</dt><dd>' + esc(type || 'Article') + '</dd><dt>Source</dt><dd>' + (pod ? 'brandcast.fm' : 'gulfbusiness.com') + '</dd><dt>Identity</dt><dd>Traced across sources</dd></dl><div><button type="button" class="af-text quiet" data-af-toast="Opens the source in a new tab">Open source ↗</button></div>',
      actions: D.btn('Reject', '', 'data-af="disc-reject"') + D.btn('Approve', 'primary', 'data-af="disc-approve"') });
  }
  function enhanceDashboard() {
    const page = document.querySelector('#main .p-page'); if (!page || page.dataset.af) return;
    page.dataset.af = '1';
    const head = page.querySelector('.p-head');
    if (head) head.insertAdjacentHTML('afterend', banners(true));
    const acts = page.querySelector('.p-head-actions'), bar = page.querySelector('.rc-row');
    if (acts) acts.insertAdjacentHTML('afterbegin', approvalsBtn());
    else if (bar && bar.firstElementChild && bar.firstElementChild.tagName === 'SPAN') bar.firstElementChild.outerHTML = approvalsBtn();
    page.insertAdjacentHTML('beforeend', banners(false));
    if (S.active && !S.approvalsSeen && S.approvals.length) { S.approvalsSeen = true; save(); setTimeout(approvalsDialog, 600); }
  }

  /* ---------- buyer focus first run, add profile, avatar, active profiles ---------- */
  function buyerFocus() {
    S.icpSeen = true; save();
    D.open({ title: 'Buyer focus', size: 'lg', desc: 'Choose who Prezlo should help you reach. <button type="button" class="af-text" data-af="icp-setup">Open in Setup</button>', body: icpForm(true),
      actions: '<small class="af-meta af-foot-note">Private to your workspace.</small>' + D.btn('Not now', 'quiet', 'data-dz-close') + D.btn('Save focus', 'primary', 'data-af="icp-save"') });
  }
  function addProfile(variant) {
    variant = variant || (S.trial ? 'trial' : 'prorated');
    const price = S.plan === 'Pro' ? '$20/mo' : '$60/mo';
    const tail = variant === 'prepaid' ? 'You already paid for a space until <strong>' + trialEnd() + '</strong> (from a profile you deleted), so adding one now costs nothing today. It renews at the normal price after that date, and you can cancel before then.'
      : variant === 'trial' ? 'No charge until your trial ends on <strong>' + trialEnd() + '</strong>, cancel anytime before then and you won\'t be charged for it.' : 'Charged today, prorated for the rest of this billing cycle. Cancel anytime.';
    const label = variant === 'prepaid' ? 'Add profile, already paid for' : variant === 'trial' ? 'Add profile, no charge until trial ends' : 'Add profile, ' + price;
    D.open({ title: 'Add another profile', size: 'sm', desc: 'Your ' + (S.plan || 'Growth') + ' plan includes 1 profile. Add one more for <strong>' + price + '</strong>, billed on the same cycle as your plan. ' + tail,
      body: discount(), actions: D.closeBtn('Cancel') + D.btn(label, 'primary', 'data-af="slot-add"') });
  }
  const SEEDS = ['Orbit', 'Pixel', 'Nexus', 'Byte', 'Cipher', 'Atlas', 'Quasar', 'Echo', 'Nova', 'Zephyr', 'Flux', 'Sage', 'Raven', 'Cedar', 'Cobalt', 'Indigo', 'Ember', 'Frost', 'Onyx', 'Slate', 'Azure', 'Crest', 'Delta', 'Prism', 'Vega', 'Comet', 'Solar', 'Lumen', 'Helix', 'Dune'];
  const TINTS = ['#dcecf3', '#e6e0f1', '#e3e5f6', '#f8e1e6', '#fbe8d6'];
  function changeAvatar(name) {
    D.open({ title: 'Change Avatar', size: 'md', desc: 'Pick a preset avatar or upload your own photo for <strong>' + esc(name || 'Northstar Studio') + '</strong>.',
      body: '<div class="af-avatars">' + SEEDS.map((s, i) => '<button type="button" data-af-avatar="' + s + '" aria-label="' + s + '" style="background:' + TINTS[i % 5] + '">' + s.slice(0, 2) + '</button>').join('') + '</div>' +
        '<div class="af-drop" data-af-drop><input type="file" accept="image/*" hidden data-af-file>' + btn('Upload photo', 'sm', 'data-af="upload"') + '<span class="af-meta">or drag an image</span></div>' });
  }
  function chooseActive() {
    const list = [['Northstar Studio', 'northstar-studio', 'Brand strategy studio for growing businesses in Dubai', true], ['Amira Mansour', 'amira-mansour', 'Founder, Northstar Studio', true], ['Northstar Naming Lab', 'northstar-naming', 'Naming sprints for UAE startups', false]];
    let pick = 0;
    const body = () => '<div class="af-pick">' + list.map((p, i) => '<button type="button" data-af-keep="' + i + '" aria-pressed="' + (pick === i) + '"><span class="af-radio" aria-hidden="true"></span><span><strong>' + p[0] + '</strong><small>@' + p[1] + ' · ' + p[2] + '</small></span>' + (p[3] ? '<span class="af-pill">Active</span>' : '') + '</button>').join('') + '</div>';
    const el = D.open({ title: 'Choose your active profile', size: 'md', desc: 'Your plan was changed to <strong>Pro</strong>, which allows <strong>1 profile</strong> with advanced features. Select which to keep, the rest will revert to Basic features.', body: body(), actions: D.btn('Keep 1 profile active', 'primary', 'data-af-keepsave') });
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-af-keep]'); if (b) { pick = +b.dataset.afKeep; el.querySelector('.dz-body').innerHTML = body(); return; }
      if (e.target.closest('[data-af-keepsave]')) { D.close(); D.toast('Saved'); }
    });
  }
  window.AF = { addProfile, changeAvatar, chooseActive, approvals: approvalsDialog, discovery: discoveryDialog, buyerFocus, pricing: pricingModal, state: () => S, reset() { S = fresh(); save(); } };
  window.K_ACTIONS = window.K_ACTIONS || {};
  const kAct = (label, fn) => { if (!K_ACTIONS[label]) K_ACTIONS[label] = fn; };
  kAct('Add profile', () => addProfile()); kAct('Add another profile', () => addProfile()); kAct('Change avatar', () => changeAvatar()); kAct('Change Avatar', () => changeAvatar()); kAct('Buyer focus', () => buyerFocus());

  /* ---------- events ---------- */
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-af-form]'); if (!f) return;
    e.preventDefault();
    const kind = f.dataset.afForm, err = f.querySelector('.af-error');
    const fail = msg => { if (err) { err.textContent = msg; err.hidden = false; } };
    if (kind === 'login' || kind === 'register' || kind === 'forgot' || kind === 'reset') {
      const bad = [...f.querySelectorAll('input[required]')].find(i => !i.value.trim() || !i.checkValidity());
      if (bad) { bad.focus(); return fail(bad.type === 'email' ? 'Enter a valid email address.' : bad.minLength > 0 && bad.value ? 'Password must be at least 6 characters.' : 'Please fill in this field.'); }
    }
    if (kind === 'login') { S = fresh(); save(); go('/app'); }
    else if (kind === 'register') { const v = n => (f.querySelector('[name="' + n + '"]') || {}).value || ''; S = Object.assign(fresh(), { active: true, first: v('first'), last: v('last'), email: v('email'), phone: v('phone'), verified: false, plan: null, survey: false, profile: false, approvalsSeen: false, w: null }); save(); go('/verify-email'); }
    else if (kind === 'forgot') swapCard('forgot', true);
    else if (kind === 'reset') {
      if (f.pw.value !== f.pw2.value) return fail('Passwords do not match');
      f.closest('.af-card').innerHTML = '<div class="af-center"><span class="af-done" aria-hidden="true">✓</span><h1>Password updated</h1><p class="af-lead">You can now sign in with your new password.</p><a class="af-btn primary block" href="#/auth?mode=login">Go to sign in</a></div>';
    } else if (kind === 'survey') { if (surveyStep < 2) { surveyStep++; root().innerHTML = surveyPage(); scrollTo({ top: 0, behavior: 'instant' }); } else { surveyStep = 0; S.survey = true; save(); go('/app'); } }
    else if (kind === 'links') { const w = W(); w.links = f.querySelector('input').value.trim(); if (!w.links) return; runBusy('Reading your public links', 'Preparing details for you to confirm. A readable page does not verify its claims.', 1800, () => { w.found = true; w.read = w.links.split(/[\s,]+/).filter(Boolean).length; setStep(1); }); }
    else if (kind === 'icp') { if (f.dataset.embedded) return; W().icpDone = true; S.icpSkipped = false; reWizard(); scrollTo({ top: 0, behavior: 'instant' }); D.toast('Targeting saved. Future content and scans will use this direction.'); }
    else if (kind === 'positioning') setStep(5);
    else if (kind === 'kw') { const name = f.querySelector('input').value.trim(), w = W(); if (!name || w.kw.length >= 12) return; if (!w.kw.some(k => k.name.toLowerCase() === name.toLowerCase())) w.kw.push({ name, vol: 'Unknown', comp: 'Unknown', on: true, ppl: [] }); reWizard(); }
  });
  document.addEventListener('input', e => { const t = e.target.closest && e.target.closest('[data-af-w]'); if (!t || !S.w) return; S.w[t.dataset.afW] = t.value; save(); if (t.dataset.afW === 'name') { const b = document.querySelector('[data-af-next="2"]'); if (b) b.disabled = !t.value.trim(); } });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.matches('[name="assess"]')) { W().assess = t.value; reWizard(); }
    if (t.matches('[data-af-file]') && t.files && t.files[0]) { D.close(); D.toast('Avatar updated'); }
  });
  document.addEventListener('dragover', e => { const z = e.target.closest && e.target.closest('[data-af-drop]'); if (z) { e.preventDefault(); z.classList.add('over'); } });
  document.addEventListener('dragleave', e => { const z = e.target.closest && e.target.closest('[data-af-drop]'); if (z) z.classList.remove('over'); });
  document.addEventListener('drop', e => { const z = e.target.closest && e.target.closest('[data-af-drop]'); if (z) { e.preventDefault(); D.close(); D.toast('Avatar updated'); } });
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    const m = t.closest('[data-af-mode]'); if (m) { e.preventDefault(); swapCard(m.dataset.afMode); return; }
    const eye = t.closest('[data-af-eye]'); if (eye) { const i = eye.parentElement.querySelector('input'), show = i.type === 'password'; i.type = show ? 'text' : 'password'; eye.setAttribute('aria-pressed', String(show)); eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); eye.innerHTML = show ? EYE_OFF : EYE; return; }
    const o = t.closest('[data-af-oauth]'); if (o) { if (o.dataset.mode === 'login') { S = fresh(); save(); go('/app'); } else { S = Object.assign(fresh(), { active: true, oauth: true, phone: '', verified: true, plan: null, survey: false, profile: false, approvalsSeen: false, w: null }); save(); go('/choose-plan'); } return; }
    const dot = t.closest('[data-af-dot]'); if (dot) { const i = dot.dataset.afDot; document.querySelectorAll('[data-af-review]').forEach(r => { r.hidden = r.dataset.afReview !== i; }); document.querySelectorAll('[data-af-dot]').forEach(d => d.setAttribute('aria-pressed', String(d === dot))); return; }
    const pl = t.closest('[data-af-plan]'); if (pl) { choosePlan(pl); return; }
    const toast = t.closest('[data-af-toast]'); if (toast) { D.toast(toast.dataset.afToast); return; }
    const nx = t.closest('[data-af-next]'); if (nx) { setStep(+nx.dataset.afNext); return; }
    const ty = t.closest('[data-af-type]'); if (ty) { W().type = ty.dataset.afType; reWizard(); return; }
    const kw = t.closest('[data-af-kw]'); if (kw) { const k = W().kw[+kw.dataset.afKw]; k.on = !k.on; reWizard(); return; }
    const ct = t.closest('[data-af-contact]'); if (ct) { W().contact = ct.dataset.afContact === 'true'; reWizard(); return; }
    const av = t.closest('[data-af-avail]'); if (av) { W().avail = av.dataset.afAvail; reWizard(); return; }
    const chip = t.closest('[data-af-chip]'); if (chip) { chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true')); return; }
    const avatar = t.closest('[data-af-avatar]'); if (avatar) { D.close(); D.toast('Avatar updated'); return; }
    const ap = t.closest('[data-af-approve]'); if (ap) { const i = +ap.dataset.afApprove; S.approvals = S.approvals.filter(x => x !== i); save(); D.toast(ap.dataset.d === 'approve' ? 'Approved. Prezlo can use it now.' : 'Removed. Prezlo will not use it.'); const b = ap.closest('.dz-body'); if (b) b.innerHTML = approvalsBody(); const ab = document.querySelector('.af-approve-btn'); if (ab) ab.outerHTML = approvalsBtn(); if (!S.approvals.length) setTimeout(D.close, 700); return; }
    const row = t.closest('details.p-fold tr'); if (row && route() === '/app' && row.querySelector('td')) { const sum = row.closest('details').querySelector('summary'); if (sum && /Recent discoveries/.test(sum.textContent)) { const c = row.querySelectorAll('td'); discoveryDialog(c[0].textContent.trim(), c[1] && c[1].textContent.trim()); return; } }
    const a = t.closest('[data-af]'); if (!a) return;
    const act = a.dataset.af, w = S.w;
    if (act === 'resend') { D.toast('Verification email sent'); a.textContent = 'Sent, resend again?'; }
    else if (act === 'verified') { S.verified = true; save(); go('/choose-plan'); }
    else if (act === 'skip-verify') { S.verified = false; save(); go('/choose-plan'); }
    else if (act === 'code-open') discountOpen(a.closest('[data-af-discount]'));
    else if (act === 'code-apply') discountApply(a.closest('[data-af-discount]'));
    else if (act === 'code-remove') { const b = a.closest('[data-af-discount]'); delete b.dataset.code; b.innerHTML = '<button type="button" class="af-text quiet" data-af="code-open">Have a discount code?</button>'; }
    else if (act === 'survey-back') { surveyStep = Math.max(0, surveyStep - 1); root().innerHTML = surveyPage(); }
    else if (act === 'create-profile') { S.w = newW(); save(); go('/onboard'); }
    else if (act === 'manual') { W().found = false; W().links = ''; setStep(1); }
    else if (act === 'not-mine') { w.match = false; reWizard(); }
    else if (act === 'claim') { w.claim = true; reWizard(); }
    else if (act === 'scan') { const st = ['Create workspace', 'Prepare links', 'Review profile']; let i = 0; runBusy(st[0], 'Setting up your profile.', 2400, () => setStep(3)); const tm = setInterval(() => { i++; const box = document.querySelector('[data-af-busy] strong'); if (!box || i > 2) { clearInterval(tm); return; } box.textContent = st[i]; }, 800); }
    else if (act === 'icp-skip') { w.icpDone = true; S.icpSkipped = true; S.icpSeen = false; reWizard(); scrollTo({ top: 0, behavior: 'instant' }); }
    else if (act === 'retry-perception') { const p = a.closest('[data-af-perception]'); if (p) { const keep = p.innerHTML; p.innerHTML = busy('Checking how AI describes you', 'You can fill in your intended positioning below while the check runs.'); setTimeout(() => { p.innerHTML = keep; }, 1600); } }
    else if (act === 'details-save') { a.textContent = 'Saving…'; a.disabled = true; setTimeout(() => setStep(7), 700); }
    else if (act === 'open-workspace') { S.profile = true; S.engine = true; save(); go('/app'); }
    else if (act === 'no-upgrade') { S.profile = true; S.basic = true; S.engine = false; save(); go('/app'); setTimeout(() => pricingModal('nudge'), 700); }
    else if (act === 'ready-plan') { S.plan = a.dataset.plan; S.trial = true; S.profile = true; S.engine = true; save(); D.toast(a.dataset.plan + ' plan chosen'); go('/app'); }
    else if (act === 'banner-resend') { a.textContent = 'Sending...'; setTimeout(() => { a.textContent = 'Resend email'; D.toast('Verification email sent. Check your inbox, link expires in 24 hours.'); }, 700); }
    else if (act === 'trial-hide') { S.trialHidden = true; save(); a.closest('.af-note').remove(); }
    else if (act === 'trial-plans') pricingModal('signup');
    else if (act === 'unlock') pricingModal('nudge');
    else if (act === 'approvals') approvalsDialog();
    else if (act === 'disc-approve' || act === 'disc-reject') { D.close(); D.toast(act === 'disc-approve' ? 'Saved' : 'Removed'); }
    else if (act === 'icp-setup') { D.close(); go('/app/p/icp'); }
    else if (act === 'icp-save') { D.close(); S.icpSkipped = false; save(); D.toast('Targeting saved. Future content and scans will use this direction.'); }
    else if (act === 'slot-add') { a.textContent = 'Adding...'; a.disabled = true; setTimeout(() => { D.closeAll(); S.w = newW(); save(); go('/onboard'); }, 600); }
    else if (act === 'upload') { const f = document.querySelector('[data-af-file]'); f && f.click(); }
  });

  /* ---------- routes ---------- */
  /* app.js declares a global function named history, so the URL is swapped with location.replace (one extra render) */
  const goAuth = mode => () => { location.replace('#/auth?mode=' + mode); return authPage(mode); };
  views['/auth'] = () => authPage('login');
  views['/login'] = goAuth('login');
  views['/signup'] = goAuth('register');
  views['/reset-password'] = resetPage;
  views['/verify-email'] = verifyPage;
  views['/choose-plan'] = planPage;
  views['/survey'] = () => { surveyStep = 0; return surveyPage(); };
  views['/onboard'] = () => { const v = onboardPage(); if (W().step === 7) setTimeout(runJourney, 300); return v; };
  ['/onboarding', '/onboarding/business', '/onboarding/goals', '/onboarding/connect'].forEach(r => { views[r] = () => { location.replace('#/onboard'); return ''; }; });
  if (typeof screenDirectory !== 'undefined') screenDirectory.push(['/auth', 'Sign in or create your account'], ['/reset-password', 'Set new password'], ['/verify-email', 'Check your email'], ['/choose-plan', 'Choose your plan'], ['/survey', 'A few quick questions'], ['/onboard', 'Set up your profile']);

  const DIALOGS = { 'add-profile': () => addProfile(qs().get('variant')), avatar: () => changeAvatar(), 'choose-profiles': chooseActive, approvals: approvalsDialog, discovery: () => discoveryDialog('Northstar Studio listed in a Dubai branding agency roundup', 'Article'), 'buyer-focus': buyerFocus, pricing: () => pricingModal('signup'), nudge: () => pricingModal('nudge') };
  function wrapApp() {
    const orig = views['/app'];
    if (!orig || orig.afWrapped) return false;
    const wrapped = () => {
      if (S.active && !S.profile) return emptyDashboard();
      const html = orig();
      queueMicrotask(enhanceDashboard);
      return html;
    };
    wrapped.afWrapped = true; views['/app'] = wrapped;
    return true;
  }
  const afterRender = () => {
    const r = route(), d = qs().get('dialog');
    if (r.startsWith('/app') && d && DIALOGS[d]) setTimeout(DIALOGS[d], 250);
    if (r.startsWith('/app/p/') && S.icpSkipped && !S.icpSeen) setTimeout(buyerFocus, 500);
  };
  addEventListener('hashchange', afterRender);
  addEventListener('DOMContentLoaded', () => {
    wrapApp();
    const r = route();
    if (r === '/app' || r === '/auth' || r === '/login' || r === '/signup' || r === '/onboard' || r.startsWith('/onboarding') || ['/reset-password', '/verify-email', '/choose-plan', '/survey'].includes(r)) render();
    afterRender();
  });
})();
