/* screens-setup: designed feature screens for the Setup group. Sample business: Northstar Studio, Dubai. All data is illustrative. */

SCREENS['business-details']=f=>K.head('Setup',f.n,f.d,[['Save details'],['Preview public page']])
 +K.stats([['Details complete','18 of 21','3 fields left','warn'],['Consistent across the web','92%','1 listing differs','warn'],['Markets served','3','Dubai, Abu Dhabi, Riyadh'],['Videos','2','Both have captions','good']])
 +K.tabs(['Contact','Company','Location','Showcase'])
 +K.grid([
  K.card('Contact',K.form([['Business name','Northstar Studio'],['Public email','hello@northstar.example'],['Phone','+971 4 000 0000'],['Website','https://northstar.example'],['Contact page','https://northstar.example/contact']]),{sub:'Shown on your public page'}),
  K.card('Company identity',K.kv([['Type','Brand strategy studio'],['Founded','2019'],['Team size','8 people'],['Legal name','Northstar Studio FZ LLC'],['Licence','Added, check pending'],['Languages','English, Arabic']]),{action:'Edit'})
 ],'3fr 2fr')
 +K.grid([
  K.card('Places you serve',K.table(['Place','Type','Office','Status'],[
   ['JBR, Dubai','Office','Main office',K.pill('Shown','good')],
   ['Dubai Marina, Dubai','Office','Studio',K.pill('Shown','good')],
   ['Abu Dhabi','Service area','No office',K.pill('Shown','good')],
   ['Riyadh','Service area','No office',K.pill('Draft','neutral')]
  ]),{action:'Add a place'}),
  K.card('Consistency check',K.list([
   ['globe','Google Business Profile','Name and phone match',K.pill('Match','good')],
   ['link','LinkedIn page','Address says Marina only',K.pill('Differs','warn')],
   ['store','Clutch listing','Name and website match',K.pill('Match','good')]
  ]))
 ],'3fr 2fr')
 +K.card('Product and service videos',K.list([
  ['eye','How a brand workshop runs','2 min 40 s, YouTube, captions added',K.pill('Shown','good')],
  ['eye','Naming process in 90 seconds','1 min 30 s, Vimeo, captions added',K.pill('Shown','good')]
 ]),{action:'Add a video'})
 +K.note('Keep one version of your name, address and phone everywhere. AI assistants trust details that match across sources.');

SCREENS['keywords']=f=>K.head('Setup',f.n,f.d,[['Add a keyword'],['Suggest from my site']])
 +K.stats([['Selected keywords','6','Your plan uses these'],['Specialties','4','Narrow your focus'],['Buyer questions created','38','From selected terms'],['Suggestions waiting','5','From autocomplete data','warn']])
 +K.chips(['All','Main keywords','Specialties','Suggested'])
 +K.card('Your keywords',K.table(['Term','Role','Monthly interest','Questions','Status'],[
  ['brand strategy studio dubai','Main keyword','High','9',K.pill('Selected','good')],
  ['branding agency dubai','Main keyword','High','8',K.pill('Selected','good')],
  ['branding for startups','Specialty','Medium','7',K.pill('Selected','good')],
  ['rebrand company','Specialty','Medium','6',K.pill('Selected','good')],
  ['brand workshop','Specialty','Low','5',K.pill('Suggested','info')],
  ['business naming service','Specialty','Low','3',K.pill('Suggested','info')]
 ]),{sub:'Interest levels are estimates'})
 +K.grid([
  K.card('Questions from “branding for startups”',K.list([
   ['help','How much does branding cost for a startup in Dubai?','Pricing question',K.pill('Planned','info')],
   ['help','When should a startup invest in brand strategy?','Timing question',K.pill('Planned','info')],
   ['help','Who are good brand strategists for startups in Dubai?','Recommendation question',K.pill('Covered','good')]
  ])),
  K.card('Specialties',K.tags(['Brand strategy','Brand workshops','Rebrands','Naming','Brand positioning','Messaging'])+K.note('Pick terms buyers really type. Specialties narrow which questions you can win.'))
 ],'3fr 2fr');

