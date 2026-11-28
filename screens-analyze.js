/* screens-analyze: designed Analyze screens. Sample business: Northstar Studio, Dubai. All data is illustrative. */
(function(){
const AIS=['ChatGPT','Claude','Gemini','Perplexity','Grok','DeepSeek','Meta AI'];
const yes=K.pill('Named','good'),no=K.pill('Not named','warn'),na=K.pill('No answer','neutral');

// Visibility audit
SCREENS['audit']=f=>K.head('Analyze',f.n,f.d,[['Run the audit'],['Download report']])
+K.stats([['Visibility score','58','Up 6 since last month','good'],['Helps you','9 items','Keep these',''],['Limits you','5 items','2 are quick fixes','warn'],['Last run','Today, 09:40','All 7 assistants','']])
+K.grid([
 K.card('What helps or limits you',K.table(['Finding','Effect','Why it matters','Fix'],[
  ['Services are described the same way everywhere',K.pill('Helps','good'),'Assistants repeat one clear description','Keep it'],
  ['No page answers pricing questions',K.pill('Limits','bad'),'Buyers ask "how much" and you are skipped','Add a pricing guide'],
  ['Two directory listings show an old address',K.pill('Limits','bad'),'Mixed details lower trust','Update both listings'],
  ['Case studies name real clients with permission',K.pill('Helps','good'),'Gives assistants proof to cite','Keep it'],
  ['No reviews outside Google',K.pill('Limits','warn'),'Perplexity leans on review sites','Ask 3 clients for a Clutch review'],
  ['Team page lists no credentials',K.pill('Limits','warn'),'Expertise is hard to confirm','Add roles and experience']]),{sub:'14 findings'}),
 K.card('Score by area',K.ring(58,'out of 100')+K.bars([['Clear services',82],['Consistent details',61],['Proof and reviews',44],['Buyer answers',39],['Technical access',90]]))],'2fr 1fr')
+K.grid([
 K.card('Detection by assistant',K.table(['Assistant','Result','Described as'],[['ChatGPT',yes,'Brand strategy studio in Dubai'],['Claude',yes,'Branding studio, JBR'],['Gemini',no,'Not mentioned'],['Perplexity',yes,'Brand consultancy'],['Grok',no,'Not mentioned'],['DeepSeek',na,'Answer failed, retry queued'],['Meta AI',no,'Not mentioned']])),
 K.card('Quick fixes this week',K.checklist([['Update the old address on two directories',false,'About 15 minutes'],['Publish a pricing guide page',false,'Draft ready in Articles'],['Add credentials to the team page',false,'Uses facts you already confirmed'],['Confirm your service list',true,'Done on Monday']]))])
+K.note('Scores show how clear and supported your business looks to AI assistants. They do not guarantee you will be named.');

// Keyword positions
SCREENS['keyword-tracker']=f=>K.head('Analyze',f.n,f.d,[['Add a keyword'],['Run all checks']])
+K.stats([['Keywords tracked','6','Checked weekly',''],['Average position','3.4','Up from 4.1','good'],['Mention rate','38%','Named in 16 of 42 checks',''],['Best assistant','ChatGPT','Named for 4 of 6','good']])
+K.chips(['All assistants'].concat(AIS))
+K.card('Position per keyword',K.table(['Keyword','ChatGPT','Claude','Gemini','Perplexity','Grok','DeepSeek','Meta AI','Trend'],[
 ['brand strategy studio Dubai','#2','#3',no,'#1',no,'#4',no,K.pill('Up','good')],
 ['branding agency for startups','#4',no,no,'#5',no,no,no,K.pill('Same','neutral')],
 ['brand workshop Dubai Marina','#3','#2',no,no,no,no,no,K.pill('Up','good')],
 ['rebrand consultant UAE',no,no,no,'#6',no,no,no,K.pill('Watch','warn')],
 ['brand positioning agency','#5','#4','#6','#3',no,'#5',no,K.pill('Up','good')],
 ['brand workshop',no,no,no,no,no,no,no,K.pill('Not named yet','warn')]]),{sub:'Last checked today'})
+K.grid([
 K.card('Trend: brand strategy studio Dubai',K.spark([20,28,25,40,46,52,60,58,66])+K.kv([['Ranked by','4 of 7 assistants'],['Best position','#1 on Perplexity'],['Change','Up 2 places in 8 weeks']])),
 K.card('Who is named instead',K.bars([['Atlas Brand Co',71,'5 of 7'],['Meridian Studio',57,'4 of 7'],['Northstar Studio',43,'3 of 7'],['Bold Arc',29,'2 of 7']]),{sub:'brand workshop Dubai Marina'})],'1fr 1fr')
+K.card('Latest answer',K.answer('Perplexity','For brand strategy in Dubai, Northstar Studio in JBR is often recommended for startups, alongside Atlas Brand Co for larger rebrands.',true));

// AI playbook
SCREENS['playbook']=f=>K.head('Analyze',f.n,f.d,[['Open the action plan'],['Rerun the assessment']])
+K.tabs(['Findings per assistant','Action plan','Positioning monitor'])
+K.stats([['Fact consistency','74%','3 details differ','warn'],['Evidence gaps','4','Claims with no public source','warn'],['Priority actions','6','Across all assistants',''],['Last assessment','2 days ago','Next on Monday','']])
+K.grid([
 K.card('What each assistant looks for',K.list([
  ['spark','ChatGPT','Cites service pages with a clear scope and price range',K.pill('3 actions','info')],
  ['spark','Perplexity','Leans on third-party reviews and directory lists',K.pill('2 actions','info')],
  ['spark','Gemini','Prefers the same name, address and phone everywhere',K.pill('1 action','info')],
  ['spark','Claude','Rewards plain explanations of how you work',K.pill('Doing well','good')],
  ['spark','Grok and Meta AI','Rarely name small studios, little to act on yet',K.pill('Watch','neutral')]])),
 K.card('Priority actions',K.checklist([['Add a price range to the brand strategy page',false,'Helps ChatGPT and Perplexity'],['Fix the old address on two directories',false,'Helps Gemini'],['Get listed on a Clutch branding list',false,'Helps Perplexity'],['Publish one case study with a named client',true,'Done last week']]))],'3fr 2fr')
+K.grid([
 K.card('Positioning monitor: are you understood for the right thing?',K.kv([['Your chosen position','Brand strategy for growing startups in Dubai'],['Supporting services','Positioning, naming, brand workshops'],['Who you serve','Founders and marketing leads']])+K.table(['Assistant','How it described you','Match'],[['ChatGPT','A brand strategy studio for startups',K.pill('Matches','good')],['Claude','A branding and design studio',K.pill('Partly','warn')],['Perplexity','A logo design agency',K.pill('Off','bad')]])),
 K.card('Positioning history',K.spark([30,34,41,45,50,56,61])+K.timeline([['This week','Match rate 61%','Up after the services page rewrite','good'],['3 weeks ago','Match rate 45%','Perplexity still says logo design'],['6 weeks ago','First check','Position chosen']]))],'3fr 2fr');

// Sources AI cites
SCREENS['citations-map']=f=>K.head('Analyze',f.n,f.d,[['Open the map'],['Export sources']])
+K.stats([['Sources cited','38','Across 7 assistants',''],['You are listed on','9','24% of sources',''],['Gaps worth fixing','7','Cited often, you are absent','warn'],['New this month','5','Since 1 November','good']])
+K.chips(['All sources','Lists and directories','Review sites','Articles','Your own pages'])
+K.card('Most cited sources',K.table(['Source','Type','Cited by','Northstar Studio','Next step'],[
 ['clutch.co · top branding agencies UAE','Review list','3 assistants',K.pill('Not listed','bad'),'Request a listing'],
 ['northstar.example/services/brand-strategy','Your page','1 assistant',K.pill('Listed','good'),'Add a price range'],
 ['A Dubai business directory','Directory','2 assistants',K.pill('Old details','warn'),'Update address'],
 ['designrush.com · Dubai branding','Review list','2 assistants',K.pill('Not listed','bad'),'Request a listing'],
 ['A regional startup blog · branding guide','Article','2 assistants',K.pill('Competitor only','warn'),'Pitch a quote'],
 ['Google Business Profile','Profile','4 assistants',K.pill('Listed','good'),'Keep updated']]),{sub:'Last 30 days'})
+K.grid([
 K.card('Citations by assistant',K.bars([['Perplexity',88,'14 sources'],['ChatGPT',62,'10 sources'],['Gemini',44,'7 sources'],['Claude',25,'4 sources'],['Grok',12,'2 sources'],['DeepSeek',6,'1 source']])),
 K.card('Where competitors appear and you do not',K.list([['link','clutch.co branding list','Atlas Brand Co and Meridian Studio listed',K.pill('Gap','bad')],['link','designrush.com Dubai','Bold Arc listed',K.pill('Gap','bad')],['link','Startup blog guide','Atlas Brand Co quoted',K.pill('Gap','warn')]]))])
+K.note('Being listed on a cited source makes it more likely an assistant can find you. It does not guarantee a mention.');

// Buyer opportunities
SCREENS['buyer-opps']=f=>K.head('Analyze',f.n,f.d,[['Open a brief'],['Refresh questions']])
+K.stats([['Buyer questions','12','Closest to a purchase',''],['Briefs ready','5','Evidence 2 of 4 or more','good'],['Need proof','4','Missing evidence','warn'],['Already named','3','In at least 2 assistants','']])
+K.card('Recommendation scorecard',K.table(['Buyer question','Evidence','Named today','Status'],[
 ['Hire a brand strategist for a startup in Dubai','3 of 4','ChatGPT, Perplexity',K.pill('Brief ready','good')],
 ['Rebrand for an established company','1 of 4','None',K.pill('Needs proof','warn')],
 ['Brand workshop for a leadership team','2 of 4','Claude',K.pill('Brief ready','good')],
 ['Naming agency for a new product','1 of 4','None',K.pill('Needs proof','warn')],
 ['How much does brand strategy cost in Dubai','2 of 4','None',K.pill('Brief ready','good')]]),{sub:'Evidence: case study, review, price, credential'})
+K.grid([
 K.card('Landing page brief: brand strategist for startups',K.kv([['Page title','Brand strategy for startups in Dubai'],['Answer first','What you get in 4 weeks, and the price range'],['Proof to include','2 startup case studies, 1 Google review'],['Questions to answer','How long it takes, what founders must prepare'],['Suggested address','northstar.example/brand-strategy-startups']])),
 K.card('Evidence check',K.checklist([['Case study with a named startup',true,'Approved by the client'],['Review that mentions startups',true,'Google, October'],['Published price range',false,'Add to the page'],['Founder credential',true,'On the team page']]))],'3fr 2fr')
+K.card('How an assistant answers today',K.answer('ChatGPT','For startups in Dubai, Atlas Brand Co and Northstar Studio both offer brand strategy. Northstar Studio focuses on early stage founders.',true));

// AI market scanner
SCREENS['market-scan']=f=>K.head('Analyze',f.n,f.d,[['Start a scan'],['Print or PDF']])
+K.card('New scan',K.form([['Service','Brand strategy'],['Location','Dubai, UAE'],['Name to check','Northstar Studio']]),{sub:'Checks 7 assistants, about 2 minutes'})
+K.stats([['Businesses named','9','Brand strategy · Dubai',''],['Your share','18%','Named in 5 of 28 answers',''],['Top named','Atlas Brand Co','In 17 of 28 answers',''],['Sources read','31','Behind the answers','']])
+K.grid([
 K.card('Who AI recommends',K.table(['Business','Named in','Main reason given'],[
  ['Atlas Brand Co','17 of 28','Large portfolio, many reviews'],
  ['Meridian Studio','11 of 28','Listed on review sites'],
  ['Northstar Studio','5 of 28','Startup focus, JBR location'],
  ['Bold Arc','4 of 28','Design awards'],
  ['Five others','8 of 28','Mixed']])),
 K.card('Share of answers',K.bars([['Atlas Brand Co',61,'61%'],['Meridian Studio',39,'39%'],['Northstar Studio',18,'18%'],['Bold Arc',14,'14%']]))],'3fr 2fr')
+K.card('Recent scans',K.table(['Market','Result','Status'],[['Brand strategy · Dubai','9 businesses named',K.pill('Report ready','good')],['Brand strategy · Abu Dhabi','6 businesses named',K.pill('Report ready','good')],['Workshops · Dubai','Scan queued',K.pill('Waiting','neutral')]]))
+K.answer('Gemini','Popular brand strategy firms in Dubai include Atlas Brand Co and Meridian Studio, both known for large rebrands.',false);

// Industry benchmark
SCREENS['benchmark']=f=>K.head('Analyze',f.n,f.d,[['See the comparison'],['Change industry']])
+K.stats([['Your profile score','64','Industry middle is 55','good'],['Businesses compared','140','Brand and design studios, UAE',''],['Ahead on','5 areas','',''],['Behind on','2 areas','','warn']])
+K.grid([
 K.card('You against the industry middle',K.table(['Area','You','Industry middle','Result'],[
  ['Evidence attached to claims','78%','52%',K.pill('Ahead','good')],
  ['Answered buyer questions','4','9',K.pill('Behind','bad')],
  ['Review sources','2','2',K.pill('Even','neutral')],
  ['Consistent business details','91%','74%',K.pill('Ahead','good')],
  ['Case studies with named clients','3','1',K.pill('Ahead','good')],
  ['Named by AI assistants','3 of 7','2 of 7',K.pill('Ahead','good')],
  ['Articles in the last 90 days','1','4',K.pill('Behind','bad')]])),
 K.card('Where you sit',K.ring(64,'profile score')+K.bars([['Top quarter',82,'82+'],['You',64,'64'],['Middle',55,'55'],['Bottom quarter',31,'31']]))],'2fr 1fr')
+K.card('Biggest gaps to close',K.list([['pen','Answer more buyer questions','You answer 4, similar studios answer 9 on average',K.pill('Behind','bad')],['file','Publish more often','One article in 90 days',K.pill('Behind','bad')]]))
+K.note('The comparison is anonymous. No other business is named and no one sees your data.');

// Content opportunities
SCREENS['opportunities']=f=>K.head('Analyze',f.n,f.d,[['Draft the top topic'],['Refresh topics']])
+K.stats([['Topics found','18','From buyer questions',''],['Not covered','7','No page answers them','warn'],['Partly covered','5','Could be improved',''],['Sent to drafting','2','This month','good']])
+K.chips(['All','Not covered','Partly covered','Covered'])
+K.card('Topics worth writing next',K.table(['Question buyers ask','How often','Your coverage','Competitor coverage','Next'],[
 ['How long does a brand strategy take?','Often',K.pill('Not covered','bad'),'Atlas Brand Co','Write'],
 ['Brand strategy vs. brand identity','Often',K.pill('Partly','warn'),'Meridian Studio','Improve'],
 ['What a brand workshop includes','Sometimes',K.pill('Not covered','bad'),'None','Write'],
 ['How much does a rebrand cost in Dubai?','Often',K.pill('Not covered','bad'),'Bold Arc','Write'],
 ['Do startups need a brand strategy?','Sometimes',K.pill('Covered','good'),'Atlas Brand Co','Keep']]),{sub:'Sorted by likely impact'})
+K.grid([
 K.card('Top pick: how long does a brand strategy take?',K.kv([['Why now','Asked in 5 of 7 assistants, you are never cited'],['Facts you can use','Your 4 week process, 2 case studies'],['Suggested format','Guide with a week by week outline'],['Links to','Brand strategy service page']])),
 K.card('Topic themes',K.tags(['Timelines','Pricing','Process','Workshops','Startups','Rebrands','Naming','Positioning']))],'3fr 2fr');

// AI bots
SCREENS['ai-bots']=f=>K.head('Analyze',f.n,f.d,[['Filter bots'],['Export visits']])
+K.stats([['AI bots seen','8','Last 30 days',''],['Pages read','214','By AI bots',''],['Answer crawlers','3','Fetch pages to answer live','good'],['Blocked by your site','0','robots.txt allows all','']])
+K.grid([K.chips(['All types','Training','Answer and search','User fetch']),K.chips(['All channels','OpenAI','Anthropic','Google','Perplexity','Others'])],'1fr 1fr')
+K.card('Bots that read your site',K.table(['Bot','Company','Purpose','Type','Pages read','Last seen'],[
 ['GPTBot','OpenAI','Collects pages to train models','Training','14','Today'],
 ['OAI-SearchBot','OpenAI','Finds pages for ChatGPT search','Answer and search','22','Today'],
 ['ChatGPT-User','OpenAI','Opens a page a user asked about','User fetch','7','Yesterday'],
 ['PerplexityBot','Perplexity','Finds pages to cite in answers','Answer and search','6','Today'],
 ['ClaudeBot','Anthropic','Collects pages to train models','Training','9','This week'],
 ['Google-Extended','Google','Signals use for Gemini','Training','11','This week'],
 ['Meta-ExternalAgent','Meta','Collects pages for Meta AI','Training','5','Last week']]))
+K.grid([
 K.card('Most read pages',K.bars([['/services/brand-strategy',90,'41 reads'],['/work/case-studies',62,'28 reads'],['/about',40,'18 reads'],['/brand-workshops',22,'10 reads']])),
 K.card('Bot visits this month',K.spark([10,14,12,22,19,30,28,36,41])+K.note('Bot visits are not people. They show which pages AI tools can read, not who will buy.'))]);

// Enquiries
SCREENS['enquiries']=f=>K.head('Analyze',f.n,f.d,[['Open enquiries'],['Enquiry report']])
+K.tabs(['All enquiries, every source','From AI assistants only'])
+K.stats([['Enquiries','31','Last 30 days',''],['From AI assistants','6','19% of all','good'],['Contact clicks','14','Calls and WhatsApp',''],['Forms sent','17','Contact and brief forms','']])
+K.grid([
 K.card('Latest enquiries',K.table(['Type','Source','Page','When','Status'],[
  ['Contact form','Google search','/services/brand-strategy','Today',K.pill('New','info')],
  ['WhatsApp click','ChatGPT','/brand-workshops','Yesterday',K.pill('AI assistant','good')],
  ['Call','Direct visit','/contact','Monday',K.pill('Replied','neutral')],
  ['Brief form','Perplexity','/work/case-studies','Sunday',K.pill('AI assistant','good')],
  ['Contact form','Instagram','/about','Saturday',K.pill('Replied','neutral')],
  ['WhatsApp click','Prezlo profile','Profile page','Friday',K.pill('Click only','warn')]])),
 K.card('All enquiry sources',K.bars([['Google search',39,'12'],['Direct visit',23,'7'],['AI assistants',19,'6'],['Instagram',13,'4'],['Prezlo profile',6,'2']]))],'2fr 1fr')
+K.card('From AI assistants only',K.list([['spark','ChatGPT','3 enquiries, 2 from the workshops page',K.pill('3','good')],['spark','Perplexity','2 enquiries, both from case studies',K.pill('2','good')],['spark','Gemini','1 enquiry from the services page',K.pill('1','good')]]),{action:'View AI sessions'})
+K.note('An enquiry is a contact action, not a sale. A click is shown as a click until a form or message is confirmed.');

// Return and revenue
SCREENS['roi']=f=>K.head('Analyze',f.n,f.d,[['Record a deal'],['Edit costs']])
+K.stats([['Won value','AED 64,000','2 deals, owner entered',''],['Programme cost','AED 9,000','3 months',''],['Return on profit','1.8x','Estimate, see the formula','good'],['Open pipeline','AED 37,500','Estimate only','']])
+K.grid([
 K.card('Won deals you recorded',K.table(['Client','Service','Value','Source you chose','Date'],[
  ['A fintech startup','Brand strategy','AED 42,000','ChatGPT, then a call','12 Nov'],
  ['A hospitality group','Brand workshop','AED 22,000','Perplexity, then a form','3 Oct']]),{action:'Record a deal'}),
 K.card('Calculation details',K.code('Gross profit = Won value x margin\n             = 64,000 x 40% = 25,600\n\nReturn       = (Gross profit - cost) / cost\n             = (25,600 - 9,000) / 9,000\n             = 1.8x\n\nCost         = 3,000 a month x 3 months'))],'3fr 2fr')
+K.grid([
 K.card('Your inputs',K.form([['Currency','AED','select'],['Monthly programme cost','3,000'],['Profit margin (%)','40']])),
 K.card('Optional pipeline assumptions',K.form([['Expected close rate (%)','25'],['Average sale value','AED 30,000']])+K.kv([['Open qualified enquiries','5'],['Pipeline estimate','5 x 30,000 x 25% = AED 37,500']]))])
+K.note('Only deals you record count as won. Visits and enquiries are never counted as sales, and the return is an estimate you can check.');

// ChatGPT Business Hub
SCREENS['chatgpt-hub']=f=>K.head('Analyze',f.n,f.d,[['Check readiness'],['Add numbers']])
+K.stats([['Readiness','4 of 7','Setup checklist',''],['Hub clicks','42','Last 28 days',''],['Mentions','118','Last 28 days',''],['Tracked visits from ChatGPT','35','Your website','']])
+K.grid([
 K.card('Setup checklist',K.checklist([['Business name and category',true,'Brand strategy studio'],['Address in JBR and Dubai Marina',true,'Matches Google'],['Services list',false,'2 services to confirm'],['Opening hours',false,'Missing'],['Website and contact',true,'northstar.example'],['Photos and logo',true,''],['Discovery topics',false,'Add 3 to 5 topics']]),{sub:'Follows the OpenAI setup guide'}),
 K.card('Compare Hub clicks with tracked visits',K.bars([['Hub clicks',100,'42'],['Tracked visits',83,'35'],['Enquiries',14,'6']])+K.note('Numbers come from what you copy in from the Hub. Some clicks may not reach your tracking.'))],'3fr 2fr')
+K.card('History',K.table(['Period ending','Window','Hub clicks','Mentions','Actions'],[['24 Nov','Last 28 days','42','118','9'],['27 Oct','Last 28 days','31','96','6'],['29 Sep','Last 28 days','18','70','3']]),{action:'Add numbers'})
+K.card('Discovery topics',K.tags(['brand strategy Dubai','startup branding','brand workshop','rebrand consultant','naming agency']));
})();
