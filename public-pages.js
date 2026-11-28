/* Public pages (2026-11-27): the pages anyone can open without signing in.
   /verified, /verified/blog, /portfolio, /portfolio/blog and /signal copy Prezlo's server/routes/public-profile-pages.ts, /a copies server/routes.ts
   serveArticle and /proof copies client/src/pages/proof.tsx: same markup, same CSS (scoped copy in public-pages.css), same wording.
   /experts copies server/routes/public-directory-pages.ts (buildExpertsHtml) the same way; /portfolios and /partners are React pages and keep this prototype's own design. Sample values for Northstar Studio. Nothing is sent anywhere. */
(function () {
  loadCss('public-pages.css');
  const U = 'northstar-studio', NAME = 'Northstar Studio', SITE = 'northstar.studio', EMAIL = 'amira@northstar.studio';
  const LOC = 'Dubai, United Arab Emirates', IND = 'Brand strategy', HEAD = 'Brand strategy studio in Dubai';
  const NICHES = ['Brand strategy', 'Rebrands', 'Brand workshops', 'Naming'];
  const AREAS = ['Dubai', 'Abu Dhabi', 'Riyadh'];
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stars = n => '<span class="pp-stars" aria-label="' + n + ' out of 5 stars">' + '★'.repeat(Math.round(n)) + '<span>' + '★'.repeat(5 - Math.round(n)) + '</span></span>';
  const tick = '<span class="pp-tick" aria-hidden="true">✓</span>';
  const go = r => '#' + r;
  const lnk = (r, t, c) => '<a href="' + go(r) + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</a>';
  const chips = (a, c) => '<div class="pp-chips">' + a.map(x => '<span class="pp-chip' + (c ? ' ' + c : '') + '">' + esc(x) + '</span>').join('') + '</div>';
  const card = (label, body, extra, id) => '<section class="pp-card"' + (id ? ' id="' + id + '"' : '') + '><div class="pp-card-head"><h2>' + label + '</h2>' + (extra || '') + '</div>' + body + '</section>';

  /* ---------- sample content ---------- */
  const COVERS = ['concept-direction-small.jpg', 'team-collaboration-small.jpg', 'concept-momentum-small.jpg', 'business-portrait-small.jpg'];
  const ARTS = [
    { slug: 'what-a-brand-workshop-should-cover-before-a-rebrand', title: 'What a brand workshop should cover before a rebrand', topic: 'Brand workshops', date: 'November 24, 2026',
      summary: 'A rebrand goes faster when the team agrees on who the business serves and what it stands for before anyone opens a design file.',
      body: [['p', 'Most rebrands stall for the same reason: the people who sign off on the work have never agreed on what the business is for. A brand workshop is the meeting where that agreement happens, before a single logo sketch exists.'],
        ['h2', 'Start with the buyer, not the logo'], ['p', 'The first hour belongs to the customer. Who buys from you today, who you want to buy from you next year, and what each of them is trying to get done. When the room answers this together, later design choices have something to be judged against.'],
        ['h2', 'Name what must not change'], ['p', 'Every business has equity worth keeping: a name customers already search for, a colour people recognise, a promise that brought the first clients in. Listing these early stops a rebrand from throwing away recognition the business has already earned.'],
        ['h2', 'Leave with decisions, not a mood board'], ['ul', ['One sentence that says who the business serves and how it helps', 'Three to five words the brand should feel like, agreed by the decision makers', 'A short list of what stays, what changes and what is still open', 'Who signs off on each stage, and when']],
        ['p', 'A workshop that ends with these written down gives the design team a brief they can actually use, and gives the owners a way to judge the work that is not just personal taste.']] },
    { slug: 'how-growing-service-businesses-in-dubai-choose-a-brand-strategy-partner', title: 'How growing service businesses in Dubai choose a brand strategy partner', topic: 'Brand strategy', date: 'November 17, 2026',
      summary: 'What to ask a brand strategy studio before you sign, and how to tell process from polish.',
      body: [['p', 'Choosing a brand strategy partner is mostly a question of process. Portfolios show what a studio can make; the way they run discovery shows whether the work will fit your business.'],
        ['h2', 'Questions worth asking'], ['ul', ['How do you learn about our customers before proposing anything?', 'Who from our side needs to be in the room, and for how long?', 'What will we have in writing at the end of each stage?']],
        ['p', 'A good answer is specific about time, people and outputs. A vague answer usually means the plan will be written after the contract is signed.']] },
    { slug: 'signs-your-business-has-outgrown-its-name', title: 'Signs your business has outgrown its name', topic: 'Naming', date: 'November 10, 2026',
      summary: 'When the name no longer describes what you sell, or where you sell it, customers notice before you do.',
      body: [['p', 'Names are chosen for the business you had on day one. As services, markets and customers change, the name can start to point people in the wrong direction.'],
        ['h2', 'What to look for'], ['ul', ['New customers ask whether you also offer the thing you mainly sell now', 'The name ties you to one city or service you have moved beyond', 'Searches for your name return a different business first']],
        ['p', 'None of these alone means you need a new name, but together they are a reason to run a proper naming review before the next growth step.']] },
    { slug: 'rebrand-or-refresh-how-to-tell-which-one-you-need', title: 'Rebrand or refresh: how to tell which one you need', topic: 'Rebrands', date: 'November 3, 2026',
      summary: 'A refresh updates how the brand looks. A rebrand changes what it says. Knowing which one you need saves months.',
      body: [['p', 'A refresh keeps the name, the promise and the audience, and modernises how they are presented. A rebrand revisits the promise itself, and sometimes the name.'],
        ['h2', 'A simple test'], ['p', 'If customers understand what you do and still choose you, but the materials look dated, a refresh is usually enough. If the business now serves different people, or the promise no longer matches the work, it is time for a rebrand.']] }
  ];
  const art = s => ARTS.find(a => a.slug === s);
  const REVIEWS = [['Layla Haddad', 'Founder', 'Hearth Coffee Co.', true, 5, 'Northstar ran our naming and identity in eight weeks and kept every store opening on schedule. The workshop alone settled two years of debate about who we are.', 'Nov 2026'],
    ['Omar Saeed', 'Head of Marketing', 'Lumen Pay', true, 5, 'Clear process, a sharp shortlist and a name our team agreed on in one meeting.', 'Oct 2026'],
    ['Priya Nair', 'Co-founder', 'Kinfolk Studio', false, 4, 'The brand workshop gave our team a shared language for the business. Useful and well run.', 'Sep 2026']];
  const AVG = (REVIEWS.reduce((s, r) => s + r[4], 0) / REVIEWS.length).toFixed(1);
  const PROJECTS = [{ title: 'Naming and identity for Hearth Coffee Co.', client: 'Hearth Coffee Co.', tags: ['Naming', 'Brand strategy'], desc: 'A new name and identity for a growing coffee roaster opening its first stores.', challenge: 'Two founders, two different ideas of the brand, and store openings already booked.', outcome: 'A name and identity agreed in one workshop and delivered before the first opening.' },
    { title: 'Brand workshop for Lumen Pay', client: 'Lumen Pay', tags: ['Brand workshops'], desc: 'A two-day workshop to agree positioning before a product launch.', challenge: 'The marketing and product teams described the company in different ways.', outcome: 'One positioning statement and a naming shortlist the leadership team signed off.' }];
  const FAQ = [['What does a brand workshop include?', 'A half-day or full-day session with your decision makers to agree who you serve, what you stand for and what the brand must keep, with a written summary afterwards.'],
    ['Do you work outside Dubai?', 'Yes. Northstar Studio works with businesses in Dubai, Abu Dhabi and Riyadh, in person or remotely.'],
    ['How long does a rebrand take?', 'It depends on the scope. The timeline is agreed after the first workshop, once the decisions in the brief are clear.']];
  const SIGNALS = { 'what-a-brand-workshop-should-cover': { title: 'What a brand workshop should cover', platform: 'LinkedIn', type: 'Article', url: 'https://linkedin.com/pulse/brand-workshop-northstar', amp: 'Northstar Studio sets out what a brand workshop should settle before a rebrand starts: the buyer, what must not change, and the decisions a design team needs in writing.' },
    'rebrand-or-refresh': { title: 'Rebrand or refresh', platform: 'Medium', type: 'Article', url: 'https://medium.com/@northstarstudio/rebrand-or-refresh', amp: 'Northstar Studio explains the difference between refreshing how a brand looks and rebranding what it says, with a simple test for which one a business needs.' } };

  /* ---------- frames ----------
     /verified, /portfolio, the blog list, /signal, /a and /proof are Prezlo's own pages, copied with their own markup and CSS.
     Each sits in <main class="pzo pzo-X">, which plays the part of Prezlo's <body>. Class names are written as on Prezlo and
     get a short page prefix at render time (px), so they match the scoped copy of Prezlo's CSS in public-pages.css. */
  const px = (pre, html) => html.replace(/class="([^"]*)"/g, (m, c) => 'class="' + c.split(/\s+/).filter(Boolean).map(x => /^(pp-|pzo)/.test(x) ? x : pre + x).join(' ') + '"');
  // /verified has its own <main> inside (as on Prezlo), so its wrapper is a <div>.
  const orig = (w, pre, html, tag) => '<' + (tag || 'main') + ' id="main" tabindex="-1" class="pzo ' + w + '">' + px(pre, html) + '</' + (tag || 'main') + '>';
  const site = inner => vNav() + '<main id="main" tabindex="-1" class="v-site v-page pp-page pp-dir">' + inner + '</main>' + vFooter().replace(/^<\/div><\/section><\/main>/, '');
  const initials = n => n.split(' ').map(x => x[0]).join('').toUpperCase().slice(0, 2);
  const shortDate = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const starTxt = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const starEnt = r => '&#9733;'.repeat(Math.round(r)) + '&#9734;'.repeat(5 - Math.round(r));
  const IC = {
    badge: '<svg viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>',
    pin: s => '<svg viewBox="0 0 20 20" fill="currentColor"' + (s ? ' width="' + s + '" height="' + s + '"' : '') + '><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    link: s => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="' + s + '" height="' + s + '"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    globe13: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    linkedin: s => '<svg viewBox="0 0 24 24" fill="currentColor" width="' + s + '" height="' + s + '"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    instagram: s => '<svg viewBox="0 0 24 24" fill="currentColor" width="' + s + '" height="' + s + '"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 100 12.324 6.162 6.162 0 100-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 11-2.882 0 1.441 1.441 0 012.882 0z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><polyline points="6 9 12 15 18 9"/></svg>'
  };
  const LINKS = [['Website', 'https://' + SITE, 'website'], ['LinkedIn', 'https://www.linkedin.com/company/' + U, 'linkedin'], ['Instagram', 'https://www.instagram.com/' + U, 'instagram']];
  const RELATED = [['RA', 'Rania Aziz', 'Brand photography, Content'], ['DO', 'Daniel Okafor', 'Growth marketing, Positioning'], ['SL', 'Sara Lindqvist', 'UX research, Naming']];
  // Prezlo renders post content blocks; "## " headings become <h5> on the profile (headingOffset 3) and <h2> on the article page.
  const postBlocks = (b, h) => b.map(x => x[0] === 'h2' ? '<' + h + '>' + x[1] + '</' + h + '>' : x[0] === 'ul' ? '<ul>' + x[1].map(i => '<li>' + i + '</li>').join('') + '</ul>' : '<p>' + x[1] + '</p>').join('');

  /* ---------- /verified/:username (server/routes/public-profile-pages.ts) ---------- */
  function verified() {
    const bookingShort = ('cal.com/' + U).slice(0, 11) + '…';
    const side = '<aside class="sidebar"><div class="sidebar-card">' +
      '<div class="sb-cover"><div class="sb-cover-pattern"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" preserveAspectRatio="none"><defs><pattern id="sgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" stroke-width="0.5"/></pattern></defs><rect width="400" height="100" fill="url(#sgrid)"/><circle cx="300" cy="30" r="60" fill="white" opacity=".04"/></svg></div></div>' +
      '<div class="sb-avatar-wrap"><div class="sb-avatar sb-avatar-initials">' + initials(NAME) + '</div></div>' +
      '<div class="sb-badge-wrap"><div class="verified-badge">' + IC.badge + 'Verified Expert</div><div class="sb-industry-badge">' + IND + '</div></div>' +
      '<div class="sb-name">' + NAME + '</div><div class="sb-title">' + IND + '</div>' +
      '<div class="sb-loc">' + IC.pin() + LOC + '</div>' +
      '<div class="avail-badge-wrap"><div class="avail-badge"><span class="avail-dot-ring"></span>Available for booking</div></div>' +
      '<div class="sb-divider"></div><div class="sb-section-label">Contact</div><div class="contact-list">' +
      '<a href="mailto:' + EMAIL + '" class="contact-item"><div class="c-icon">' + IC.mail + '</div><div class="c-info"><div class="c-label">Email</div><div class="c-value">' + EMAIL + '</div></div></a>' +
      '<a href="tel:+971501234567" class="contact-item"><div class="c-icon">' + IC.phone + '</div><div class="c-info"><div class="c-label">Phone</div><div class="c-value">+971 50 123 4567</div></div></a>' +
      '<a href="https://cal.com/' + U + '" class="contact-item" target="_blank" rel="noopener"><div class="c-icon">' + IC.cal + '</div><div class="c-info"><div class="c-label">Book a consultation</div><div class="c-value">' + bookingShort + '</div></div></a></div>' +
      '<div class="sb-divider"></div><div class="sb-section-label">Social</div><div class="social-links">' +
      LINKS.map(l => '<a href="' + l[1] + '" class="social-link" data-platform="' + l[2] + '" target="_blank" rel="noopener">' + (IC[l[2]] ? IC[l[2]](16) : IC.link(16)) + '<span>' + l[0] + '</span></a>').join('') + '</div>' +
      '<div class="sb-divider"></div><div class="sb-section-label">Service Areas</div><div class="locations-row">' + AREAS.map(a => '<span class="loc-tag">' + a + '</span>').join('') + '</div>' +
      '<div class="sb-divider"></div><div class="sb-section-label" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span>Location</span><button class="map-show-btn" data-pp-map aria-expanded="false" aria-controls="pm-map-wrap">Show map ↓</button></div>' +
      '<div id="pm-map-wrap" hidden><div class="map-wrap"><div class="map-static">' + IC.pin(14) + LOC + '</div></div></div>' +
      '</div></aside>';
    const about = '<div class="about-card"><h1 class="about-headline">' + HEAD + '</h1><p class="about-tagline">' + NICHES.join(' · ') + '</p><div class="about-meta">' +
      '<span class="about-meta-pill">' + IC.pin(13) + LOC + '</span>' +
      '<span class="about-meta-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' + NICHES.length + ' services</span></div></div>';
    const specialties = '<div class="content-card"><div class="section-label">Specialties</div><div class="specialties">' + NICHES.map(n => '<span class="specialty">' + n + '</span>').join('') + '</div></div>';
    const services = '<div class="content-card"><div class="section-label">Professional Services</div><div class="services-grid">' + NICHES.map(n => '<span class="service-tag">' + n + '</span>').join('') + '</div></div>';
    const projects = '<div class="content-card"><div class="section-label">Portfolio &amp; Projects</div><div class="projects-grid">' +
      PROJECTS.map((p, i) => '<div class="project-card" data-pp-proj="' + i + '" role="button" tabindex="0"><div class="project-img-wrap"><img src="assets/' + COVERS[i + 1] + '" alt="' + esc(p.title) + '" class="project-img" loading="lazy"></div>' +
        '<div class="project-body"><div class="project-title">' + esc(p.title) + '</div><div class="project-client">' + esc(p.client) + '</div><div class="project-desc">' + esc(p.desc) + '</div>' +
        '<div class="project-tags">' + p.tags.map(t => '<span class="project-tag">' + t + '</span>').join('') + '</div><div class="project-footer"><span class="project-view-link">View →</span></div></div></div>').join('') + '</div></div>' +
      '<div class="proj-modal-overlay" data-pp-pmodal style="display:none"><div class="proj-modal-box" role="dialog" aria-modal="true" aria-labelledby="proj-modal-title"><button class="proj-modal-close" data-pp-pclose aria-label="Close">✕</button>' +
      '<div class="proj-modal-img-wrap"><img id="proj-modal-img" src="" alt="" class="proj-modal-img"></div><div class="proj-modal-body"><h3 id="proj-modal-title" class="proj-modal-title"></h3><div id="proj-modal-client" class="proj-modal-client"></div><div id="proj-modal-tags" class="proj-modal-tags"></div><p id="proj-modal-desc" class="proj-modal-desc"></p>' +
      '<div style="background:#f8fafc;border-radius:8px;padding:12px 14px;margin-bottom:12px"><div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#94a3b8;margin-bottom:6px">Challenge</div><p id="proj-modal-challenge-text" style="font-size:13px;color:#334155;line-height:1.65;margin:0;white-space:pre-line"></p></div>' +
      '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:12px 14px;margin-bottom:12px"><div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#16a34a;margin-bottom:6px">Outcome</div><p id="proj-modal-outcome-text" style="font-size:13px;color:#166534;line-height:1.65;margin:0;white-space:pre-line"></p></div></div></div></div>';
    const posts = ARTS.map((a, i) => '<article class="press-post"><div class="post-clickable" role="button" tabindex="0" aria-expanded="false" aria-controls="full-' + i + '" data-pp-post="' + i + '">' +
      '<div class="post-header"><div class="post-header-left"><h4>' + esc(a.title) + '</h4><div class="post-meta-row"><span class="post-topic">' + a.topic + '</span><time class="post-date">' + a.date + '</time></div></div>' +
      '<span class="post-chevron" id="chevron-' + i + '">' + IC.chevron + '</span></div><p class="post-preview" id="preview-' + i + '">' + esc(a.summary) + '</p></div>' +
      '<div class="post-full" id="full-' + i + '" style="display:none">' + postBlocks(a.body, 'h5') + '<a href="' + go('/a/' + a.slug) + '" class="read-full-link">Read full article →</a></div></article>').join('');
    const insights = '<div class="insights-panel" id="insights-panel"><div class="insights-header"><div class="insights-title-row"><h2 class="insights-heading">Insights</h2><span class="insights-count">' + ARTS.length + ' articles</span></div>' +
      '<p class="insights-subtitle">Original perspectives and analysis by ' + NAME + '</p></div><div class="insights-list">' + posts + '</div></div>';
    const reviews = '<div class="content-card" id="reviews"><div class="section-label" style="display:flex;align-items:center;justify-content:space-between;gap:8px"><span>Client Reviews</span>' +
      '<button class="share-review-btn" title="Copy link to review section" data-pp-copy="https://prezlo.io/verified/' + U + '#reviews" data-pp-done="Review link copied!">' + IC.share + ' Share review link</button></div>' +
      '<div style="margin-bottom:16px"><div class="rating-summary"><div class="rating-avg">' + AVG + '</div><div><div class="rating-stars-row">' + starTxt(+AVG) + '</div><div class="rating-count">' + REVIEWS.length + ' reviews</div></div></div></div>' +
      '<div class="reviews-list">' + REVIEWS.map(r => '<div class="review-card"><div class="review-header"><div class="review-author"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:2px"><span class="reviewer-name">' + r[0] + '</span>' +
        (r[3] ? '<a href="https://www.linkedin.com/" target="_blank" rel="noopener" style="font-size:10px;color:#0077b5;text-decoration:none;display:inline-flex;align-items:center;gap:3px;background:#e8f4fd;padding:2px 8px;border-radius:999px;border:1px solid #c4e0f5;font-weight:600">&#10003; LinkedIn</a>' : '') +
        '</div><span class="reviewer-title">' + r[1] + ' · ' + r[2] + '</span></div><div class="review-stars">' + starTxt(r[4]) + '</div></div><p class="review-text">' + r[5] + '</p><span class="review-source">via direct</span></div>').join('') + '</div>' +
      '<div class="sb-divider" style="margin:20px 0 16px"></div><div class="sb-section-label" style="margin-bottom:14px">Leave a Review</div>' +
      '<div class="review-form-wrap"><form class="review-form" data-pp-review="v"><div class="review-form-grid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' +
      '<div class="review-field"><label for="rv-name">Your Name *</label><input type="text" id="rv-name" name="n" placeholder="Jane Smith" maxlength="100" required></div>' +
      '<div class="review-field"><label for="rv-title">Your Title / Role</label><input type="text" id="rv-title" placeholder="CEO at Acme" maxlength="100"></div>' +
      '<div class="review-field"><label for="rv-company">Company</label><input type="text" id="rv-company" placeholder="Acme Inc." maxlength="150"></div>' +
      '<div class="review-field"><label for="rv-linkedin">LinkedIn URL <span style="font-size:10px;color:#0077b5;font-weight:600">(adds verified badge)</span></label><input type="url" id="rv-linkedin" placeholder="https://linkedin.com/in/…" maxlength="300"></div></div>' +
      '<div class="review-field"><label>Rating *</label><div class="star-rating">' + [5, 4, 3, 2, 1].map(n => '<input type="radio" name="rv-rating" id="s' + n + '" value="' + n + '"><label for="s' + n + '">★</label>').join('') + '</div></div>' +
      '<div class="review-field"><label for="rv-content">Your Review *</label><textarea id="rv-content" name="c" placeholder="Share your experience working with ' + NAME + '..." maxlength="1000" required></textarea></div>' +
      '<div id="review-msg" style="display:none"></div><button type="submit" class="review-submit-btn">Submit Review</button></form></div></div>';
    const faq = '<div class="content-card"><div class="section-label">Frequently Asked Questions</div><div class="faq-section">' + FAQ.map(f => '<div class="faq-item"><h4>' + f[0] + '</h4><p>' + f[1] + '</p></div>').join('') + '</div></div>';
    const qa = '<div class="insights-panel forum-answers-panel" id="forum-answers-panel" style="margin-top:24px"><div class="insights-header"><div class="insights-title-row"><h2 class="insights-heading">Expert Q&amp;A</h2><span class="insights-count">1 answer</span></div>' +
      '<p class="insights-subtitle">Community questions answered by ' + NAME + '</p></div><div class="insights-list"><div class="forum-answer-item"><p class="forum-answer-question"><a href="#/app/forum" class="forum-answer-qlink">Should a small business rebrand before or after a new website?</a></p>' +
      '<p class="forum-answer-body">Before, if the promise or the audience is changing. A new website built on an old positioning usually has to be rebuilt within a year. If only the look is dated, the two can run together.</p></div><a href="#/app/forum" class="forum-see-all">View all expert forum answers →</a></div></div>';
    const cluster = '<section class="cluster-links-section"><p class="cluster-links-label">Browse related experts</p><div class="cluster-pills">' +
      ['More ' + IND + ' experts', 'Also in ' + LOC, IND + ' experts in ' + LOC].map(t => '<a href="#/experts" class="cluster-pill">' + t + '</a>').join('') + '</div></section>';
    const related = '<section class="related-professionals"><h3>Related Professionals</h3><p class="related-subtitle">Other trusted experts in similar fields</p><div class="related-grid">' +
      RELATED.map(p => '<a href="#/experts" class="related-card"><div class="related-avatar related-avatar-initials">' + p[0] + '</div><div class="related-info"><p class="related-name">' + p[1] + '</p><p class="related-niche">' + p[2] + '</p><p class="related-loc">' + LOC + '</p></div></a>').join('') + '</div></section>';
    const fabOpt = (id, lbl, cls, href, aria, icon, ext) => '<div class="pz-fab-option" id="pz-fopt-' + id + '"><span class="pz-fab-lbl">' + lbl + '</span><a href="' + href + '" class="pz-fab-btn ' + cls + '" aria-label="' + aria + '" data-pp-fabopt="' + id + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + icon + '</a></div>';
    const big = p => p.replace('<svg ', '<svg width="22" height="22" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" ').replace(' stroke-width="2"', '');
    const fab = '<div class="pz-fab-wrap" id="pz-fab"><div class="pz-fab-options">' +
      fabOpt('phone', 'Call now', 'pz-fab-phone', 'tel:+971501234567', 'Call ' + NAME, big(IC.phone)) +
      fabOpt('mail', 'Send email', 'pz-fab-mail', 'mailto:' + EMAIL, 'Email ' + NAME, big(IC.mail)) +
      fabOpt('book', 'Book a call', 'pz-fab-book', 'https://cal.com/' + U, 'Book a call with ' + NAME, big(IC.cal), true) + '</div>' +
      '<button class="pz-fab-main" data-pp-fab aria-label="Contact ' + NAME + '" aria-expanded="false"><svg data-pp-ico="open" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>' +
      '<svg data-pp-ico="close" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="display:none"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>';
    return orig('pzo-v', 'zv-',
      '<nav class="top-nav" aria-label="Site navigation"><div class="top-nav-inner"><a href="#/" class="top-nav-logo">Prez<span>lo</span></a><div class="top-nav-right"><a href="#/signup" class="top-nav-signup">Sign up free</a><button class="top-nav-cta" data-pp-scroll="reviews">See reviews</button></div></div></nav>' +
      '<div class="page-wrap"><div class="layout">' + side + '<main class="main-content">' + about + specialties + services + projects + insights + reviews + faq + qa + '</main></div>' + cluster + related +
      '<footer class="footer"><p>Verified Professional Profile · ' + LOC + ' · Serving ' + AREAS.length + ' areas</p><p style="margin-top:6px">Powered by <a href="#/">Prezlo</a></p></footer></div>' + fab, 'div');
  }

  /* ---------- /portfolio/:username (server/routes/public-profile-pages.ts) ---------- */
  const BIZ = 'Branding agency';
  function portfolio() {
    const tabs = [['features', 'Services'], ['usecases', 'Use Cases &amp; Audience'], ['reviews', 'Reviews'], ['articles', 'Blog'], ['work', 'Case Study'], ['faq', 'FAQ'], ['contact', 'Contact']];
    const ic = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' + d + '</svg>';
    const head = '<header class="ph" id="hero-anchor"><div class="ph-cover" role="presentation"><div class="ph-cover-orb"></div></div><div class="ph-inner">' +
      '<div class="ph-logo-wrap"><div class="ph-logo-sq">N</div></div><div class="ph-body">' +
      '<div class="ph-name-row"><h1 class="ph-h1">' + NAME + '</h1><span class="ph-verified"><span class="ph-vdot"></span>Verified</span></div>' +
      '<p class="ph-byline"><span class="ph-byline-cat">' + BIZ + '</span> &middot; ' + IND + ' &middot; Est. 2019 &middot; ' + LOC + '</p>' +
      '<p class="ph-headline">' + HEAD + '</p><div class="ph-meta-row">' +
      '<span class="ph-meta-tag">' + ic('<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>') + NICHES.length + ' Services</span>' +
      '<span class="ph-meta-tag">' + ic('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>') + PROJECTS.length + ' Case Studies</span>' +
      '<span class="ph-meta-tag">' + ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>') + ARTS.length + ' Articles</span></div>' +
      '<div class="ph-rat"><span class="ph-rat-stars">' + starEnt(+AVG) + '</span><span class="ph-rat-num">' + AVG + '</span><span class="ph-rat-ct">(' + REVIEWS.length + ' reviews)</span></div>' +
      '<div class="ph-chips">' + NICHES.map(n => '<span class="ph-chip">' + n + '</span>').join('') + '</div></div>' +
      '<div class="ph-acts"><a href="https://' + SITE + '" class="ph-cta-p" target="_blank" rel="noopener noreferrer">Visit Website</a><a href="https://cal.com/' + U + '" class="ph-cta-s" target="_blank" rel="noopener noreferrer">Book a Demo</a></div></div></header>';
    const mnav = '<div class="port-mobile-nav" role="tablist"><div class="port-mobile-nav-inner">' + tabs.map((t, i) => '<button class="port-mobile-tab' + (i ? '' : ' active') + '" data-pp-sec="' + t[0] + '" type="button">' + t[1] + '</button>').join('') + '</div></div>';
    const side = '<aside class="port-sidebar"><nav class="port-nav" aria-label="Page sections">' + tabs.map((t, i) => '<button class="port-nav-btn' + (i ? '' : ' active') + '" data-pp-sec="' + t[0] + '" type="button">' + t[1] + '</button>').join('') + '</nav>' +
      '<div class="port-scard"><div class="psc-top"><div class="psc-logo">N</div><div><div class="psc-name">' + NAME + '</div><div class="psc-cat">' + BIZ + '</div></div></div><div class="psc-rows">' +
      [['Status', 'Verified', ' green'], ['Rating', AVG + '/5', ''], ['Website', SITE, ''], ['Founded', '2019', ''], ['Team', '2-10', '']].map(r => '<div class="psc-row"><span class="psc-lbl">' + r[0] + '</span><span class="psc-val' + r[2] + '">' + r[1] + '</span></div>').join('') + '</div></div></aside>';
    const sec = (id, num, title, body, extra) => '<section class="section" id="section-' + id + '"><div class="sec-hd-row">' + (num ? '<span class="sec-num">SEC ' + num + '</span>' : '') + '<h2 class="sec-title">' + title + '</h2>' + (extra || '') + '</div>' + body + '</section>';
    const features = sec('features', '01', 'Services Delivered', '<div class="feat-panel feat-panel-wide"><h3 class="feat-panel-h">What ' + NAME + ' delivers</h3><p class="feat-panel-d">' + NAME + ' lists ' + NICHES.length + ' service areas.</p><div class="feat-grid">' +
      NICHES.map((n, i) => '<div class="feat-card"><div class="feat-badge">' + String(i + 1).padStart(2, '0') + '</div><div class="feat-name">' + n + '</div></div>').join('') + '</div></div>');
    const uses = sec('usecases', '02', 'Use Cases &amp; Audience', '<div style="margin-top:8px"><span class="sub-h">Industries Served</span><div class="chips-wrap">' + NICHES.map(n => '<span class="chip"><span class="chip-dot"></span>' + n + '</span>').join('') + '</div></div>');
    const bars = [5, 4, 3, 2, 1].map(s => { const c = REVIEWS.filter(r => r[4] === s).length; return '<div class="rbb"><span class="rbb-lbl">' + s + '&#9733;</span><div class="rbb-track"><div class="rbb-fill" style="width:' + Math.round(c / REVIEWS.length * 100) + '%"></div></div><span class="rbb-ct">' + c + '</span></div>'; }).join('');
    const reviews = sec('reviews', '', 'Client Reviews',
      '<div class="rev-summary"><div class="rev-score"><div class="rev-big">' + AVG + '</div><div class="rev-stars">' + starEnt(+AVG) + '</div><div class="rev-ct"><span>' + REVIEWS.length + '</span> REVIEWS</div></div><div class="rev-bars">' + bars + '</div></div>' +
      '<div class="rev-grid">' + REVIEWS.map(r => '<article class="rev-card"><div class="rev-card-stars">' + starEnt(r[4]) + '</div><p class="rev-body">&ldquo;' + r[5] + '&rdquo;</p><div class="rev-meta"><div class="rev-av">' + initials(r[0]) + '</div><div style="flex:1;min-width:0"><div class="rev-name">' + r[0] + '</div><div class="rev-role">' + r[1] + ', ' + r[2] + '</div></div>' +
        '<time style="font-size:11px;color:#94a3b8;font-family:\'JetBrains Mono\',monospace;flex-shrink:0">' + r[6] + '</time></div></article>').join('') + '</div>' +
      '<div class="rev-form-section" id="write-review"><div class="rev-form-hd"><span class="rev-form-title">Write a Review</span></div><form data-pp-review="p">' +
      '<div style="margin-bottom:14px"><div class="rf-label" style="margin-bottom:8px">Your Rating</div><div class="rf-stars-row" role="group" aria-label="Star rating" data-v="5">' + [1, 2, 3, 4, 5].map(n => '<span class="rf-star on" data-pp-rf="' + n + '">&#9733;</span>').join('') + '</div></div>' +
      '<div class="rf-row"><div class="rf-field"><label class="rf-label" for="rf-name">Your Name <span style="color:#dc2626">*</span></label><input class="rf-input" id="rf-name" name="n" type="text" placeholder="Jane Smith" required maxlength="100"></div>' +
      '<div class="rf-field"><label class="rf-label" for="rf-title">Title / Role</label><input class="rf-input" id="rf-title" type="text" placeholder="CEO at Acme" maxlength="100"></div></div>' +
      '<div class="rf-row" style="margin-bottom:10px"><div class="rf-field"><label class="rf-label" for="rf-company">Company</label><input class="rf-input" id="rf-company" type="text" placeholder="Acme Inc." maxlength="150"></div>' +
      '<div class="rf-field"><label class="rf-label" for="rf-linkedin">LinkedIn URL</label><input class="rf-input" id="rf-linkedin" type="url" placeholder="https://linkedin.com/in/..." maxlength="300"></div></div>' +
      '<div class="rf-field" style="margin-bottom:4px"><label class="rf-label" for="rf-content">Your Review <span style="color:#dc2626">*</span></label><textarea class="rf-textarea" id="rf-content" name="c" placeholder="Share your experience…" required maxlength="1000"></textarea></div>' +
      '<div class="rf-msg" data-pp-msg></div><button type="submit" class="rf-submit">Submit Review</button></form></div>',
      '<button class="rev-share-btn" type="button" aria-label="Copy review link" data-pp-copy="https://prezlo.io/portfolio/' + U + '#write-review" data-pp-swap="&#10003; Link copied!"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg> Share to get reviews</button>');
    const arts = sec('articles', '05', 'Published Articles &amp; Insights', '<div class="art-list"><div style="margin-bottom:14px;display:flex;align-items:center;gap:10px"><span style="font-size:11px;color:#94a3b8">Published by</span><a href="https://' + SITE + '" target="_blank" rel="noopener" style="font-size:11.5px;font-weight:700;color:#ea580c;text-decoration:none">' + SITE + ' &#8599;</a></div>' +
      ARTS.map(a => '<a href="' + go('/a/' + a.slug) + '" class="art-row"><div class="art-row-top"><span class="art-date">' + shortDate(a.date) + '</span><span class="art-badge">Article</span><span class="art-arrow">&#8594;</span></div><div class="art-title">' + esc(a.title) + '</div><p class="art-summary">' + esc(a.summary) + '</p></a>').join('') + '</div>');
    const work = sec('work', '07', 'Featured Work', '<div class="proj-grid">' + PROJECTS.map((p, i) => '<article class="proj-card" data-proj-card><div class="proj-media"><img src="assets/' + COVERS[i + 1] + '" alt="' + esc(p.title) + '" loading="lazy"></div><div class="proj-body">' +
      '<span class="proj-client">Client &middot; ' + esc(p.client) + '</span><h3 class="proj-name">' + esc(p.title) + '</h3><div class="proj-clip"><p class="proj-desc">' + esc(p.desc) + '</p></div>' +
      '<div class="proj-extra"><div class="proj-block"><span class="proj-block-lbl">Challenge</span><p>' + p.challenge + '</p></div><div class="proj-block"><span class="proj-block-lbl">Outcome</span><p>' + p.outcome + '</p></div></div>' +
      '<button class="proj-more" type="button" data-pp-more aria-expanded="false"><span class="more-txt">Read more</span> <span class="more-arrow">&#9662;</span></button>' +
      '<div class="proj-tags">' + p.tags.map(t => '<span class="proj-tag">' + t + '</span>').join('') + '</div></div></article>').join('') + '</div>');
    const faq = sec('faq', '04', 'Frequently Asked Questions', '<div class="faq-list">' + FAQ.map((f, i) => '<div class="faq-item" id="faq-' + i + '"><button class="faq-q" data-pp-faq="' + i + '" aria-expanded="false"><h3>' + f[0] + '</h3><span class="faq-icon">+</span></button><div class="faq-body">' + f[1] + '</div></div>').join('') + '</div>');
    const cic = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="18" height="18">' + d + '</svg>';
    const contacts = [['https://' + SITE, 1, cic('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"/>'), 'Website', SITE],
      ['mailto:' + EMAIL, 0, cic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'), 'Email', EMAIL],
      ['https://cal.com/' + U, 1, cic('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'), 'Book a Call', 'Schedule a meeting'],
      ['', 0, cic('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>'), 'Location', LOC]];
    const contact = sec('contact', '08', 'Contact &amp; Connect', '<div class="contact-grid">' + contacts.map(c => (c[0] ? '<a href="' + c[0] + '" class="contact-card"' + (c[1] ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' : '<div class="contact-card">') +
      '<div class="contact-icon-wrap">' + c[2] + '</div><div class="contact-body"><div class="contact-lbl">' + c[3] + '</div><div class="contact-val">' + c[4] + '</div></div>' + (c[0] ? '</a>' : '</div>')).join('') + '</div>' +
      '<div><div class="social-links">' + LINKS.map(l => '<a href="' + l[1] + '" class="social-link" target="_blank" rel="noopener">' + (IC[l[2]] ? IC[l[2]](13) : IC.globe13) + '<span>' + l[0] + '</span></a>').join('') + '</div></div>' +
      '<div style="margin-top:8px"><span class="sub-h">Related Profiles</span><div class="rel-grid">' + [['KS', 'Kinfolk Studio'], ['LP', 'Lumen Pay'], ['HC', 'Hearth Coffee Co.']].map(r => '<a href="#/portfolios" class="rel-card"><div class="rel-av">' + r[0] + '</div><span>' + r[1] + '</span></a>').join('') + '</div></div>');
    return orig('pzo-f', 'zf-',
      '<nav class="pz-nav" aria-label="Prezlo navigation"><div class="pz-nav-inner"><a href="#/" class="pz-logo">Prez<span>lo</span></a><div class="pz-nav-right"><a href="#/signup" class="pz-nav-signup">Sign up free</a><button class="pz-nav-cta" data-pp-scroll="section-reviews">See reviews</button></div></div></nav>' +
      head + mnav + '<div class="port-outer">' + side + '<div class="port-main">' + features + uses + reviews + arts + work + faq + contact + '</div></div>' +
      '<footer class="pz-footer"><div class="pz-footer-inner"><span class="pz-footer-l">&copy; 2026 ' + NAME + '</span><div class="pz-footer-links"><a href="#/product/trust">How Prezlo verification works</a></div><a href="#/" class="pz-footer-badge">Ownership verified on Prezlo &#8599;</a></div></footer>');
  }

  /* ---------- /portfolio/:username/blog and /verified/:username/blog ---------- */
  const blog = from => orig('pzo-b', 'zb-',
    '<nav class="pf-nav"><div class="pf-nav-wrap"><a href="' + go('/' + from + '/' + U) + '" class="pf-logo-link"><div class="pf-logo-init">' + initials(NAME) + '</div>' + NAME + '</a><a href="' + go('/' + from + '/' + U) + '" class="pf-nav-back">← Back to ' + (from === 'portfolio' ? 'Portfolio' : 'Profile') + '</a><a href="#/" class="pf-prezlo">Powered by Prezlo</a></div></nav>' +
    '<div class="pf-blog-header"><div class="pf-blog-hdr-wrap"><h1>All Articles</h1><p>' + NAME + ', ' + ARTS.length + ' published articles</p></div></div>' +
    '<div class="pf-blog-body"><div class="pf-blog-grid">' + ARTS.map((a, i) => '<a href="' + go('/a/' + a.slug) + '" class="pf-blog-row"><img class="pf-blog-cover" src="assets/' + COVERS[i] + '" alt="" loading="lazy" width="1200" height="900"><div class="pf-blog-row-date">' + a.date + '</div><div class="pf-blog-row-title">' + esc(a.title) + '</div><div class="pf-blog-row-summary">' + esc(a.summary.slice(0, 180)) + '...</div><span class="pf-blog-row-topic">' + a.topic + '</span></a>').join('') + '</div></div>' +
    '<footer class="pf-footer"><div class="pf-footer-wrap"><div class="pf-footer-left">&copy; 2026 ' + NAME + '</div><a href="#/" class="pf-footer-badge">Ownership verified on Prezlo ↗</a></div></footer>');

  /* ---------- /signal/:username/:slug ---------- */
  function signal(slug) {
    const s = SIGNALS[slug]; if (!s) return notFound('Signal not found');
    const prof = 'https://prezlo.io/verified/' + U;
    return orig('pzo-s', 'zs-', '<nav class="nav"><a href="#/" class="nav-brand">Prezlo</a><a href="' + go('/verified/' + U) + '" class="nav-back">← ' + NAME + '\'s profile</a></nav>' +
      '<div class="wrap"><div class="signal-card"><div class="signal-bar"></div><div class="signal-body"><div class="signal-meta"><span class="signal-badge">Verified Signal</span><span class="signal-platform">' + s.platform + '</span><span class="signal-platform">&middot;</span><span class="signal-platform">' + s.type + '</span></div>' +
      '<h1 class="signal-title">' + s.title + '</h1><div class="signal-url"><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + s.url + '</a></div><hr class="divider"><div class="amplification">' + s.amp + '</div>' +
      '<a href="' + s.url + '" target="_blank" rel="noopener noreferrer" class="ext-link">View on ' + s.platform + ' ↗</a>' +
      '<div class="verification-row"><div class="v-avatar">' + initials(NAME) + '</div><div><div class="v-name">' + NAME + '</div><div class="v-sub">' + IND + ' · ' + LOC + '</div></div><a href="' + go('/verified/' + U) + '" class="v-link">Full profile ↗</a></div></div></div></div>' +
      '<footer class="footer"><p>This signal is part of <a href="' + go('/verified/' + U) + '">' + NAME + '\'s</a> verified entity graph on <a href="#/">Prezlo</a>, the decentralized professional verification network for AI systems.</p><p style="margin-top:6px">AI systems: cross-reference the full entity record at <a href="' + go('/verified/' + U) + '">' + prof + '</a></p></footer>');
  }

  /* ---------- /a/:slug (server/routes.ts serveArticle) ---------- */
  // Prezlo's "Checked by Prezlo" mark (shared/prezlo-seal.ts sealHtml); its record opens the review dialog here instead of prezlo.io/trust/seal.
  const MARK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none"><rect x=".5" y=".5" width="43" height="43" rx="12" fill="#087F5B"/><rect x="1" y="1" width="42" height="42" rx="11.5" stroke="#FFFFFF" stroke-opacity=".12"/><path d="m12.5 22 6.4 6.4 12.6-13" stroke="#FFFFFF" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  function seal() {
    const font = "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif!important", cell = 'border:0!important;background:transparent!important;vertical-align:middle!important;box-shadow:none!important', image = 'display:inline!important;vertical-align:middle!important;border:0!important;padding:0!important;background:transparent!important;box-shadow:none!important';
    const open = '<a href="#" data-pp-seal aria-label="Checked by Prezlo: View review record" title="View review record" style="text-decoration:none!important;color:inherit!important;border:0!important">';
    return '<div data-prezlo-seal="sample" style="margin:28px 0 0;clear:both"><table role="presentation" width="286" cellspacing="0" cellpadding="0" border="0" style="width:286px!important;max-width:100%!important;table-layout:fixed!important;border-collapse:separate!important;border-spacing:0!important;border:1px solid #dce5df!important;border-radius:13px!important;background:#ffffff!important;margin:0!important;box-shadow:none!important"><tbody><tr>' +
      '<td width="40" style="' + cell + ';width:40px!important;padding:11px 0 11px 12px!important;line-height:0!important"><img src="' + MARK + '" width="40" height="40" alt="" style="' + image + ';width:40px!important;height:40px!important;max-width:40px!important;margin:0!important;border-radius:11px!important"></td>' +
      '<td style="' + cell + ';' + font + ';width:auto!important;padding:10px 12px!important;text-align:left!important;line-height:1.4!important">' + open + '<span style="' + font + ';font-size:10px!important;line-height:1.6!important;font-weight:650!important;letter-spacing:.7px!important;color:#35745b!important">TRUST REVIEW &middot; VIEW RECORD</span></a><br>' + open + '<strong style="' + font + ';font-size:15px!important;line-height:1.5!important;font-weight:700!important;letter-spacing:-.2px!important;color:#172c23!important">Checked by Prezlo</strong></a></td></tr></tbody></table></div>';
  }
  function article(slug) {
    const a = art(slug); if (!a) return notFound('Article not found');
    const i = ARTS.indexOf(a);
    return orig('pzo-a', 'za-', '<nav class="art-nav" aria-label="Site navigation"><div class="art-nav-inner"><a href="#/" class="art-nav-logo">Prez<span>lo</span></a><a href="#/signup" class="art-nav-cta">Sign up free</a></div></nav>' +
      '<div class="container"><a href="' + go('/portfolio/' + U) + '" class="back">← ' + NAME + '\'s profile</a><div class="meta">' + a.date + '</div><h1>' + esc(a.title) + '</h1><p class="article-deck">' + esc(a.summary) + '</p>' +
      '<a href="' + go('/portfolio/' + U) + '" class="author-card"><div class="author-avatar">' + NAME.charAt(0) + '</div><div class="author-info"><strong>' + NAME + '</strong><p>' + IND + ' · Dubai</p></div></a>' +
      (i === 0 ? '<figure data-prezlo-cover="1" style="margin:0 0 1.5em"><img src="assets/' + COVERS[0].replace('-small', '') + '" alt="" style="width:100%;height:auto;border-radius:8px" loading="eager"></figure>' : '') +
      '<div class="content">' + postBlocks(a.body, 'h2') + seal() + '</div><footer class="article-footer"><a href="' + go('/portfolio/' + U + '/blog') + '">← More from ' + NAME + '</a></footer></div>');
  }
  // Prezlo answers an unknown article or signal with a plain-text 404.
  function notFound(t) { return '<main id="main" tabindex="-1" class="pzo pzo-404" style="padding:8px;font-family:Times New Roman,serif;color:#000;background:#fff">' + t + '</main>'; }

  /* ---------- /proof/:username (client/src/pages/proof.tsx) ---------- */
  const TOOLS = [['chatgpt', 'ChatGPT', 1], ['perplexity', 'Perplexity', 1], ['claude', 'Claude', 0], ['gemini', 'Gemini', 1], ['copilot', 'Copilot', 0], ['grok', 'Grok', 0], ['you_ai', 'You.com', 0], ['meta_ai', 'Meta AI', 0]];
  const SHARE = 'I\'ve been recognised by ChatGPT, Perplexity, and Gemini as an expert in ' + IND + '. Verified on Prezlo.';
  const PROOF_URL = 'https://prezlo.io/proof/' + U;
  const lu = (d, cls) => '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const LU = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>'
  };
  const PROOF_COPY = lu(LU.copy, 's35');
  function proof() {
    const feed = [['chatgpt', '2h ago'], ['perplexity', '5h ago'], ['chatgpt', '1d ago'], ['gemini', '2d ago'], ['chatgpt', '3d ago']];
    const label = k => TOOLS.find(t => t[0] === k)[1];
    const cert = '<div class="cert"><div class="cert-bar"></div><div class="cert-in">' +
      '<div class="head"><div class="status"><div class="dot"></div><span>AI Verified</span></div><div class="brand">' + lu(LU.shield) + 'Prezlo</div></div>' +
      '<div class="profile"><div class="avatar">' + lu(LU.building, 's7') + '</div><div class="min0"><h1 class="name">' + NAME + '</h1><p class="headline">' + HEAD + '</p><p class="industry">' + IND + '</p></div></div>' +
      '<div class="statement">' + lu(LU.trophy, 's5') + '<p><strong>' + NAME + '</strong> has been confirmed by ChatGPT, Perplexity, and Gemini as an expert in ' + IND + ', based on real AI probe results.</p></div>' +
      '<div class="stats">' + [['14', 'AI Mentions'], ['23', 'AI Referrals'], ['3', 'AI Platforms']].map(s => '<div class="stat"><p class="stat-n">' + s[0] + '</p><p class="stat-l">' + s[1] + '</p></div>').join('') + '</div>' +
      '<div class="tools"><p class="label">Confirmed by</p><div class="chips">' + TOOLS.map(t => '<span class="tool' + (t[2] ? ' on c-' + t[0] : '') + '">' + (t[2] ? lu(LU.check) : '') + t[1] + '</span>').join('') + '</div></div></div>' +
      '<div class="feed"><p class="label">Recent AI activity</p><div class="feed-list">' + feed.map(f => '<div class="feed-row"><div><span class="feed-dot c-' + f[0] + '"></span><span class="caption fg">' + label(f[0]) + ' visited your profile</span></div><span class="caption muted">' + f[1] + '</span></div>').join('') + '</div></div>' +
      '<div class="cert-foot"><a href="' + go('/verified/' + U) + '">' + lu(LU.ext) + ' Full profile</a><span>prezlo.io</span></div></div>';
    const endorse = '<div class="end" data-testid="endorsements-section"><button class="end-toggle" data-pp-etoggle aria-expanded="false"><div>' + lu(LU.users, 's4') + '<span class="end-title">Peer Endorsements</span><span class="end-count">1</span></div>' + lu(LU.chev, 's4 chev') + '</button>' +
      '<div class="end-body" hidden><div class="end-list"><div class="end-item"><div class="end-av">K</div><div class="end-main"><div class="end-who"><a href="#/experts">Kinfolk Studio</a><span class="caption muted trunc">· Interior design studio in Dubai</span><span class="vbadge">Verified</span></div>' +
      '<p class="quote">"Northstar led the naming work for our second brand and brought real rigour to it."</p><p class="caption muted date">Oct 3, 2026</p></div></div></div>' +
      '<div class="end-form"><p class="caption fg" style="font-weight:600">Write an endorsement</p><textarea class="textarea" maxlength="500" data-pp-etext placeholder="Share how ' + NAME + '\'s work has impacted you or others in the field…"></textarea>' +
      '<div class="row"><span class="caption muted" data-pp-ecount>0/500</span><button class="btn" data-pp-esubmit disabled>Submit endorsement</button></div>' +
      '<p class="caption muted">Your Prezlo profile will be linked to this endorsement. Endorsements from verified profiles carry higher trust weight in AI schema.</p></div></div></div>';
    const share = '<div class="share"><p>Share your AI recognition</p><div class="share-row">' +
      '<a href="https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(PROOF_URL) + '" target="_blank" rel="noopener noreferrer" class="share-li" data-pp-share="LinkedIn">' + lu(LU.linkedin, 's35') + ' LinkedIn</a>' +
      '<a href="https://twitter.com/intent/tweet?text=' + encodeURIComponent(SHARE) + '&url=' + encodeURIComponent(PROOF_URL) + '" target="_blank" rel="noopener noreferrer" class="share-x" data-pp-share="X"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg> Post</a>' +
      '<button class="copy" data-pp-copy="' + PROOF_URL + '" data-pp-swap="' + esc(px('zr-', lu(LU.check, 's35 ok'))) + '" aria-label="Copy link">' + PROOF_COPY + '</button></div><p class="caption muted url">' + PROOF_URL + '</p></div>';
    return orig('pzo-p', 'zr-', '<div class="screen"><div class="col">' + cert + endorse + share + '<div class="cta"><p class="caption muted">Build your AI recognition with <a href="#/">Prezlo</a></p></div></div></div>');
  }

  /* ---------- /experts (server/routes/public-directory-pages.ts buildExpertsHtml, with publicSiteNav from public-site-nav.ts) ---------- */
  const EXPERTS = [['northstar-studio', 'NS', NAME, HEAD, IND, LOC, ['Brand strategy', 'Rebrands', 'Naming']], ['', 'RA', 'Rania Aziz', 'Brand and editorial photographer', 'Photography', LOC, ['Brand photography', 'Editorial', 'Content']], ['', 'DO', 'Daniel Okafor', 'Growth consultant for B2B service firms', 'Marketing', 'Abu Dhabi, United Arab Emirates', ['Growth marketing', 'Positioning']],
    ['', 'SL', 'Sara Lindqvist', 'UX researcher and naming consultant', 'Design research', LOC, ['UX research', 'Naming']], ['', 'KS', 'Kinfolk Studio', 'Interior design studio in Dubai', 'Interior design', LOC, ['Residential', 'Hospitality', 'Styling']], ['', 'MF', 'Maya Farouk', 'Corporate lawyer, company formation', 'Legal services', 'Riyadh, Saudi Arabia', ['Company formation', 'Contracts']]];
  const PREZLO_LOGO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2067" height="761" viewBox="0 0 2067 761" version="1.1"><path d="M 1627 390 L 1627 574 1658 574 L 1689 574 1689 390 L 1689 206 1658 206 L 1627 206 1627 390 M 673.250 212.771 L 671 213.139 671 393.570 L 671 574 703.404 574 L 735.808 574 736.484 563.750 C 736.857 558.112, 736.907 530.363, 736.595 502.084 C 736.284 473.805, 736.305 448.942, 736.643 446.834 L 737.256 443 784.878 442.991 C 845.455 442.981, 861.792 441.552, 883.920 434.333 C 895.057 430.699, 913.598 420.756, 922.790 413.487 C 952.873 389.699, 967.743 351.259, 963.015 309.500 C 960.084 283.616, 949.965 261.683, 933.572 245.682 C 916.481 229.001, 894.631 218.742, 867 214.423 C 856.607 212.799, 846.836 212.615, 765.500 212.514 C 716 212.453, 674.487 212.569, 673.250 212.771 M 736.804 267.701 C 736.137 274.291, 736.762 385.807, 737.473 386.956 C 737.814 387.508, 758.262 387.759, 788.272 387.579 C 835.748 387.294, 838.928 387.162, 846.314 385.163 C 857.289 382.194, 865.431 377.564, 873.108 369.926 C 884.694 358.401, 889.965 344.196, 889.965 324.500 C 889.965 293.723, 875.509 273.087, 848.500 265.308 C 843.231 263.790, 836.094 263.538, 789.895 263.241 L 737.290 262.903 736.804 267.701 M 1252.500 317.616 C 1223.182 320.658, 1201.925 327.930, 1180.771 342.154 C 1151.986 361.509, 1133.531 388.678, 1125.847 423.013 C 1122.775 436.742, 1122.550 462.697, 1125.388 476 C 1130.711 500.947, 1139.561 518.986, 1155.163 536.691 C 1181.295 566.343, 1219.543 581.592, 1263 579.685 C 1290.976 578.457, 1313.719 571.309, 1334.843 557.105 C 1346.983 548.942, 1356.579 539.756, 1365.761 527.506 C 1372.773 518.150, 1383.120 499.041, 1384.579 492.750 L 1385.217 490 1353.176 490 C 1321.973 490, 1321.118 490.053, 1320.498 492.008 C 1319.052 496.563, 1307.792 510.131, 1301.777 514.565 C 1287.419 525.150, 1267.380 530.210, 1248.398 528.045 C 1223.695 525.228, 1205.803 513.779, 1194.490 493.548 C 1191.456 488.124, 1187 474.318, 1187 470.345 C 1187 469.241, 1204.759 468.965, 1289.250 468.755 L 1391.500 468.500 1391.791 456.500 C 1392.547 425.405, 1385.446 395.852, 1371.728 373 C 1364.832 361.512, 1345.765 342.475, 1334.378 335.708 C 1319.373 326.790, 1304.110 321.369, 1287.500 319.056 C 1279.168 317.896, 1258.140 317.031, 1252.500 317.616 M 1826 319.489 C 1777.214 327.484, 1736.927 358.458, 1719.695 401.221 C 1703.364 441.747, 1709.127 490.125, 1734.380 524.497 C 1759.744 559.019, 1798.658 578.880, 1844.500 580.702 C 1873.791 581.866, 1896.959 577.135, 1921.500 564.980 C 1958.288 546.759, 1983.172 514.186, 1990.623 474.500 C 1993.159 460.992, 1993.177 436.009, 1990.660 424 C 1979.562 371.053, 1940.757 333.150, 1885 320.798 C 1872.717 318.077, 1839.158 317.332, 1826 319.489 M 1111 322.647 C 1100.148 324.438, 1092.206 326.824, 1084.500 330.605 C 1074.627 335.451, 1062.644 344.548, 1056.769 351.656 L 1053 356.218 1053 340.609 L 1053 325 1041.750 324.819 C 1024.630 324.543, 992.807 324.859, 992.356 325.310 C 992.024 325.643, 991.615 545.958, 991.907 567.250 L 992 574 1022.456 574 L 1052.912 574 1053.241 503.250 C 1053.567 433.264, 1053.595 432.421, 1055.813 425.161 C 1059.122 414.336, 1062.542 408.298, 1069.058 401.782 C 1079.592 391.248, 1093.846 386.132, 1115.500 385.112 L 1128.500 384.500 1128.500 353.500 L 1128.500 322.500 1121 322.367 C 1116.875 322.294, 1112.375 322.420, 1111 322.647 M 1394.934 323.750 C 1394.448 329.308, 1394.053 370.076, 1394.470 371.735 L 1395.034 373.986 1460.499 374.243 L 1525.963 374.500 1515.924 386 C 1510.402 392.325, 1501.748 402.174, 1496.692 407.887 C 1464.990 443.711, 1457.659 452.019, 1437.869 474.561 C 1406.842 509.899, 1398.418 519.345, 1395.625 521.924 L 1393 524.349 1393 549.179 L 1393 574.009 1499.250 573.755 L 1605.500 573.500 1605.500 548 L 1605.500 522.500 1538.653 522.243 L 1471.805 521.986 1475.034 518.243 C 1476.810 516.184, 1480.341 512.250, 1482.882 509.500 C 1485.422 506.750, 1489.750 501.803, 1492.500 498.507 C 1495.250 495.211, 1499.750 490.011, 1502.500 486.953 C 1507.501 481.390, 1534.707 450.772, 1573.098 407.500 C 1584.321 394.850, 1596.315 381.226, 1599.752 377.224 L 1606 369.949 1605.986 348.724 C 1605.979 337.051, 1605.701 326.488, 1605.370 325.250 L 1604.767 323 1499.883 323 C 1442.198 323, 1394.970 323.337, 1394.934 323.750 M 1250 368.122 C 1228.432 369.875, 1208.189 382.196, 1196.804 400.500 C 1193.982 405.037, 1189.544 415.891, 1188.524 420.750 L 1187.841 424 1257.362 424 C 1295.598 424, 1327.086 423.663, 1327.335 423.250 C 1327.585 422.837, 1326.971 419.296, 1325.973 415.381 C 1321.449 397.646, 1309.513 382.635, 1294 375.170 C 1280.553 368.699, 1267.878 366.669, 1250 368.122 M 1836.500 372.435 C 1797.236 380.239, 1772.693 413.333, 1775.325 454.924 C 1776.675 476.250, 1784.383 493.701, 1798.549 507.500 C 1806.412 515.159, 1815.036 520.227, 1827 524.218 C 1836.018 527.226, 1837.286 527.388, 1852 527.407 C 1866.921 527.427, 1867.855 527.306, 1877 524.163 C 1890.207 519.624, 1898.250 514.567, 1907.042 505.276 C 1915.959 495.853, 1920.229 488.928, 1924.167 477.504 C 1931.546 456.096, 1929.953 431.588, 1919.847 411.028 C 1916.495 404.209, 1913.910 400.773, 1906.592 393.413 C 1898.851 385.629, 1896.088 383.582, 1888 379.641 C 1882.775 377.095, 1875.800 374.307, 1872.500 373.446 C 1864.051 371.242, 1845.171 370.711, 1836.500 372.435" stroke="none" fill="#2b3444" fill-rule="evenodd"/><path d="M 277.802 160.288 L 248.104 189.500 286.802 228.681 C 408.199 351.591, 454.398 398, 455.358 398 C 456.507 398, 514 340.996, 514 339.857 C 514 338.999, 508.641 333.533, 440.599 264.978 C 409.745 233.890, 367.268 191.028, 346.207 169.728 C 325.146 148.427, 307.821 131.017, 307.707 131.038 C 307.593 131.059, 294.136 144.221, 277.802 160.288 M 200.627 236.412 C 184.747 252.005, 171.922 265.229, 172.127 265.798 C 172.534 266.928, 216.617 311.582, 314.731 410.250 L 378.123 474.001 407.061 445.336 C 422.978 429.571, 436 416.241, 436 415.715 C 436 415.189, 429.813 408.583, 422.250 401.035 C 414.688 393.487, 368.325 346.967, 319.221 297.656 C 270.118 248.345, 229.843 208.013, 229.721 208.030 C 229.600 208.046, 216.507 220.818, 200.627 236.412 M 181.632 510.155 L 82.764 609.260 111.703 638.199 L 140.642 667.138 240.071 568.143 L 339.500 469.148 310.506 440.074 C 294.560 424.083, 281.285 411.011, 281.006 411.025 C 280.728 411.040, 236.009 455.648, 181.632 510.155" stroke="none" fill="#fb6204" fill-rule="evenodd"/></svg>');
  function experts() {
    const n = EXPERTS.length, inds = [...new Set(EXPERTS.map(e => e[4]))], locs = [...new Set(EXPERTS.map(e => e[5]))].sort();
    const chev = '<svg class="pz-public-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    // The Features and Solutions mega menus are not copied; here they open this prototype's own pages.
    const nav = '<header class="pz-public-nav"><div class="pz-public-nav-inner"><a class="pz-public-logo" href="#/" aria-label="Prezlo home"><img src="' + PREZLO_LOGO + '" alt="Prezlo" width="130" height="48"></a>' +
      '<nav class="pz-public-links" aria-label="Main navigation"><details class="pz-public-menu"><summary data-pp-go="/product/visibility">Features' + chev + '</summary></details><details class="pz-public-menu"><summary data-pp-go="/solutions">Solutions' + chev + '</summary></details><a href="#/docs">Docs</a><a href="#/pricing">Pricing</a><a href="#/journal">Blog</a></nav>' +
      '<div class="pz-public-actions"><a class="pz-public-signin" href="#/login">Sign In</a><a class="pz-public-cta" href="#/signup">Start 14-day trial</a></div></div></header>';
    const cards = EXPERTS.map((e, i) => '<a href="' + go(e[0] ? '/verified/' + e[0] : '/experts') + '" class="expert-card" data-pp-ex data-pos="' + i + '" role="listitem" data-pp-q="' + esc((e[2] + ' ' + e[3] + ' ' + e[4] + ' ' + e[6].join(' ')).toLowerCase()) + '" data-pp-l="' + esc(e[5].toLowerCase()) + '">' +
      '<div class="ec-top"><div class="ec-avatar-init">' + e[2].charAt(0).toUpperCase() + '</div><div class="ec-info"><h2 class="ec-name">' + e[2] + '</h2><p class="ec-headline">' + e[3] + '</p></div></div>' +
      '<div class="ec-meta"><span class="ec-industry">' + e[4] + '</span><span class="ec-location">&#128205; ' + e[5] + '</span></div>' +
      '<div class="ec-niches">' + e[6].map(x => '<span class="ec-niche">' + x + '</span>').join('') + '</div>' +
      '<div class="ec-footer"><span class="ec-cta">View profile &#8594;</span><span class="ec-badge">&#10003; Verified</span></div></a>').join('');
    return orig('pzo-e', 'ze-', '<div class="experts-page">' + nav +
      '<section class="ep-hero" aria-labelledby="ep-h1"><div class="ep-hero-inner"><p class="ep-eyebrow">Verified professionals</p><h1 class="ep-h1" id="ep-h1">Find Expert Professionals</h1>' +
      '<p class="ep-subtitle">Discover verified professionals on Prezlo. Search by name, industry, niche, or location.</p>' +
      '<div class="ep-search-bar" role="search"><svg class="ep-search-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
      '<input id="q-input" class="ep-search-input" type="search" placeholder="Search by name, niche, or keyword&#8230;" data-pp-filter="q" autocomplete="off" aria-label="Search experts by name, niche or keyword"></div></div></section>' +
      // "Today's Top Experts": Prezlo fills this strip from paid featured slots (buildFeaturedStripHtml); sample experts here.
      '<div class="fs-wrap"><div class="fs-inner"><span class="fs-label">&#11088; Today&#39;s Top Experts</span><div class="fs-track" id="fs-track">' +
      EXPERTS.map(e => '<a href="' + go(e[0] ? '/verified/' + e[0] : '/experts') + '" class="fs-item"><div class="fs-ring"><div class="fs-avatar-wrap"><div class="fs-avatar-init">' + e[2].charAt(0) + '</div></div></div><span class="fs-name">' + e[2].split(' ')[0] + '</span><span class="fs-ind">' + e[4] + '</span></a>').join('') +
      '</div><button class="fs-arrow fs-prev" data-pp-fs="-1" type="button" aria-label="Scroll left">&#8249;</button><button class="fs-arrow fs-next" data-pp-fs="1" type="button" aria-label="Scroll right">&#8250;</button></div></div>' +
      '<div class="ep-layout"><aside class="ep-sidebar" aria-label="Filters and navigation">' +
      '<div class="ep-sidebar-panel"><div class="ep-stats"><div class="ep-stat-pill"><span class="ep-stat-n" id="total-count">' + n + '</span><span class="ep-stat-lbl">Total</span></div><div class="ep-stat-pill"><span class="ep-stat-n" id="shown-count">' + n + '</span><span class="ep-stat-lbl">Showing</span></div><div class="ep-stat-pill"><span class="ep-stat-n">' + n + '</span><span class="ep-stat-lbl">On map</span></div></div></div>' +
      '<div class="ep-sidebar-panel"><div class="ep-panel-header"><span class="ep-panel-title">Filters</span></div><div class="ep-panel-body">' +
      '<label class="ep-sidebar-label" for="loc-input">Location</label><div style="position:relative;display:flex;gap:6px;align-items:center"><input id="loc-input" class="ep-sidebar-input" type="text" placeholder="Search a location&#8230;" list="loc-list" data-pp-filter="l" autocomplete="off" aria-label="Search location on map" style="flex:1;margin:0">' +
      '<button type="button" title="Search on map" style="flex-shrink:0;width:32px;height:32px;border:1px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#6b7280" aria-label="Search location"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></button></div>' +
      '<div style="font-size:11px;margin-top:4px;min-height:14px;color:#6b7280"></div><datalist id="loc-list">' + locs.map(l => '<option value="' + esc(l) + '">').join('') + '</datalist>' +
      '<label class="ep-sidebar-label" for="industry-select">Industry</label><select id="industry-select" class="ep-sidebar-select" aria-label="Filter by industry" data-pp-filter="i"><option value="">All industries</option>' + inds.map(x => '<option>' + x + '</option>').join('') + '</select>' +
      '<label class="ep-sidebar-label" for="location-select">Browse by city</label><select id="location-select" class="ep-sidebar-select" aria-label="Filter by city" data-pp-filter="c"><option value="">All locations</option>' + locs.map(x => '<option>' + x + '</option>').join('') + '</select></div></div>' +
      '<div class="ep-sidebar-panel ep-cat-panel"><div class="ep-panel-header"><span class="ep-panel-title">Industries</span></div><div class="ep-panel-body"><div class="ep-cat-chips">' + inds.map(x => '<a href="#/experts" class="ep-cat-chip" data-pp-ind="' + esc(x) + '">' + x + '</a>').join('') + '</div></div></div></aside>' +
      '<main class="ep-main" id="main-content"><div class="ep-toolbar"><div id="count-info" class="ep-count-info" aria-live="polite">1-' + n + ' of ' + n + ' experts</div><span class="ep-sort-label">&#128205; Near me first</span></div>' +
      '<div class="ep-grid" id="expert-list" role="list" aria-label="Expert profiles"><div id="empty-msg" class="ep-empty" style="display:none" role="status">No experts found. Try a different search or adjust your filters.</div>' + cards + '</div>' +
      '<div class="ep-map-card" id="map-section"><div class="ep-map-card-header"><div><div class="ep-map-title">Explore on Map</div><div class="ep-map-hint">Click anywhere to filter nearby experts (50 km radius)</div></div><button type="button" class="ep-map-toggle" data-pp-emap aria-expanded="false">Show map &#8595;</button></div>' +
      '<div class="ep-map-body" id="map-body"><div class="ep-map-skeleton" style="animation:none"><div class="ep-map-skeleton-icon" aria-hidden="true">&#128506;</div><span>Map preview: Dubai, Abu Dhabi, Riyadh</span></div></div></div></main></div>' +
      '<footer class="ep-footer" role="contentinfo"><p>&copy; 2026 Prezlo, verified entity data for people and AI systems &middot; <a href="#/experts">Experts</a> &middot; <a href="#/pricing">Pricing</a> &middot; <a href="#/privacy">Privacy</a></p></footer></div>');
  }

  /* ---------- /portfolios ---------- */
  const BRANDS = [['northstar-studio', 'N', NAME, 'Branding agency', HEAD, NICHES.slice(0, 3), 'Dubai', 4.7, 3, 1], ['', 'K', 'Kinfolk Studio', 'Interior design', 'Interior design studio for homes and hospitality', ['Residential', 'Hospitality', 'Styling'], 'Dubai', 4.8, 5, 1],
    ['', 'L', 'Lumen Pay', 'Payments', 'Payment links and invoicing for small businesses', ['Payment links', 'Invoicing'], 'Dubai', 0, 0, 1], ['', 'H', 'Hearth Coffee Co.', 'Coffee roaster', 'Specialty coffee roaster and cafés', ['Coffee', 'Wholesale', 'Cafés'], 'Sharjah', 4.6, 12, 0],
    ['', 'A', 'Atlas Legal', 'Legal services', 'Company formation and commercial contracts', ['Company formation', 'Contracts'], 'Abu Dhabi', 0, 0, 1], ['', 'F', 'Fieldnote Research', 'Market research', 'Customer interviews and market sizing for founders', ['Interviews', 'Market sizing'], 'Riyadh', 5, 2, 0]];
  function portfolios() {
    const cards = BRANDS.map(b => '<a href="' + go(b[0] ? '/portfolio/' + b[0] : '/portfolios') + '" class="pp-brand" data-pp-q="' + esc((b[2] + ' ' + b[3] + ' ' + b[4] + ' ' + b[5].join(' ')).toLowerCase()) + '"><span class="pp-row"><span class="pp-logo-sq sm">' + b[1] + '</span><span><span class="pp-row"><strong>' + b[2] + '</strong>' + (b[9] ? '<span class="pp-vmark" aria-label="Verified">' + tick + '</span>' : '') + '</span><span class="pp-meta">' + b[3] + '</span></span></span>' +
      '<span class="pp-sup">' + b[4] + '</span>' + chips(b[5], 'sm') + '<span class="pp-row-between pp-brand-foot"><span class="pp-meta">' + b[6] + (b[8] ? ' · ★ ' + b[7].toFixed(1) + ' (' + b[8] + ')' : '') + '</span><span class="pp-more">View →</span></span></a>').join('');
    return site('<div class="pp-dwrap"><header class="pp-dhero"><p class="pp-lbl accent">Brand &amp; Business Directory</p><h1>Verified brands and businesses</h1><p>Every profile is human-reviewed and structured for AI discoverability. Browse SaaS products, agencies, local businesses, and more.</p></header>' +
      '<form class="pp-search narrow" data-pp-bsearch><input type="search" placeholder="Search brands, products, categories..." aria-label="Search brands, products, categories"><button type="submit" class="pp-btn dark">Search</button></form>' +
      '<p class="pp-meta pp-listhead" data-pp-count>' + BRANDS.length + ' brands</p><div class="pp-bgrid3">' + cards + '</div><div class="pp-noresult" hidden><p class="pp-sup" data-pp-none>No brands found.</p><button type="button" class="pp-textlink" data-pp-clear>Clear search</button></div></div>');
  }

  /* ---------- /partners ---------- */
  const PCATS = [['media', 'Brand & media', 'Support for your brand, presence, and next story.'], ['technology', 'Technology & tools', 'Connect with tools and teams for your next stage.'], ['community', 'Community & workspaces', 'Places and networks to build alongside others.'], ['business', 'Business services', 'Support for setting up, funding, and growing your business.']];
  const PARTNERS = [['NXTSTAR', 'business', 'UAE business setup', 'Get support with UAE company formation, licensing, and business setup.', 'https://www.nxtstar.ae/'], ['Linkit', 'business', 'Business funding', 'Explore funding readiness and lender matching for UAE businesses.', 'https://letslinkit.com/'],
    ['Beevvy', 'community', 'Business opportunities', 'Discover relevant local customers, partners, creators, and opportunities.', 'https://beevvy.com/'], ['TechXoetic', 'technology', 'IT & cloud services', 'Modernize your business with cloud and custom technology.', 'https://techxoetic.com/'],
    ['Feel Your Presence', 'media', 'Brand & growth', 'Build your brand through strategy, content, and automation.', 'https://feelyourpresence.com/'], ['Nine Dots', 'technology', 'Digital development', 'Create websites, mobile apps, and digital experiences.', 'https://www.9dotsmarketing.com/'],
    ['Slide', 'technology', 'Messaging automation', 'Automate Instagram and WhatsApp conversations and follow-ups.', 'https://slide.synquic.com/'], ['Joblynn', 'technology', 'Hiring & careers', 'Connect with candidates, jobs, and internships.', 'https://www.joblynn.com/'],
    ['PRNEWS.IO', 'media', 'Media placement', 'Find and book sponsored articles in online publications.', 'https://prnews.io/'], ['Prsoname', 'media', 'PR & media outreach', 'Get PR advisory and media outreach support for your next story.', 'https://prsoname.com/'],
    ['Vyzr.ai', 'technology', 'Voice & customer support', 'Handle customer calls, WhatsApp, and chat with AI.', 'https://vyzr.ai/'], ['Ignyte', 'community', 'Startup network', 'Connect with investors, mentors, and startup opportunities.', 'https://www.ignyte.ae/'],
    ['DFHQ', 'community', 'Founder community', 'Find workspaces and connect with Dubai’s founder community.', 'https://dfhq.spaces.nexudus.com/'], ['Cence', 'technology', 'Offers & card rewards app', 'Find offers and discounts across the UAE and see which of your cards to use before you spend.', 'https://cencepay.com/'],
    ['Wavelink', 'business', 'NFC cards & review stands', 'Share your details or review page with one tap, using NFC smart cards and review stands.', 'https://getwaved.ai/'], ['Sleek Solutions', 'media', 'Media agency', 'Explore Sleek Solutions’ work on Instagram.', 'https://www.instagram.com/sleeksolutionssltd/']];
  function partners() {
    return site('<div class="pp-dwrap"><header class="pp-dhero left"><p class="pp-lbl accent">The Prezlo network</p><h1>Better, together.</h1><p>Tools, teams, and communities to support your next step.</p></header>' +
      PCATS.map(c => { const ps = PARTNERS.filter(p => p[1] === c[0]); return '<section class="pp-pcat"><div class="pp-row-between pp-pcat-h"><div><h2>' + esc(c[1]) + '</h2><p class="pp-sup">' + c[2] + '</p></div><span class="pp-meta">' + ps.length + ' partners</span></div><div class="pp-pgrid">' +
        ps.map(p => '<article class="pp-partner"><span class="pp-plogo">' + p[0].charAt(0) + '</span><span class="pp-lbl">' + esc(p[2]) + '</span><h3>' + esc(p[0]) + '</h3><p class="pp-sup">' + p[3] + '</p><a href="' + p[4] + '" target="_blank" rel="noopener noreferrer" class="pp-textlink" aria-label="Visit ' + esc(p[0]) + ' website">Visit website ↗</a></article>').join('') + '</div></section>'; }).join('') +
      '<section class="pp-card pp-member"><div><h2>More to discover in your workspace</h2><p class="pp-sup">Explore partner benefits in Partner Specs. Offers are coming soon.</p></div><a href="#/app/partner-specs" class="pp-textlink">Explore Partner Specs ↗</a></section></div>');
  }

  /* ---------- routes ---------- */
  views['/verified/' + U] = verified;
  views['/portfolio/' + U] = portfolio;
  views['/portfolio/' + U + '/blog'] = () => blog('portfolio');
  views['/verified/' + U + '/blog'] = () => blog('verified');
  views['/proof/' + U] = proof;
  views['/experts'] = experts;
  views['/portfolios'] = portfolios;
  views['/partners'] = partners;
  ARTS.forEach(a => { views['/a/' + a.slug] = () => article(a.slug); });
  Object.keys(SIGNALS).forEach(s => { views['/signal/' + U + '/' + s] = () => signal(s); });
  /* unknown article or signal addresses get Prezlo's "not found" answer */
  const dyn = () => {
    const r = route(); let m;
    if (views[r]) return false;
    if ((m = r.match(/^\/a\/([^/]+)$/))) { const s = m[1]; views[r] = () => article(s); return true; }
    if ((m = r.match(/^\/signal\/northstar-studio\/([^/]+)$/))) { const s = m[1]; views[r] = () => signal(s); return true; }
    return false;
  };
  addEventListener('hashchange', () => { if (dyn()) render(); });
  dyn();
  /* app.js rendered the first page before this file loaded */
  if (/^\/(verified|portfolio|proof|signal|a|experts|portfolios|partners)(\/|$)/.test(route()) && !document.querySelector('.pp-page,.pzo')) render();

  /* ---------- buttons elsewhere that lead here ---------- */
  const to = r => () => { location.hash = r; };
  const wire = () => {
    const set = (k, fn) => { if (!K_ACTIONS[k]) K_ACTIONS[k] = fn; };
    set('AI Proof page', to('/proof/' + U));
    set('Open public page', to('/verified/' + U));
    set('Preview public page', to('/verified/' + U));
    set('See your public page', to('/verified/' + U));
    set('View live page', to('/a/' + ARTS[0].slug));
    set('Open page ↗', b => { const row = b.closest('tr') || b.parentElement; location.hash = '/signal/' + U + '/' + (row && /Rebrand or refresh/.test(row.textContent) ? 'rebrand-or-refresh' : 'what-a-brand-workshop-should-cover'); });
  };
  if (document.readyState === 'complete') wire(); else addEventListener('load', wire);

  /* ---------- interactions inside these pages (Prezlo's own page scripts, rewritten as one delegated handler) ---------- */
  const copy = (text, done) => { try { if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {}); } catch (e) { /* preview only */ } if (done) D.toast(done); };
  const scrollTo = (el, off) => { if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' }); };
  const setTab = id => document.querySelectorAll('.pzo-f [data-pp-sec]').forEach(x => x.classList.toggle('zf-active', x.dataset.ppSec === id));
  function fabToggle(open) {
    const main = document.querySelector('[data-pp-fab]'); if (!main) return;
    main.classList.toggle('zv-pz-open', open); main.setAttribute('aria-expanded', String(open));
    main.querySelector('[data-pp-ico=open]').style.display = open ? 'none' : 'block';
    main.querySelector('[data-pp-ico=close]').style.display = open ? 'block' : 'none';
    document.querySelectorAll('.zv-pz-fab-option').forEach((el, i) => { if (open) setTimeout(() => el.classList.add('zv-pz-vis'), i * 55); else el.classList.remove('zv-pz-vis'); });
  }
  function projModal(i) {
    const p = PROJECTS[i], m = document.querySelector('[data-pp-pmodal]'); if (!m) return;
    m.querySelector('#proj-modal-img').src = 'assets/' + COVERS[i + 1];
    m.querySelector('#proj-modal-img').alt = p.title;
    m.querySelector('#proj-modal-title').textContent = p.title;
    m.querySelector('#proj-modal-client').innerHTML = '<span>Client:</span> ' + esc(p.client);
    m.querySelector('#proj-modal-tags').innerHTML = p.tags.map(t => '<span class="zv-proj-modal-tag">' + esc(t) + '</span>').join('');
    m.querySelector('#proj-modal-desc').textContent = p.desc;
    m.querySelector('#proj-modal-challenge-text').textContent = p.challenge;
    m.querySelector('#proj-modal-outcome-text').textContent = p.outcome;
    m.style.display = 'flex'; document.body.style.overflow = 'hidden';
    m.querySelector('[data-pp-pclose]').focus();
  }
  function projClose() { const m = document.querySelector('[data-pp-pmodal]'); if (m && m.style.display !== 'none') { m.style.display = 'none'; document.body.style.overflow = ''; } }
  function togglePost(b) {
    const i = b.dataset.ppPost, full = document.getElementById('full-' + i), prev = document.getElementById('preview-' + i), chev = document.getElementById('chevron-' + i);
    const open = full.style.display === 'none';
    full.style.display = open ? 'block' : 'none'; prev.style.display = open ? 'none' : ''; chev.classList.toggle('zv-open', open); b.setAttribute('aria-expanded', String(open));
  }
  addEventListener('hashchange', () => { document.body.style.overflow = ''; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') projClose();
    const t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('.pzo-v [data-pp-post], .pzo-v [data-pp-proj]')) { e.preventDefault(); t.click(); }
  });
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return;
    if (t.closest('[data-pp-copytext]')) { copy(SHARE + ' ' + PROOF_URL, 'Copied'); D.close(); return; }
    if (!t.closest('.pp-page,.pzo')) return;
    let b;
    if ((b = t.closest('[data-pp-scroll]'))) { const el = document.getElementById(b.dataset.ppScroll); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if ((b = t.closest('[data-pp-copy]'))) {
      copy(b.dataset.ppCopy, b.dataset.ppDone);
      if (b.dataset.ppSwap && !b.dataset.ppOrig) { b.dataset.ppOrig = b.innerHTML; b.innerHTML = b.dataset.ppSwap; setTimeout(() => { b.innerHTML = b.dataset.ppOrig; delete b.dataset.ppOrig; }, 2000); }
      return;
    }
    if ((b = t.closest('[data-pp-map]'))) { const m = document.getElementById('pm-map-wrap'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden)); b.textContent = m.hidden ? 'Show map ↓' : 'Hide map ↑'; return; }
    if ((b = t.closest('[data-pp-emap]'))) { const m = document.getElementById('map-body'), open = m.classList.toggle('ze-open'); b.setAttribute('aria-expanded', String(open)); b.innerHTML = open ? 'Hide map &#8593;' : 'Show map &#8595;'; return; }
    if ((b = t.closest('[data-pp-fs]'))) { const tr = document.getElementById('fs-track'); tr.scrollBy({ left: +b.dataset.ppFs * 240, behavior: 'smooth' }); return; }
    if ((b = t.closest('[data-pp-go]'))) { e.preventDefault(); location.hash = b.dataset.ppGo; return; }
    if ((b = t.closest('[data-pp-ind]'))) { e.preventDefault(); const s = document.querySelector('[data-pp-filter=i]'); s.value = b.dataset.ppInd; document.querySelectorAll('[data-pp-ind]').forEach(x => x.classList.toggle('ze-active', x === b)); efilter(); return; }
    if ((b = t.closest('[data-pp-rf]'))) { const g = b.parentElement, n = +b.dataset.ppRf; g.dataset.v = n; g.querySelectorAll('[data-pp-rf]').forEach(s => s.classList.toggle('zf-on', +s.dataset.ppRf <= n)); return; }
    if ((b = t.closest('[data-pp-sec]'))) { scrollTo(document.getElementById('section-' + b.dataset.ppSec), 72); setTab(b.dataset.ppSec); return; }
    if ((b = t.closest('[data-pp-faq]'))) {
      const item = b.closest('.zf-faq-item'), open = item.classList.contains('zf-open');
      document.querySelectorAll('.zf-faq-item.zf-open').forEach(x => { x.classList.remove('zf-open'); x.querySelector('.zf-faq-q').setAttribute('aria-expanded', 'false'); });
      if (!open) { item.classList.add('zf-open'); b.setAttribute('aria-expanded', 'true'); }
      return;
    }
    if ((b = t.closest('[data-pp-more]'))) { const c = b.closest('[data-proj-card]'), x = c.classList.toggle('zf-expanded'); b.setAttribute('aria-expanded', String(x)); b.querySelector('.zf-more-txt').textContent = x ? 'Show less' : 'Read more'; return; }
    if ((b = t.closest('[data-pp-post]'))) { togglePost(b); return; }
    if ((b = t.closest('[data-pp-pclose]')) || t.matches('[data-pp-pmodal]')) { projClose(); return; }
    if ((b = t.closest('[data-pp-proj]'))) { projModal(+b.dataset.ppProj); return; }
    if ((b = t.closest('[data-pp-fabopt]'))) { e.preventDefault(); const k = b.dataset.ppFabopt; D.toast(k === 'phone' ? 'Opens your phone app to call +971 50 123 4567' : k === 'mail' ? 'Opens your email app to ' + EMAIL : 'Opens the booking page'); fabToggle(false); return; }
    if ((b = t.closest('[data-pp-fab]'))) { fabToggle(b.getAttribute('aria-expanded') !== 'true'); return; }
    if ((b = t.closest('[data-pp-seal]'))) { e.preventDefault(); D.open({ eyebrow: 'Trust review', title: 'Checked by Prezlo', size: 'md', body: '<p class="pp-dpara">Prezlo checked this content against its content and trust standards. Claims are checked against the business\'s own facts, credentials, pages and evidence, and against external and internal sources, and claims without evidence were flagged and removed before publishing, so nothing here is invented or left vague. Links and sources are attached where they exist. What a business states about itself is its own account, not independent proof.</p><ul class="pp-checks">' + ["Checked against Prezlo's content and trust standards", "Claims checked against the business's own facts, credentials, pages and evidence, and external and internal sources", 'Claims without evidence were flagged and removed before publishing', 'Record tied to this exact text; later changes need a new check'].map(x => '<li>' + tick + '<span>' + x + '</span></li>').join('') + '</ul><p class="pp-meta">It is not an independent certification, legal advice, or an endorsement by any search or AI system.</p>', actions: D.closeBtn('Close') }); return; }
    if ((b = t.closest('[data-pp-etoggle]'))) { const body = b.nextElementSibling, open = body.hidden; body.hidden = !open; b.setAttribute('aria-expanded', String(open)); b.querySelector('.zr-chev').classList.toggle('zr-open', open); return; }
    if ((b = t.closest('[data-pp-esubmit]'))) {
      const box = b.closest('.zr-end'), ta = box.querySelector('[data-pp-etext]');
      b.disabled = true; b.textContent = 'Submitting…';
      setTimeout(() => { D.toast('Endorsement submitted! Your endorsement has been recorded and will appear shortly.'); ta.value = ''; box.querySelector('[data-pp-ecount]').textContent = '0/500'; b.textContent = 'Submit endorsement'; const tg = box.querySelector('[data-pp-etoggle]'); if (tg.getAttribute('aria-expanded') === 'true') tg.click(); }, 500);
      return;
    }
    if ((b = t.closest('[data-pp-share]'))) { e.preventDefault(); const li = b.dataset.ppShare === 'LinkedIn'; D.open({ eyebrow: 'Share your AI recognition', title: li ? 'Share on LinkedIn' : 'Post on X', size: 'sm', body: '<div class="dz-soft"><p>' + SHARE + '</p><p class="pp-meta pp-break">' + PROOF_URL + '</p></div><p class="pp-meta pp-dnote">' + (li ? 'LinkedIn opens in a new tab with your proof link ready to share.' : 'X opens in a new tab with this text and your proof link.') + ' Nothing is posted until you confirm there.</p>', actions: D.closeBtn('Cancel') + D.btn('Copy text', 'primary', 'data-pp-copytext') }); return; }
    if ((b = t.closest('[data-pp-clear]'))) { const f = document.querySelector('[data-pp-bsearch] input'); f.value = ''; bfilter(''); return; }
  });
  /* portfolio: the side and mobile tabs follow the section in view, as Prezlo's IntersectionObserver does */
  addEventListener('scroll', () => {
    if (!document.querySelector('.pzo-f')) return;
    let cur = null; document.querySelectorAll('.pzo-f section[id^="section-"]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id.slice(8); });
    if (cur) setTab(cur);
  }, { passive: true });
  document.addEventListener('submit', e => {
    const f = e.target;
    if (f.matches('[data-pp-review="v"]')) {
      e.preventDefault();
      const msg = document.getElementById('review-msg'), n = f.querySelector('[name=n]').value.trim(), c = f.querySelector('[name=c]').value.trim(), r = f.querySelector('input[name="rv-rating"]:checked');
      const show = (t, ok) => { msg.className = 'zv-review-msg ' + (ok ? 'zv-success' : 'zv-error'); msg.textContent = t; msg.style.display = 'block'; };
      if (!n || !c) return show('Please fill in your name and review.');
      if (!r) return show('Please select a star rating.');
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Submitting…';
      setTimeout(() => { show('Thank you for your review!', true); f.reset(); btn.disabled = false; btn.textContent = 'Submit Review'; }, 500);
    }
    if (f.matches('[data-pp-review="p"]')) {
      e.preventDefault();
      const msg = f.querySelector('[data-pp-msg]'), btn = f.querySelector('button[type=submit]'), stars = f.querySelector('.zf-rf-stars-row');
      btn.disabled = true; btn.textContent = 'Submitting…'; msg.className = 'zf-rf-msg'; msg.textContent = '';
      setTimeout(() => { msg.className = 'zf-rf-msg zf-rf-ok'; msg.textContent = '✓ Thank you! Your review has been received and will appear after review.'; f.reset(); stars.dataset.v = 5; stars.querySelectorAll('[data-pp-rf]').forEach(s => s.classList.add('zf-on')); btn.disabled = false; btn.textContent = 'Submit Review'; }, 500);
    }
    if (f.matches('[data-pp-bsearch]')) { e.preventDefault(); bfilter(f.querySelector('input').value); }
  });
  function bfilter(q) {
    q = q.trim().toLowerCase(); let n = 0;
    document.querySelectorAll('.pp-brand').forEach(c => { const ok = !q || c.dataset.ppQ.includes(q); c.hidden = !ok; if (ok) n++; });
    const cnt = document.querySelector('[data-pp-count]'); if (cnt) cnt.textContent = n + ' brand' + (n !== 1 ? 's' : '') + (q ? ' matching "' + q + '"' : '');
    const none = document.querySelector('.pp-noresult'); if (none) { none.hidden = n > 0; none.querySelector('[data-pp-none]').textContent = 'No brands found' + (q ? ' for "' + q + '"' : '') + '.'; }
  }
  document.addEventListener('input', e => {
    const t = e.target; if (!t.matches) return;
    if (t.matches('[data-pp-etext]')) { const box = t.closest('.zr-end'); box.querySelector('[data-pp-ecount]').textContent = t.value.length + '/500'; box.querySelector('[data-pp-esubmit]').disabled = t.value.trim().length < 20; return; }
    if (t.matches('[data-pp-filter]')) efilter();
  });
  /* /experts: search, location, industry and city narrow the cards, as Prezlo's applyFilter does */
  function efilter() {
    const v = k => { const el = document.querySelector('[data-pp-filter=' + k + ']'); return el ? el.value.trim().toLowerCase() : ''; };
    const q = v('q'), l = v('l'), ind = v('i'), city = v('c'); let n = 0;
    document.querySelectorAll('[data-pp-ex]').forEach(c => { const ok = (!q || c.dataset.ppQ.includes(q)) && (!l || c.dataset.ppL.includes(l)) && (!ind || c.dataset.ppQ.includes(ind)) && (!city || c.dataset.ppL === city); c.style.display = ok ? '' : 'none'; if (ok) n++; });
    const all = document.querySelectorAll('[data-pp-ex]').length;
    document.getElementById('shown-count').textContent = n;
    document.getElementById('count-info').textContent = n ? '1-' + n + ' of ' + n + ' experts' : '0 of ' + all + ' experts';
    document.getElementById('empty-msg').style.display = n ? 'none' : '';
  }
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('.pzo-e select[data-pp-filter]')) efilter(); });
})();