SCREENS['icp']=f=>K.head('Setup',f.n,f.d,[['Add an audience group'],['Preview buyer questions']])
 +K.note('Private. This shapes your plan and content. It is never shown on your public page.')
 +K.grid([
  K.card('Primary ideal customer',K.kv([['Client type','Businesses'],['Buyer focus','Founders and marketing leads'],['Company size','5 to 200 people'],['Budget range','Mid to high'],['Decision time','2 to 6 weeks']]),{action:'Edit'}),
  K.card('Priority services',K.checklist([['Brand strategy',true,'Main revenue line'],['Rebrands',true,'For established companies'],['Brand workshops',true,'Often the first purchase'],['Naming',false,'Offered, not a priority']]))
 ],'1fr 1fr')
 +K.card('Audience groups',K.table(['Group','Who they are','Age','Gender','Services they buy'],[
  ['Startup founders','First brand, seed to Series A','25 to 40','Any','Brand strategy, naming'],
  ['Established companies','10+ years old, outgrown their brand','35 to 55','Any','Rebrands'],
  ['Marketing teams','In-house teams that need alignment','28 to 45','Any','Brand workshops']
 ]),{sub:'3 groups',action:'Add a group'})
 +K.grid([
  K.card('Industries',K.tags(['Hospitality','Real estate','Technology','Retail','Health and wellness'])),
  K.card('Markets',K.tags(['UAE','Saudi Arabia','Qatar'])+K.note('Arabic content is suggested for Saudi Arabia.')),
  K.card('How it is used',K.checklist([['Buyer questions',true,'Filtered to these groups'],['Article angles',true,'Written for each group'],['Landing page briefs',false,'Starts next week']]))
 ]);

SCREENS['brand-rules']=f=>K.head('Setup',f.n,f.d,[['Add a rule'],['Test a draft']])
 +K.stats([['Active rules','14','Applied to every draft'],['Words to avoid','9','Flagged in drafts'],['Drafts checked','23','This month'],['Fixed before review','6','Rules caught issues','good']])
 +K.grid([
  K.card('Tone',K.form([['Voice','Calm, plain and confident','select'],['Point of view','We, the studio','select'],['How we describe ourselves','A brand strategy studio in Dubai that helps companies say clearly who they are and why they matter.','textarea']])),
  K.card('Brand study',K.kv([['Read from','12 pages on northstar.example'],['Average sentence','14 words'],['Common phrases','clear story, real positioning'],['Reading level','Easy']])+K.note('Prezlo read your own pages to suggest these rules. Edit anything that is off.'),{sub:'Last run 3 days ago'})
 ],'3fr 2fr')
 +K.card('Rules',K.table(['Rule','Kind','Applies to','Status'],[
  ['Never promise results or rankings','Rule','All content',K.pill('Active','good')],
  ['Say “studio”, not “agency”','Wording','All content',K.pill('Active','good')],
  ['Name a client only with written consent','Rule','Case studies',K.pill('Active','good')],
  ['Short paragraphs, three sentences at most','Tone','Articles',K.pill('Active','good')],
  ['Use British spelling','Wording','All content',K.pill('Paused','neutral')]
 ]),{action:'Add a rule'})
 +K.grid([
  K.card('Words to avoid',K.tags(['guaranteed','number one','best in Dubai','world class','cheap','revolutionary','synergy','disrupt','game changer'])),
  K.card('Last checks',K.list([['pen','Article: Signs your brand needs a refresh','“best in Dubai” replaced',K.pill('Fixed','good')],['pen','LinkedIn post: workshop recap','No issues found',K.pill('Clean','good')]]))
 ]);

