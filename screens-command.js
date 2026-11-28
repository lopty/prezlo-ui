/* screens-command: designed feature screens for the Command Centre, Devy and Account groups.
   Sample business: Northstar Studio, a brand strategy studio in Dubai (northstar.example). Illustrative data only. */

// Command Centre: weekly plan
SCREENS['weekly-plan']=f=>K.head('Command Centre',f.n,f.d,[['Approve this week'],['Add a task']])
+K.stats([['Week','24 to 30 Nov','Week 6 of your plan'],['Tasks','9 planned','4 done','good'],['Awaiting you','3 drafts','Review by Thursday','warn'],['Published','2 pieces','This week','good']])
+K.card('This week by day',K.week([
 ['Mon',['Fix homepage title tag','Check Google Business hours']],
 ['Tue',['Draft: brand audit checklist article']],
 ['Wed',['LinkedIn post: naming mistakes','Reply to 2 reviews']],
 ['Thu',['Approve drafts']],
 ['Fri',['Publish article on site','Submit to 1 directory']],
 ['Sat',[]],
 ['Sun',['Weekly report sent']]
]),{sub:'Tasks move to the next day if not done'})
+K.grid([
 K.card('Content plan',K.table(['Piece','Where','Status'],[
  ['How to run a brand audit in 5 steps','Your website',K.pill('Awaiting approval','warn')],
  ['Five naming mistakes new brands make','LinkedIn',K.pill('Drafted','info')],
  ['Best brand strategy studios in Dubai','Medium',K.pill('Published','good')],
  ['Case study: rebrand for a cafe group','Your website',K.pill('Drafted','info')],
  ['Answer: what does a brand strategist do?','Quora',K.pill('Published','good')]
 ]),{action:'Open content plan'}),
 K.card('Case review',K.kv([['Goal','Be named when people ask AI for brand studios in Dubai'],['Last week','Named in 3 of 20 test questions'],['This week','Named in 5 of 20 test questions'],['What helped','The published comparison article and new reviews']])
  +K.note('Numbers come from sample questions checked each week. They show a direction, not a promise.'))
],'3fr 2fr')
+K.card('Done this week',K.timeline([
 ['Mon 09:10','Homepage title tag fixed','Changed to say brand strategy studio in Dubai.','good'],
 ['Tue 14:30','Article draft ready','Brand audit checklist, 1,950 words, sources attached.'],
 ['Wed 11:00','LinkedIn post scheduled','Goes out Wednesday at 11:00 Dubai time.']
]));

// Command Centre: score breakdown
SCREENS['score']=f=>K.head('Command Centre',f.n,f.d,[['Fix top item'],['See how it is worked out']])
+K.grid([
 K.card('Recommendation score',K.ring(64,'of 100')+K.stats([['Last month','58','Up 6','good'],['Similar studios','Around 55','Sample range']]),{sub:'Updated today'}),
 K.card('Breakdown',K.bars([
  ['Profile complete',82],
  ['Facts match across sites',70],
  ['Reviews and proof',48],
  ['Content that answers questions',61],
  ['Website structure',74],
  ['Mentions on other sites',39]
 ]),{sub:'Each part counts toward the total'})
],'1fr 2fr')
+K.card('Missing items that matter most',K.table(['Item','Why it matters','Gain','Action'],[
 ['Google reviews','You have 4. AI tools trust studios with more recent reviews.','Up to 6 pts',K.pill('Ask clients','warn')],
 ['Founder bio with real roles','No named people on the About page.','Up to 4 pts',K.pill('Add bio','warn')],
 ['Service pages','One page lists every service. Split it so each can be found.','Up to 4 pts',K.pill('Plan pages','info')],
 ['Phone number mismatch','Website and LinkedIn show different numbers.','Up to 3 pts',K.pill('Fix now','bad')],
 ['Client logos with permission','Proof is stated but not shown.','Up to 2 pts',K.pill('Upload','neutral')]
]),{action:'Export list'})
+K.grid([
 K.card('Score over time',K.spark([42,45,47,52,55,58,61,64])+K.note('Eight weeks of sample data. A higher score means a better chance of being recommended, never a guarantee.')),
 K.card('What is already strong',K.checklist([['Clear category in your headline',true,'Brand strategy studio in Dubai'],['Website loads fast',true,'Under 2 seconds on mobile'],['Same address everywhere',true,'Checked on 6 sites']]))
]);

