/* screens-optimize: designed screens for the Optimize group (Website SEO, articles, citations). Sample data for Northstar Studio, illustrative only. */
(function(){const g=FEATURE_GROUPS.find(x=>x.key==='optimize');if(!g||g.items.some(x=>x.k==='website-seo'))return;const f={k:'website-seo',n:'Website SEO',ic:'globe',d:'Everything for your website in one place: plan, fix, write and publish.'};g.items.unshift(f);if(g.layout)g.layout.splice(g.layout.indexOf('#Website SEO')+1,0,'website-seo');FEATURES.push({...f,group:g});views['/app/f/website-seo']=()=>featurePage('website-seo');})();

(function(){
const G='Optimize';
const go=(k,t)=>a('/app/f/'+k,t||'Open','k-link');
const P=K.pill;

SCREENS['website-seo']=f=>K.head(G,f.n,f.d,[['Continue where I left off'],['Scan my site again']])
+K.stats([['Site health','72 / 100','Up 6 since last scan','good'],['Pages found','38','4 new this month'],['Open fixes','11','3 are high impact','warn'],['Drafts waiting','5','Ready for you to read']])
+K.grid([
 K.card('What do you want to do?',K.list([
  ['road','Plan your site growth','Find gaps, strengthen pages you have and map the next pages to create. '+go('positioning','Open plan'),P('Recommended','good')],
  ['link','Manage your website link','Just keep northstar.example on your profile. No scanning or edit access needed. '+go('website-connect','Open'),P('Done','good')],
  ['eye','Improve existing pages','Review titles, descriptions and content, then copy or publish them. '+go('metadata','Open'),P('8 to review','warn')],
  ['settings','Repair site structure','Set your goal, review your business facts and fix shared problems. '+go('structural-guide','Open'),P('Phase 3 of 6','info')],
  ['pen','Publish articles automatically','Use your WordPress connection and approved facts. '+go('blog-autopilot','Open'),P('Paused','neutral')],
  ['grid','Explore all website tools','Set up access once, then work through one task at a time. '+go('site-scan','Open'),'']
 ])),
 K.card('Your next step',K.ring(72,'Site health')+'<p>Your Brand Workshops page is thin and AI assistants rarely quote it. Strengthening it is the single biggest win this week.</p>'+K.checklist([['Read the 3 drafted sections',false,'About 5 minutes'],['Approve or edit them',false],['Save to WordPress as a hidden draft',false]])+'<p>'+go('page-work','Start this page')+'</p>')
],'2fr 1fr')
+K.grid([
 K.card('Site health over 8 weeks',K.spark([48,52,51,58,61,63,66,72])+'<p>Biggest jumps came from new service pages and clean titles.</p>'),
 K.card('Recent work',K.timeline([['Today 09:12','Titles updated on 4 pages','Checked live, all match','good'],['Yesterday','Site scan finished','38 pages read, 11 fixes found'],['Mon','Naming page drafted','Waiting for your approval','warn']]),{action:'See all work'})
]);

SCREENS['website-connect']=f=>K.head(G,f.n,f.d,[['Check connection'],['Change website']])
+K.stats([['Website','northstar.example','Verified owner','good'],['Platform','WordPress','Version 6.6'],['Edit access','On','Drafts and publish','good'],['Last checked','12 min ago','All good','good']])
+K.grid([
 K.card('Your website',K.kv([['Address','https://northstar.example'],['Business','Northstar Studio, brand strategy studio'],['Location','JBR, Dubai Marina, Dubai'],['Language','English'],['Ownership proof','Meta tag found on the home page'],['Sitemap','northstar.example/sitemap_index.xml']])),
 K.card('How Prezlo can work on it',K.checklist([['Read public pages',true,'Always on, no login needed'],['Save drafts in WordPress',true,'Hidden from visitors until you publish'],['Publish approved changes',true,'Only after you approve each one'],['Change theme or code',false,'Use the Coding workspace for this']]))
])
+K.card('Connect a platform',K.tiles([['WordPress','Connected','good'],['Shopify','Not used'],['Wix','Not used'],['GitHub','Optional','info'],['Search Console','Connected','good'],['Google','Business Profile linked','good']]))
+K.card('Access you have given',K.table(['Access','Given by','Date','Status'],[['WordPress application password','Layla Haddad','12 Oct',P('Active','good')],['Search Console property','Layla Haddad','14 Oct',P('Active','good')],['GitHub repository','Not connected','',P('Off','neutral')]]),{action:'Remove access'})
+K.note('Prezlo never publishes without your approval. You can remove access at any time from WordPress or here.');

SCREENS['site-scan']=f=>K.head(G,f.n,f.d,[['Scan again'],['Download report']])
+K.stats([['Pages read','38','2 could not be opened','warn'],['Health score','72','Up from 66','good'],['High impact issues','3','','bad'],['Quick wins','8','Under 10 minutes each','good']])
+K.chips(['All issues (11)','High impact (3)','Titles (4)','Content (3)','Structure (2)','Speed (2)'])
+K.card('What the scan found',K.table(['Issue','Pages','Why it matters','Impact'],[
 ['Service page has under 300 words','Brand Workshops, Naming','AI assistants need enough detail to quote you',P('High','bad')],
 ['Missing business details in schema','Home, Contact','Search engines cannot confirm where you are',P('High','bad')],
 ['Two pages target "rebrand"','Rebrands, Blog post','They compete with each other',P('High','bad')],
 ['Title over 60 characters','4 pages','Gets cut off in results',P('Medium','warn')],
 ['No FAQ on service pages','4 pages','Buyer questions go unanswered',P('Medium','warn')],
 ['Large hero images','Home, About','Pages load slowly on phones',P('Low','info')]
]),{action:'Export issues'})
+K.grid([
 K.card('Scores by area',K.bars([['Titles and descriptions',64],['Content depth',58],['Structure and links',71],['Business facts',80],['Speed',77]])),
 K.card('Pages not read',K.list([['file','/old-portfolio','Returned 404 not found',P('Fix','warn')],['file','/client-login','Blocked by a login',P('Skipped','neutral')]])+K.note('Scans read public pages only. Nothing on your site was changed.'))
]);

SCREENS['positioning']=f=>K.head(G,f.n,f.d,[['Approve plan'],['Rebuild plan']])
+K.stats([['Services mapped','4','Strategy, workshops, rebrands, naming'],['Keep','3 pages','Already strong','good'],['Strengthen','4 pages','Thin or missing proof','warn'],['Create','3 pages','Gaps buyers search for','info']])
+K.tabs(['All decisions','Brand strategy','Brand workshops','Rebrands','Naming'])
+K.card('Decision per page',K.table(['Page','Service','Decision','Reason'],[
 ['/brand-strategy','Brand strategy',P('Keep','good'),'Clear, ranks for the main term and is quoted by AI answers'],
 ['/brand-workshops','Brand workshops',P('Strengthen','warn'),'Only 240 words, no price guide or session outline'],
 ['/rebrands','Rebrands',P('Strengthen','warn'),'Missing case results and a step by step process'],
 ['/blog/when-to-rebrand','Rebrands',P('Merge','info'),'Same topic as /rebrands, fold the best parts into it'],
 ['/naming-services','Naming',P('Redirect','neutral'),'Old page, send visitors to /naming'],
 ['New: /brand-strategy-dubai','Brand strategy',P('Create','info'),'People search with the city name, no page answers it'],
 ['New: /naming-agency-uae','Naming',P('Create','info'),'Buyers compare naming agencies across the UAE']
]))
+K.grid([
 K.card('Gaps buyers search for',K.tags(['brand strategy Dubai','brand workshop cost','rebrand process','naming agency UAE','brand positioning for startups'])),
 K.card('What happens after you approve',K.timeline([['Step 1','Pages to create go to Page drafting'],['Step 2','Strengthen tasks get draft sections'],['Step 3','Merges and redirects go to Coding for review']]))
]);

SCREENS['structural-guide']=f=>K.head(G,f.n,f.d,[['Download Word document'],['Download PDF']])
+K.stats([['Phases','6','One guide for the whole site'],['Done','2','','good'],['In progress','Phase 3','Buyer questions','info'],['Tasks left','14','About 6 hours of work']])
+K.card('Six phases',K.bars([['1. Business facts',100,'Done'],['2. Service pages',100,'Done'],['3. Buyer questions',55,'In progress'],['4. Proof and trust',20,'Started'],['5. Links between pages',0,'Not started'],['6. Measure and refresh',0,'Not started']]))
+K.grid([
 K.card('Phase 3: Buyer questions',K.checklist([['Add FAQ to Brand strategy page',true,'6 questions, approved'],['Add FAQ to Brand workshops page',true],['Answer "How long does a rebrand take?"',false,'Draft ready'],['Answer "What does a naming project cost?"',false,'Needs a price range from you'],['Add FAQ schema to 4 service pages',false]])),
 K.card('Why this phase matters',K.kv([['What we found','Buyers ask cost and time questions that no page answers'],['Why it matters','AI assistants quote pages that answer the exact question'],['Your goal','Be named for brand strategy in Dubai'],['Built from','Site scan, buyer needs and your approved facts']]))
],'3fr 2fr')
+K.card('Coming next',K.list([['shield','Phase 4: Proof and trust','Client logos, case results and named team members',P('Next','info')],['link','Phase 5: Links between pages','Link each service to its FAQ and case study',''],['chart','Phase 6: Measure and refresh','Check AI answers monthly and update thin pages','']]))
+K.note('The guide is a plan, not a promise. Results depend on many things outside your site.');

SCREENS['buyer-needs']=f=>K.head(G,f.n,f.d,[['Find buyer needs'],['Add to plan']])
+K.stats([['Needs found','24','From real searches and questions'],['People search this','15','','good'],['Likely, not yet seen','9','','info'],['Covered by a page','7','17 still open','warn']])
+K.chips(['All','Brand strategy','Workshops','Rebrands','Naming'])
+K.card('What buyers need',K.table(['Need','Service','Signal','Covered'],[
 ['How much does brand strategy cost in Dubai?','Brand strategy',P('People search this','good'),P('No','bad')],
 ['Do I need a rebrand or just a new logo?','Rebrands',P('People search this','good'),P('Partly','warn')],
 ['What happens in a half day brand workshop?','Workshops',P('Close to what people search','info'),P('No','bad')],
 ['How to check a brand name is free in the UAE','Naming',P('People search this','good'),P('No','bad')],
 ['Brand strategy for a startup before funding','Brand strategy',P('Likely, not yet seen','neutral'),P('Yes','good')],
 ['How long does a rebrand take?','Rebrands',P('People search this','good'),P('No','bad')]
]),{action:'See all 24'})
+K.grid([
 K.card('Needs by service',K.bars([['Brand strategy',80,'8'],['Rebrands',60,'6'],['Naming',50,'5'],['Workshops',50,'5']])),
 K.card('Suggested next pages',K.list([['file','Brand strategy cost in Dubai','Answers 3 open needs',go('page-work','Draft')],['file','Rebrand or new logo?','Answers 2 open needs',go('page-work','Draft')]]))
]);

SCREENS['page-work']=f=>K.head(G,f.n,f.d,[['Approve all ready pages'],['Stop']])
+K.stats([['In this pass','6 pages'],['Waiting','2'],['Writing','1','About a minute','info'],['Ready to read','3','','good']])
+K.card('Pages in this pass',K.table(['Page','Type','Status','Action'],[
 ['Brand strategy cost in Dubai','New page',P('Ready','good'),'Read and approve'],
 ['Brand workshops','Strengthen',P('Ready','good'),'Read and approve'],
 ['Rebrand or new logo?','New page',P('Ready','good'),'Read and approve'],
 ['Naming agency UAE','New page',P('Writing','info'),'Writing now'],
 ['Rebrands','Strengthen',P('Waiting','neutral'),'In queue'],
 ['Naming','Strengthen',P('Waiting','neutral'),'In queue']
]))
+K.grid([
 K.card('Exact draft preview: Brand workshops',K.kv([['Title','Brand Workshops in Dubai | Northstar Studio'],['Opening','A half day session where your team agrees who you serve, what you stand for and how you sound.'],['New sections','What happens in the session, Who should attend, What you leave with, FAQ'],['Words','240 now, 1,180 after'],['Facts used','Only facts you approved on your profile']])+K.note('Nothing here is invented. Any claim we could not source is left out.')),
 K.card('When you approve',K.checklist([['Save as hidden drafts in WordPress',true,'Visitors cannot see them'],['Or publish now',false,'Each page is checked live as it goes'],['Undo any time',true,'Put every published page back in one click']]))
],'3fr 2fr')
+K.card('Recent activity',K.timeline([['10:42','Brand workshops draft finished','Ready to read','good'],['10:40','Rebrand or new logo? draft finished','','good'],['10:31','Pass started','6 pages chosen from your plan']]));

SCREENS['metadata']=f=>K.head(G,f.n,f.d,[['Push 4 approved changes'],['Recheck live']])
+K.stats([['Pages checked','38'],['Need a change','8','','warn'],['Approved','4','Ready to push','good'],['Live and matching','26','Checked today','good']])
+K.card('Current vs suggested',K.table(['Page','Current title','Suggested title','Status'],[
 ['Home','Home | Northstar','Northstar Studio | Brand Strategy Studio in Dubai',P('Approved','good')],
 ['/brand-workshops','Workshops','Brand Workshops in Dubai for Growing Teams',P('Approved','good')],
 ['/rebrands','Rebranding Services for Businesses Who Want to Grow and Stand Out','Rebrands in Dubai: Process, Timeline and Cost',P('Approved','good')],
 ['/naming','Naming','Brand Naming Agency in the UAE | Northstar Studio',P('Approved','good')],
 ['/about','About us','About Northstar Studio, JBR Dubai Marina',P('To review','warn')]
]),{action:'Select all'})
+K.grid([
 K.card('Description: /brand-workshops',K.kv([['Current','Our workshops.'],['Suggested','Half day brand workshops in Dubai. Your team leaves with a clear position, audience and voice.'],['Length','103 characters, fits in results']])),
 K.card('Live recheck',K.list([['check','Home','Title matches on the live page',P('Live','good')],['check','/brand-strategy','Description matches',P('Live','good')],['clock','/rebrands','Waiting for cache to clear',P('Checking','info')]]))
])
+K.note('Bulk push saves each change through your WordPress connection, then reads the live page to confirm it.');

SCREENS['deploy-package']=f=>K.head(G,f.n,f.d,[['Download package'],['Send to WordPress']])
+K.stats([['Files','3','Schema, llms.txt, sitemap'],['Schema blocks','6','','good'],['Pages in sitemap','36'],['Last built','Today 09:30']])
+K.tabs(['Schema','llms.txt','Sitemap'])
+K.grid([
 K.card('Business schema',K.code('{\n  "@context": "https://schema.org",\n  "@type": "ProfessionalService",\n  "name": "Northstar Studio",\n  "url": "https://northstar.example",\n  "areaServed": "Dubai, UAE",\n  "address": {\n    "@type": "PostalAddress",\n    "streetAddress": "JBR, Dubai Marina",\n    "addressLocality": "Dubai",\n    "addressCountry": "AE"\n  },\n  "knowsAbout": ["Brand strategy", "Brand workshops", "Rebrands", "Naming"]\n}'),{action:'Copy'}),
 K.card('llms.txt',K.code('# Northstar Studio\n> Brand strategy studio in JBR, Dubai Marina.\n\n## Services\n- [Brand strategy](https://northstar.example/brand-strategy)\n- [Brand workshops](https://northstar.example/brand-workshops)\n- [Rebrands](https://northstar.example/rebrands)\n- [Naming](https://northstar.example/naming)\n\n## About\n- [About the studio](https://northstar.example/about)'),{action:'Copy'})
])
+K.card('Sitemap',K.code('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://northstar.example/</loc><lastmod>2026-11-20</lastmod></url>\n  <url><loc>https://northstar.example/brand-strategy</loc><lastmod>2026-11-18</lastmod></url>\n  <url><loc>https://northstar.example/brand-workshops</loc><lastmod>2026-11-26</lastmod></url>\n</urlset>'),{action:'Copy'})
+K.card('Where each file goes',K.checklist([['Schema goes in the head of the home and contact pages',true],['llms.txt goes at northstar.example/llms.txt',false,'Needs an upload, WordPress cannot place it for you'],['Sitemap is updated by your SEO plugin',true]]));

SCREENS['trust-audit']=f=>K.head(G,f.n,f.d,[['Run trust audit'],['Download report']])
+K.grid([K.card('Trust score',K.ring(64,'Out of 100')),K.card('Summary',K.stats([['Proof on pages','5 of 12','','warn'],['Named people','2','Founder and lead strategist','good'],['Claims without a source','3','Remove or source them','bad']]))],'1fr 3fr')
+K.card('Page by page',K.table(['Page','Score','What helps','What hurts'],[
 ['/brand-strategy','78','Process, named strategist, 2 case results','No client quote'],
 ['/brand-workshops','52','Clear audience','No examples, no outcomes'],
 ['/rebrands','61','Before and after images','Says "best in Dubai" with no source'],
 ['/about','70','Founder story, address','No team photos or roles'],
 ['/naming','44','None yet','Thin page, no proof at all']
]))
+K.grid([
 K.card('Why this score',K.bars([['Real proof',48],['Who is behind it',70],['Business facts match',85],['Sourced claims',55]])),
 K.card('Fix first',K.list([['shield','Remove "best in Dubai" from /rebrands','Unsourced claims lower trust',P('Fix','bad')],['people','Add roles to the team on /about','Shows real people',P('Quick','good')],['heart','Add 2 client quotes you have permission for','Only real, approved quotes',P('Needs you','warn')]]))
]);

SCREENS['coding']=f=>K.head(G,f.n,f.d,[['New code change'],['Check repository access']])
+K.stats([['Repository','Not connected','Using WordPress instead','warn'],['Changes prepared','3'],['Waiting for review','2','','warn'],['Delivered','5','Last 30 days','good']])
+K.card('Code changes',K.table(['Change','Where','Status','Action'],[
 ['Redirect /naming-services to /naming','.htaccess',P('Ready for review','warn'),'Review'],
 ['Add business schema to header','Theme header.php',P('Ready for review','warn'),'Review'],
 ['Compress hero images on Home','Media library',P('Preparing','info'),'Wait'],
 ['Fix broken link to /old-portfolio','Footer menu',P('Delivered','good'),'View']
]))
+K.grid([
 K.card('Change preview: redirect',K.code('# Added by Prezlo, approved by you\nRedirect 301 /naming-services /naming')+K.note('Runs in a safe test copy first. Nothing reaches your live site until you deliver it.')),
 K.card('How a change runs',K.timeline([['1','Prepare','We write the change in a private copy'],['2','Test','We load the page and check it still works'],['3','Review','You read the exact change'],['4','Deliver','Sent as a pull request or WordPress update','good']]))
])
+K.card('Connect a repository',K.tiles([['GitHub','Not connected'],['GitLab','Not connected'],['WordPress','Connected','good']]));

SCREENS['search-console']=f=>K.head(G,f.n,f.d,[['Refresh data'],['Open in Google']])
+K.stats([['Clicks, 28 days','1,240','Up 14%','good'],['Impressions','38,900','Up 22%','good'],['Average position','14.2','Was 17.8','good'],['Pages indexed','34 of 38','4 not indexed','warn']])
+K.grid([K.card('Clicks over 12 weeks',K.spark([22,25,24,30,33,31,38,42,45,47,52,58])),K.card('Connection',K.tiles([['Search Console','Connected','good']])+K.kv([['Property','northstar.example'],['Updated','Today 06:00']]))],'2fr 1fr')
+K.card('Top searches',K.table(['Search','Clicks','Impressions','Position'],[
 ['brand strategy dubai','212','4,100','6.4'],['northstar studio','188','620','1.2'],['brand workshop dubai','74','2,300','9.8'],['rebrand agency uae','41','3,050','15.1'],['naming agency dubai','12','1,900','22.6']
]))
+K.card('Not indexed',K.list([['file','/brand-strategy-dubai','Found but not yet crawled',P('Ask Google','info')],['file','/old-portfolio','Page not found',P('Redirect','warn')],['file','/tag/branding','Marked noindex',P('Expected','neutral')],['file','/thank-you','Marked noindex',P('Expected','neutral')]]));

SCREENS['blog-autopilot']=f=>K.head(G,f.n,f.d,[['Turn on autopilot'],['Edit schedule']])
+K.stats([['Status','Paused','Waiting for one fact','warn'],['Posts per week','2'],['Published','14','Since September','good'],['Destination','WordPress','Blog category: Insights']])
+K.note('Posts start once you approve one fact about your business: your typical rebrand timeline.','warn')
+K.grid([
 K.card('Next posts',K.table(['Title','Day','Status'],[['How much does brand strategy cost in Dubai?','Tue',P('Ready to read','good')],['Rebrand or new logo: how to decide','Thu',P('Writing','info')],['What to bring to a brand workshop','Next Tue',P('Planned','neutral')]])),
 K.card('Rules autopilot follows',K.checklist([['Only facts you approved',true],['About 2,000 words, one clear question per post',true],['Links only to real pages on your site',true],['Save as draft first',true,'You choose when to publish'],['Post on weekends',false]]))
],'3fr 2fr')
+K.card('This week',K.week([['Mon',[]],['Tue',['Brand strategy cost']],['Wed',[]],['Thu',['Rebrand or new logo']],['Fri',['Share on LinkedIn']]]))
+K.card('Recently published',K.list([['book','Brand positioning for startups in the UAE','Published 19 Nov, 1,940 words',P('Live','good')],['book','5 signs your brand has outgrown its name','Published 12 Nov',P('Live','good')]]));

SCREENS['social']=f=>K.head(G,f.n,f.d,[['Write a post'],['Connect account']])
+K.stats([['Posts this month','9'],['Scheduled','3','','info'],['Waiting for you','2','','warn'],['Accounts','3 connected','','good']])
+K.card('Accounts',K.tiles([['LinkedIn','Connected','good'],['Facebook','Connected','good'],['X','Connected','good'],['Threads','Not connected'],['Bluesky','Not connected'],['Reddit','Not connected']]))
+K.grid([
 K.card('Draft: LinkedIn',K.answer('LinkedIn post, Friday 10:00','Most rebrands fail before the designer opens a file. The team never agreed who the brand is for. Here is the 3 question test we run in every workshop.',true)+K.note('Shown here before it is posted. Nothing goes out without your approval.')),
 K.card('Queue',K.board([['Waiting for you',['LinkedIn: 3 question test','Facebook: workshop photos']],['Scheduled',['X: brand cost guide','LinkedIn: case result','Facebook: new blog post']],['Posted',['LinkedIn: startup positioning']]]))
])
+K.card('Recent results',K.table(['Post','Where','Reactions','Clicks'],[['Startup positioning guide','LinkedIn','86','41'],['Studio open day','Facebook','34','9'],['Naming myths thread','X','22','12']]));

SCREENS['citations']=f=>K.head(G,f.n,f.d,[['Find new places'],['Export list']])
+K.stats([['Listed','12','','good'],['In progress','5','','info'],['Details wrong','2','Phone or address differs','bad'],['Suggested','9']])
+K.card('Where Northstar Studio is listed',K.table(['Place','Type','Status','Details match'],[
 ['Google Business Profile','Maps',P('Listed','good'),P('Yes','good')],
 ['LinkedIn company page','Social',P('Listed','good'),P('Yes','good')],
 ['Clutch','Agency directory',P('In progress','info'),P('Pending','neutral')],
 ['Dubai Chamber directory','Business directory',P('Listed','good'),P('Old phone','bad')],
 ['Behance','Portfolio',P('Listed','good'),P('Old address','bad')],
 ['DesignRush','Agency directory',P('Suggested','neutral'),'Not listed yet']
]))
+K.grid([
 K.card('Your details, used everywhere',K.kv([['Name','Northstar Studio'],['Address','JBR, Dubai Marina, Dubai'],['Website','northstar.example'],['Category','Brand strategy agency']])),
 K.card('Why it matters',K.note('AI assistants trust a business more when the same name, address and website appear on many places they already read.')+K.bars([['Details consistent',83],['Agency directories covered',40]]))
]);

SCREENS['link-exchange']=f=>K.head(G,f.n,f.d,[['Find partners'],['Draft an outreach note']])
+K.stats([['Partners found','14','Related, not competing'],['Conversations','4','','info'],['Links earned','3','Last 90 days','good'],['Declined','2']])
+K.card('Suggested partners',K.table(['Site','Why it fits','Fit','Status'],[
 ['Dubai web design studio','Builds sites after brand work','High',P('Talking','info')],
 ['UAE startup newsletter','Writes about founding a company','High',P('Suggested','neutral')],
 ['Marina coworking blog','Hosts workshops for members','Medium',P('Link live','good')],
 ['Photography studio, JBR','Shoots brand photos','Medium',P('Suggested','neutral')]
]))
+K.grid([
 K.card('Draft note',K.form([['To','Dubai web design studio'],['Subject','A guide your clients might find useful'],['Message','Hi, we wrote a plain guide on brand strategy costs in Dubai. Your clients often ask this before a website project. Happy to link to your launch checklist too.','textarea']])+K.note('You send this yourself. Prezlo does not email anyone for you.')),
 K.card('Rules',K.checklist([['Only real, related businesses',true],['No paid links',true],['No link schemes or swaps at scale',true]]))
]);

SCREENS['work-history']=f=>K.head(G,f.n,f.d,[['Export history'],['Undo last change']])
+K.stats([['Changes this month','27'],['Published','11','','good'],['Saved as drafts','9','','info'],['Undone','2']])
+K.chips(['All','Pages','Titles','Articles','Code','Social'])
+K.card('Everything done on your behalf',K.table(['When','What','Where','Approved by','Status'],[
 ['Today 09:12','Updated 4 titles','WordPress','Layla Haddad',P('Live','good')],
 ['Yesterday','Saved Brand workshops draft','WordPress','Layla Haddad',P('Draft','info')],
 ['24 Nov','Redirect /old-portfolio','Footer menu','Layla Haddad',P('Live','good')],
 ['22 Nov','Published blog post','WordPress','Autopilot rule',P('Live','good')],
 ['20 Nov','Changed home description','WordPress','Layla Haddad',P('Undone','neutral')]
]),{action:'Load more'})
+K.grid([
 K.card('Change detail',K.kv([['Page','/rebrands'],['Before','Rebranding Services for Businesses Who Want to Grow and Stand Out'],['After','Rebrands in Dubai: Process, Timeline and Cost'],['Checked live','Yes, today 09:14']])),
 K.card('Last 7 days',K.timeline([['Today','4 titles live','','good'],['Tue','Scan finished'],['Mon','Workshops page drafted']]))
]);

SCREENS['publishing']=f=>K.head(G,f.n,f.d,[['Connect a platform'],['Choose destination']])
+K.stats([['Connected','5','','good'],['Ready to connect','9'],['Published here','31','Last 90 days'],['Failed','0','','good']])
+K.card('Publishing platforms',K.tiles([['WordPress','Connected','good'],['Medium','Connected','good'],['LinkedIn','Connected','good'],['Ghost','Not connected'],['Notion','Not connected'],['dev.to','Not connected'],['Hashnode','Not connected'],['Blogger','Not connected'],['Tumblr','Not connected'],['Sanity','Not connected'],['Shopify','Not used'],['Wix','Not used'],['Facebook','Connected','good'],['X','Connected','good']]))
+K.grid([
 K.card('Where articles go',K.table(['Destination','Used for','Status'],[['WordPress, Insights blog','Website articles',P('Enabled','good')],['Medium, Northstar Studio','Republished guides',P('Enabled','good')],['LinkedIn page','Short posts',P('Enabled','good')]])),
 K.card('Recent activity',K.timeline([['Today','Brand cost guide saved as draft','WordPress'],['19 Nov','Startup positioning published','WordPress and Medium','good'],['12 Nov','Naming myths shared','LinkedIn','good']]))
])
+K.note('Publishing to your own platforms is part of Pro and Growth. You choose when each article goes out.');

SCREENS['ai-connections']=f=>K.head(G,f.n,f.d,[['Copy server URL'],['Check connections']])
+K.stats([['Connected assistants','2','','good'],['Actions this week','48','Reads and drafts'],['Last used','Today 11:05','Claude'],['Access','Read and draft','Publishing still needs approval']])
+K.card('Your connection details',K.code('https://prezlo.io/mcp/account')+K.note('You sign in with your Prezlo login. Takes about two minutes.'),{action:'Copy'})
+K.tabs(['ChatGPT','Claude','Gemini'])
+K.grid([
 K.card('ChatGPT',K.checklist([['Open Plugins and choose Add custom MCP server',false],['Name it Prezlo, paste the URL, set sign in to OAuth',false],['Click Create, then Connect and sign in',false],['Turn Prezlo on in the chat and ask for your profiles',false]])),
 K.card('Claude',K.checklist([['Open Settings, then Connectors',true],['Add a custom connector named Prezlo with the URL',true],['Sign in and click Allow',true],['In a chat, click + and switch Prezlo on',true]])),
 K.card('Gemini CLI',K.code('{\n  "mcpServers": {\n    "prezlo": { "httpUrl": "https://prezlo.io/mcp/account" }\n  }\n}')+K.note('Restart Gemini CLI, then run /mcp auth prezlo.'))
])
+K.card('Try it once connected',K.list([['spark','"List my Prezlo profiles and tell me what is weakest on each one."','Works in any connected assistant',''],['pen','"Draft a title for my Brand workshops page."','Saved to Prezlo for your review','']]))
+K.card('Connected assistants',K.table(['Assistant','Connected','Last used','Status'],[['Claude','14 Nov','Today 11:05',P('Active','good')],['ChatGPT','20 Nov','Yesterday',P('Active','good')],['Gemini CLI','Not yet','Never',P('Not connected','neutral')]]));
})();
if(typeof screenDirectory!=='undefined'&&!screenDirectory.some(x=>x[0]==='/app/f/website-seo'))screenDirectory.push(['/app/f/website-seo','Website SEO']);