SCREENS['evidence-library']=f=>K.head('Setup',f.n,f.d,[['Upload evidence'],['Find evidence online']])
 +K.stats([['Sources','11','Files and public pages'],['Statements found','27','Read from sources'],['Approved','16','Used in content','good'],['Waiting for you','7','Review below','warn']])
 +K.grid([
  K.card('Sources',K.table(['Source','Type','Found','Status'],[
   ['Startup rebrand case study.pdf','Document','4 statements',K.pill('Review','warn')],
   ['Award certificate.jpg','Image','1 statement',K.pill('Approved','good')],
   ['northstar.example/about','Public page','5 statements',K.pill('Approved','good')],
   ['Client brief.docx','Document','2 statements',K.pill('Review','warn')],
   ['Old pricing sheet.pdf','Document','3 statements',K.pill('Archived','neutral')]
  ]),{action:'Add a public source'}),
  K.card('Drop files here',K.list([['file','PDF, Word or images','Up to 20 MB each',''],['link','Or paste a public link','Prezlo reads the page','']])+K.note('Files stay private. Only statements you approve are used.'))
 ],'2fr 1fr')
 +K.card('Statements waiting for approval',K.table(['Statement about your business','Supporting excerpt','Source','Action'],[
  ['Led a full rebrand for a Dubai fintech startup','“Northstar delivered the new identity in eight weeks”','Case study, page 2',K.pill('Approve','info')],
  ['Runs brand workshops for in-house teams','“a two-day workshop with our marketing team”','Client brief',K.pill('Approve','info')],
  ['Founded in 2019','No exact excerpt found','About page',K.pill('Needs excerpt','warn')]
 ]),{sub:'Each statement keeps its exact excerpt'})
 +K.note('Statements without an exact excerpt are never used as facts in your content.','warn');

SCREENS['portfolio']=f=>K.head('Setup',f.n,f.d,[['Add a project'],['Ask clients to confirm']])
 +K.stats([['Projects','9','Across 4 services'],['Client confirmed','4','Shown first','good'],['Waiting for client','2','Email sent','warn'],['Owner stated','3','Shown as declared']])
 +K.chips(['All','Confirmed','Waiting','Declared'])
 +K.card('Projects',K.table(['Project','Service','Year','Proof','Status'],[
  ['Fintech startup rebrand','Rebrand','2025','Case study and client email',K.pill('Confirmed','good')],
  ['Hotel group brand strategy','Brand strategy','2025','Client email',K.pill('Confirmed','good')],
  ['Retail team brand workshop','Workshop','2026','Email sent 4 days ago',K.pill('Waiting','warn')],
  ['Coffee chain naming','Naming','2024','None yet',K.pill('Declared','neutral')],
  ['Clinic repositioning','Brand strategy','2024','Client email',K.pill('Confirmed','good')]
 ]),{action:'Export'})
 +K.grid([
  K.card('Project detail: Fintech startup rebrand',K.kv([['Client','Named with consent'],['What we did','Strategy, identity and messaging'],['Outcome','New brand launched with the funding round'],['Confirmed by','Client email, 12 Oct 2026']])),
  K.card('Achievements',K.list([['check','Shortlisted, regional design award 2025','Certificate in evidence library',K.pill('Proof attached','good')],['people','Speaker, Dubai brand meetup','Event page link',K.pill('Proof attached','good')],['spark','100 workshops run','No source yet',K.pill('Declared','neutral')]]))
 ])
 +K.note('Outcomes are written as the client stated them. Prezlo never adds numbers you have not proven.');

SCREENS['reviews']=f=>K.head('Setup',f.n,f.d,[['Add a review'],['Find reviews online']])
 +K.stats([['Reviews','21','All sources'],['From review sites','14','Google, LinkedIn, Clutch','good'],['Confirmed by email','4','By the client','good'],['Hidden','3','Not confirmed yet','warn']])
 +K.grid([
  K.card('Where reviews come from',K.bars([['Google',52,'11'],['LinkedIn',14,'3'],['Clutch',10,'2'],['Confirmed by email',19,'4'],['Typed in',5,'1']])),
  K.card('Average rating',K.ring(96,'4.8 of 5')+K.note('Calculated from shown reviews only.'))
 ],'2fr 1fr')
 +K.card('All reviews',K.table(['Review','Reviewer','Source','Confirmation','Shown'],[
  ['“Clear, fast and honest from day one.”','Sara K., founder','Google','Found on Google',K.pill('Shown','good')],
  ['“The workshop changed how we sell.”','Omar R., head of marketing','Email','Client confirmed',K.pill('Shown','good')],
  ['“They gave our brand a real story.”','Lina M., CEO','LinkedIn','Found on LinkedIn',K.pill('Shown','good')],
  ['“Great team, would hire again.”','James P.','Typed in','Waiting for client',K.pill('Hidden','warn')],
  ['“Thoughtful naming process.”','Hana T.','Clutch','Found on Clutch',K.pill('Shown','good')]
 ]),{action:'Request confirmation'})
 +K.note('Reviews you type in stay hidden until the client confirms by email or the review is found on a public site.');

