/* Optimize screens rebuilt from Prezlo: Website SEO (schema), Articles (press), Product updates (releases),
   Build citations (distribution), Link exchanges (backlinks), Work history (engine).
   Headings, labels, buttons and notes are copied from client/src/pages/profile-detail.tsx and the components each tab renders.
   Values are sample values for the demo profile, Northstar Studio. Only the look is new. */
(function(){
 const sec=P.section, btn=P.btn;
 const link=l=>'<button type="button" class="k-link" data-k-action="'+l+'">'+l+'</button>';
 const muted=t=>'<p class="p-muted small">'+t+'</p>';
 const after=t=>'<p class="p-muted small p-after">'+t+'</p>';
 const fold=(title,body,open)=>'<details class="k-card p-fold"'+(open?' open':'')+'><summary><h2>'+title+'</h2></summary>'+body+'</details>';
 const row=(...parts)=>'<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px">'+parts.join('')+'</div>';
 const field=(label,ph,type,val)=>'<label><span>'+label+'</span>'+(type==='textarea'?'<textarea rows="3" placeholder="'+ph+'">'+(val||'')+'</textarea>':type==='select'?'<select>'+ph.split('|').map(o=>'<option>'+o+'</option>').join('')+'</select>':'<input type="text" placeholder="'+ph+'" value="'+(val||'')+'">')+'</label>';
 const form=(...f)=>'<div class="k-form">'+f.join('')+'</div>';
 const head=(t,d)=>'<div class="p-sec-head"><div><h2>'+t+'</h2>'+(d?'<p>'+d+'</p>':'')+'</div></div>';
 const sub=t=>'<small class="p-sub">'+t+'</small>';
 const note=(summary,body,top)=>'<details class="p-notes" style="margin-top:'+(top||8)+'px"><summary>'+summary+'</summary><div>'+body+'</div></details>';

 function canDo(connected){return '<h4 style="margin:12px 0 6px">What Prezlo can do</h4>'+K.table(['Action','Just looking','Connected'],[
  ['Read public pages and find problems','Yes','Yes'],['Prepare drafts','Yes','Yes'],['Publish a draft','No, you copy it','Only supported changes, after you approve the exact draft'],['Undo a published change','Not needed','Where supported, using the saved original'],['Change site code','No','Only with a connected repository and a change request you review']])+
  after('You are '+(connected?'connected. Each fix still shows whether this website supports it.':'using public pages only.'))}

 /* ================= Website SEO (schema) ================= */
 // search-console-panel.tsx; seo-assistant.tsx (SeoAssistant, ResultsView, PageCard, RecheckAllBar); website-flow.tsx;
 // website-overview.tsx; site-scan-panel.tsx; trust-audit-panel.tsx; profile-detail.tsx 10826-11190 (Advanced structured data).
 P_SCREENS.schema=()=>{
  // Search performance (SearchConsolePanel). The workspace opens in a dialog in Prezlo; shown here as a fold.
  const days=['29 Oct','1 Nov','4 Nov','7 Nov','10 Nov','13 Nov','16 Nov','19 Nov','22 Nov','25 Nov'];
  const scQueries=[['brand strategy studio dubai','14','212','6.60%','8.4'],['rebrand agency uae','9','188','4.79%','11.2'],['northstar studio','8','23','34.78%','1.3'],['brand workshop dubai','5','140','3.57%','9.8'],['naming agency dubai','2','96','2.08%','17.5']];
  const scPages=[['https://northstar.studio/','19','341','5.57%','7.9'],['https://northstar.studio/services/brand-strategy','11','260','4.23%','9.1'],['https://northstar.studio/services/rebrands','6','198','3.03%','12.4'],['https://northstar.studio/workshops','4','151','2.65%','10.6']];
  const scTable=(first,rows)=>'<div style="margin-top:12px">'+K.table([first,'Clicks','Impressions','CTR','Provider position'],rows)+'</div>';
  const search=sec('Search performance','Connect search accounts to read your website’s reported search data.',
   fold('Your website in search',
    muted('Provider-reported performance. Connecting does not change your website or submit URLs.')+
    K.table(['Search data provider','Status'],[[P.plat('google','Google')+sub('Google Search Console'),K.pill('Coming soon')],[P.plat('bing','Bing')+sub('Bing Webmaster Tools'),K.pill('Connected','good')]])+
    '<div style="margin-top:16px"><span class="k-eyebrow">Account access</span><h3 style="margin:4px 0">Choose the right website property</h3>'+muted('Authorize read-only Bing access, or use a Bing Webmaster API key. Prezlo only calls reporting endpoints.')+row(btn('Reconnect Bing',true),btn('Use API key'))+'</div>'+
    '<div style="margin-top:16px">'+form(field('Website property','https://northstar.studio/|Choose a verified property','select'),field('Reporting window','28 completed calendar days|7 completed calendar days|90 completed calendar days','select'))+row(btn('Use this property'),link('Refresh properties'),btn('Sync search data'))+muted('Manual refresh · no AI credits · limited to once a minute')+'</div>'+
    '<div style="margin-top:18px"><strong>Bing reported traffic · all included surfaces</strong>'+sub('2026-10-29 → 2026-11-25 · synced 26/11/2026, 07:40:12')+'<code class="small">https://northstar.studio/</code></div>'+
    '<div style="margin-top:12px">'+K.stats([['Clicks','38'],['Impressions','659'],['Click-through rate','5.77%'],['Average position','10.2']])+'</div>'+
    '<div style="margin-top:12px"><span class="k-eyebrow">Reported clicks over time</span>'+C.line({title:'Daily reported clicks',labels:days,series:[{name:'Clicks',values:[2,3,4,3,5,4,6,3,4,4]}],fmt:v=>v})+'</div>'+
    P.views('scTab',[['Top queries ('+scQueries.length+')',scTable('Query',scQueries)],['Top pages ('+scPages.length+')',scTable('Page',scPages)]])+
    link('Show more rows')+
    note('Data coverage and reporting differences','<p>Overall totals are not calculated from the top query or page lists. Missing data is not treated as zero, and Google and Bing totals are not combined.</p>',12)+
    note('Disconnect Bing Webmaster Tools','<p>Removes this profile’s saved search report and encrypted credentials from Prezlo. Your website and search-engine account are unchanged.</p>'+btn('Disconnect and remove saved data'))),
   btn('Open search performance',true));

  // WebsiteFlow header
  const wbHead='<section class="k-card"><div class="p-sec-head"><div><h2>northstar.studio</h2></div><div>'+link('Change website address')+' '+link('Website overview')+'</div></div>';

  // WebsiteOverview (step -1)
  const overview=
   '<div class="p-sec-head" style="margin-top:12px"><div><span class="k-eyebrow">Next step</span><h2>Review your saved changes</h2><p>2 drafts are waiting for review. Open the exact changes before choosing what goes live.</p></div>'+btn('Review drafts',true)+'</div>'+
   row(link('24 saved pages →'),'<span class="p-muted small">9 recorded findings</span>',link('2 drafts to review →'))+
   '<div style="margin-top:14px">'+K.table(['Task','What it does',''],[
    ['1. Audit website','Find your pages through the sitemap and links. See what needs fixing.',link('View audit →')],
    ['2. Review & publish fixes','Review page changes, choose what to apply, then check the live result.',link('Review fixes →')],
    ['3. Create files or pages','Prepare technical SEO files, or plan a new page around buyer questions.',link('Choose what to create →')]])+'</div>';

  // Audit website: scan (step 0) and What we found (step 1)
  const findings=[
   ['Some pages have no description for search results.','5 page(s) affected.','Write a short search description for each page that says what it offers and who it is for.',['https://northstar.studio/workshops','https://northstar.studio/naming']],
   ['Some pages have no main heading.','3 page(s) affected.','Add one main heading that names the page topic.',['https://northstar.studio/about']],
   ['Some images have no written description.','8 page(s) affected.','Add a short written description to each image.',[]]];
  const audit=
   '<div style="margin-top:12px">'+head('Scan your website','Prezlo follows your sitemap and public links to find pages and SEO issues.')+'</div>'+
   muted('Prezlo reads up to 300 discoverable public pages on northstar.studio: its titles, headings, text and links. This is free and uses no credits, and nothing on your site is changed.')+
   '<div style="margin-top:10px"><strong>Your site was scanned: 24 pages read.</strong>'+muted('2 could not be read. Coverage depends on discoverable links, your sitemap and public access. Unlisted or blocked pages may be missing.')+'</div>'+
   row(link('Scan again (free)'),btn('Review audit results'))+
   '<hr style="border:0;border-top:1px solid var(--line);margin:20px 0">'+
   '<div class="p-sec-head"><div><h2>What we found</h2><p>24 pages read. Only discoverable public pages are included.</p></div>'+btn('Review page fixes',true)+'</div>'+
   C.gauge(72,'/ 100 from the page checks')+
   '<div style="margin-top:12px">'+muted('Fixed something on your site? Read your live pages again to see what is solved. This is free and uses no credits.')+btn('Check my live pages again (free)')+'</div>'+
   '<div class="p-sec-head" style="margin-top:18px"><div><h2>Fix first</h2></div><span class="p-muted small">1 to 3 of 9</span></div>'+
   findings.map(f=>note('<strong>'+f[0]+'</strong>','<p>'+f[1]+'</p><p>'+f[2]+'</p>'+f[3].map(u=>'<p class="p-muted small">'+u+'</p>').join(''),6)).join('')+
   row(link('Previous'),link('Next 3 findings'))+
   note('Check claims and supporting evidence (optional)','<h3>Trust & evidence audit</h3><p>Check what your pages claim, what supports those claims, and whether your positioning is clear and consistent.</p>'+form(field('Pages or public profiles to review (up to 3, one per line)','https://your-website.com/services','textarea'))+muted('Uses your approved business facts and evidence approved for public use. Findings and suggested wording need your review; your live pages are not changed.')+btn('Check trust and evidence'),14)+
   note('Passed checks and scan coverage','<h4>Looks fine</h4><p>✓ Every checked page has a title.</p><p>A check only covers what Prezlo could read. Unchecked pages are not counted as passing.</p>');

  // Review & publish fixes (step 2) with the saved pages table, then step 3 and step 4
  const pages=[[58,'Workshops | Northstar Studio','https://northstar.studio/workshops','2 critical on live page','Draft ready · not published'],[66,'Naming','https://northstar.studio/naming','3 live warnings','Draft ready · not published'],[74,'About Northstar Studio','https://northstar.studio/about','1 live warning','Live page checked'],[88,'Brand strategy for growing businesses','https://northstar.studio/services/brand-strategy','No live issues','Live page checked'],[91,'Northstar Studio | Brand strategy studio in Dubai','https://northstar.studio/','No live issues','Published · awaiting check']];
  const pageTable=
   '<div class="p-sec-head"><div><p>2 pages need attention</p></div>'+btn('Review fixes for 2 pages')+'</div>'+
   '<div class="p-sec-head"><div><p>Warnings reflect your live pages. Drafts must be published first.</p></div>'+btn('Check all pages again')+'</div>'+
   K.table(['SEO','Page','Live issues','Status',''],pages.map(p=>['<strong>'+p[0]+'</strong>',p[1]+sub(p[2]),K.pill(p[3],p[3]==='No live issues'?'good':p[3].includes('critical')?'bad':'warn'),K.pill(p[4]),link('Review')]));
  const review=
   '<div style="margin-top:12px">'+head('Review & publish fixes','Open a page to review its suggested changes. Publishing options depend on your website connection.')+'</div>'+pageTable+
   note('More ways to improve this website',row(link('Rewrite page content'),link('Technical diagnosis and repairs')),14)+
   fold('Improve page content',
    link('← Back')+muted('Prepare a draft for review. Your connection determines whether it can be published directly or copied into your website editor.')+
    K.table(['Suggestion','Why this is suggested'],[['<label><input type="checkbox"> <strong>Rewrite: Workshops</strong></label>','The page does not say who the workshop is for or how long it runs.'],['<label><input type="checkbox"> <strong>Rewrite: Naming</strong></label>','The page has no search description and no main heading.']])+
    '<div style="margin-top:12px">'+form(field('What would you like to improve?','For example: explain my services more clearly on my homepage'))+'</div>'+
    muted('Include a page address if you have one. Use your own words; you do not need SEO knowledge.')+
    row(link('Use example: Make my homepage explain who I help and what I offer.'),link('Use example: Improve my service page using only my approved business facts.'))+
    '<div style="margin-top:14px"><strong>Before you start</strong><p>This request prepares text for review. It does not change your live website.</p><p>Task limit: up to 60 credits. Balance: 420 credits.</p>'+note('How the cost works','<p>Each prepared page costs 10 credits. Each link batch costs 5 credits. You pay for prepared drafts, even if you do not publish them. Blocked drafts are refunded. Related link changes may be prepared within the limit.</p>')+row(btn('Prepare drafts (up to 60 credits)',true))+'</div>'+
    note('Other findings and tasks','<p>These are separate from the text drafts selected above. Review them with your website editor, or use the code workspace if a repository is connected.</p><p><strong>Some images have no written description.</strong></p><p>Add a short written description to each image.</p>',12))+
   fold('Review before it goes live',
    muted('Drafts prepared for 2 pages. Nothing was published.')+
    K.timeline([['·','Read the Workshops page',''],['·','Prepared a draft for the Workshops page',''],['·','Checks finished','']])+
    muted('Credits charged for this task: 20.')+
    form(field('Draft to review','Workshops (draft)|Naming (draft)','select'))+
    '<h4 style="margin:14px 0 4px">Workshops</h4><p class="p-muted small">https://northstar.studio/workshops</p><p>Half-day and full-day brand workshops for founders and leadership teams in Dubai.</p><p>This replaces the page text below.</p>'+
    row(btn('Edit page, description and FAQs'))+
    note('Copy or inspect draft HTML','<p>Exact draft text</p>',10)+
    note('Original text','<p>The page text before this draft.</p>',6)+
    note('Ask Prezlo to correct this draft',form(field('What should change?','Describe the incorrect steps, missing sections or changes you need. Attach approved facts or sources to your business knowledge for factual corrections.','textarea'))+'<p>Corrections and direct editing are free. A new version is prepared for review; nothing is published automatically.</p>'+btn('Prepare corrected version'),6)+
    '<h4 style="margin:14px 0 4px">Checks before publishing</h4><p>✓ No blocking findings were recorded by the draft checks.</p>'+
    note('Publishing support for this site',canDo(false),6)+
    '<p>This text has not been sent to your website. Copy it into your website editor, then check the updated live page.</p>'+
    row(link('Check my live page (free)'),link('Review connection options'),link('Skip this draft'),link('Request edits as a new draft')))+
   fold('Done, and checked','<p>Your live page was checked.</p>'+link('Open the live page')+'<p>The recorded live checks passed.</p><p>Only the checks listed in this result were verified.</p>');

  // Create files or pages (step 5)
  const create='<div style="margin-top:12px">'+head('What would you like to create?','')+'</div>'+
   K.table(['Create','What it does',''],[
    ['Technical SEO files','Review structured data and available crawler files. Download them or publish through a supported connection.',link('Open files →')],
    ['A new website page','Choose a buyer question or a gap in your website, prepare a draft, then review it before publishing.',link('Plan a page →')],
    ['A new article','Choose the buyer questions to answer, plan the article, then have Prezlo write it as a draft. You review it before anything is published.',link('Plan an article →')]])+
   fold('Technical SEO files',muted('Choose one task. Your saved work stays available when you close this window.')+
    K.table(['File or output',''],[['Structured data',link('Copy script')],['Export page metadata',link('Export page metadata')],['Machine-readable pages',link('Machine-readable pages')],['llms.txt',link('llms.txt')],['Website articles (drafts and publishing)',link('Website articles (drafts and publishing)')]])+
    note('What about the schema already on my Prezlo profile?','<p>That schema describes your Prezlo page. This package is for your own website. Review existing structured data before installation.</p>',10)+row(link('Wrong stack?')));

  const flow=wbHead+P.views('wsFlow',[['Website overview',overview],['Audit website',audit],['Review & publish fixes',review],['Create files or pages',create]])+'</section>';

  // Utilities: history, more tools, tools menu, article publishing, connection settings
  const tools=[['Website connection','Manage access and publishing.'],['Detailed website plan','Review page opportunities and priorities.'],['Business facts','Manage the facts behind your pages.'],['Existing page suggestions','Review improvements to current pages.'],['Site structure & technical issues','Inspect crawl and structure findings.'],['Structured data & crawler files','Prepare schema, robots.txt and other files.'],['Review other prepared changes','Open saved changes for approval.'],['Discuss a goal','Describe what you want to improve.'],['Saved scan details','Revisit previous website scans.']];
  const utils=sec('Website history','Your saved scans, tasks and drafts.',
   row(link('Drafts & history'),link('Scan again'))+
   note('More tools',row(link('Business facts'),link('Automatic articles'),link('Advanced website tools')),10)+
   '<div style="margin-top:12px">'+K.table(['Saved scans','Status','Date'],[['https://northstar.studio','done','24/11/2026'],['https://northstar.studio','done','10/11/2026']])+'</div>'+
   after('24 pages checked in this audit. Submitted changes still need live verification.'));
  const toolsFold=fold('Website tools',K.table(['Tool','What it does',''],tools.map(t=>[t[0],t[1],link('Open')])));
  const articlesFold=fold('Article publishing',muted('Manage article publishing separately from page changes.')+'<p>Automatic articles use your saved website publishing connection and approved business knowledge. This is separate from repairing existing pages. Growth and explicit activation are required; connecting alone starts nothing.</p>'+link('Open Growth Autopilot and delivery reports'));
  const conn=fold('Connection & publishing options','<p>Reading public pages only</p><strong>Check pages and prepare text</strong><p>You can scan public pages and prepare drafts. You or your website editor will copy approved text onto your site. A connection is not required to start checking pages.</p>'+row(link('Manage connection'),link('Change website address'))+'<p>Prezlo never changes your site without your approval of that exact change.</p>'+canDo(false));

  // Advanced structured data
  const wp=['Install the "WPCode" plugin (or "Insert Headers and Footers")','Go to Code Snippets → Add New','Paste the JSON-LD script tag','Set Location to Site Wide Header','Save & Activate'];
  const code='<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@graph": [\n    { "@type": "Organization", "name": "Northstar Studio", "url": "https://northstar.studio",\n      "sameAs": ["https://www.linkedin.com/company/northstar-studio"] },\n    { "@type": "WebSite", "url": "https://northstar.studio" },\n    { "@type": "Service", "name": "Brand strategy", "areaServed": "Dubai" }\n  ]\n}\n</script>';
  const install='<p style="margin-top:12px">Paste this code into your website\'s <code>&lt;head&gt;</code> to tell AI tools that your website and your Prezlo profile are the same person.</p>'+
   P.views('schemaView',[
    ['Schema Code','<div class="p-sec-head" style="margin-top:12px"><div><h2>JSON-LD structured data</h2></div><div>'+btn('Refresh')+' '+btn('Copy')+'</div></div>'+K.code(code)+muted('3 entities in schema, Auto-generated from your Prezlo profile data.')],
    ['Installation Guide','<div class="p-sec-head" style="margin-top:12px"><div><h2>Installation instructions</h2></div></div>'+form(field('Platform','WordPress|Wix|Squarespace|Webflow|Shopify|Ghost|HTML / Custom','select'))+'<ol>'+wp.map(s=>'<li>'+s+'</li>').join('')+'</ol>']])+
   '<div class="p-sec-head" style="margin-top:16px"><div><h2>Push to connected site</h2></div></div><p class="p-muted">No sites connected yet. Connect a site in the Website tab, then come back here to auto-push schema updates.</p>';
  const identity='<div class="p-sec-head" style="margin-top:12px"><div><h2>Wikidata Entity ID</h2><p>Link an existing Wikidata entry to your profile.</p></div></div><div class="p-tracker"><label class="p-field"><span class="sr-only">Wikidata ID</span><input type="text" placeholder="e.g. Q12345"></label>'+btn('Save')+'</div>'+muted('Don\'t have a Wikidata entry yet? '+link('Create one free →'))+
   '<div class="p-sec-head" style="margin-top:18px"><div><h2>AI-enhanced schema</h2><p>Provide your website URL and AI will scan it to enrich your schema with certifications, awards, testimonials, and additional structured data.</p></div>'+K.pill('Free')+'</div><div class="p-tracker"><label class="p-field"><span class="sr-only">Website</span><input type="text" placeholder="https://yourwebsite.com"></label>'+btn('Analyze & Enhance',true)+'</div>';
  const about='<div class="p-sec-head" style="margin-top:12px"><div><h2>What does this schema actually do?</h2><p>Tells AI models exactly who you are, so they don\'t confuse you with someone else, and makes you eligible for rich results like FAQ boxes and star ratings.</p></div></div>'+
   K.table(['',''],[['Identity confirmation','sameAs links tell AI: this LinkedIn/Twitter/Wikidata entry is the same person as this website.'],['Rich results eligibility','FAQ boxes, star ratings, and People Also Ask results require properly structured schema to appear.'],['Knowledge graph entry','Google and AI models build entity profiles from schema, used when generating AI answers about you.']])+
   note('What does each part of the schema do?',K.table(['',''],[
    ['<code>Person / Organization</code>','Declares your core identity, name, description, job title, and all your sameAs links (LinkedIn, Twitter, Wikidata). This is the root entity that AI models use to build a profile of you. The sameAs and knowsAbout fields are highest-leverage.'],
    ['<code>WebSite</code>','Tells search engines what your website is, who authored it, and its search URL pattern. Links the site back to you as the creator, critical for brand identity in AI-powered search.'],
    ['<code>WebPage</code>','Per-page context. Each page type (AboutPage, ContactPage, ProfilePage) gets extra signals so AI can categorise what the page is about and link it to the right entity.'],
    ['<code>Service</code>','Structured description of what you offer, service name, provider, area, and description. Helps AI models recommend you specifically when someone asks about your service category.'],
    ['<code>FAQPage</code>','Makes your FAQ content eligible for \'People Also Ask\' boxes in Google. AI models also use FAQPage markup to extract authoritative Q&amp;A pairs attributed to you.']]),12);
  const advanced=fold('Advanced structured data',muted('Connect your identity and manage website markup.')+P.views('schemaPanel',[['Install on your site',install],['Identity and enrichment',identity],['How it works',about]]));

  return search+flow+utils+toolsFold+articlesFold+conn+advanced};

 /* ================= Articles (press) ================= */
 // profile-detail.tsx 8661-8838
 P_NOTES.press='Articles you publish here. Shown publicly on your profile and used to build AI authority.';
 P_SCREENS.press=()=>{
  const create='<section class="k-card"><div class="p-sec-head"><div><h2>Create an article</h2><p>Articles appear on your public profile straight away and help AI tools understand your expertise.</p></div></div>'+
   P.views('artMode',[
    ['Write with AI','<div style="margin-top:12px"><label class="p-muted small" for="o-art-topic">Topic (optional)</label><div class="p-tracker"><label class="p-field"><input id="o-art-topic" type="text" placeholder=\'For example: "Why personalization matters in B2B"\'></label>'+btn('Write and publish',true)+'</div>'+muted('Free. Leave the topic blank and Prezlo picks one based on your expertise.')+'</div>'],
    ['Write it myself','<div style="margin-top:12px">'+form(field('Title','Give your article a clear title'))+'<div class="k-form" style="margin-top:12px"><label><span>Article '+link('Add a link')+'</span><textarea rows="6" placeholder="Write your article here. Highlight text, then choose Add a link to turn it into a hyperlink."></textarea></label></div>'+row(btn('Publish article',true))+'</div>']])+'</section>';
  const arts=[['What a brand workshop should cover before a rebrand','Brand workshops','Nov 24, 2026',true],['How growing service businesses in Dubai choose a brand strategy partner','Brand strategy','Nov 21, 2026',true],['Signs your business has outgrown its name','Naming','Nov 18, 2026',false],['Rebrand or refresh: how to tell which one you need','Rebrands','Nov 14, 2026',true],['What to prepare before your first brand strategy session','Brand strategy','Nov 11, 2026',false],['Why naming checks need to start before design','Naming','Nov 7, 2026',false],['Running a brand workshop with a remote leadership team',null,'Nov 4, 2026',true],['How to brief a brand strategy studio','Brand strategy','Oct 31, 2026',false],['What a rebrand timeline usually looks like','Rebrands','Oct 28, 2026',true],['Positioning questions to answer before you rename','Naming','Oct 24, 2026',false]];
  const more='<button type="button" class="k-link" data-k-action="More actions" aria-label="More actions" title="More actions">•••</button>';
  const list='<section class="k-card"><div class="p-sec-head"><div><h2>Prezlo articles <span class="p-muted">12</span></h2><p>Published on your Prezlo profile. Links and posts on other websites are managed under Distribution.</p></div></div>'+
   K.table(['Title','Topic','Published','LinkedIn',''],arts.map(a=>[link(a[0]),a[1]?K.pill(a[1]):'<span class="p-muted">None</span>',a[2],a[3]?K.pill('Shared','good'):'<span class="p-muted">Not shared</span>',more]))+
   '<div style="margin-top:12px">'+link('Show 2 more (2 remaining)')+'</div>'+
   note('More actions',row(link('Read article'),link('View live page'),link('Ask for mentions'),link('Share on LinkedIn'),link('Share to LinkedIn Page'),link('Edit article'),link('Delete article')),12)+'</section>';
  const read=fold('What a brand workshop should cover before a rebrand','<p class="p-muted small">Published November 24, 2026</p><p>The decisions a leadership team should settle in a workshop before any design work starts.</p>'+btn('Copy for pasting',true));
  const nudge=sec('Make it human','Add one specific fact, client name, or opinion so it doesn\'t read as generic.','');
  const why='<section class="k-card"><h2 style="font-size:16px;font-weight:500;margin:0 0 10px">Why publish articles</h2>'+K.table(['',''],[['Be recommended more often.','Original content on your verified profile helps AI models understand your expertise.'],['Build a connected record.','Articles link to your other published content, so your work reads as one body of knowledge.'],['Sound like you.','Each article uses a different style and angle, so your profile does not read like a template.']])+'</section>';
  return create+list+read+nudge+why};

 /* ================= Product updates (releases) ================= */
 // profile-detail.tsx 6661-6664 and ReleasesTab (3744)
 P_NOTES.releases='Version history and changelog entries. Shown publicly under Releases on tool profiles.';
 P_SCREENS.releases=()=>sec('Product Releases','Log new features, updates, and version releases. These appear on your public portfolio page and in your structured schema, giving AI a clear picture of your product\'s evolution.',
  '<p class="p-muted">No releases yet. Add your first version below.</p>'+
  fold('Untitled release',form(field('Version','e.g. 2.1.0'),field('Date','e.g. May 2025'),field('Release Title','e.g. Grid Analysis & Sentiment Layer'))+'<div class="k-form" style="margin-top:12px">'+field('Description','Briefly describe what changed and why it matters to users.','textarea')+'</div><div class="k-form" style="margin-top:12px">'+field('Features / Changes','Feature or change 1')+'</div>'+row(link('Add feature')),true)+
  row(btn('Add Release'),btn('Save Releases',true)));

 /* ================= Build citations (distribution) ================= */
 // profile-detail.tsx 9798-10256; backlink-discovery.tsx; free-backlink-sites.tsx; distribution-outreach-panel.tsx;
 // linkedin-connect-panel.tsx (+ customer-linkedin-page, linkedin-auto-comment, linkedin-comment-drafts); reddit-studio.tsx
 P_NOTES.distribution='Publishes your entity data to external directories and citation sources AI crawlers use. Not displayed on this profile page itself.';
 P_SCREENS.distribution=()=>{
  const pr=p=>K.pill(p,p==='High'?'bad':p==='Medium'?'warn':'neutral');
  const plan=[['Day 1','Brand strategy studio listing','Clutch','High','Live ↗'],['','Company page update','LinkedIn','Medium','Done'],['Day 2','How we run a brand workshop','Medium','Medium','Live ↗'],['Day 3','Rebrand checklist for service businesses','Substack','Low','Skipped'],['Day 5','Studio profile with services and location','Crunchbase','Medium',''],['Day 6','Answer: how long does a rebrand take?','Quora','Low',''],['Day 7','Naming process explained','Medium','Low','']];
  const overview='<div style="margin-top:12px">'+K.stats([['Entity nodes','14','9 verified live'],['Weekly plan progress','3 / 7','items completed'],['Verified coverage','64%','nodes verified']])+'</div>'+
   '<div class="p-sec-head" style="margin-top:18px"><div><h2>This week\'s publishing plan</h2><p>Show up where buyers compare brand strategy studios in Dubai.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><select aria-label="Plan goal"><option>Goal: AI Visibility</option><option>Goal: Keyword Ranking</option><option>Goal: Entity Authority</option><option>Goal: Brand Presence</option></select>'+btn('Regenerate')+'</div></div>'+
   C.meter('Published this week',3,7)+
   '<div class="p-sec-head" style="margin-top:14px"><div><span class="k-eyebrow">Up next · Day 4</span><h2>Brand workshop guide for founders</h2><p>Medium · '+pr('High')+'</p></div><div>'+btn('Prepare and review',true)+' '+link('Skip')+'</div></div>'+
   K.table(['Day','Content','Platform','Priority',''],plan.map(r=>[r[0],r[1],r[2],pr(r[3]),r[4]?(r[4]==='Skipped'?'<span class="p-muted">Skipped</span>':K.pill(r[4],'good')):link('Review')]))+
   fold('Brand workshop guide for founders','<p class="p-muted small">Day 4 · Medium</p><p><strong>Content brief</strong></p><p>Explain the decisions a founder team should settle in a brand workshop, using Northstar Studio\'s own workshop format.</p>'+btn('Generate article for Medium')+'<div class="p-tracker" style="margin-top:12px"><label class="p-field"><input type="text" placeholder="Paste live URL after publishing…"></label>'+btn('Confirm done',true)+'</div>');
  const st=(s,tone,extra)=>K.pill(s,tone)+(extra?' '+K.pill(extra):'');
  const sources='<div style="margin-top:12px">'+P.views('srcTabs',[
   ['Signal pages · 2','<div style="margin-top:12px"><div class="p-sec-head"><div><h2>Signal pages</h2><p>Each one becomes a standalone page with structured data that AI systems can find and cite as proof.</p></div>'+btn('Add a signal')+'</div></div>'+
     K.table(['Platform','Type','Title',''],[['LinkedIn','article','What a brand workshop should cover'+sub('linkedin.com/pulse/brand-workshop-northstar'),link('Open page ↗')],['Medium','article','Rebrand or refresh'+sub('medium.com/@northstarstudio/rebrand-or-refresh'),link('Open page ↗')]])],
   ['Profile links · 9','<div style="margin-top:12px"><div class="p-sec-head"><div><h2>Profile links</h2><p>Pages you have published elsewhere that identify you. Prezlo checks each one is live and links back.</p></div>'+btn('Add a link')+'</div></div>'+
     K.table(['Platform','Status','Address',''],[
      ['LinkedIn',st('Verified','good','nofollow'),'linkedin.com/company/northstar-studio','<span class="p-muted small">✓ Signal page</span>'],
      ['Clutch',st('Verified','good','dofollow'),'clutch.co/profile/northstar-studio',link('Create signal page')],
      ['Crunchbase',st('Can\'t auto-verify','neutral'),'crunchbase.com/organization/northstar-studio',link('Create signal page')],
      ['Medium',st('Pending','warn'),'medium.com/@northstarstudio',link('Create signal page')]])],
   ['Press mentions · 3','<div style="margin-top:12px"><div class="p-sec-head"><div><h2>Press mentions</h2><p>Articles and posts by other people that mention you, which search crawlers and AI tools can pick up.</p></div>'+btn('Add a mention')+'</div></div>'+
     K.table(['Platform','Status','Address'],[
      ['Blog',st('Live','good'),'dubaibusinessjournal.com/branding-studios-2026'],
      ['News Site',st('Live','good','noindex'),'gulfcreativeweekly.com/northstar-studio-rebrand'],
      ['Medium',st('Failed','bad'),'medium.com/@founderlog/naming-a-company']])]])+'</div>';
  // BacklinkDiscovery
  const opps=[['dubaistartupguide.com','directory','Link confirmed','Lists branding studios for startups in Dubai with a short profile each.','Opportunity'],['creativeuae.net','niche','Link confirmed','Roundup of design and brand agencies in the UAE.','Submitted'],['gulfbusiness.com','major','Mention only','Article quotes the competitor on rebrand costs.','Opportunity'],['brandingblogme.com','blog','Mention only','Guest post by the competitor\'s founder.','Verified']];
  const discovery='<section class="k-card"><div class="p-sec-head"><div><h2>Competitor link opportunities</h2><p>9 links · 2 competitors</p></div>'+link('Log a backlink I found myself')+'</div>'+
   muted('AI-detected competitors from your scans, click to find pages that mention them')+row(K.pill('Mirage Brand Co · scanned','good'),K.pill('Atlas Naming · 3 cr'),K.pill('Lumen Brand House · 3 cr'))+
   '<div style="margin-top:12px">'+muted('Enter a competitor\'s website to search for potential backlink opportunities and outreach steps.')+'<div class="p-tracker"><label class="p-field"><input type="text" placeholder="competitor.com" aria-label="Competitor website"></label>'+btn('Discover · 3 cr',true)+'</div></div>'+
   '<div style="margin-top:14px">'+K.table(['Competitor','Pages','Open','Verified','Confirmed'],[['miragebrand.co','6 pages · 1 major','4 open','1 verified','3 links confirmed'],['atlasnaming.com','3 pages','3 open','0 verified','1 link confirmed']])+'</div>'+
   '<div style="margin-top:14px">'+fold('miragebrand.co',link('All competitors')+muted('Top 4 of 6 pages, confirmed links first · 4 open · 1 verified · 3 links confirmed')+
    K.table(['Site','What was checked','Status'],opps.map(o=>[o[0]+' '+K.pill(o[1])+sub(o[3]),K.pill(o[2],o[2]==='Link confirmed'?'good':'neutral'),K.pill(o[4],o[4]==='Verified'?'good':o[4]==='Submitted'?'info':'warn')]))+
    row(btn('Open page'),btn('Analyze this page · free'),btn('Mark as submitted',true),btn('Let Prezlo handle this'))+
    '<div class="p-tracker" style="margin-top:10px"><label class="p-field"><input type="text" placeholder="Paste the live URL from creativeuae.net once it\'s published…"></label>'+btn('Confirm live')+'</div>'+link('All backlinks for miragebrand.co'))+'</div>'+
   after('<strong>Link confirmed</strong>: Prezlo opened the page and found a link to the competitor. <strong>Mention only</strong>: the page names them but no link was found, so it is a place to ask for one. This is a sample found by web search, not a full backlink report.')+'</section>';
  const free=[['blogger.com','DA 90+','Web 2.0 Blog','Free blog + posts','Links in posts are dofollow. Publish instantly.','dofollow','Live and verified'],['medium.com','DA 90+','Web 2.0 Blog','Profile + articles','Links are nofollow but pages index fast.','nofollow','Checking'],['wordpress.com','DA 90+','Web 2.0 Blog','Free blog + posts','Free plan is enough for posts with links.','',''],['sites.google.com','DA 90+','Web 2.0 Site','Free website','Needs a Google account only.','',''],['dreamwidth.org','DA 70-89','Web 2.0 Blog','Free journal','Publish instantly.','','']];
  const freeSites=fold('Free backlink sites',muted('98 sites where you can publish with a link back to your website. 2 of 98 used.')+C.meter('Used',2,98)+
   '<p>High-authority sites where you can publish an article, profile or listing with a link back to your website. Free to join, live without approval, and open to agencies publishing for a client. Checked 29 Sep 2026.</p><p><strong>How it works.</strong> Press Generate and Prezlo looks up what the site takes, then writes the content to paste, with the steps to post it. When it is live, paste the page address so Prezlo can check it. Thin or copied posts get removed, and a few sites mark their links nofollow.</p>'+
   '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0"><input type="text" placeholder="Search sites" aria-label="Search sites"><select aria-label="Type"><option>All types</option></select><select aria-label="Authority"><option>Any authority</option><option>DA 90+</option><option>DA 70-89</option><option>DA 50-69</option></select><label class="small"><input type="checkbox"> No restrictions</label></div>'+
   K.table(['Site','Authority','Type','You can create','Good to know',''],free.map(s=>[s[0]+(s[5]?' '+K.pill(s[5]):''),s[1],s[2],s[3],'<span class="small">'+s[4]+'</span>',s[6]?K.pill(s[6],s[6]==='Live and verified'?'good':'warn')+' '+link('View'):link('Generate')+' '+link('Open')+' '+link('I posted here')]))+
   '<div style="margin-top:12px">'+link('Show all 98 sites')+'</div>');
  const opportunities='<div style="margin-top:12px"><section class="k-card"><span class="k-eyebrow">PRESS PLACEMENT</span><div class="p-sec-head"><div><h2>Give your story a wider audience.</h2><p>Explore editorial opportunities with our team. Placement is subject to availability and approval.</p></div>'+btn('Explore PR →')+'</div></section>'+discovery+freeSites+'</div>';
  // Outreach & social
  const prospects=[['dubaicreatives.com','qualified','Relevance 82','editor@dubaicreatives.com','View draft'],['uaesmallbiz.org','qualified','Relevance 74','hello@uaesmallbiz.org','Craft outreach'],['brandnotes.blog','qualified','Relevance 69','','Checking for a contact email…']];
  const outreach=fold('Backlink outreach',muted('Find prospects and review outreach drafts.')+
   '<p><strong>You send these, Prezlo does not send for you</strong></p><p>Prezlo finds prospects and writes the emails. Read each one, check the address, and send the ones you want. Nothing goes to anyone\'s inbox on its own. Your articles and posts still publish automatically.</p>'+
   '<p><span class="k-eyebrow">Sign-off</span><br>Emails close as "Northstar Studio" '+link('Edit')+'</p>'+
   '<div class="p-sec-head"><div><h2>Qualified prospects</h2><p>Last mass-send: 4 sent, Nov 19</p></div><div>'+btn('Discover prospects')+' '+btn('Write all drafts (1)')+' '+btn('Send to all (2)')+'</div></div>'+
   K.table(['Prospect','Status','Relevance','Contact',''],prospects.map(p=>[p[0],K.pill(p[1]),p[2],p[3]||'<input type="email" placeholder="Contact email" aria-label="Contact email for '+p[0]+'">',p[3]?link(p[4]):'<span class="p-muted small">'+p[4]+'</span>']))+
   note('View draft: dubaicreatives.com','<p>'+K.pill('pending')+'</p><p>Hi, I run Northstar Studio, a brand strategy studio in Dubai. Your guide for new founders could point readers to our workshop checklist.</p>'+row(btn('Edit draft'),btn('Approve',true)),12));
  const linkedin=sec('LinkedIn','',
   K.table(['',''],[['Personal Profile'+sub('✓ Connected as Amira Mansour'),btn('Disconnect')],['Auto-share new posts'+sub('When you publish a new article here, it goes to your LinkedIn feed automatically, no click needed.'),K.pill('On','good')],['Company Page'+sub('Sign-in and personal LinkedIn publishing use Prezlo\'s original app. Company Pages use your app.'),btn('Connect company Page')]])+
   note('How to set up your Page app','<ol><li>Create an app in LinkedIn Developers for your business.</li><li>Request Community Management API access. LinkedIn must approve the Page permissions; creating an app alone does not enable publishing.</li><li>Add the callback below under Auth. Request rw_organization_admin and w_organization_social.</li><li>Save your Client ID and Client Secret here, then connect LinkedIn and choose a Page you administer.</li></ol>'+form(field('OAuth callback URL',''),field('Page app Client ID',''),field('Page app Client Secret',''))+muted('Saved securely for your account\'s company-Page connections.'),10)+
   '<div class="p-sec-head" style="margin-top:16px"><div><h2>Auto-comment on relevant posts</h2></div>'+btn('Turn on')+'</div>'+
   K.table(['Activity','When'],[['Comment posted','Nov 25'],['Looked, nothing worth commenting on','Nov 24']])+
   '<div class="p-sec-head" style="margin-top:16px"><div><h2>Draft comments for LinkedIn posts</h2></div></div><div class="p-tracker"><label class="p-field"><input type="text" placeholder="Paste a LinkedIn post link"></label>'+btn('Draft a comment')+'</div>');
  const formats='Practical checklist|Troubleshooting note|Small case study|Comparison with trade-offs|Answer to a real customer question|Product or support update';
  const aiNote='<p class="small"><label><input type="checkbox" checked> Add a note that AI helped draft this (recommended by Reddit\'s guidance)</label></p>';
  const reddit=fold('Reddit','<p>Prezlo writes drafts from your real expertise and evidence. It does not connect to or post on Reddit: you read, edit and post each one yourself. Drafts are plain, useful without a link, say who you are, and include a short note that AI helped (Reddit expects that). Nothing is invented about your work. Read each community\'s rules before you post.</p>'+
   P.views('reddit',[
    ['Post on my profile','<div style="margin-top:12px">'+form(field('Format',formats,'select'))+muted('Helps a reader decide something today')+'<div class="k-form" style="margin-top:12px">'+field('What is it about?','Why clinics lose calls from their Google profile')+field('Real details to use (optional)','Facts, steps or results you can stand behind. Prezlo will not add any it cannot find in your profile or here.','textarea')+'</div>'+aiNote+row(btn('Write 2 drafts',true))+'</div>'],
    ['Ask a community for feedback','<div style="margin-top:12px">'+form(field('Community','smallbusiness (without r/)'),field('What is it about?','Why clinics lose calls from their Google profile'))+'<div class="k-form" style="margin-top:12px">'+field('Real details to use (optional)','Facts, steps or results you can stand behind. Prezlo will not add any it cannot find in your profile or here.','textarea')+field('The community\'s rules (paste them, optional but recommended)','Copy the rules from the community\'s sidebar. Prezlo will not write anything the rules forbid.','textarea')+'</div>'+aiNote+row(btn('Write 2 drafts',true))+'</div>'],
    ['Reply to a post or comment','<div style="margin-top:12px"><div class="k-form">'+field('The post or comment you are replying to (paste its text)','','textarea')+field('What should the reply help with?','Help this clinic owner find why calls dropped')+'</div>'+aiNote+row(btn('Write 2 drafts',true))+'</div>'],
    ['Where AI cites Reddit for me','<p style="margin-top:12px">In the last 30 days, 6 of your AI checks cited a Reddit page. These come from the links we already store, nothing was read from Reddit. A cited thread does not mean the AI would recommend you, and posting there is your decision, within each community\'s rules.</p><p><strong>Communities AI engines cite for your queries</strong></p>'+K.table(['Community','Cited','You were missing from'],[['r/dubai','4 times','3 of those answers'],['r/branding','2 times','2 of those answers']])+'<p style="margin-top:12px"><strong>Threads cited</strong></p>'+K.table(['Thread','Community','Cited',''],[['Recommendations for a branding agency in Dubai?','r/dubai','2x',link('Open')]])]]));
  const social='<div style="margin-top:12px">'+outreach+linkedin+reddit+'</div>';
  return '<section class="k-card">'+P.views('distView',[['Overview',overview],['Sources & citations',sources],['Opportunities',opportunities],['Outreach & social',social]])+'</section>'};

 /* ================= Link exchanges (backlinks) ================= */
 // profile-detail.tsx 8262-8615
 P_NOTES.backlinks='Arrange link exchanges with other Prezlo profiles. Accepted exchanges appear as backlinks on your public profile\'s Links section.';
 P_SCREENS.backlinks=()=>{
  const people=[['Halden Interiors','Interior design · Dubai','Studio interiors for offices and clinics.',true],['Sahra Copy','Copywriting · Dubai','Website copy for service businesses.',true],['Qamar Web Studio','Web design · Abu Dhabi','Websites for founders and small teams.',false],['Northgate Events','Event production · Dubai','Corporate launches and brand events.',true]];
  const discover='<div class="p-tracker" style="margin-top:12px"><label class="p-field"><span class="sr-only">Search people by name</span><input type="text" placeholder="Search people by name" aria-label="Search people by name"></label></div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:12px 0"><label class="small">Field <select><option>All fields</option></select></label><label class="small">City <select><option>All cities</option></select></label><span class="p-muted small">4 people</span></div>'+
   K.table(['','',''],people.map(p=>[p[0]+sub(p[1])+sub(p[2]),p[3]?K.pill('Same city'):'',btn('Request')]))+
   '<div style="margin-top:12px">'+fold('Halden Interiors',form(field('Add a note (optional)','Say why you would like to exchange mentions.','textarea'))+row(btn('Send request',true),link('Cancel')))+'</div>';
  const pending='<p class="k-eyebrow" style="margin-top:12px">Incoming</p>'+K.table(['','','',''],[['Sahra Copy'+sub('Copywriting · Dubai'),'<em class="p-muted">Our clients often ask for a brand strategy partner. Happy to mention each other.</em>',K.pill('Awaiting you','warn'),btn('Accept',true)+' '+btn('Decline')]])+
   '<p class="k-eyebrow" style="margin-top:16px">Sent</p>'+K.table(['',''],[['Northgate Events'+sub('Event production · Dubai'),K.pill('Pending')]]);
  const active='<div style="margin-top:12px">'+K.table(['','',''],[['Halden Interiors'+sub('Interior design · Dubai'),K.pill('Live','good'),link('Your article mentioning Halden Interiors')+'<br>'+link('Halden Interiors\'s article mentioning you')],['Qamar Web Studio'+sub('Web design · Abu Dhabi'),K.pill('Pending'),'']])+'</div>';
  return sec('Backlink Exchange '+K.pill('1 incoming','info'),'Visible to other professionals. AI writes mutual mention articles when both sides accept.',
   P.views('xch',[['Discover',discover],['Pending 2',pending],['Active 2',active]]),
   '<label class="small" title="Turn off to hide your profile from exchange discovery">Open to exchanges <input type="checkbox" checked aria-label="Open to exchanges"></label>')};

 /* ================= Work history (engine) ================= */
 // profile-detail.tsx 7475-7536
 P_NOTES.engine='Your private scan status and activity log. Not shown on your public profile.';
 P_SCREENS.engine=()=>{
  const status=sec('Activity Status','',K.table(['',''],[['Status',K.pill('Complete','good')],['Last Scan','5 hours ago'],['Next Scan','in 19 hours'],['Scan Frequency','Every 24h'],['Visibility',K.pill('Growth','good')]]));
  const logs=[['5 hours ago','Crawl Completed','6 niches, 12 keywords (5 user-selected)'],['5 hours ago','Index Pinged','IndexNow API notified of updates'],['5 hours ago','Interlinks Generated','Internal cross-links updated with related profiles'],['6 hours ago','Crawl Started','Autonomous crawl initiated'],['1 day ago','Growth Agent Check','Checked plan renewal and due profile content. Website, LinkedIn and outreach tasks use their own execution checks.'],['2 days ago','Entity Indexed','Indexed 14 page(s) from https://northstar.studio'],['3 days ago','Growth Plan Approved','You approved this week\'s plan. The agent will start executing it.'],['4 days ago','Knowledge Verified Automatically','3 routine fact(s) attributed to first-party sources. Credentials, awards and outcome claims still require supporting evidence.']];
  return status+sec('Activity Log','',K.timeline(logs))};
})();
