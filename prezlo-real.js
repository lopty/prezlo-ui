/* Prezlo's real workspace, restyled. Menu names, page titles, tabs, table columns, buttons and notes are copied from the
   Prezlo app (client/src/lib/profile-navigation.ts and each tab's component). Only the look is new.
   Values in the tables are sample values for the demo profile. Load after kit.js and the screens-*.js files. */
const P_AREAS=[['Setup','Your identity, evidence, and targeting','sliders'],['Analyze','Understand visibility and opportunities','chart'],['Optimize','Plan, publish, and improve','rocket']];
// [value, label, group, description] exactly as PROFILE_FEATURES (business profile; person-only items are listed for completeness)
const P_FEATURES=[
 ['growth-guide','Growth Roadmap','Setup','Follow your first week and weekly growth routine.'],
 ['company','Company details','Setup','Keep your company identity accurate.'],
 ['contact','Name & contact','Setup','Manage the details people use to find and contact you.'],
 ['rules','Brand voice & documents','Setup','Set your writing preferences and upload shared brand documents and images.'],
 ['keywords','Keywords & specialties','Setup','Choose the topics and queries you want to be found for.'],
 ['icp','Ideal customers','Setup','Privately choose priority services, buyers, industries and markets.'],
 ['location','Locations','Setup','Set the markets and areas you serve.'],
 ['links','Website, social links & publishing','Setup','Add your website and social profiles, and connect the platforms Prezlo publishes to.'],
 ['trust','Verify your profile','Setup','Connect evidence of your identity and ownership.'],
 ['credentials','Licenses & certificates','Setup','Add licenses and certifications.'],
 ['experience','Work experience','Setup','Keep your professional history up to date.'],
 ['portfolio','Projects & achievements','Setup','Show your work and the outcomes you deliver.'],
 ['testimonials','Customer reviews','Setup','Add customer evidence to your public profile.'],
 ['faq','Questions & answers','Setup','Publish helpful answers on your public profile.'],
 ['showcase','Product photos & videos','Setup','Present your product with videos and walkthroughs.'],
 ['badge','Website badge','Setup','Link your website to your Prezlo profile.'],
 ['audit','Visibility audit','Analyze','Understand what helps or limits your AI visibility.'],
 ['mentions','AI mentions','Analyze','Track where your brand appears in AI answers.'],
 ['competitors','Competitors','Analyze','Compare your presence with competing brands.'],
 ['visitors','Visitors','Analyze','Understand who visits your public profile.'],
 ['analysis','Content opportunities','Analyze','Discover relevant specialties and keyword opportunities.'],
 ['benchmark','Industry comparison','Analyze','Compare your performance with industry trends.'],
 ['playbook','Findings & tests','Analyze','Turn diagnostic findings into your next improvements.'],
 ['schema','Website SEO','Optimize','Review and improve your website’s search readiness.'],
 ['press','Articles','Optimize','Create and publish content that supports your expertise.'],
 ['distribution','Build citations','Optimize','Get your brand listed on trusted sites and directories that AI tools read.'],
 ['backlinks','Link exchanges','Optimize','Find and manage exchanges with other profiles.'],
 ['releases','Product updates','Optimize','Publish release notes and product changes.'],
 ['engine','Work history','Optimize','Follow the work Prezlo is doing for this profile.']
];
// Sidebar destinations exactly as PROFILE_DESTINATIONS. A destination with several tabs shows them as tabs on the page.
const P_DEST=[
 ['Start here: growth roadmap','Setup',['growth-guide']],
 ['Profile details','Setup',['contact','company','location','showcase']],
 ['Keywords & specialties','Setup',['keywords']],
 ['Ideal customers','Setup',['icp']],
 ['Brand voice & documents','Setup',['rules']],
 ['Work & reviews','Setup',['portfolio','testimonials','experience','credentials']],
 ['Questions & answers','Setup',['faq']],
 ['Links & verification','Setup',['links','trust','badge']],
 ['AI mentions & scores','Analyze',['mentions','audit','playbook']],
 ['Compare competitors','Analyze',['competitors','benchmark']],
 ['Find content ideas','Analyze',['analysis']],
 ['Profile visitors','Analyze',['visitors']],
 ['Improve your website','Optimize',['schema']],
 ['Write & publish','Optimize',['press','releases']],
 ['Build citations','Optimize',['distribution','backlinks']],
 ['Work history','Optimize',['engine']]
];
// Workspace and Community links under the profile menu, as in Prezlo.
const P_UTIL=[['Workspace',[['/app/automations','Automations'],['/app/addons','Add-ons'],['/app/billing','Plans & billing']]],['Community',[['/app/forum','Forum'],['/app/partner-specs','Partner Specs']]]];
const P_SCREENS={};          // tab value -> () => inner HTML
const P_PAGES={};            // route -> {title, group, html()} for Command Centre, Workspace and Community pages
const P_NOTES={};            // tab value -> "About this feature" text (TabPurposeNote), falls back to the description
const pFeature=v=>P_FEATURES.find(f=>f[0]===v);
const pDest=v=>P_DEST.find(d=>d[2].includes(v));
const pHref=v=>'/app/p/'+v;
icons.sliders='<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>';
icons.rocket='<path d="M12 15l-3-3c1.5-4 4.5-7 9-8-1 4.5-4 7.5-6 11z"/><path d="M9 12H5l2-3h4M12 15v4l3-2v-4"/>';