SCREENS['faq']=f=>K.head('Setup',f.n,f.d,[['Add a question'],['Suggest from buyer questions']])
 +K.stats([['Questions','12','On your profile'],['Live','9','Published','good'],['Drafts','3','Need an answer','warn'],['Backed by facts','10 of 12','Approved sources']])
 +K.grid([
  K.card('Questions and answers',K.table(['Question','Backed by','Status'],[
   ['How long does a brand strategy take?','Approved fact: 6 to 10 weeks',K.pill('Live','good')],
   ['Do you work with startups?','Portfolio: 3 confirmed projects',K.pill('Live','good')],
   ['Where are you based?','Business details: JBR and Dubai Marina',K.pill('Live','good')],
   ['Can you run a workshop in Arabic?','Approved fact',K.pill('Live','good')],
   ['What does a workshop cost?','No approved price yet',K.pill('Draft','warn')],
   ['Do you do logo design only?','Needs your answer',K.pill('Draft','warn')]
  ]),{action:'Reorder'}),
  K.card('Edit answer',K.form([['Question','How long does a brand strategy take?'],['Answer','Most brand strategy projects take six to ten weeks, from the first workshop to the final guide.','textarea'],['Show on','Public profile and service page','select']])+K.note('Answers are added with FAQ markup so AI assistants can read them.'))
 ],'3fr 2fr');

SCREENS['links']=f=>K.head('Setup',f.n,f.d,[['Add a link'],['Connect LinkedIn']])
 +K.grid([
  K.card('Official links',K.table(['Link','Address','Status'],[
   ['Website','northstar.example',K.pill('Linked','good')],
   ['LinkedIn company page','linkedin.com/company/northstar-studio',K.pill('Linked','good')],
   ['Behance','behance.net/northstarstudio',K.pill('Linked','good')],
   ['Google Business Profile','Linked through Maps',K.pill('Linked','good')],
   ['Instagram','Not added',K.pill('Add','neutral')]
  ]),{action:'Add a link'}),
  K.card('LinkedIn page',K.tiles([['LinkedIn','Connected','good']])+K.kv([['Page','Northstar Studio'],['Posting','Approval needed for each post'],['Last post','2 days ago']]))
 ],'3fr 2fr')
 +K.card('Comment drafts on relevant posts',K.list([
  ['people','Post: Why most rebrands fail in year one','Draft: “The first year is about consistency, not new logos.”',K.pill('Ready to review','info')],
  ['people','Post: Hiring a brand lead in Dubai','Draft: “A clear brand guide makes that hire easier.”',K.pill('Ready to review','info')],
  ['people','Post: Workshop formats that work','Posted by you yesterday',K.pill('Posted','good')]
 ]),{sub:'Nothing is posted without your approval'})
 +K.note('Links you add here are listed in your profile markup, so assistants connect them to one business.');

SCREENS['verification']=f=>K.head('Setup',f.n,f.d,[['Verify an account'],['Open the Wikidata guide']])
 +K.stats([['Verified','2 of 4','Website and GitHub','good'],['Pending','1','LinkedIn','warn'],['Not started','1','Wikidata'],['Last checked','09:12','Today']])
 +K.card('Accounts',K.table(['Account','Method','Detail','Status'],[
  ['Website','Meta tag in page head','Found on northstar.example',K.pill('Verified','good')],
  ['LinkedIn','Code in your bio','Waiting for the code to appear',K.pill('Pending','warn')],
  ['GitHub','Signed in with GitHub','github.com/northstar-studio',K.pill('Verified','good')],
  ['Wikidata','Entry ID (QID)','No entry yet',K.pill('Not started','neutral')]
 ]))
 +K.grid([
  K.card('Website meta tag',K.code('<meta name="prezlo-verification" content="nst-7f3a91c2">')+K.note('Add this to the head of your home page, then check again.')),
  K.card('LinkedIn bio code',K.code('prezlo-nst-4821')+K.note('Paste it anywhere in your LinkedIn About section. You can remove it once verified.'))
 ])
 +K.card('Wikidata guide',K.checklist([['Check the notability rules',true,'Independent coverage helps'],['Create the entry with your official details',false,'Name, website, founding year, location'],['Add a source for each detail',false,'Use public pages, not only your own site'],['Paste the QID here',false,'For example Q12345678']]),{sub:'Optional, about 30 minutes'});