// Command Centre: profile setup
SCREENS['setup']=f=>K.head('Command Centre',f.n,f.d,[['Continue setup'],['Skip for now']])
+K.stats([['Setup','7 of 10 steps','70% done','good'],['Time left','About 15 minutes',''],['Unlocks next','Weekly plan','After step 8']])
+K.grid([
 K.card('Essential steps',K.checklist([
  ['Add your business name and website',true,'Northstar Studio, northstar.example'],
  ['Choose your category',true,'Brand strategy studio'],
  ['Set where you sell',true,'Dubai and the wider UAE'],
  ['Describe who you help',true,'Founders and marketing leads at growing companies'],
  ['Scan your website',true,'42 pages read'],
  ['Add your services',true,'4 services added'],
  ['Pick 10 buyer questions',true,'Used for weekly checks'],
  ['Connect Google Business Profile',false,'Needed for reviews and hours'],
  ['Connect one publishing platform',false,'WordPress, LinkedIn or Medium'],
  ['Approve your first weekly plan',false,'Nothing is sent before you approve']
 ]),{sub:'In order of what unlocks the most'}),
 K.card('Your profile so far',K.kv([['Name','Northstar Studio'],['Website','northstar.example'],['Category','Brand strategy studio'],['Location','Dubai, UAE'],['Founded','2019'],['Team','6 people']])
  +K.note('Only facts you add or approve are used. Prezlo never invents numbers or awards.'))
],'3fr 2fr')
+K.card('Next step',K.list([['globe','Connect Google Business Profile','Sign in with Google to share your listing. Takes about 2 minutes.',K.pill('Next','info')],['link','Connect a publishing platform','So approved pieces can go out from Prezlo.',K.pill('Then','neutral')]]));

// Command Centre: resources and referrals
SCREENS['resources']=f=>K.head('Command Centre',f.n,f.d,[['Copy referral link'],['Contact support']])
+K.card('Short walkthroughs',K.list([
 ['eye','Your first week in Prezlo','From setup to the first approved plan.','3 min'],
 ['chart','Reading your score','What each part means and what to fix first.','4 min'],
 ['calendar','Reviewing the weekly plan','Approve, edit or skip each piece.','2 min'],
 ['link','Connecting your website','WordPress, Shopify, Wix and custom sites.','5 min']
]),{action:'See all videos'})
+K.grid([
 K.card('How it works',K.timeline([
  ['Step 1','We learn your business','From your site and the facts you approve.'],
  ['Step 2','We check what AI says','Sample buyer questions, asked every week.'],
  ['Step 3','We plan the week','Fixes and content in order of impact.'],
  ['Step 4','You approve, we publish','Nothing goes out without your say, unless you switch on Autopilot.']
 ])),
 K.card('Refer a friend',K.kv([['Your link','prezlo.io/r/northstar'],['You get','50 credits when they join a paid plan'],['They get','50 credits to start']])
  +K.stats([['Invited','5',''],['Joined','2','On paid plans','good'],['Credits earned','100','']]))
])
+K.card('Help articles',K.table(['Article','Topic','Read time'],[
 ['Why AI tools name some brands and not others','Basics','5 min'],
 ['What counts as proof','Trust','4 min'],
 ['How credits work','Account','2 min'],
 ['Fixing facts that do not match','Profile','3 min']
]));

// Devy: diagnose mode
SCREENS['diagnose']=f=>K.head('Devy',f.n,f.d,[['Start a new investigation'],['Share findings']])
+K.card('Your question',K.answer('You asked','Why does ChatGPT not mention Northstar Studio when I ask for brand studios in Dubai?',false)
 +K.tags(['Checked 4 AI tools','Read 31 pages','Found 3 causes','Took 6 minutes']))
+K.grid([
 K.card('Investigation steps',K.timeline([
  ['Step 1','Asked 4 AI tools the same question','Named in 1 of 4 answers.','good'],
  ['Step 2','Read the sources they cited','12 pages, mostly directories and lists.'],
  ['Step 3','Checked if you appear on those pages','Listed on 2 of 12.','warn'],
  ['Step 4','Compared your site to named studios','They have service pages and case studies.'],
  ['Step 5','Wrote findings with sources','3 causes, ranked by impact.','good']
 ])),
 K.card('What AI said',K.answer('ChatGPT','Popular brand studios in Dubai include several agencies known for retail and hospitality work.',false)
  +K.answer('Perplexity','Northstar Studio is a Dubai brand strategy studio focused on naming and positioning.',true))
],'1fr 1fr')
+K.card('Findings',K.table(['Finding','Evidence','Source','Fix'],[
 ['Missing from the lists AI reads','Not on 10 of 12 cited pages','Cited answer sources',K.pill('Submit listings','warn')],
 ['No page per service','One page covers naming, strategy and identity','northstar.example/services',K.pill('Split page','warn')],
 ['Few recent reviews','Last Google review is 7 months old','Google Business Profile',K.pill('Ask clients','info')]
]),{action:'Add fixes to plan'})
+K.note('Findings are based on sample answers on the day of the check. AI answers change, so treat this as a guide.');