/* ---------- shell ---------- */
const _pPrevShell=appShell;
appShell=function(body){
 const r=route();
 if(r==='/app/agent'||r.startsWith('/app/agent/'))return _pPrevShell(body);
 const tab=r.startsWith('/app/p/')?r.slice(7):null;const d=tab?pDest(tab):null;
 const openArea=d?d[1]:null;
 const link=(href,label,on)=>'<a href="#'+href+'" class="'+(on?'active':'')+'"'+(on?' aria-current="page"':'')+'>'+label+'</a>';
 const areas=P_AREAS.map(([name,,ic])=>{const open=openArea===name;return '<div class="p-area'+(open?' open':'')+'"><button type="button" class="p-area-btn" aria-expanded="'+open+'" data-p-area>'+icon(ic)+'<span>'+name+'</span>'+icon('chevron')+'</button><div class="p-area-items">'+P_DEST.filter(x=>x[1]===name).map(x=>link(pHref(x[2][0]),x[0],d===x)).join('')+'</div></div>'}).join('');
 const util=P_UTIL.map(([h,items])=>'<p class="p-util-head">'+h+'</p>'+items.map(x=>link(x[0],x[1],r===x[0])).join('')).join('');
 const sw='<div class="sidebar-mode-switch"><div class="mode-switch" role="radiogroup" aria-label="Workspace mode" data-mode="dashboard"><span class="mode-glider" aria-hidden="true"></span><a href="#/app" role="radio" aria-checked="true">'+icon('grid')+'<span>Dashboard</span></a><a href="#/app/agent" role="radio" aria-checked="false">'+icon('devy')+'<span>Devy</span></a></div></div>';
 const side='<aside class="sidebar p-sidebar">'+logo('/')+'<button type="button" class="p-profile" data-action="profile-switch"><span class="avatar">N</span><span>Northstar Studio</span>'+icon('chevron')+'</button>'+
  '<nav aria-label="Workspace" class="p-nav">'+link('/app','<span class="p-ic">'+icon('home')+'</span>Command Centre',r==='/app')+areas+'</nav>'+
  '<nav class="p-util" aria-label="Workspace and community">'+util+'</nav>'+sw+'</aside>';
 const mobile='<nav class="mobile-app-nav" aria-label="Workspace">'+a('/app',icon('home')+'<span>Command</span>',r==='/app'?'active':'')+P_AREAS.map(([n,,ic])=>a(pHref(P_DEST.find(x=>x[1]===n)[2][0]),icon(ic)+'<span>'+n+'</span>',openArea===n?'active':'')).join('')+a('/app/agent',icon('devy')+'<span>Devy</span>')+'</nav>';
 return '<div class="app-shell p-shell">'+side+'<div class="app-body"><header class="app-topbar"><span>Northstar Studio</span><div class="actions">'+a('/app/agent','Ask Devy','btn secondary sm')+'<button type="button" class="icon-btn" data-action="notifications" aria-label="Notifications">'+icon('bell')+'</button>'+a('/app/settings','<span class="avatar">AM</span>','account-link')+'</div></header><main id="main" tabindex="-1" class="app-main">'+body+'<p class="app-content-foot">Sample profile. Names and numbers are illustrative; the screens, labels and wording match Prezlo.</p></main></div>'+mobile+'</div>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p-area]');if(!b)return;const w=b.parentElement;const open=!w.classList.contains('open');w.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open))});

