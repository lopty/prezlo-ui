/* Optimize screens rebuilt from Prezlo: Website SEO (schema), Articles (press), Product updates (releases),
   Build citations (distribution), Link exchanges (backlinks), Work history (engine).
   Headings, labels, buttons and notes are copied from client/src/pages/profile-detail.tsx and the components each tab renders.
   Values are sample values for the demo profile, Northstar Studio. Only the look is new.
   Polish pass: one hierarchy per card (section title, sub-section .ro-sub, item rows .ro-row, meta), quiet folds
   (.ro-fold) instead of boxes in boxes, one action bar per block. Styles: the real-optimize.js block in polish.css. */
(function(){
 const sec=P.section, btn=P.btn;
 const link=l=>'<button type="button" class="k-link" data-k-action="'+l+'">'+l+'</button>';
 const tlink=l=>'<button type="button" class="ro-tlink" data-k-action="'+l+'">'+l+'</button>';
 const sub=t=>'<small class="p-sub">'+t+'</small>';
 const text=t=>'<p class="ro-text">'+t+'</p>';
 const meta=t=>'<p class="ro-meta">'+t+'</p>';
 const dot='<span class="ro-dot" aria-hidden="true">·</span>';
 const bar=(...p)=>'<div class="ro-bar">'+p.join('')+'</div>';
 const acts=(...p)=>'<div class="ro-acts">'+p.join('')+'</div>';
 // sub-section head inside a card: optional caps label, h3, one grey line, actions on the right
 const h=(t,d,right,o={})=>'<div class="ro-sub'+(o.first?' first':'')+'"><div>'+(o.cap?'<span class="k-eyebrow">'+o.cap+'</span>':'')+'<h3>'+t+'</h3>'+(d?'<p>'+d+'</p>':'')+'</div>'+(right?acts(right):'')+'</div>';
 // quiet fold inside a card (no box in a box): a row with Show / Hide
 const qf=(title,body,open)=>'<details class="ro-fold"'+(open?' open':'')+'><summary><span class="ro-sum">'+title+'</span></summary><div class="ro-fold-body">'+body+'</div></details>';
 const sum=(t,m)=>'<strong>'+t+'</strong>'+(m?'<small>'+m+'</small>':'');
 // top-level fold card
 const fold=(title,body,open)=>'<details class="k-card p-fold"'+(open?' open':'')+'><summary><h2>'+title+'</h2></summary>'+body+'</details>';
 const soft=(cap,body)=>'<div class="ro-soft">'+(cap?'<span class="ro-cap">'+cap+'</span>':'')+body+'</div>';
 // fixed-grid rows (like Visitor sessions). act=true puts the last cell on the right, also on phones.
 const list=(cols,headRow,rows,act)=>'<div class="ro-list'+(act?' ro-act':'')+'" style="--ro-cols:'+cols+'">'+(headRow?'<div class="ro-row ro-head">'+headRow.map(x=>'<span>'+x+'</span>').join('')+'</div>':'')+rows.map(r=>'<div class="ro-row">'+r.map(c=>'<div>'+c+'</div>').join('')+'</div>').join('')+'</div>';
 const it=(t,s,d)=>'<strong>'+t+'</strong>'+(s?'<small>'+s+'</small>':'')+(d?'<p>'+d+'</p>':'');
 const steps=(items,cls)=>'<ol class="ro-steps'+(cls?' '+cls:'')+'">'+items.map(x=>'<li class="'+(x[2]||'')+'"><strong>'+x[0]+'</strong>'+(x[1]?'<span>'+x[1]+'</span>':'')+'</li>').join('')+'</ol>';
 const stack=(...p)=>'<div class="ro-stack">'+p.join('')+'</div>';
 const tabs=(id,items)=>'<div class="ro-tabs">'+P.views(id,items)+'</div>';
 const field=(label,ph,type,val)=>'<label><span>'+label+'</span>'+(type==='textarea'?'<textarea rows="3" placeholder="'+ph+'">'+(val||'')+'</textarea>':type==='select'?'<select>'+ph.split('|').map(o=>'<option>'+o+'</option>').join('')+'</select>':'<input type="text" placeholder="'+ph+'" value="'+(val||'')+'">')+'</label>';
 const form=(...f)=>'<div class="k-form ro-form">'+f.join('')+'</div>';
 const track=(input,button)=>'<div class="p-tracker ro-track"><label class="p-field">'+input+'</label>'+button+'</div>';

 function canDo(connected){return h('What Prezlo can do')+K.table(['Action','Just looking','Connected'],[
  ['Read public pages and find problems','Yes','Yes'],['Prepare drafts','Yes','Yes'],['Publish a draft','No, you copy it','Only supported changes, after you approve the exact draft'],['Undo a published change','Not needed','Where supported, using the saved original'],['Change site code','No','Only with a connected repository and a change request you review']])+
  meta('You are '+(connected?'connected. Each fix still shows whether this website supports it.':'using public pages only.'))}

 /* ================= Website SEO (schema) ================= */
 // search-console-panel.tsx; seo-assistant.tsx (SeoAssistant, ResultsView, PageCard, RecheckAllBar); website-flow.tsx;
 // website-overview.tsx; site-scan-panel.tsx; trust-audit-panel.tsx; profile-detail.tsx 10826-11190 (Advanced structured data).
 P_SCREENS.schema=()=>{
  // Search performance (SearchConsolePanel). The workspace opens in a dialog in Prezlo; shown here as a fold.
  const days=['29 Oct','1 Nov','4 Nov','7 Nov','10 Nov','13 Nov','16 Nov','19 Nov','22 Nov','25 Nov'];
  const scQueries=[['brand strategy studio dubai','14','212','6.60%','8.4'],['rebrand agency uae','9','188','4.79%','11.2'],['northstar studio','8','23','34.78%','1.3'],['brand workshop dubai','5','140','3.57%','9.8'],['naming agency dubai','2','96','2.08%','17.5']];
  const scPages=[['https://northstar.studio/','19','341','5.57%','7.9'],['https://northstar.studio/services/brand-strategy','11','260','4.23%','9.1'],['https://northstar.studio/services/rebrands','6','198','3.03%','12.4'],['https://northstar.studio/workshops','4','151','2.65%','10.6']];
  const scTable=(first,rows)=>K.table([first,'Clicks','Impressions','CTR','Provider position'],rows);
  const search=sec('Search performance','Connect search accounts to read your website’s reported search data.',
   qf(sum('Your website in search','Provider-reported performance. Connecting does not change your website or submit URLs.'),
    list('minmax(0,1fr) auto',['Search data provider','Status'],[[P.plat('google','Google')+'<small>Google Search Console</small>',K.pill('Coming soon')],[P.plat('bing','Bing')+'<small>Bing Webmaster Tools</small>',K.pill('Connected','good')]],true)+
    h('Choose the right website property','Authorize read-only Bing access, or use a Bing Webmaster API key. Prezlo only calls reporting endpoints.',btn('Reconnect Bing')+btn('Use API key'),{cap:'Account access'})+
    form(field('Website property','https://northstar.studio/|Choose a verified property','select'),field('Reporting window','28 completed calendar days|7 completed calendar days|90 completed calendar days','select'))+
    bar(btn('Use this property'),btn('Sync search data'),link('Refresh properties'))+meta('Manual refresh · no AI credits · limited to once a minute')+
    h('Bing reported traffic · all included surfaces','2026-10-29 → 2026-11-25 · synced 26/11/2026, 07:40:12 · https://northstar.studio/')+
    '<div class="ro-stats4">'+K.stats([['Clicks','38'],['Impressions','659'],['Click-through rate','5.77%'],['Average position','10.2']])+'</div>'+
    '<div class="ro-chart"><span class="ro-cap">Reported clicks over time</span>'+C.line({title:'Daily reported clicks',labels:days,series:[{name:'Clicks',values:[2,3,4,3,5,4,6,3,4,4]}],fmt:v=>v})+'</div>'+
    tabs('scTab',[['Top queries ('+scQueries.length+')',scTable('Query',scQueries)],['Top pages ('+scPages.length+')',scTable('Page',scPages)]])+
    bar(link('Show more rows'))+
    qf('Data coverage and reporting differences',text('Overall totals are not calculated from the top query or page lists. Missing data is not treated as zero, and Google and Bing totals are not combined.'))+
    qf('Disconnect Bing Webmaster Tools',text('Removes this profile’s saved search report and encrypted credentials from Prezlo. Your website and search-engine account are unchanged.')+btn('Disconnect and remove saved data'))),
   btn('Open search performance',true));

  // WebsiteFlow header
  const wbHead='<section class="k-card"><div class="p-sec-head"><div><h2>northstar.studio</h2></div>'+acts(link('Change website address'),link('Website overview'))+'</div>';

  // WebsiteOverview (step -1)
  const overview=
   '<div class="ro-next"><div><span class="k-eyebrow">Next step</span><h3>Review your saved changes</h3><p>2 drafts are waiting for review. Open the exact changes before choosing what goes live.</p></div>'+btn('Review drafts',true)+'</div>'+
   '<div class="ro-bar ro-dots">'+link('24 saved pages →')+dot+'<span class="ro-meta">9 recorded findings</span>'+dot+link('2 drafts to review →')+'</div>'+
   list('minmax(170px,.75fr) minmax(0,1.7fr) auto',['Task','What it does',''],[
    [it('1. Audit website'),'<p>Find your pages through the sitemap and links. See what needs fixing.</p>',link('View audit →')],
    [it('2. Review & publish fixes'),'<p>Review page changes, choose what to apply, then check the live result.</p>',link('Review fixes →')],
    [it('3. Create files or pages'),'<p>Prepare technical SEO files, or plan a new page around buyer questions.</p>',link('Choose what to create →')]],true);

  // Audit website: scan (step 0) and What we found (step 1)
  const findings=[
   ['Some pages have no description for search results.','5 page(s) affected.','Write a short search description for each page that says what it offers and who it is for.',['https://northstar.studio/workshops','https://northstar.studio/naming']],
   ['Some pages have no main heading.','3 page(s) affected.','Add one main heading that names the page topic.',['https://northstar.studio/about']],
   ['Some images have no written description.','8 page(s) affected.','Add a short written description to each image.',[]]];
  const audit=
   h('Scan your website','Prezlo follows your sitemap and public links to find pages and SEO issues.','',{first:true})+
   text('Prezlo reads up to 300 discoverable public pages on northstar.studio: its titles, headings, text and links. This is free and uses no credits, and nothing on your site is changed.')+
   soft('','<strong class="ro-it">Your site was scanned: 24 pages read.</strong>'+meta('2 could not be read. Coverage depends on discoverable links, your sitemap and public access. Unlisted or blocked pages may be missing.')+bar(btn('Review audit results'),link('Scan again (free)')))+
   h('What we found','24 pages read. Only discoverable public pages are included.',btn('Review page fixes',true))+
   '<div class="ro-score">'+C.gauge(72,'/ 100 from the page checks')+'<div>'+text('Fixed something on your site? Read your live pages again to see what is solved. This is free and uses no credits.')+btn('Check my live pages again (free)')+'</div></div>'+
   h('Fix first','','<span class="ro-meta">1 to 3 of 9</span>')+
   '<div class="ro-findings">'+findings.map(f=>qf(sum(f[0],f[1]),soft('',text(f[2])+f[3].map(u=>meta(u)).join('')))).join('')+'</div>'+
   bar(link('Previous'),link('Next 3 findings'))+
   qf('Check claims and supporting evidence (optional)',h('Trust & evidence audit','Check what your pages claim, what supports those claims, and whether your positioning is clear and consistent.','',{first:true})+form(field('Pages or public profiles to review (up to 3, one per line)','https://your-website.com/services','textarea'))+meta('Uses your approved business facts and evidence approved for public use. Findings and suggested wording need your review; your live pages are not changed.')+bar(btn('Check trust and evidence')))+
   qf('Passed checks and scan coverage','<span class="ro-cap">Looks fine</span><p class="ro-ok">✓ Every checked page has a title.</p>'+meta('A check only covers what Prezlo could read. Unchecked pages are not counted as passing.'));

  // Review & publish fixes (step 2) with the saved pages table, then step 3 and step 4
  const pages=[[58,'Workshops | Northstar Studio','https://northstar.studio/workshops','2 critical on live page','Draft ready · not published'],[66,'Naming','https://northstar.studio/naming','3 live warnings','Draft ready · not published'],[74,'About Northstar Studio','https://northstar.studio/about','1 live warning','Live page checked'],[88,'Brand strategy for growing businesses','https://northstar.studio/services/brand-strategy','No live issues','Live page checked'],[91,'Northstar Studio | Brand strategy studio in Dubai','https://northstar.studio/','No live issues','Published · awaiting check']];
  const pageTable=
   '<div class="ro-statusbar"><div><strong>2 pages need attention</strong><small>Warnings reflect your live pages. Drafts must be published first.</small></div>'+acts(btn('Check all pages again'),btn('Review fixes for 2 pages',true))+'</div>'+
   K.table(['SEO','Page','Live issues','Status',''],pages.map(p=>['<strong class="ro-score-n">'+p[0]+'</strong>','<span class="ro-cell">'+p[1]+sub(p[2])+'</span>',K.pill(p[3],p[3]==='No live issues'?'good':p[3].includes('critical')?'bad':'warn'),K.pill(p[4]),link('Review')]));
  const review=
   h('Review & publish fixes','Open a page to review its suggested changes. Publishing options depend on your website connection.','',{first:true})+pageTable+
   '<div class="ro-folds">'+
   qf('More ways to improve this website',bar(link('Rewrite page content'),link('Technical diagnosis and repairs')))+
   qf('Improve page content',
    bar(link('← Back'))+text('Prepare a draft for review. Your connection determines whether it can be published directly or copied into your website editor.')+
    list('minmax(180px,.8fr) minmax(0,1.6fr)',['Suggestion','Why this is suggested'],[['<label class="ro-check"><input type="checkbox"> <strong>Rewrite: Workshops</strong></label>','<p>The page does not say who the workshop is for or how long it runs.</p>'],['<label class="ro-check"><input type="checkbox"> <strong>Rewrite: Naming</strong></label>','<p>The page has no search description and no main heading.</p>']])+
    form(field('What would you like to improve?','For example: explain my services more clearly on my homepage'))+
    meta('Include a page address if you have one. Use your own words; you do not need SEO knowledge.')+
    '<div class="ro-bar ro-col">'+link('Use example: Make my homepage explain who I help and what I offer.')+link('Use example: Improve my service page using only my approved business facts.')+'</div>'+
    soft('Before you start','<p class="ro-text">This request prepares text for review. It does not change your live website.</p><p class="ro-it">Task limit: up to 60 credits. Balance: 420 credits.</p>'+qf('How the cost works',text('Each prepared page costs 10 credits. Each link batch costs 5 credits. You pay for prepared drafts, even if you do not publish them. Blocked drafts are refunded. Related link changes may be prepared within the limit.'))+bar(btn('Prepare drafts (up to 60 credits)',true)))+
    qf('Other findings and tasks',text('These are separate from the text drafts selected above. Review them with your website editor, or use the code workspace if a repository is connected.')+'<p class="ro-it">Some images have no written description.</p>'+text('Add a short written description to each image.')))+
   qf('Review before it goes live',
    text('Drafts prepared for 2 pages. Nothing was published.')+
    steps([['Read the Workshops page','','done'],['Prepared a draft for the Workshops page','','done'],['Checks finished','','done']])+
    meta('Credits charged for this task: 20.')+
    form(field('Draft to review','Workshops (draft)|Naming (draft)','select'))+
    soft('Draft','<strong class="ro-it">Workshops</strong>'+meta('https://northstar.studio/workshops')+'<p class="ro-text ro-draft">Half-day and full-day brand workshops for founders and leadership teams in Dubai.</p>'+meta('This replaces the page text below.')+bar(btn('Edit page, description and FAQs')))+
    qf('Copy or inspect draft HTML',text('Exact draft text'))+
    qf('Original text',text('The page text before this draft.'))+
    qf('Ask Prezlo to correct this draft',form(field('What should change?','Describe the incorrect steps, missing sections or changes you need. Attach approved facts or sources to your business knowledge for factual corrections.','textarea'))+meta('Corrections and direct editing are free. A new version is prepared for review; nothing is published automatically.')+bar(btn('Prepare corrected version')))+
    h('Checks before publishing')+'<p class="ro-ok">✓ No blocking findings were recorded by the draft checks.</p>'+
    qf('Publishing support for this site',canDo(false))+
    soft('',text('This text has not been sent to your website. Copy it into your website editor, then check the updated live page.')+bar(link('Check my live page (free)'),link('Review connection options'),link('Skip this draft'),link('Request edits as a new draft'))))+
   qf('Done, and checked',text('Your live page was checked.')+'<p class="ro-ok">The recorded live checks passed.</p>'+meta('Only the checks listed in this result were verified.')+bar(link('Open the live page')))+
   '</div>';

  // Create files or pages (step 5)
  const create=h('What would you like to create?','','',{first:true})+
   list('minmax(170px,.75fr) minmax(0,1.7fr) auto',['Create','What it does',''],[
    [it('Technical SEO files'),'<p>Review structured data and available crawler files. Download them or publish through a supported connection.</p>',link('Open files →')],
    [it('A new website page'),'<p>Choose a buyer question or a gap in your website, prepare a draft, then review it before publishing.</p>',link('Plan a page →')],
    [it('A new article'),'<p>Choose the buyer questions to answer, plan the article, then have Prezlo write it as a draft. You review it before anything is published.</p>',link('Plan an article →')]],true)+
   '<div class="ro-folds">'+qf(sum('Technical SEO files','Choose one task. Your saved work stays available when you close this window.'),
    list('minmax(0,1fr) auto',['File or output',''],[[it('Structured data'),link('Copy script')],[it('Export page metadata'),link('Export page metadata')],[it('Machine-readable pages'),link('Machine-readable pages')],[it('llms.txt'),link('llms.txt')],[it('Website articles (drafts and publishing)'),link('Website articles (drafts and publishing)')]],true)+
    qf('What about the schema already on my Prezlo profile?',text('That schema describes your Prezlo page. This package is for your own website. Review existing structured data before installation.'))+bar(link('Wrong stack?')))+'</div>';

  const flow=wbHead+P.views('wsFlow',[['Website overview',overview],['Audit website',audit],['Review & publish fixes',review],['Create files or pages',create]])+'</section>';

  // Utilities: history, more tools, tools menu, article publishing, connection settings
  const tools=[['Website connection','Manage access and publishing.'],['Detailed website plan','Review page opportunities and priorities.'],['Business facts','Manage the facts behind your pages.'],['Existing page suggestions','Review improvements to current pages.'],['Site structure & technical issues','Inspect crawl and structure findings.'],['Structured data & crawler files','Prepare schema, robots.txt and other files.'],['Review other prepared changes','Open saved changes for approval.'],['Discuss a goal','Describe what you want to improve.'],['Saved scan details','Revisit previous website scans.']];
  const utils=sec('Website history','Your saved scans, tasks and drafts.',
   list('minmax(0,1.4fr) minmax(80px,.5fr) minmax(100px,.5fr)',['Saved scans','Status','Date'],[[it('https://northstar.studio'),K.pill('done','good'),'<span class="ro-meta">24/11/2026</span>'],[it('https://northstar.studio'),K.pill('done','good'),'<span class="ro-meta">10/11/2026</span>']],true)+
   meta('24 pages checked in this audit. Submitted changes still need live verification.')+
   '<div class="ro-folds">'+qf('More tools',bar(link('Business facts'),link('Automatic articles'),link('Advanced website tools')))+'</div>',
   acts(link('Drafts & history'),link('Scan again')));
  const toolsFold=fold('Website tools',list('minmax(200px,.9fr) minmax(0,1.5fr) auto',['Tool','What it does',''],tools.map(t=>[it(t[0]),'<p>'+t[1]+'</p>',link('Open')]),true));
  const articlesFold=fold('Article publishing',text('Manage article publishing separately from page changes.')+text('Automatic articles use your saved website publishing connection and approved business knowledge. This is separate from repairing existing pages. Growth and explicit activation are required; connecting alone starts nothing.')+bar(link('Open Growth Autopilot and delivery reports')));
  const conn=fold('Connection & publishing options',soft('Reading public pages only','<strong class="ro-it">Check pages and prepare text</strong><p class="ro-text">You can scan public pages and prepare drafts. You or your website editor will copy approved text onto your site. A connection is not required to start checking pages.</p>'+bar(link('Manage connection'),link('Change website address')))+meta('Prezlo never changes your site without your approval of that exact change.')+canDo(false));

  // Advanced structured data
  const wp=['Install the "WPCode" plugin (or "Insert Headers and Footers")','Go to Code Snippets → Add New','Paste the JSON-LD script tag','Set Location to Site Wide Header','Save & Activate'];
  const code='<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@graph": [\n    { "@type": "Organization", "name": "Northstar Studio", "url": "https://northstar.studio",\n      "sameAs": ["https://www.linkedin.com/company/northstar-studio"] },\n    { "@type": "WebSite", "url": "https://northstar.studio" },\n    { "@type": "Service", "name": "Brand strategy", "areaServed": "Dubai" }\n  ]\n}\n</script>';
  const install=text('Paste this code into your website\'s <code>&lt;head&gt;</code> to tell AI tools that your website and your Prezlo profile are the same person.')+
   tabs('schemaView',[
    ['Schema Code',h('JSON-LD structured data','',btn('Refresh')+btn('Copy'),{first:true})+K.code(code)+meta('3 entities in schema, Auto-generated from your Prezlo profile data.')],
    ['Installation Guide',h('Installation instructions','','',{first:true})+form(field('Platform','WordPress|Wix|Squarespace|Webflow|Shopify|Ghost|HTML / Custom','select'))+steps(wp.map(s=>[s]),'ro-num')]])+
   h('Push to connected site','No sites connected yet. Connect a site in the Website tab, then come back here to auto-push schema updates.');
  const identity=h('Wikidata Entity ID','Link an existing Wikidata entry to your profile.','',{first:true})+track('<span class="sr-only">Wikidata ID</span><input type="text" placeholder="e.g. Q12345">',btn('Save'))+meta('Don\'t have a Wikidata entry yet? '+link('Create one free →'))+
   h('AI-enhanced schema','Provide your website URL and AI will scan it to enrich your schema with certifications, awards, testimonials, and additional structured data.',K.pill('Free'))+track('<span class="sr-only">Website</span><input type="text" placeholder="https://yourwebsite.com">',btn('Analyze & Enhance',true));
  const about=h('What does this schema actually do?','Tells AI models exactly who you are, so they don\'t confuse you with someone else, and makes you eligible for rich results like FAQ boxes and star ratings.','',{first:true})+
   list('minmax(180px,.7fr) minmax(0,1.8fr)',null,[[it('Identity confirmation'),'<p>sameAs links tell AI: this LinkedIn/Twitter/Wikidata entry is the same person as this website.</p>'],[it('Rich results eligibility'),'<p>FAQ boxes, star ratings, and People Also Ask results require properly structured schema to appear.</p>'],[it('Knowledge graph entry'),'<p>Google and AI models build entity profiles from schema, used when generating AI answers about you.</p>']])+
   '<div class="ro-folds">'+qf('What does each part of the schema do?',list('minmax(180px,.7fr) minmax(0,1.8fr)',null,[
    ['<code>Person / Organization</code>','<p>Declares your core identity, name, description, job title, and all your sameAs links (LinkedIn, Twitter, Wikidata). This is the root entity that AI models use to build a profile of you. The sameAs and knowsAbout fields are highest-leverage.</p>'],
    ['<code>WebSite</code>','<p>Tells search engines what your website is, who authored it, and its search URL pattern. Links the site back to you as the creator, critical for brand identity in AI-powered search.</p>'],
    ['<code>WebPage</code>','<p>Per-page context. Each page type (AboutPage, ContactPage, ProfilePage) gets extra signals so AI can categorise what the page is about and link it to the right entity.</p>'],
    ['<code>Service</code>','<p>Structured description of what you offer, service name, provider, area, and description. Helps AI models recommend you specifically when someone asks about your service category.</p>'],
    ['<code>FAQPage</code>','<p>Makes your FAQ content eligible for \'People Also Ask\' boxes in Google. AI models also use FAQPage markup to extract authoritative Q&amp;A pairs attributed to you.</p>']]))+'</div>';
  const advanced=fold('Advanced structured data',text('Connect your identity and manage website markup.')+P.views('schemaPanel',[['Install on your site',install],['Identity and enrichment',identity],['How it works',about]]));

  return search+flow+utils+toolsFold+articlesFold+conn+advanced};

 /* ================= Articles (press) ================= */
 // profile-detail.tsx 8661-8838
 P_NOTES.press='Articles you publish here. Shown publicly on your profile and used to build AI authority.';
 P_SCREENS.press=()=>{
  const create=sec('Create an article','Articles appear on your public profile straight away and help AI tools understand your expertise.',
   P.views('artMode',[
    ['Write with AI','<div class="ro-gap"><label class="ro-label" for="o-art-topic">Topic (optional)</label>'+track('<input id="o-art-topic" type="text" placeholder=\'For example: "Why personalization matters in B2B"\'>',btn('Write and publish',true))+meta('Free. Leave the topic blank and Prezlo picks one based on your expertise.')+'</div>'],
    ['Write it myself','<div class="ro-gap">'+form(field('Title','Give your article a clear title'))+'<div class="k-form ro-form"><label><span class="ro-lab-row">Article '+link('Add a link')+'</span><textarea rows="6" placeholder="Write your article here. Highlight text, then choose Add a link to turn it into a hyperlink."></textarea></label></div>'+bar(btn('Publish article',true))+'</div>']]));
  const arts=[['What a brand workshop should cover before a rebrand','Brand workshops','Nov 24, 2026',true],['How growing service businesses in Dubai choose a brand strategy partner','Brand strategy','Nov 21, 2026',true],['Signs your business has outgrown its name','Naming','Nov 18, 2026',false],['Rebrand or refresh: how to tell which one you need','Rebrands','Nov 14, 2026',true],['What to prepare before your first brand strategy session','Brand strategy','Nov 11, 2026',false],['Why naming checks need to start before design','Naming','Nov 7, 2026',false],['Running a brand workshop with a remote leadership team',null,'Nov 4, 2026',true],['How to brief a brand strategy studio','Brand strategy','Oct 31, 2026',false],['What a rebrand timeline usually looks like','Rebrands','Oct 28, 2026',true],['Positioning questions to answer before you rename','Naming','Oct 24, 2026',false]];
  const more='<button type="button" class="ro-more" data-k-action="More actions" aria-label="More actions" title="More actions">•••</button>';
  const list_='<section class="k-card"><div class="p-sec-head"><div><h2>Prezlo articles <span class="ro-count">12</span></h2><p>Published on your Prezlo profile. Links and posts on other websites are managed under Distribution.</p></div></div>'+
   K.table(['Title','Topic','Published','LinkedIn',''],arts.map(a=>[tlink(a[0]),'<span class="ro-quiet">'+(a[1]||'None')+'</span>','<span class="ro-quiet ro-nw">'+a[2]+'</span>',a[3]?K.pill('Shared','good'):'<span class="ro-quiet ro-nw">Not shared</span>',more]))+
   bar(link('Show 2 more (2 remaining)'))+
   '<div class="ro-folds">'+qf('More actions',bar(link('Read article'),link('View live page'),link('Ask for mentions'),link('Share on LinkedIn'),link('Share to LinkedIn Page'),link('Edit article'),link('Delete article')))+'</div></section>';
  const read=fold('What a brand workshop should cover before a rebrand',meta('Published November 24, 2026')+text('The decisions a leadership team should settle in a workshop before any design work starts.')+
   soft('','<strong class="ro-it">Make it human</strong><p class="ro-text">Add one specific fact, client name, or opinion so it doesn\'t read as generic.</p>')+bar(btn('Copy for pasting',true)));
  const why=sec('Why publish articles','','<div class="ro-points">'+[['Be recommended more often.','Original content on your verified profile helps AI models understand your expertise.'],['Build a connected record.','Articles link to your other published content, so your work reads as one body of knowledge.'],['Sound like you.','Each article uses a different style and angle, so your profile does not read like a template.']].map(p=>'<div><strong>'+p[0]+'</strong><p>'+p[1]+'</p></div>').join('')+'</div>');
  return create+list_+read+why};

 /* ================= Product updates (releases) ================= */
 // profile-detail.tsx 6661-6664 and ReleasesTab (3744)
 P_NOTES.releases='Version history and changelog entries. Shown publicly under Releases on tool profiles.';
 P_SCREENS.releases=()=>sec('Product Releases','Log new features, updates, and version releases. These appear on your public portfolio page and in your structured schema, giving AI a clear picture of your product\'s evolution.',
  '<p class="ro-empty">No releases yet. Add your first version below.</p>'+
  soft('Untitled release','<div class="k-form ro-form ro-form3">'+field('Version','e.g. 2.1.0')+field('Date','e.g. May 2025')+field('Release Title','e.g. Grid Analysis & Sentiment Layer')+'</div>'+form(field('Description','Briefly describe what changed and why it matters to users.','textarea'))+form(field('Features / Changes','Feature or change 1'))+bar(link('Add feature')))+
  '<div class="ro-foot">'+btn('Add Release')+btn('Save Releases',true)+'</div>');

 /* ================= Build citations (distribution) ================= */
 // profile-detail.tsx 9798-10256; backlink-discovery.tsx; free-backlink-sites.tsx; distribution-outreach-panel.tsx;
 // linkedin-connect-panel.tsx (+ customer-linkedin-page, linkedin-auto-comment, linkedin-comment-drafts); reddit-studio.tsx
 P_NOTES.distribution='Publishes your entity data to external directories and citation sources AI crawlers use. Not displayed on this profile page itself.';
 P_SCREENS.distribution=()=>{
  const pr=p=>K.pill(p,p==='High'?'bad':p==='Medium'?'warn':'neutral');
  const plan=[['Day 1','Brand strategy studio listing','Clutch','High','Live ↗'],['','Company page update','LinkedIn','Medium','Done'],['Day 2','How we run a brand workshop','Medium','Medium','Live ↗'],['Day 3','Rebrand checklist for service businesses','Substack','Low','Skipped'],['Day 5','Studio profile with services and location','Crunchbase','Medium',''],['Day 6','Answer: how long does a rebrand take?','Quora','Low',''],['Day 7','Naming process explained','Medium','Low','']];
  const overview=stack(
   '<div class="ro-stats3">'+K.stats([['Entity nodes','14','9 verified live'],['Plan progress','3 / 7','completed'],['Coverage','64%','verified']])+'</div>',
   sec('This week\'s publishing plan','Show up where buyers compare brand strategy studios in Dubai.',
    C.meter('Published this week',3,7)+
    '<div class="ro-next"><div><span class="k-eyebrow">Up next · Day 4</span><h3>Brand workshop guide for founders</h3><p class="ro-pmeta">Medium '+pr('High')+'</p></div>'+acts(link('Skip'),btn('Prepare and review',true))+'</div>'+
    K.table(['Day','Content','Platform','Priority',''],plan.map(r=>['<span class="ro-quiet ro-nw">'+r[0]+'</span>','<span class="ro-ink">'+r[1]+'</span>',r[2],pr(r[3]),r[4]?(r[4]==='Skipped'?'<span class="ro-quiet">Skipped</span>':K.pill(r[4],'good')):link('Review')]))+
    '<div class="ro-folds">'+qf(sum('Brand workshop guide for founders','Day 4 · Medium'),'<span class="ro-cap">Content brief</span>'+text('Explain the decisions a founder team should settle in a brand workshop, using Northstar Studio\'s own workshop format.')+bar(btn('Generate article for Medium'))+track('<input type="text" placeholder="Paste live URL after publishing…">',btn('Confirm done')))+'</div>',
    acts('<select aria-label="Plan goal"><option>Goal: AI Visibility</option><option>Goal: Keyword Ranking</option><option>Goal: Entity Authority</option><option>Goal: Brand Presence</option></select>',btn('Regenerate'))));
  const st=(s,tone,extra)=>'<span class="ro-nw">'+K.pill(s,tone)+(extra?' <small class="ro-quiet">'+extra+'</small>':'')+'</span>';
  const addr=t=>'<span class="ro-quiet">'+t+'</span>';
  const sources='<section class="k-card">'+tabs('srcTabs',[
   ['Signal pages · 2',h('Signal pages','Each one becomes a standalone page with structured data that AI systems can find and cite as proof.',btn('Add a signal'),{first:true})+
     K.table(['Platform','Type','Title',''],[['LinkedIn','article','<span class="ro-cell"><span class="ro-ink">What a brand workshop should cover</span>'+sub('linkedin.com/pulse/brand-workshop-northstar')+'</span>',link('Open page ↗')],['Medium','article','<span class="ro-cell"><span class="ro-ink">Rebrand or refresh</span>'+sub('medium.com/@northstarstudio/rebrand-or-refresh')+'</span>',link('Open page ↗')]])],
   ['Profile links · 9',h('Profile links','Pages you have published elsewhere that identify you. Prezlo checks each one is live and links back.',btn('Add a link'),{first:true})+
     K.table(['Platform','Status','Address',''],[
      ['LinkedIn',st('Verified','good','nofollow'),addr('linkedin.com/company/northstar-studio'),'<span class="ro-quiet ro-nw">✓ Signal page</span>'],
      ['Clutch',st('Verified','good','dofollow'),addr('clutch.co/profile/northstar-studio'),link('Create signal page')],
      ['Crunchbase',st('Can\'t auto-verify','neutral'),addr('crunchbase.com/organization/northstar-studio'),link('Create signal page')],
      ['Medium',st('Pending','warn'),addr('medium.com/@northstarstudio'),link('Create signal page')]])],
   ['Press mentions · 3',h('Press mentions','Articles and posts by other people that mention you, which search crawlers and AI tools can pick up.',btn('Add a mention'),{first:true})+
     K.table(['Platform','Status','Address'],[
      ['Blog',st('Live','good'),addr('dubaibusinessjournal.com/branding-studios-2026')],
      ['News Site',st('Live','good','noindex'),addr('gulfcreativeweekly.com/northstar-studio-rebrand')],
      ['Medium',st('Failed','bad'),addr('medium.com/@founderlog/naming-a-company')]])]])+'</section>';
  // BacklinkDiscovery
  const opps=[['dubaistartupguide.com','directory','Link confirmed','Lists branding studios for startups in Dubai with a short profile each.','Opportunity'],['creativeuae.net','niche','Link confirmed','Roundup of design and brand agencies in the UAE.','Submitted'],['gulfbusiness.com','major','Mention only','Article quotes the competitor on rebrand costs.','Opportunity'],['brandingblogme.com','blog','Mention only','Guest post by the competitor\'s founder.','Verified']];
  const chip=t=>'<button type="button" class="ro-chip" data-k-action="'+t+'">'+t+'</button>';
  const discovery=sec('Competitor link opportunities','9 links · 2 competitors',
   '<span class="ro-label">AI-detected competitors from your scans, click to find pages that mention them</span><div class="ro-chips">'+chip('Mirage Brand Co · scanned')+chip('Atlas Naming · 3 cr')+chip('Lumen Brand House · 3 cr')+'</div>'+
   '<span class="ro-label">Enter a competitor\'s website to search for potential backlink opportunities and outreach steps.</span>'+track('<input type="text" placeholder="competitor.com" aria-label="Competitor website">',btn('Discover · 3 cr',true))+
   list('minmax(150px,1fr) minmax(0,1fr) repeat(3,minmax(70px,.6fr))',['Competitor','Pages','Open','Verified','Confirmed'],[[it('miragebrand.co'),'6 pages · 1 major','4 open','1 verified','3 links confirmed'],[it('atlasnaming.com'),'3 pages','3 open','0 verified','1 link confirmed']])+
   '<div class="ro-folds">'+qf(sum('miragebrand.co','Top 4 of 6 pages, confirmed links first · 4 open · 1 verified · 3 links confirmed'),bar(link('All competitors'))+
    K.table(['Site','What was checked','Status'],opps.map(o=>['<span class="ro-cell"><span class="ro-ink">'+o[0]+'</span> <small class="ro-quiet">'+o[1]+'</small>'+sub(o[3])+'</span>',K.pill(o[2],o[2]==='Link confirmed'?'good':'neutral'),K.pill(o[4],o[4]==='Verified'?'good':o[4]==='Submitted'?'info':'warn')]))+
    bar(btn('Open page'),btn('Analyze this page · free'),btn('Mark as submitted'),btn('Let Prezlo handle this'))+
    track('<input type="text" placeholder="Paste the live URL from creativeuae.net once it\'s published…">',btn('Confirm live'))+bar(link('All backlinks for miragebrand.co')))+'</div>'+
   meta('<strong>Link confirmed</strong>: Prezlo opened the page and found a link to the competitor. <strong>Mention only</strong>: the page names them but no link was found, so it is a place to ask for one. This is a sample found by web search, not a full backlink report.'),
   link('Log a backlink I found myself'));
  const free=[['blogger.com','DA 90+','Web 2.0 Blog','Free blog + posts','Links in posts are dofollow. Publish instantly.','dofollow','Live and verified'],['medium.com','DA 90+','Web 2.0 Blog','Profile + articles','Links are nofollow but pages index fast.','nofollow','Checking'],['wordpress.com','DA 90+','Web 2.0 Blog','Free blog + posts','Free plan is enough for posts with links.','',''],['sites.google.com','DA 90+','Web 2.0 Site','Free website','Needs a Google account only.','',''],['dreamwidth.org','DA 70-89','Web 2.0 Blog','Free journal','Publish instantly.','','']];
  const freeSites=fold('Free backlink sites',
   '<div class="ro-split"><div>'+text('98 sites where you can publish with a link back to your website. 2 of 98 used.')+'</div>'+C.meter('Used',2,98)+'</div>'+
   text('High-authority sites where you can publish an article, profile or listing with a link back to your website. Free to join, live without approval, and open to agencies publishing for a client. Checked 29 Sep 2026.')+text('<strong>How it works.</strong> Press Generate and Prezlo looks up what the site takes, then writes the content to paste, with the steps to post it. When it is live, paste the page address so Prezlo can check it. Thin or copied posts get removed, and a few sites mark their links nofollow.')+
   '<div class="ro-filter"><input type="text" placeholder="Search sites" aria-label="Search sites"><select aria-label="Type"><option>All types</option></select><select aria-label="Authority"><option>Any authority</option><option>DA 90+</option><option>DA 70-89</option><option>DA 50-69</option></select><label class="ro-quiet"><input type="checkbox"> No restrictions</label></div>'+
   K.table(['Site','Authority','Type','You can create','Good to know',''],free.map(s=>['<span class="ro-cell"><span class="ro-ink">'+s[0]+'</span>'+(s[5]?sub(s[5]):'')+'</span>','<span class="ro-nw">'+s[1]+'</span>','<span class="ro-nw">'+s[2]+'</span>',s[3],'<span class="ro-quiet">'+s[4]+'</span>','<span class="ro-acts ro-nw">'+(s[6]?K.pill(s[6],s[6]==='Live and verified'?'good':'warn')+link('View'):link('Generate')+link('Open')+link('I posted here'))+'</span>']))+
   bar(link('Show all 98 sites')));
  const opportunities=stack('<section class="k-card"><div class="p-sec-head"><div><span class="k-eyebrow">PRESS PLACEMENT</span><h2>Give your story a wider audience.</h2><p>Explore editorial opportunities with our team. Placement is subject to availability and approval.</p></div>'+btn('Explore PR →')+'</div></section>',discovery,freeSites);
  // Outreach & social
  const prospects=[['dubaicreatives.com','qualified','Relevance 82','editor@dubaicreatives.com','View draft'],['uaesmallbiz.org','qualified','Relevance 74','hello@uaesmallbiz.org','Craft outreach'],['brandnotes.blog','qualified','Relevance 69','','Checking for a contact email…']];
  const outreach=fold('Backlink outreach',text('Find prospects and review outreach drafts.')+
   soft('','<strong class="ro-it">You send these, Prezlo does not send for you</strong><p class="ro-text">Prezlo finds prospects and writes the emails. Read each one, check the address, and send the ones you want. Nothing goes to anyone\'s inbox on its own. Your articles and posts still publish automatically.</p>')+
   '<p class="ro-signoff"><span class="k-eyebrow">Sign-off</span><span>Emails close as "Northstar Studio"</span>'+link('Edit')+'</p>'+
   h('Qualified prospects','Last mass-send: 4 sent, Nov 19',btn('Discover prospects')+btn('Write all drafts (1)')+btn('Send to all (2)'))+
   K.table(['Prospect','Status','Relevance','Contact',''],prospects.map(p=>['<span class="ro-ink">'+p[0]+'</span>',K.pill(p[1]),'<span class="ro-nw">'+p[2]+'</span>',p[3]?'<span class="ro-quiet">'+p[3]+'</span>':'<input type="email" placeholder="Contact email" aria-label="Contact email for '+p[0]+'">',p[3]?link(p[4]):'<span class="ro-quiet">'+p[4]+'</span>']))+
   '<div class="ro-folds">'+qf('View draft: dubaicreatives.com',soft('','<p>'+K.pill('pending')+'</p><p class="ro-text ro-draft">Hi, I run Northstar Studio, a brand strategy studio in Dubai. Your guide for new founders could point readers to our workshop checklist.</p>'+bar(btn('Edit draft'),btn('Approve',true))))+'</div>');
  const linkedin=sec('LinkedIn','',
   list('minmax(0,1fr) auto',null,[[it('Personal Profile','✓ Connected as Amira Mansour'),btn('Disconnect')],[it('Auto-share new posts','When you publish a new article here, it goes to your LinkedIn feed automatically, no click needed.'),K.pill('On','good')],[it('Company Page','Sign-in and personal LinkedIn publishing use Prezlo\'s original app. Company Pages use your app.'),btn('Connect company Page')]],true)+
   '<div class="ro-folds">'+qf('How to set up your Page app',steps([['Create an app in LinkedIn Developers for your business.'],['Request Community Management API access. LinkedIn must approve the Page permissions; creating an app alone does not enable publishing.'],['Add the callback below under Auth. Request rw_organization_admin and w_organization_social.'],['Save your Client ID and Client Secret here, then connect LinkedIn and choose a Page you administer.']],'ro-num')+form(field('OAuth callback URL',''),field('Page app Client ID',''),field('Page app Client Secret',''))+meta('Saved securely for your account\'s company-Page connections.'))+'</div>'+
   h('Auto-comment on relevant posts','',btn('Turn on'))+
   list('minmax(0,1fr) auto',['Activity','When'],[[it('Comment posted'),'<span class="ro-meta">Nov 25</span>'],[it('Looked, nothing worth commenting on'),'<span class="ro-meta">Nov 24</span>']],true)+
   h('Draft comments for LinkedIn posts')+track('<input type="text" placeholder="Paste a LinkedIn post link">',btn('Draft a comment')));
  const formats='Practical checklist|Troubleshooting note|Small case study|Comparison with trade-offs|Answer to a real customer question|Product or support update';
  const aiNote='<p class="ro-check-line"><label><input type="checkbox" checked> Add a note that AI helped draft this (recommended by Reddit\'s guidance)</label></p>';
  const details='Facts, steps or results you can stand behind. Prezlo will not add any it cannot find in your profile or here.';
  const reddit=fold('Reddit',text('Prezlo writes drafts from your real expertise and evidence. It does not connect to or post on Reddit: you read, edit and post each one yourself. Drafts are plain, useful without a link, say who you are, and include a short note that AI helped (Reddit expects that). Nothing is invented about your work. Read each community\'s rules before you post.')+
   tabs('reddit',[
    ['Post on my profile',form(field('Format',formats,'select'),field('What is it about?','Why clinics lose calls from their Google profile'))+meta('Helps a reader decide something today')+form(field('Real details to use (optional)',details,'textarea'))+aiNote+bar(btn('Write 2 drafts',true))],
    ['Ask a community for feedback',form(field('Community','smallbusiness (without r/)'),field('What is it about?','Why clinics lose calls from their Google profile'))+form(field('Real details to use (optional)',details,'textarea'),field('The community\'s rules (paste them, optional but recommended)','Copy the rules from the community\'s sidebar. Prezlo will not write anything the rules forbid.','textarea'))+aiNote+bar(btn('Write 2 drafts',true))],
    ['Reply to a post or comment',form(field('The post or comment you are replying to (paste its text)','','textarea'),field('What should the reply help with?','Help this clinic owner find why calls dropped'))+aiNote+bar(btn('Write 2 drafts',true))],
    ['Where AI cites Reddit for me',text('In the last 30 days, 6 of your AI checks cited a Reddit page. These come from the links we already store, nothing was read from Reddit. A cited thread does not mean the AI would recommend you, and posting there is your decision, within each community\'s rules.')+
     h('Communities AI engines cite for your queries')+list('minmax(0,1fr) minmax(90px,.5fr) minmax(160px,.8fr)',['Community','Cited','You were missing from'],[[it('r/dubai'),'4 times','3 of those answers'],[it('r/branding'),'2 times','2 of those answers']])+
     h('Threads cited')+list('minmax(0,1.6fr) minmax(90px,.5fr) minmax(60px,.3fr) auto',['Thread','Community','Cited',''],[[it('Recommendations for a branding agency in Dubai?'),'<span class="ro-meta">r/dubai</span>','<span class="ro-meta">2x</span>',link('Open')]],true)]]));
  const social=stack(outreach,linkedin,reddit);
  return '<div class="ro-top">'+P.views('distView',[['Overview',overview],['Sources & citations',sources],['Opportunities',opportunities],['Outreach & social',social]])+'</div>'};

 /* ================= Link exchanges (backlinks) ================= */
 // profile-detail.tsx 8262-8615
 P_NOTES.backlinks='Arrange link exchanges with other Prezlo profiles. Accepted exchanges appear as backlinks on your public profile\'s Links section.';
 P_SCREENS.backlinks=()=>{
  const people=[['Halden Interiors','Interior design · Dubai','Studio interiors for offices and clinics.',true],['Sahra Copy','Copywriting · Dubai','Website copy for service businesses.',true],['Qamar Web Studio','Web design · Abu Dhabi','Websites for founders and small teams.',false],['Northgate Events','Event production · Dubai','Corporate launches and brand events.',true]];
  const discover='<div class="ro-filter ro-gap"><label class="p-field ro-grow"><span class="sr-only">Search people by name</span><input type="text" placeholder="Search people by name" aria-label="Search people by name"></label><label class="ro-quiet">Field <select><option>All fields</option></select></label><label class="ro-quiet">City <select><option>All cities</option></select></label><span class="ro-meta">4 people</span></div>'+
   list('minmax(0,1fr) minmax(80px,auto) auto',null,people.map(p=>[it(p[0],p[1],p[2]),p[3]?'<span class="ro-meta">Same city</span>':'',btn('Request')]),true)+
   '<div class="ro-folds">'+qf('Halden Interiors',form(field('Add a note (optional)','Say why you would like to exchange mentions.','textarea'))+bar(btn('Send request',true),link('Cancel')))+'</div>';
  const pending=h('Incoming','','',{first:true})+list('minmax(0,1fr) auto auto',null,[[it('Sahra Copy','Copywriting · Dubai','<em>Our clients often ask for a brand strategy partner. Happy to mention each other.</em>'),K.pill('Awaiting you','warn'),acts(btn('Decline'),btn('Accept',true))]],true)+
   h('Sent')+list('minmax(0,1fr) auto',null,[[it('Northgate Events','Event production · Dubai'),K.pill('Pending')]],true);
  const active=list('minmax(0,1fr) auto minmax(0,1.1fr)',null,[[it('Halden Interiors','Interior design · Dubai'),K.pill('Live','good'),'<span class="ro-links">'+link('Your article mentioning Halden Interiors')+link('Halden Interiors\'s article mentioning you')+'</span>'],[it('Qamar Web Studio','Web design · Abu Dhabi'),K.pill('Pending'),'']],true);
  return sec('Backlink Exchange '+K.pill('1 incoming','info'),'Visible to other professionals. AI writes mutual mention articles when both sides accept.',
   P.views('xch',[['Discover',discover],['Pending 2','<div class="ro-gap">'+pending+'</div>'],['Active 2','<div class="ro-gap">'+active+'</div>']]),
   '<label class="ro-toggle" title="Turn off to hide your profile from exchange discovery">Open to exchanges <input type="checkbox" checked aria-label="Open to exchanges"></label>')};

 /* ================= Work history (engine) ================= */
 // profile-detail.tsx 7475-7536
 P_NOTES.engine='Your private scan status and activity log. Not shown on your public profile.';
 P_SCREENS.engine=()=>{
  const status=sec('Activity Status','','<dl class="ro-facts">'+[['Status',K.pill('Complete','good')],['Last Scan','5 hours ago'],['Next Scan','in 19 hours'],['Scan Frequency','Every 24h'],['Visibility',K.pill('Growth','good')]].map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl>');
  const logs=[['5 hours ago','Crawl Completed','6 niches, 12 keywords (5 user-selected)'],['5 hours ago','Index Pinged','IndexNow API notified of updates'],['5 hours ago','Interlinks Generated','Internal cross-links updated with related profiles'],['6 hours ago','Crawl Started','Autonomous crawl initiated'],['1 day ago','Growth Agent Check','Checked plan renewal and due profile content. Website, LinkedIn and outreach tasks use their own execution checks.'],['2 days ago','Entity Indexed','Indexed 14 page(s) from https://northstar.studio'],['3 days ago','Growth Plan Approved','You approved this week\'s plan. The agent will start executing it.'],['4 days ago','Knowledge Verified Automatically','3 routine fact(s) attributed to first-party sources. Credentials, awards and outcome claims still require supporting evidence.']];
  const log=sec('Activity Log','','<ol class="ro-log">'+logs.map(l=>'<li><div><strong>'+l[1]+'</strong><p>'+l[2]+'</p></div><span>'+l[0]+'</span></li>').join('')+'</ol>');
  return K.grid([status,log],'minmax(260px,.8fr) minmax(0,1.8fr)')};
})();