SCREENS['credentials']=f=>K.head('Setup',f.n,f.d,[['Add a credential'],['Check all again']])
 +K.stats([['Credentials','5','Licences and certificates'],['Checked with issuer','2','Record matches','good'],['Pending','2','Check running','warn'],['Declared only','1','No record yet']])
 +K.tabs(['Licences','Certificates'])
 +K.card('Licences and certificates',K.table(['Name','Issuer','Number','Valid','Check'],[
  ['Trade licence','Dubai Development Authority','DDA 00000','2024 to 2027',K.pill('Pending','warn')],
  ['Brand Strategy Certificate','Brand strategy institute','BSI 2023 118','From 2023',K.pill('Checked','good')],
  ['Design thinking certificate','University short course','Not given','From 2022',K.pill('Checked','good')],
  ['Professional membership','Marketing association','Not added','2025 to 2026',K.pill('Pending','warn')],
  ['Workshop facilitator course','Training provider','Not added','From 2021',K.pill('Declared','neutral')]
 ]),{action:'Export'})
 +K.grid([
  K.card('Add a credential',K.form([['Credential name','Brand Strategy Certificate'],['Issuing authority','Brand strategy institute'],['Number or ID','BSI 2023 118'],['Valid until','2027'],['Issuer record link','https://issuer.example/verify/118']])),
  K.card('What the checks mean',K.list([['check','Checked','Issuer record matches the name and number',K.pill('Checked','good')],['clock','Pending','Number added, record not confirmed yet',K.pill('Pending','warn')],['file','Declared','Stated by you, no record attached',K.pill('Declared','neutral')]]))
 ],'3fr 2fr');

SCREENS['trust-seal']=f=>K.head('Setup',f.n,f.d,[['Get the badge code'],['Open public record']])
 +K.stats([['Pages with a badge','7','Articles and your site'],['Current','6','Text unchanged','good'],['Need a recheck','1','Text changed','warn'],['Badge clicks','48','Last 30 days']])
 +K.grid([
  K.card('Badge preview',K.list([['shield','Checked by Prezlo','Northstar Studio, facts checked 24 Nov 2026',K.pill('Live','good')]])+K.note('The badge links to a public record that lists which facts were checked and their sources.')),
  K.card('Embed code',K.code('<a href="https://prezlo.io/verify/northstar-studio">\n  <img src="https://prezlo.io/badge/northstar-studio.svg" alt="Checked by Prezlo">\n</a>')+K.note('If your site removes images, use the text version of the badge.'))
 ])
 +K.card('Sealed pages',K.table(['Page','Type','Checked','Status'],[
  ['When to invest in brand strategy','Article','24 Nov 2026',K.pill('Current','good')],
  ['Brand strategy service page','Your site','20 Nov 2026',K.pill('Current','good')],
  ['How to run a brand workshop','Article','18 Nov 2026',K.pill('Current','good')],
  ['Rebrand checklist for founders','Article','12 Nov 2026',K.pill('Current','good')],
  ['Old workshop article','Article','2 Oct 2026',K.pill('Recheck','warn')]
 ]),{action:'Recheck all'});

SCREENS['releases']=f=>K.head('Setup',f.n,f.d,[['Post an update'],['Open public changelog']])
 +K.note('For tools and products. Northstar Studio sells services, so this shows a sample product: the Northstar Brand Canvas template kit.')
 +K.stats([['Published updates','6','Public history'],['Drafts','1','Not public yet','warn'],['Latest version','2.1','Current'],['Last update','12 days ago','14 Nov 2026']])
 +K.grid([
  K.card('Changelog',K.timeline([
   ['14 Nov 2026','Version 2.1','New export to PDF and slides, Arabic template added.','good'],
   ['2 Sep 2026','Version 2.0','Redesigned canvas layout and a shorter workshop guide.','good'],
   ['10 Jun 2026','Version 1.4','Fixed font issues in the naming worksheet.',''],
   ['Draft','Version 2.2','Draft notes: team sharing.','warn']
  ])),
  K.card('New update',K.form([['Version','2.2'],['Title','Team sharing'],['What changed','You can now share a canvas with your team and collect comments in one place.','textarea'],['Visibility','Public changelog','select']]))
 ],'3fr 2fr')
 +K.note('A dated public history helps AI assistants describe what is current, not an old version.');