/* ---------- feature page frame: group, title, About this feature, This week's plan, Find a feature, destination tabs ---------- */
function pFrame(tab){const f=pFeature(tab);const d=pDest(tab);const tabs=d?d[2]:[tab];
 const about='<details class="p-about"><summary>About this feature</summary><div><p>'+(P_NOTES[tab]||f[3])+'</p><button type="button" class="k-link" data-k-action="Explain with Prezlo AI">Explain with Prezlo AI</button></div></details>';
 const plan=a('/app','This week’s plan','p-plan');
 const head='<header class="p-head"><div><span class="k-eyebrow">'+f[2]+'</span><div class="p-title"><h1>'+f[1]+'</h1>'+about+'</div></div><div class="p-head-actions">'+(tabs.length<2&&tab!=='schema'?plan:'')+'<button type="button" class="k-btn" data-p-find>Find a feature</button></div></header>';
 const nav=tabs.length>1?'<nav class="p-tabs" aria-label="'+d[0]+'">'+tabs.map(t=>a(pHref(t),pFeature(t)[1],t===tab?'on':'')).join('')+a('/app','← This week’s plan','p-plan')+'</nav>':'';
 const inner=P_SCREENS[tab]?P_SCREENS[tab]():K.note('This page is being rebuilt from Prezlo.');
 return appShell('<div class="k-page p-page">'+head+nav+inner+'</div>')}
P_FEATURES.forEach(f=>{views[pHref(f[0])]=()=>pFrame(f[0])});
document.addEventListener('click',e=>{if(!e.target.closest('[data-p-find]'))return;
 modal('Find a feature','<p class="p-muted">Jump to a task in this profile.</p><input class="p-find-input" aria-label="Search features" placeholder="Try keywords, articles, or verification" data-p-find-input><div class="p-find-results">'+P_AREAS.map(([g])=>'<section><h3>'+g+'</h3>'+P_FEATURES.filter(f=>f[2]===g).map(f=>'<a href="#'+pHref(f[0])+'" data-action="close-dialog"><strong>'+f[1]+'</strong><small>'+f[3]+'</small></a>').join('')+'</section>').join('')+'</div>','')});
document.addEventListener('input',e=>{if(!e.target.matches('[data-p-find-input]'))return;const q=e.target.value.toLowerCase().trim();document.querySelectorAll('.p-find-results a').forEach(x=>x.hidden=!!q&&!x.textContent.toLowerCase().includes(q))});