// Devy: Growth Autopilot
SCREENS['autopilot']=f=>K.head('Devy',f.n,f.d,[['Pause Autopilot'],['See activity log']])
+K.stats([['Status','On','Since 3 Nov','good'],['Actions this week','14','All logged'],['Needs you','1','Blocked step','bad'],['Credits used','120','Limit 400 a month']])
+K.card('Agent health',K.list([
 ['calendar','Weekly plan builder','Ran Monday 07:00, plan ready.',K.pill('OK','good')],
 ['pen','Content drafting','3 drafts made this week.',K.pill('OK','good')],
 ['link','LinkedIn publishing','Token expires in 5 days.',K.pill('Warning','warn')],
 ['globe','Website fixes','WordPress login changed. Reconnect to continue.',K.pill('Blocked','bad')]
]),{action:'Reconnect WordPress'})
+K.grid([
 K.card('What Autopilot may do',K.list([
  ['check','Auto-approve weekly plans','Plans start Monday without waiting for you.',K.pill('On','good')],
  ['people','Outreach autopilot','Sends pitches to sites from your approved list.',K.pill('Off','neutral')],
  ['code','Website fix autopilot','Applies small fixes. WordPress, Shopify and Wix only.',K.pill('On','good')],
  ['file','Publish articles','Publishes approved drafts on schedule.',K.pill('On','good')]
 ])),
 K.card('Limits you set',K.kv([['Monthly credit limit','400 credits'],['Posts per week','Up to 3'],['Website changes','Text and tags only, no design changes'],['Always ask me before','Anything with prices or client names']]))
])
+K.card('Recent activity',K.timeline([
 ['Today 08:12','Fixed 3 missing image descriptions','On northstar.example/work.','good'],
 ['Yesterday 11:00','Published LinkedIn post','Five naming mistakes new brands make.','good'],
 ['Yesterday 09:40','Stopped a website fix','WordPress login failed. Waiting for you.','bad']
]));

// Account: credits
SCREENS['credits']=f=>K.head('Account',f.n,f.d,[['Add credits'],['Download statement']])
+K.stats([['Balance','1,920 credits','Available now','good'],['Used this month','480',''],['Plan credits','1,000 a month','Renews 1 Dec'],['Referral credits','100','From 2 friends']])
+K.grid([
 K.card('Usage',K.table(['Date','What','Credits'],[
  ['25 Nov','Market scan, Dubai brand studios','40'],
  ['24 Nov','Diagnose mode investigation','30'],
  ['22 Nov','Article draft, brand audit checklist','Free this month'],
  ['20 Nov','AI answer checks, 20 questions','60'],
  ['18 Nov','Website fix run, 12 pages','24'],
  ['15 Nov','Competitor review, 5 studios','50']
 ]),{action:'See all'}),
 K.card('Where credits went',K.bars([['AI answer checks',38,'180'],['Scans and reviews',28,'130'],['Investigations',18,'90'],['Website fixes',16,'80']]))
],'3fr 2fr')
+K.card('Top up',K.table(['Pack','Credits','Price','Per credit'],[
 ['Small','500','AED 90','AED 0.18'],
 ['Medium','1,500','AED 240','AED 0.16'],
 ['Large','5,000','AED 700','AED 0.14']
]),{sub:'Credits do not expire while your plan is active'})
+K.card('Refer a friend',K.kv([['Your link','prezlo.io/r/northstar'],['Reward','50 credits for you and 50 for them']])+K.note('Credits arrive when your friend starts a paid plan.'));