/* ---------- small helpers shared by the screens ---------- */
const P={
 // view switcher inside a page (e.g. Overview / Query results). Only the first view is open; clicking swaps.
 views(id,items){return '<nav class="p-views" data-p-views="'+id+'">'+items.map((x,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-p-view="'+i+'">'+x[0]+'</button>').join('')+'</nav>'+items.map((x,i)=>'<div class="p-view" data-p-view-body="'+id+'-'+i+'"'+(i?' hidden':'')+'>'+x[1]+'</div>').join('')},
 result(t){return '<span class="p-result '+(t==='Found'||t==='Owned'?'ok':'none')+'">'+t+'</span>'},
 plat(id,name){const p=(typeof V_PLATFORMS!=='undefined'?V_PLATFORMS:[]).find(v=>v[0].toLowerCase()===name.toLowerCase());return '<span class="p-plat">'+(p?'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="'+p[1]+'" d="'+p[2]+'"/></svg>':'<i>'+name.slice(0,1)+'</i>')+'<span>'+name+'</span></span>'},
 section(title,desc,body,right=''){return '<section class="k-card"><div class="p-sec-head"><div><h2>'+title+'</h2>'+(desc?'<p>'+desc+'</p>':'')+'</div>'+right+'</div>'+body+'</section>'},
 count(strong,rest){return '<span class="p-count"><strong>'+strong+'</strong> '+rest+'</span>'},
 btn(label,primary){return '<button type="button" class="k-btn'+(primary?' primary':'')+'" data-k-action="'+label+'">'+label+'</button>'}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p-view]');if(!b)return;const nav=b.closest('[data-p-views]');const id=nav.dataset.pViews;
 nav.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 document.querySelectorAll('[data-p-view-body^="'+id+'-"]').forEach(x=>x.hidden=x.dataset.pViewBody!==id+'-'+b.dataset.pView)});

/* ---------- AI mentions (tab "mentions") ---------- */
P_NOTES.mentions='Your latest AI visibility and how consistently it appears across recent days.';
P_SCREENS.mentions=()=>{
 const plats=[['openai','OpenAI','Found','#2','2 hours ago','Web search'],['perplexity','Perplexity','Found','#4','2 hours ago','Web search'],['claude','Claude','Not found','None','2 hours ago','From memory'],['grok','Grok','Not found','None','2 hours ago','Web search'],['gemini','Gemini','Found','#3','2 hours ago','Web search'],['deepseek','DeepSeek','Not found','None','2 hours ago','From memory'],['groq','Meta AI','Not found','None','2 hours ago','From memory']];
 const icp='<section class="p-icp pm-icp"><div class="pm-icp-main"><strong>ICP buyer questions · version 3</strong><p><b>38%</b> of completed sampled answers recommended you (16 of 42).</p><small>Scoped to your saved ICP questions. Broad keyword, identity and custom checks are different samples; this is not whole-market share.</small></div><details class="pm-more"><summary>Other recent saved checks</summary><p>These broad, custom or previous-targeting answers stay separate from the current ICP report.</p></details></section>';
 const metrics='<div class="pm-sum"><dl class="p-metrics"><div><dt>Known by name</dt><dd class="v">4</dd><dd>Identified you in recent name answers · 4/7 platforms</dd></div><div><dt>Keywords found now</dt><dd class="v">3</dd><dd>Latest answers, not lifetime mentions</dd></div><div><dt>Platforms finding you</dt><dd class="v">3</dd><dd>Found in the latest keyword questions</dd></div></dl>'+
  '<details class="p-notes"><summary><span>Last checked <strong>2 hours ago</strong></span><span class="p-notes-link">About these results</span><button type="button" class="k-link" data-p-jump="3">Check a keyword</button></summary><div><p>Found means at least one keyword question in the latest scan recommended you. Each question uses its newest answer; a newer miss replaces an older hit for that same question. Results older than seven days are marked out of date.</p><p>Platforms use web search when available; others answer from model memory. Answers in consumer apps can differ. A missing mention here does not mean your brand never appears there.</p><p>Full check history is retained internally. The headline numbers reflect current results, not lifetime totals.</p></div></details><p class="pm-foot">Growth includes two automatic keyword scans each week. Manual full runs cost 40 credits. Custom prompts keep their model-specific pricing.</p></div>';
 const trend=P.section('Recommendation trends','Saved keywords found in completed AI answers over time.',C.line({title:'Saved keywords found',labels:['30 Oct','2 Nov','6 Nov','9 Nov','13 Nov','16 Nov','20 Nov','23 Nov','26 Nov'],series:[{name:'Keywords found',values:[1,1,2,null,2,3,2,3,3]}],max:5,fmt:v=>v}),K.chips(['7 days','30 days','90 days'],1));
 const latest=P.section('Latest platform results','Recommendations across your latest keyword questions.',K.table(['Platform','Latest result','Latest position','Updated'],plats.map(p=>[P.plat(p[0],p[1])+'<small class="p-sub">'+p[5]+'</small>',P.result(p[2]),p[3],p[4]])),P.count(3,'found you'));
 const overview=trend+latest;
 const qs=[['Which branding studios help growing businesses in Dubai?','Saved keyword',['OpenAI','Perplexity'],'Found'],['Who is Northstar Studio?','Name check',['OpenAI','Gemini','Perplexity','Claude'],'Found'],['Best brand strategy agency for a startup in the UAE','Related buyer question',[],'Not found'],['Which studio can run a brand workshop for my team?','Related buyer question',['Gemini'],'Found'],['How much does a rebrand cost in Dubai?','Related buyer question',[],'Not found'],['brand strategy studio Dubai','Saved keyword',[],'No answer']];
 const queries=P.section('Latest scheduled scan questions','Scan started 26/11/2026, 08:10:00. Open a question to see its answers from this scan.',K.table(['Question','Found on','Result',''],qs.map(q=>[q[0]+'<small class="p-sub">'+q[1]+'</small>',q[2].length?'<span class="pm-plats">'+q[2].map(n=>P.plat('',n)).join('')+'</span>':'<span class="p-muted">None</span>',P.result(q[3]),'<span class="p-go">›</span>'])),P.count('3','/5 answered questions found you'));
 const kws=[['brand strategy studio','Found','#2',['OpenAI','Gemini']],['branding agency for startups','Found','#4',['Perplexity']],['brand workshop','Not found','None',[]],['rebranding services','Found','#3',['OpenAI']],['naming agency','Not found','None',[]]];
 const keywords=P.section('Tracked keywords','Latest scan results across your keywords and related questions.',K.table(['Keyword','Latest result','Latest position','Found on',''],kws.map(k=>[k[0],P.result(k[1]),k[2],k[3].length?'<span class="pm-plats">'+k[3].map(n=>P.plat('',n)).join('')+'</span>':'<span class="p-muted">None</span>','<span class="p-go">›</span>']))+'<p class="p-muted small p-after">Results reflect the latest scan’s keyword questions. Older answers remain stored for internal analysis.</p><p class="pm-foot-in">Want to check your own wording on the AI engines you choose? <button type="button" class="k-link" data-p-jump="3">Run your own prompts</button></p>');
 const prompts=P.section('Manual Keyword Position Check','Track your rank across 7 AI models for any keyword.','<div class="p-tracker"><label class="p-field"><span class="sr-only">Keyword</span><input type="text" placeholder="e.g. SEO consultant Dubai, real estate agent…"></label>'+P.btn('Run',true)+'</div>'+K.table(['Keyword','Avg Position','Mention Rate','Ranked By',''],[['brand strategy studio Dubai','#2.5','3/7','OpenAI, Gemini, Perplexity','<button type="button" class="k-link" data-k-action="View platform breakdown">View platform breakdown</button>'],['rebrand for service business','#4','1/7','OpenAI','<button type="button" class="k-link" data-k-action="View platform breakdown">View platform breakdown</button>'],['naming agency UAE','not in top 20','0/7','None','<button type="button" class="k-link" data-k-action="View platform breakdown">View platform breakdown</button>']]));
 const intents=[['Direct name recognition queries','Who is [Name]',100,'2/2','Owned'],['High-intent recommendation queries','Service',50,'2/4','Partial'],['Local and geo-targeted search visibility','Role + Location',33,'1/3','Partial'],['General service discovery queries','Question Form',0,'0/3','Gap']];
 const opps=P.section('Findings & tests','Your saved keyword questions → evidence → the right fix → follow-up.',K.table(['Buyer decision','Buyer evidence','Work type',''],[['Choosing a studio for a startup rebrand','Missed in 4 of 6 answers; competitors cited for case studies','New page','<button type="button" class="k-link" data-k-action="Continue in Website SEO">Continue in Website SEO</button>'],['Comparing workshop formats','Named once, no price range given','Strengthen page','<button type="button" class="k-link" data-k-action="Save work case">Save work case</button>']])+'<p class="p-muted small p-after">Refresh reads saved records. It does not run prompts, spend model credits or publish changes.</p>')+
  '<details class="k-card p-fold"><summary><h2>Visibility patterns and competitors</h2></summary><div class="p-sec-head pm-subhead"><div><h3>Query Intent Coverage</h3><p>Which question types AI answers for you vs. where you\'re invisible</p></div>'+K.pill('1/4 owned')+'</div>'+K.table(['Question type','Coverage','Queries','Status'],intents.map(c=>[c[0]+'<small class="p-sub">'+c[1]+'</small>','<span class="p-bar"><i style="width:'+c[2]+'%"></i></span> '+c[2]+'%',c[3]+' queries',P.result(c[4])]))+'</details>'+
  '<details class="k-card p-fold"><summary><h2>Market share scanner</h2></summary><p class="p-muted">Scan a market to see which businesses AI names for a service, and how often.</p></details>';
 return icp+'<section class="p-detect"><div class="p-detect-bar">'+P.views('mv',[['Overview',''],['Query results',''],['Keywords',''],['Run your own prompts',''],['Opportunities','']]).replace(/<div class="p-view"[\s\S]*$/,'')+'<div class="p-run">'+P.btn('Run my keywords',true)+'<span class="p-muted small">40 credits / full run</span></div></div>'+
  '<div class="p-view" data-p-view-body="mv-0">'+metrics+overview+'</div><div class="p-view" data-p-view-body="mv-1" hidden>'+queries+'</div><div class="p-view" data-p-view-body="mv-2" hidden>'+keywords+'</div><div class="p-view" data-p-view-body="mv-3" hidden>'+prompts+'</div><div class="p-view" data-p-view-body="mv-4" hidden>'+opps+'</div></section>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p-jump]');if(!b)return;e.preventDefault();const t=document.querySelector('[data-p-views="mv"] [data-p-view="'+b.dataset.pJump+'"]');t&&t.click()});

/* ---------- Command Centre, Workspace and Community pages (filled by screens files) ---------- */
function pPage(route){const p=P_PAGES[route];return appShell('<div class="k-page p-page"><header class="p-head"><div><span class="k-eyebrow">'+p.group+'</span><div class="p-title"><h1>'+p.title+'</h1></div></div></header>'+p.html()+'</div>')}
function pRegisterPages(){Object.keys(P_PAGES).forEach(r=>{views[r]=()=>pPage(r)})}