// Account: done-for-you add-ons
SCREENS['addons']=f=>K.head('Account',f.n,f.d,[['Browse add-ons'],['Talk to the team']])
+K.chips(['All','In progress','Delivered','Available'])
+K.card('Your orders',K.table(['Service','Ordered','Status','Report'],[
 ['Directory listings set-up','2 Nov',K.pill('Delivered','good'),'18 listings, report ready'],
 ['Website structure session','20 Nov',K.pill('Scheduled','info'),'Call on 28 Nov, 15:00'],
 ['Case study writing, 2 pieces','22 Nov',K.pill('In progress','warn'),'First draft due 1 Dec']
]))
+K.grid([
 K.card('Available services',K.list([
  ['store','Directory listings set-up','We list you on trusted directories in your market.','AED 1,200'],
  ['briefcase','Website structure session','A 60 minute call and a written page plan.','AED 900'],
  ['pen','Case study writing','Two case studies from your real client work.','AED 1,500'],
  ['people','Press outreach','Pitches to relevant editors, with a list of who replied.','AED 2,400']
 ])),
 K.card('Latest delivery report',K.kv([['Service','Directory listings set-up'],['Delivered','14 Nov'],['Listings live','18 of 20'],['Pending','2 waiting for directory review']])
  +K.note('Each report lists every link so you can check it yourself.'))
])
+K.card('How delivery works',K.timeline([['Day 1','You order and answer a short brief',''],['Days 2 to 10','The Prezlo team does the work','Updates appear here.'],['Done','You get a report with every link','']]));

// Account: profiles
SCREENS['profiles']=f=>K.head('Account',f.n,f.d,[['Add a profile'],['Manage team access']])
+K.stats([['Profiles','3 of 5','On your plan'],['Current','Northstar Studio','Business'],['Team members','2','With access']])
+K.card('Your profiles',K.table(['Profile','Type','Score','Status',''],[
 ['Northstar Studio','Business','64',K.pill('Current','good'),'Open'],
 ['Amira Malik','Person','52',K.pill('Active','info'),'Switch'],
 ['Northstar Naming Lab','Business','31',K.pill('Setup 40%','warn'),'Continue setup']
]))
+K.grid([
 K.card('Add a new profile',K.form([['Profile type','Business','select'],['Name','',''],['Website','',''],['What do you sell and to whom?','','textarea']])
  +K.note('AI suggests a positioning from your site. You approve it before it is used.')),
 K.card('Who can see what',K.list([
  ['people','Amira Malik','Owner, all profiles',K.pill('Owner','good')],
  ['people','Omar Haddad','Editor, Northstar Studio only',K.pill('Editor','info')]
 ]))
]);

// Account: public profile and directories
SCREENS['directories']=f=>K.head('Account',f.n,f.d,[['Open public page'],['Copy profile link']])
+K.stats([['Public page','Live','Since 6 Oct','good'],['Views','312','Last 30 days'],['From directories','41%','Of all views']])
+K.grid([
 K.card('Your public page',K.kv([['Link','prezlo.io/portfolio/northstar'],['Headline','Brand strategy studio in Dubai'],['Shows','Services, approved facts, reviews, published articles'],['Trust badge','On, links to your verified facts']]),{action:'Edit page'}),
 K.card('Directory listings',K.list([
  ['grid','Portfolios directory','Businesses and studios. You are listed under Branding, Dubai.',K.pill('Listed','good')],
  ['people','Experts directory','For people profiles. Add Amira Malik to appear here.',K.pill('Not applicable','neutral')]
 ]))
])
+K.card('How you appear in the Portfolios directory',K.table(['Field','Shown as'],[
 ['Name','Northstar Studio'],['Category','Brand strategy'],['City','Dubai'],['Rating','4.8 from 4 Google reviews'],['Tags','Naming, positioning, identity']
]))
+K.note('Only approved facts appear in public. Hide any field from the page settings.');

// Account: community
SCREENS['community']=f=>K.head('Account',f.n,f.d,[['Start a thread'],['Read partner specs']])
+K.chips(['Latest','Popular','Unanswered','Your posts'])
+K.card('Forum',K.table(['Thread','Topic','Replies','Last post'],[
 ['Did splitting service pages help your score?','Website','14','2 hours ago'],
 ['Best directories for UAE studios','Listings','9','Today'],
 ['How do you ask clients for reviews?','Reviews','21','Yesterday'],
 ['Autopilot limits that worked for us','Autopilot','6','Yesterday'],
 ['Is Medium still worth posting on?','Content','11','3 days ago']
]),{action:'See all threads'})
+K.grid([
 K.card('Partner specs',K.list([
  ['file','Publishing partner spec','How partner sites receive approved articles.',K.pill('Updated Nov','info')],
  ['code','Website fix spec','What fixes are allowed on WordPress, Shopify and Wix.',K.pill('v2','neutral')],
  ['shield','Trust badge spec','How the badge links to verified facts.',K.pill('v1','neutral')]
 ])),
 K.card('Your activity',K.stats([['Posts','3',''],['Answers','1',''],['Helpful votes','8','']])
  +K.note('Keep posts about what you tried and what happened. Please do not share client details.'))
]);
