/* Analyze features rebuilt from Prezlo: Visibility audit, Findings & tests, Competitors, Industry comparison,
   Content opportunities, Visitors. Wording, sections, views, columns and buttons are copied from
   client/src/pages/profile-detail.tsx and the components each tab renders. Values are sample values for Northstar Studio.
   AI mentions lives in prezlo-real.js. Wrapped so nothing here collides with the other real-*.js files. */
(function(){
/* ---------- small scoped styles for list rows, flows and fields used only on these pages ---------- */
(function(){if(document.getElementById('ra-css'))return;const s=document.createElement('style');s.id='ra-css';s.textContent=`
.ra-stack{display:grid;gap:18px}
.ra-rows{display:grid}
.ra-row{display:flex;justify-content:space-between;gap:16px;padding:13px 0;border-top:1px solid var(--line);align-items:flex-start}
.ra-row:first-child{border-top:0;padding-top:2px}
.ra-row>div{min-width:0}
.ra-row strong{font-weight:500;color:var(--ink);font-size:14px}
.ra-row p{font-size:13px;margin-top:3px;line-height:1.5}
.ra-right{flex:none;text-align:right;font-size:13px;color:var(--muted);white-space:nowrap}
.ra-intro{padding:4px 2px 0}.ra-intro h3{font-size:18px;letter-spacing:-.02em}.ra-intro p{font-size:13.5px;margin-top:4px}
.ra-sev{font-size:12px;font-weight:600}.ra-sev.danger{color:#a8452a}.ra-sev.low{color:#8a6216}.ra-sev.tip{color:#5b625e}
.ra-link{color:var(--forest);text-decoration:underline;text-underline-offset:2px}
.ra-summary{background:var(--cloud);border-left:3px solid #c9d3cc;border-radius:0 8px 8px 0;padding:10px 14px 10px 30px;margin:10px 0 12px}
.ra-summary li{font-size:14px;color:var(--ink);line-height:1.55}
.ra-meta{font-size:12.5px;color:var(--muted)}
.ra-chipset{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.ra-chip{border:1px solid var(--line);background:#fff;border-radius:999px;padding:4px 11px;font-size:12.5px;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.ra-chip.on{background:var(--ink);border-color:var(--ink);color:#fff}.ra-chip small{font-size:11.5px;color:#8a918c}.ra-chip.on small{color:#cfd5d1}
.ra-chip.zero{opacity:.55}
.ra-dim{border-top:1px solid var(--line)}.ra-dim:first-of-type{border-top:0}
.ra-dim summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:14px;padding:12px 0;align-items:center}
.ra-dim summary::-webkit-details-marker{display:none}
.ra-dim summary:after{content:"Details";font-size:13px;color:var(--forest);flex:none}.ra-dim[open] summary:after{content:"Hide"}
.ra-dim summary strong{font-weight:500;font-size:14px;color:var(--ink)}.ra-dim summary p{font-size:12.5px}
.ra-dim>div{padding:0 0 14px}
.ra-field{display:grid;gap:5px;font-size:12.5px;color:var(--muted);min-width:0}
.ra-field input,.ra-field select,.ra-field textarea{height:38px;border:1px solid var(--line);border-radius:8px;padding:0 10px;font-size:13.5px;color:var(--ink);background:#fff;min-width:0;width:100%}
.ra-field textarea{height:auto;padding:8px 10px}
.ra-inline{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.ra-inline>.ra-field{flex:1 1 180px}
.ra-flow{display:flex;align-items:stretch;overflow-x:auto;padding:4px 2px 8px}
.ra-step{flex:none;width:200px;border:1px solid var(--line);border-radius:10px;padding:10px 12px;background:#fff;display:grid;gap:3px;align-content:start}
.ra-step.on{border-color:var(--forest);box-shadow:inset 0 0 0 1px var(--forest)}
.ra-step small{font-size:10.5px;letter-spacing:.06em;color:var(--muted);text-transform:uppercase}
.ra-step strong{font-size:13px;font-weight:500;color:var(--ink);line-height:1.35}.ra-step span{font-size:12px;color:var(--muted)}
.ra-step.end{width:92px;text-align:center;align-content:center}
.ra-arrow{flex:none;width:26px;align-self:center;text-align:center;color:#9aa49d}
.ra-vs{display:inline-flex;gap:8px;align-items:baseline;font-size:12.5px;color:var(--muted)}.ra-vs b{font-size:16px;color:var(--ink);font-weight:600}
.ra-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.ra-model{border:1px solid var(--line);border-radius:10px;padding:14px;background:#fff;display:grid;gap:6px;align-content:start}
.ra-model header{display:flex;justify-content:space-between;align-items:center;gap:8px}
.ra-model p{font-size:12.5px;line-height:1.5}
.ra-model footer{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--muted);margin-top:4px}
.ra-quote{border-left:2px solid #c9d3cc;margin:6px 0;padding:2px 0 2px 12px;font-size:13px;color:var(--ink)}
.ra-box{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:#fff}
.ra-soft{background:var(--cloud);border-radius:10px;padding:12px 14px}
.ra-caps{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#8a918c}
.ra-pos{color:#2f7a4c;font-weight:600}.ra-neg{color:#a8452a;font-weight:600}
.ra-sub-fold{border-top:1px solid var(--line);padding:2px 0}
.ra-sub-fold>summary{cursor:pointer;padding:11px 0;font-size:14px;font-weight:500;color:var(--ink)}
.ra-h{font-size:14px;font-weight:500;letter-spacing:0;color:var(--ink)}
.ra-progress{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;list-style:none;margin:0;padding:0;font-size:12px}
.ra-progress li{border-top:2px solid var(--line);padding-top:7px;color:var(--muted)}.ra-progress li.on{border-color:var(--forest);color:var(--ink);font-weight:600}
.ra-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px}
@media(max-width:700px){.ra-row{flex-direction:column;gap:6px}.ra-right{text-align:left;white-space:normal}.ra-step{width:170px}}
`;document.head.appendChild(s)})();

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const link=t=>'<button type="button" class="k-link" data-k-action="'+esc(t)+'">'+t+'</button>';
const rows=items=>'<div class="ra-rows">'+items.map(r=>'<div class="ra-row"><div>'+r[0]+'</div>'+(r[1]!=null?'<div class="ra-right">'+r[1]+'</div>':'')+'</div>').join('')+'</div>';
const field=(label,value,type,ph)=>'<label class="ra-field"><span>'+label+'</span>'+(type==='select'?'<select>'+[].concat(value).map(v=>'<option>'+v+'</option>').join('')+'</select>':type==='textarea'?'<textarea rows="3" placeholder="'+esc(ph||'')+'">'+(value||'')+'</textarea>':'<input type="text" value="'+esc(value||'')+'" placeholder="'+esc(ph||'')+'">')+'</label>';
const intro=(h,p)=>'<div class="ra-intro"><h3>'+h+'</h3><p>'+p+'</p></div>';
const flow=(steps,on)=>'<div class="ra-flow" tabindex="0" role="region" aria-label="Journey">'+steps.map((s,i)=>(i?'<span class="ra-arrow" aria-hidden="true">→</span>':'')+'<div class="ra-step'+(s.end?' end':'')+(i===on?' on':'')+'">'+(s.k?'<small>'+s.k+'</small>':'')+'<strong>'+s.t+'</strong>'+(s.d?'<span>'+s.d+'</span>':'')+'</div>').join('')+'</div>';
const boxHead=(title,right)=>'<div class="p-sec-head" style="margin:0 0 4px"><strong class="ra-h">'+title+'</strong>'+right+'</div>';

/* ======================================================================================
   Visibility audit (tab "audit"), profile-detail.tsx 7637-8018
   ====================================================================================== */
P_NOTES.audit='Your private AI-readability diagnostic. Not shown on your public profile.';
P_SCREENS.audit=()=>{
 const top=P.section('Profile audit','Deep scan of your profile links and content for AI-readability issues.',
  '<p class="ra-meta">Last run 23/11/2026 · Auto: 3-day</p>'+
  '<ul class="ra-summary"><li>Your Instagram bio link returns a page that no longer exists, so people and AI tools arriving from it hit a dead end.</li><li>LinkedIn describes you as a branding agency while your website and profile say brand strategy studio.</li><li>Your homepage has no Organization structured data, so AI tools have less to confirm who you are.</li></ul>'+
  '<div class="ra-chipset"><button type="button" class="ra-chip" data-ra-jump="signal-report-detail">1 danger</button><button type="button" class="ra-chip" data-ra-jump="signal-report-detail">2 low risk</button><button type="button" class="ra-chip" data-ra-jump="signal-report-detail">4 tips</button></div>',
  P.btn('Run audit',true));
 const dims=[
  ['Identity strength','How completely you\'ve identified yourself.',75,[['Profile photo',1],['Headline / title',1],['Bio / about section',1],['Location set',1]],''],
  ['Authority signals','Your trust and credibility across the web.',42,[['Social links 3/4',0],['Backlinks 2/3',0],['AI mentions 6/10',0]],'<p class="small" style="color:#8a6216;margin-top:10px">→ Add 1 more social link.</p>'],
  ['Actionability','Can people take a next step with you?',55,[['Booking link',0],['Contact email',1],['Contact phone',1]],''],
  ['AI readability','Can AI understand your niche clearly?',80,[['Specialties 4/5',1],['Keywords 5/5',1]],''],
  ['Market relevance','How well your profiles match your claimed expertise.',58,[['4 profiles scanned',1],['7 issues found',0]],'']];
 const signal='<div id="signal-report-detail">'+intro('Signal report','Five checks that decide how AI engines and readers see you. Open a check to see what to fix.')+'</div>'+
  '<section class="k-card">'+C.rank(dims.map(d=>[d[0],d[2],d[1]]),{max:100,fmt:v=>v+'%'})+'<div style="margin-top:14px">'+
  dims.map(d=>'<details class="ra-dim"><summary><span><strong>'+d[0]+'</strong><p>'+d[1]+'</p></span><span class="ra-meta" style="margin-left:auto">'+d[2]+'%</span></summary><div><div class="ra-chipset">'+d[3].map(p=>K.pill(p[0],p[1]?'good':'bad')).join('')+'</div>'+d[4]+'</div></details>').join('')+'</div></section>';
 const issue=(sev,title,msg,fix,url)=>{const lab=sev==='c'?['Danger','danger']:sev==='w'?['Low Risk','low']:['Tip','tip'];
  return ['<strong>'+(url?'<a class="ra-link" href="#" onclick="return false">'+title+'</a>':title)+'</strong><p>'+msg+'</p>'+(fix?'<p>'+fix+'</p>':''),'<span class="ra-sev '+lab[1]+'">'+lab[0]+'</span>']};
 const card=(title,n,rest,items)=>P.section(title,'',rows(items),P.count(n,rest));
 const findings=intro('Detailed findings','Every issue by platform: what is holding each profile back, and how to fix it.')+
  card(P.plat('','Instagram'),1,'issue',[issue('c','Broken Link','The bio link points to northstar.studio/links, which returns a page not found error.','Point the bio link to northstar.studio or to your Prezlo profile.',1)])+
  card(P.plat('','LinkedIn'),2,'issues',[issue('w','Inconsistent Description','Your LinkedIn tagline says "Branding agency" while your website and profile say "Brand strategy studio".','Use the same one-line description on LinkedIn, your website and Prezlo.',1),issue('t','Missing Services','No services are listed on the LinkedIn company page.','Add Brand strategy, Rebrands, Brand workshops and Naming as services.',1)])+
  card('Website','2','issues',[issue('w','Missing Schema','The homepage at northstar.studio has no Organization structured data.','Add Organization schema with your name, logo, address and social profiles.',1),issue('t','Thin Content','The Naming service page has fewer than 150 words.','Explain how your naming process works and what a client receives.',1)])+
  card('Profile-Level Issues',2,'found',[issue('t','No Reviews','No customer reviews are linked from your profile yet.','Add reviews in Work & reviews so AI tools can see customer evidence.'),issue('t','Few Questions Answered','Your profile answers only two buyer questions.','Add answers about pricing, timelines and what a brand workshop includes.')]);
 return '<div class="ra-stack">'+top+signal+findings+'</div>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ra-jump]');if(!b)return;const t=document.getElementById(b.dataset.raJump);t&&t.scrollIntoView({behavior:'smooth',block:'start'})});

/* ======================================================================================
   Findings & tests (tab "playbook"), AiPlaybookCard.tsx + PlaybookCases.tsx + NextActions.tsx
   + SentimentResearch.tsx + positioning-monitor.tsx
   ====================================================================================== */
P_NOTES.playbook='Per-AI-model diagnostic: what ChatGPT, Claude, Perplexity and others need to recommend you, and the fix for each gap. Not shown on your public profile.';
P_SCREENS.playbook=()=>{
 /* --- Action plan: Next step / In progress / History --- */
 const signals=[['clutch.co','Northstar Studio reviews and portfolio',['Pricing','Workshops']],['medium.com','How Dubai startups approach a first rebrand',['Rebrands','Comparison']],['linkedin.com','Brand strategy studios to follow in the UAE',['Category label']],['reddit.com','Anyone used a brand workshop for a small team?',['Workshops','Team size']]];
 const sentiment='<section class="ra-box" style="margin-bottom:16px"><div class="p-sec-head"><div><span class="ra-caps">Brand intelligence</span><h2 style="margin-top:4px">What the internet says about you</h2><p>Claims, comparisons and context that could shape whether you’re chosen.</p></div>'+P.btn('Find brand signals')+'</div>'+
  K.stats([['Sources with verified passages','4'],['Sources with possible concerns','1']])+'<p class="ra-meta" style="margin:8px 0 12px">Sentiment includes any claim affecting fit. Intent does not have to be negative.</p>'+
  '<div class="ra-inline" style="margin-bottom:6px">'+K.chips(['All signals','Possible concerns','Supporting'])+'<label class="ra-field" style="flex:1 1 200px"><span class="sr-only">Search brand signals</span><input type="text" placeholder="Search a claim or topic"></label></div>'+
  rows(signals.map(s=>['<span class="ra-meta">'+s[0]+'</span><br><strong>'+s[1]+'</strong><div class="ra-chipset" style="margin-top:6px">'+s[2].map(t=>K.pill(t)).join('')+'</div>','<span class="p-go">↗</span>']))+
  '<p class="ra-meta" style="margin-top:10px">Research complete · 12 pages read · 24/11/2026, 09:14:00</p></section>';
 const acts=[['Website SEO','Answer the workshop pricing question on your Brand Workshops page','Add a short section with what a workshop includes, who attends and a typical price range.'],['Competitors','Kestrel Studio is named for startup rebrands where you are not','Publish one substantiated rebrand case study for a startup client.'],['Signal Discovery','LinkedIn calls you a branding agency','Change the LinkedIn tagline to match your positioning as a brand strategy studio.'],['Website technical','Homepage is missing Organization structured data','Add Organization schema so AI tools can confirm your name, location and profiles.'],['Distribution','You are not listed on two directories AI tools read for branding studios','Claim a listing on a branding directory that AI answers cite for Dubai.']];
 const next='<section class="k-card"><div class="p-sec-head"><div><h2>Recommended actions</h2><p>Review one improvement at a time.</p></div>'+P.btn('Refresh')+'</div>'+sentiment+
  '<div class="ra-inline" style="margin-bottom:8px;align-items:center"><label class="ra-field" style="flex:2 1 200px"><span class="sr-only">Search actions</span><input type="text" placeholder="Search actions…"></label><label class="ra-field" style="flex:1 1 150px"><span class="sr-only">Filter actions by feature</span><select><option>All features</option><option>Website SEO</option><option>Website technical</option><option>Signal Discovery</option><option>Competitors</option><option>Distribution</option></select></label><span class="ra-meta">5 actions</span></div>'+
  rows(acts.map(a=>['<span class="ra-caps">'+a[0]+'</span><br><strong>'+a[1]+'</strong><p>'+a[2]+'</p>',link('Review →')]))+
  '<p style="margin-top:12px">'+link('How actions are selected')+'</p>'+
  '<details class="ra-sub-fold" style="margin-top:10px"><summary>Start from an AI finding</summary><div class="k-grid" style="--cols:1fr 1fr;margin:6px 0 10px">'+field('Finding to investigate',['Select a finding','ChatGPT · No third-party source describes your workshop format','Claude · Your services are described differently across sources'],'select')+field('Exact buyer question','','text','Choose a recorded question or enter your own')+'</div><p class="ra-meta">A new question may have no baseline. You can add it to scheduled checks from the case. Creating a case does not run paid checks.</p><p style="margin-top:10px">'+P.btn('Create a case')+'</p></details></section>';
 const caseRow=(st,q)=>['<span class="ra-sev" style="color:var(--action)">'+st+'</span><br><strong>'+q+'</strong><p>View case →</p>',null];
 const caseDetail='<details class="k-card p-fold"><summary><h2>Which studio can run a brand workshop for my team?</h2></summary>'+
  '<ol class="ra-progress" aria-label="Case progress">'+['Prepare','Approve','Publish','Verify','Measure'].map((s,i)=>'<li class="'+(i===4?'on':'')+'">'+s+'</li>').join('')+'</ol>'+
  '<p style="margin:14px 0;color:var(--ink);font-size:14px">Your change is live. Follow-up checks track what happens next.</p>'+
  '<div class="ra-soft"><strong class="ra-h">Follow-up observations</strong><p class="small" style="margin-top:4px">Which studio can run a brand workshop for my team? · ChatGPT</p><p class="small">Observed increase · 14 baseline days / 9 follow-up days</p><p class="small">Daily-average mention rate: 14% → 33%</p>'+
  C.bars({title:'Daily-average mention rate before and after',labels:['Baseline, 14 days','Follow-up, 9 days'],series:[{name:'Daily-average mention rate',values:[14,33]}],max:50,fmt:v=>v+'%',height:180})+'</div>'+
  '<details class="ra-sub-fold"><summary>Why this change · evidence and baseline</summary><p class="small"><strong>Proposed action:</strong> Add a section on what a brand workshop includes and who it suits.</p><p class="small">Unconfirmed evidence. Review facts before preparing a change. The effect on recommendations is a hypothesis.</p><p class="small">Baseline: 14 recorded attempts in the 14 days ending 01/11/2026. Priority uses evidence rules, not predicted uplift.</p></details>'+
  '<details class="ra-sub-fold"><summary>Case history</summary><ol class="small"><li>01/11/2026, 10:02:00 - Case opened from Website SEO</li><li>03/11/2026, 16:40:00 - Change approved</li><li>05/11/2026, 09:12:00 - Change found in public HTML</li></ol></details>'+
  '<div class="ra-chipset" style="margin-top:12px">'+P.btn('Download approved change')+P.btn('Close case')+'</div></details>';
 const actionPlan=P.views('pbcase',[
  ['Next step',next],
  ['In progress (2)','<div class="ra-stack">'+P.section('Changes in progress','Open a case to continue its next step.',rows([caseRow('Measuring','Which studio can run a brand workshop for my team?'),caseRow('Ready for review','Best brand strategy agency for a startup in the UAE')]))+caseDetail+'</div>'],
  ['History',P.section('Completed cases','Review past changes, evidence and measurements.',rows([caseRow('Closed','How much does a rebrand cost in Dubai?')]))]]);

 /* --- Positioning --- */
 const stages=[{k:'Baseline',t:'Branding agency',d:'2 Oct'},{k:'Chosen position',t:'Brand strategy studio for growing businesses',d:'Founders and marketing leads of growing businesses'},{k:'Observed now',t:'4 of 6 aligned',d:'24 Nov'},{k:'Next move',t:'Resolve mismatches',d:'Evidence before changes'}];
 const obs=[['OpenAI','brand strategy studio','aligned','Describes Northstar Studio as a Dubai brand strategy studio for growing businesses.','Northstar Studio is a Dubai-based brand strategy studio that works with growing businesses on strategy, rebrands and naming.'],['Gemini','brand strategy studio','aligned','Matches the main focus and names workshops as a service.',''],['Perplexity','brand strategy studio','aligned','Matches the main focus and service market.',''],['DeepSeek','brand consultancy','aligned','Different wording, same focus and audience.',''],['Claude','branding agency','partial','Names the location but describes a general branding agency without the strategy focus.',''],['Grok','design agency','misaligned','Describes a graphic design agency, which conflicts with your chosen position.','Northstar Studio is a design agency in Dubai offering logo and graphic design.']];
 const positioning='<section class="k-card"><div class="p-sec-head"><div><span class="ra-caps">Perception over time</span><h2 style="margin-top:4px">Are you being understood for the right thing?</h2><p>Your chosen position beside the descriptions actually returned by AI.</p></div><div class="ra-chipset">'+P.btn('Edit positioning')+P.btn('Check positioning',true)+'</div></div>'+
  flow(stages,2)+
  '<div class="ra-soft" style="margin:10px 0 18px"><span class="ra-caps">Observed now</span><h4 style="font-size:17px;margin:4px 0">4 of 6 aligned</h4><p class="small">Alignment describes these saved answers, not every future response.</p></div>'+
  '<div class="k-grid" style="--cols:minmax(0,1fr) minmax(0,1.4fr)"><div><p style="color:var(--ink);font-size:14px"><strong>4 / 6</strong> usable descriptions aligned · 24 Nov</p><p class="ra-meta" style="margin-bottom:12px">1 more aligned than prior sample</p>'+C.donut([['aligned',4],['partial',1],['misaligned',1],['unknown',0]],'4/6','aligned')+'</div>'+
  '<div><h3 style="font-size:15px;letter-spacing:-.01em;margin-bottom:6px">Positioning history</h3>'+C.line({title:'Share of usable descriptions aligned',labels:['2 Oct','16 Oct','30 Oct','13 Nov','24 Nov'],series:[{name:'Aligned',values:[33,33,50,50,67]}],max:100,fmt:v=>v+'%',height:190})+
  '<p class="ra-meta" style="margin-bottom:10px">Higher points mean a larger share of the usable sample aligned. Gaps separate unknown or changed samples.</p>'+K.chips(['2 Oct · 2/6 aligned','16 Oct · 2/6 aligned','30 Oct · 3/6 aligned','13 Nov · 3/6 aligned','24 Nov · 4/6 aligned'],4)+'</div></div>'+
  '<div style="margin-top:16px">'+obs.map(o=>'<details class="ra-sub-fold"><summary><span style="display:inline-flex;gap:12px;align-items:center;flex-wrap:wrap">'+P.plat('',o[0])+'<span class="ra-meta">'+o[1]+'</span>'+K.pill(o[2],o[2]==='aligned'?'good':o[2]==='partial'?'warn':'bad')+'</span></summary><p class="small">'+o[3]+'</p>'+(o[4]?'<blockquote class="ra-quote">'+o[4]+'</blockquote>':'')+'<p class="ra-meta">24/11/2026, 08:40:00 · api_grounded · Web search used</p><p class="small">Question: Who is Northstar Studio and what do they do?</p></details>').join('')+'</div>'+
  '<p class="ra-meta" style="margin-top:14px">Neutral API observations may differ from consumer apps. Checks reuse a successful sample for 24 hours; the original observation time stays visible. History shows up to 30 saved records. Trend comparisons require the same target, prompt and provider/model sample. This screen does not automatically rewrite your site or keywords.</p></section>';

 /* --- AI findings --- */
 const L=['Identity Confidence','Authority Signals','Cross-Source Agreement','Citation Quality','Semantic Clarity'];
 // 1 = covered, 0 = gap, per model and evidence area
 const models=[['ChatGPT',[1,0,1,0,1],'Publish a workshop case study that a third-party site can cite.','Authority Signals'],['Perplexity',[1,1,1,0,1],'Get listed on a directory that cites studio pricing ranges.','Citation Quality'],['Gemini',[1,0,1,0,1],'Add Organization schema to the homepage.','Authority Signals'],['Claude',[1,0,0,0,1],'Make LinkedIn and your website use the same description.','Cross-Source Agreement'],['Grok',[0,0,1,0,1],'Confirm your company name and location on more sources.','Identity Confidence'],['DeepSeek',[1,0,0,0,0],'Describe each service in plain words on its own page.','Authority Signals']];
 const grid=models.map(m=>{const n=m[1].reduce((a,b)=>a+b,0);return '<div class="ra-model"><header>'+P.plat('',m[0]==='ChatGPT'?'OpenAI':m[0]).replace('<span>OpenAI</span>','<span>ChatGPT</span>')+'<span class="ra-meta" style="color:var(--ink);font-weight:600">'+n+'/5 areas covered</span></header><span class="ra-meta" style="font-size:11px">Evidence assessment</span><p>'+m[2]+'</p><footer><span>'+m[3]+'</span><span style="color:var(--action)">'+(5-n)+' action'+(5-n===1?'':'s')+' ›</span></footer></div>'}).join('')+
  '<div class="ra-model"><header>'+P.plat('','Meta AI')+'<span class="ra-meta">×</span></header><p>Couldn\'t reach this model, will retry on the next scheduled refresh.</p></div>';
 const detail='<details class="k-card p-fold"><summary><h2>ChatGPT · 3/5 areas covered</h2></summary><p class="ra-meta" style="margin-bottom:10px">Review findings, evidence and suggested improvements.</p>'+P.views('pbmodel',[
  ['Findings','<h3 style="font-size:15px;margin:6px 0 10px">Evidence gaps</h3><div class="ra-stack" style="gap:10px">'+
   '<div class="ra-box">'+boxHead('Authority Signals',K.pill('high test priority','bad'))+'<p class="small">No independent source describes your brand workshops, so the model has nothing to cite beyond your own site.</p><p class="small" style="color:#2f7a4c;margin-top:4px">✓ Based on Prezlo\'s own scoring</p><p class="ra-meta" style="border-top:1px solid var(--line);margin-top:6px;padding-top:6px">Prezlo\'s own structural scoring independently shows a 48% gap in Authority Signals (13/25 points), not derived from what any AI model said.</p></div>'+
   '<div class="ra-box">'+boxHead('Citation Quality',K.pill('medium test priority','warn'))+'<p class="small">Your newest article is four months old.</p><p class="small" style="font-style:italic;margin-top:4px">Source unconfirmed in this assessment.</p></div></div>'],
  ['Actions','<h3 style="font-size:15px;margin:6px 0 10px">Recommended actions</h3>'+rows([['<p style="color:var(--ink)">Get a workshop case study published on a third-party site that names Northstar Studio.</p>',P.btn('Build Authority')],['<p style="color:var(--ink)">Publish a fresh article on how a brand workshop runs.</p>',P.btn('Publish Fresh Content')]])],
  ['Summary','<p class="small">ChatGPT can identify Northstar Studio and its location, but has little independent evidence about its workshops or results, so it recommends better-documented studios for startup rebrands.</p>']])+'</details>';
 const findings='<div class="ra-stack">'+'<p>'+link('About these assessments')+'</p><p class="ra-meta">Last updated Nov 25, 2026 · automatic daily run</p>'+
  '<section class="k-card"><span class="ra-caps" style="color:var(--action)">Priority actions across all models</span>'+rows([['<strong>1. Publish a workshop case study that a third-party site can cite.</strong>','4/6 completed assessments'],['<strong>2. Make LinkedIn and your website use the same one-line description.</strong>','3/6 completed assessments'],['<strong>3. Add Organization schema to the homepage.</strong>','2/6 completed assessments']])+'</section>'+
  '<section class="k-card"><span class="ra-caps">Fact consistency</span><p class="small" style="margin:4px 0 10px">Potential conflicts between your profile and researched sources. Review the original evidence before deciding which information to correct.</p><div class="ra-soft">'+boxHead('Founded',K.pill('medium impact','warn'))+'<p class="small">Your profile says <strong style="color:var(--ink)">"2019"</strong>, but a directory listing on clutch.co says <strong style="color:var(--ink)">"2018"</strong>.</p></div></section>'+
  P.section('Areas covered by model','Each model\'s evidence assessment across the five areas. Open a model below for its findings and actions.',C.rank(models.map(m=>[m[0],m[1].reduce((a,b)=>a+b,0),'Focus: '+m[3]]),{max:5,fmt:v=>v+'/5'})+'<div style="margin-top:18px">'+C.heat(models.map(m=>m[0]),L,models.map(m=>m[1].map(v=>v?100:0)),v=>v?'Covered':'Gap')+'</div>')+
  '<div class="ra-cards">'+grid+'</div>'+detail+
  '<section class="k-card"><div class="p-sec-head" style="margin:0"><div><h2>Expert diagnosis</h2><p>AI tools recognise Northstar Studio by name and place, but few independent sources describe its workshops or rebrand results, so recommendations go to studios with more third-party coverage.</p></div>'+P.btn('Read full diagnosis')+'</div></section></div>';
 // Refresh sits on the view bar and belongs to AI findings, as in Prezlo.
 return '<section class="p-detect"><div class="p-detect-bar">'+P.views('pbv',[['Action plan',''],['Positioning',''],['AI findings','']]).replace(/<div class="p-view"[\s\S]*$/,'')+'<div class="p-run">'+P.btn('Refresh · 5 credits')+'</div></div>'+
  '<div class="p-view" data-p-view-body="pbv-0">'+actionPlan+'</div><div class="p-view" data-p-view-body="pbv-1" hidden>'+positioning+'</div><div class="p-view" data-p-view-body="pbv-2" hidden>'+findings+'</div></section>'};

/* ======================================================================================
   Content opportunities (tab "analysis"), profile-detail.tsx 8031-8160
   ====================================================================================== */
P_NOTES.analysis='Find topics worth writing about and see where your expertise is being recognised. Edit your keywords and specialties in Setup.';
P_SCREENS.analysis=()=>{
 const ai=P.section('AI Analysis','Re-analyze your links to surface the strongest industry keywords',P.btn('Re-Analyze',true)+'<p class="small" style="margin-top:12px">Discovers the best terms for Brand strategy. Adjust results on the Keywords tab.</p>');
 const manage='<section class="k-card"><div class="p-sec-head" style="margin:0"><div><h2>Manage keywords and specialties</h2><p>Review and edit your selected terms in Setup.</p></div><a class="k-link" href="#/app/p/keywords">Open →</a></div></section>';
 const topics=[['brand strategy',72,'Strong','5 AI mentions · 3 articles · 2 citations'],['rebrands',58,'Building','3 AI mentions · 1 article'],['brand workshops',41,'Building','1 AI mention · 2 articles'],['brand identity',34,'Weak','1 citation'],['naming',12,'Weak','No backing signals yet, publish articles or run AI probes']];
 const auth=P.section('Topic Authority','Backed by AI mentions, articles & citations',C.rank(topics.map(t=>[t[0],t[1],t[3]]),{max:100})+'<div style="margin-top:16px">'+K.table(['Topic','Level','Backing signals'],topics.map(t=>[t[0],K.pill(t[2],t[2]==='Strong'?'good':t[2]==='Building'?'warn':'neutral'),'<span class="p-muted small">'+t[3]+'</span>']))+'</div>');
 const gaps=[['Brand workshops for leadership teams','high','You publish about workshops and run them, but AI answers about team workshops in Dubai cite other studios.','What happens in a brand strategy workshop and who should attend?'],['How a naming project works','medium','Naming is one of your services, yet no answer about naming agencies in the UAE mentions you.','How long does it take to name a new company?'],['Rebrand timelines for service businesses','low','Buyers ask how long a rebrand takes; your rebrand pages do not give a timeline.','How long does a rebrand take for a service business?']];
 const gap=P.section('Semantic Gap Report','Topics where you have authority but haven\'t been cited yet',
  '<p class="small" style="font-style:italic;border-left:2px solid #c9d3cc;padding-left:12px;margin-bottom:14px">Your strongest recognised topic is brand strategy. Workshops and naming are services you offer that AI answers do not yet connect to you.</p>'+
  '<div class="ra-stack" style="gap:10px">'+gaps.map(g=>'<div class="ra-box">'+boxHead(g[0],K.pill(g[1],g[1]==='high'?'bad':g[1]==='medium'?'warn':'neutral'))+'<p class="small">'+g[2]+'</p><div class="ra-soft" style="margin-top:8px;padding:8px 12px"><p class="ra-meta">Sample question to answer:</p><p class="small" style="color:var(--ink);font-style:italic">"'+g[3]+'"</p></div></div>').join('')+'</div>',P.btn('Re-run'));
 return '<div class="ra-stack">'+ai+manage+auth+gap+'</div>'};

/* ======================================================================================
   Industry comparison (tab "benchmark"), BenchmarkTab in profile-detail.tsx 3565-3677
   ====================================================================================== */
P_NOTES.benchmark='Industry-aggregated AI recommendation benchmarks, how brands in your category typically move the needle. Anonymous and pooled, never another client\'s named data.';
P_SCREENS.benchmark=()=>{
 const pp=v=>'<span class="'+(v>=0?'ra-pos':'ra-neg')+'">'+(v>=0?'+':'')+v.toFixed(1)+'pp</span>';
 const line=b=>[b[0],pp(b[1])+' avg · rose afterward in '+b[2]+'% of cases <span class="ra-caps" style="margin-left:6px">'+b[3]+' confidence, n='+b[4]+'</span>'];
 const acts=[['Article Published',3.1,61,'medium',42],['Citation Added',2.4,58,'medium',35],['Schema Fixed',1.8,55,'low',19],['Faq Added',1.2,52,'low',24],['Profile Verified',0.9,50,'low',31],['Review Added',-0.3,44,'low',12]];
 const main=P.section('Branding & Design Agencies Benchmark','Descriptive correlation, not a guarantee, this is what typically happens after brands in your category take these actions, not proof any single action caused it.',
  '<p class="ra-caps" style="margin-bottom:8px">Rose afterward, share of cases</p>'+C.rank(acts.map(b=>[b[0],b[2],(b[1]>=0?'+':'')+b[1].toFixed(1)+'pp avg, n='+b[4]]),{max:100,fmt:v=>v+'%'})+
  '<div style="margin-top:16px">'+rows(acts.map(line))+'</div>');
 const src=[['Publishing platforms',[['LinkedIn',1.9,54,'medium',27],['Medium',2.2,57,'low',18]]],['Business directories',[['Google Business Profile',2.6,60,'medium',33],['Clutch',1.4,53,'low',14]]],['Communities',[['Reddit',0.8,48,'low',9]]]];
 const all=src.flatMap(g=>g[1]);
 const bySource=P.section('By publishing source','Descriptive correlation, not a guarantee, which specific platforms actually moved real AI mention rates for brands that published there, pooled across every Prezlo client.',
  '<p class="ra-caps" style="margin-bottom:4px">Average change after publishing, percentage points</p>'+C.bars({title:'Average change in AI mention rate by publishing source',labels:all.map(b=>b[0].replace('Google Business Profile','Google Business')),series:[{name:'Average change',values:all.map(b=>b[1])}],max:3,fmt:v=>v?'+'+v+'pp':'0',height:200})+
  src.map(g=>'<p class="ra-caps" style="margin:16px 0 4px">'+g[0]+'</p>'+rows(g[1].map(line))).join(''));
 return '<div class="ra-stack">'+main+bySource+'</div>'};

/* ======================================================================================
   Competitors (tab "competitors"), profile-detail.tsx 10263-10573 + CompetitorGapCard 3682-3745
   ====================================================================================== */
P_NOTES.competitors='Private competitive intelligence comparing you to others in AI results. Not shown on your public profile.';
P_SCREENS.competitors=()=>{
 const pinned=[['Kestrel Studio','kestrel.studio',4,7,['Gemini','Perplexity','OpenAI']],['Lumen & Line','lumenandline.ae',5,3,['OpenAI','Claude']],['Mirage Brand House','',3,3,['Gemini']],['Brandhaus Dubai','brandhaus.ae',null,null,[]]];
 const status=(u,t)=>u>t?K.pill('Winning','good'):u===t?K.pill('Tied','warn'):K.pill('Behind','bad');
 const layers=[['Authority Signals','6.5 pt gap','High impact','bad','Three directories and a design blog describe Kestrel Studio\'s rebrands; none describe yours.','Get one rebrand case study published on a site AI answers already cite.'],['Citation Quality','3.2 pt gap','Medium impact','warn','Their newest cited article is two weeks old; yours is four months old.','Publish a fresh article on your rebrand process.'],['Semantic Clarity','1.1 pt gap','Low impact','neutral','Both studios describe their services clearly.','']];
 const why='<details class="ra-sub-fold" style="margin-top:8px"><summary style="color:var(--action);font-size:13px">Why they\'re winning</summary><div class="ra-soft"><p class="small" style="color:var(--ink);margin-bottom:10px">Kestrel Studio is named more often for startup rebrands mainly because more independent sites describe its work.</p>'+
  C.rank([['Authority Signals',6.5,'High impact'],['Citation Quality',3.2,'Medium impact'],['Semantic Clarity',1.1,'Low impact']],{max:10,fmt:v=>v.toFixed(1)+' pt gap'})+
  '<div class="ra-stack" style="gap:8px;margin-top:12px">'+layers.map(l=>'<div class="ra-box">'+boxHead(l[0],'<span class="ra-chipset"><span class="ra-meta">'+l[1]+'</span>'+K.pill(l[2],l[3])+'</span>')+'<p class="small">'+l[4]+'</p>'+(l[5]?'<p class="small" style="color:var(--ink)"><strong>Fix: </strong>'+l[5]+'</p>':'')+'</div>').join('')+'</div>'+
  '<p class="ra-meta" style="font-style:italic;margin-top:10px">AI-generated estimate, grounded in your real scores and this competitor\'s real displacement pattern, not a precise measurement.</p></div></details>';
 const watchRows=pinned.map(p=>{const has=p[2]!=null;return '<div class="ra-row" style="display:block"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:150px"><strong>'+p[0]+'</strong>'+(p[1]?'<p class="ra-meta" style="margin:0">'+p[1]+'</p>':'')+'</div>'+(has?status(p[2],p[3]):'')+P.btn('Scan')+'<button type="button" class="k-link" data-k-action="Remove from watchlist" aria-label="Remove from watchlist">×</button></div>'+
  (has?'<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:10px"><span class="ra-vs"><b>'+p[2]+'</b> you <span>vs</span> <b>'+p[3]+'</b> them</span><span style="margin-left:auto">'+p[4].map(n=>P.plat('',n)).join('')+'</span></div>'+(p[2]<p[3]?why:''):'<p class="small" style="font-style:italic;margin-top:8px;background:var(--cloud);border-radius:8px;padding:8px 12px">No scan data yet, click Scan to compare</p>')+'</div>'}).join('');
 const scanned=pinned.filter(p=>p[2]!=null);
 const watch=P.section('Watchlist','Head-to-head AI visibility comparison',
  '<div class="ra-inline">'+field('Competitor name','','text','Competitor name')+field('Website (optional)','','text','Website (optional)')+P.btn('Add competitor',true)+'</div><p class="ra-meta" style="margin:8px 0 16px">Already know who you compete with? Type their name (and their website if you have it), then press Add competitor. The button turns orange once there is a name. They are tracked head to head below.</p>'+
  C.bars({title:'AI mentions, you vs them',labels:scanned.map(p=>p[0]),series:[{name:'You',values:scanned.map(p=>p[2])},{name:'Them',values:scanned.map(p=>p[3])}],max:8,height:190})+
  '<div class="ra-rows" style="margin-top:8px">'+watchRows+'</div>',P.count(4,'tracked'));
 const head='<section class="k-card"><div class="p-sec-head" style="margin:0"><div><h2>Competitive Intelligence</h2><p>Comparing matching peers in your market.</p><p class="ra-meta" style="margin-top:4px;max-width:520px">Competitors are the businesses AI assistants name when they answer your buyer questions. Prezlo finds them by asking the AI engines you choose.</p></div><div class="ra-chipset"><span class="ra-meta">Dubai, United Arab Emirates</span>'+P.btn('Find my competitors')+'</div></div></section>';
 const stats=K.stats([['Keywords','5'],['People','2'],['Companies','9'],['Total','11']]);
 const threats=[['Kestrel Studio','Company',4],['Lumen & Line','Company',3],['Mirage Brand House','Company',3],['Tarek Haddad','Person',2],['Fold & Field','Company',2],['Brandhaus Dubai','Company',1],['Nadia Rahman','Person',1],['Paperplane Agency','Company',1]];
 const threat=P.section('Top Threats','AI recommends these instead of you',
  C.rank(threats.map(t=>[t[0],t[2],t[1]]),{max:4,fmt:v=>v+' quer'+(v===1?'y':'ies')})+
  '<div style="margin-top:16px">'+K.table(['Name','Coverage','Queries','Actions'],threats.map(t=>[t[0]+'<small class="p-sub">'+t[1]+'</small>',Math.round(t[2]/4*100)+'%','<strong>'+t[2]+'</strong>',link('View')+' &nbsp;'+link('Analyze')]))+'</div>'+
  '<p class="ra-meta" style="margin-top:10px">Queries = how many keyword searches showed this name instead of you</p>',P.btn('Analyze top 11, 55 credits'));
 const kws=[['brand strategy studio',['Kestrel Studio','Lumen & Line','Mirage Brand House']],['branding agency for startups',['Kestrel Studio','Fold & Field','Paperplane Agency','Tarek Haddad','Brandhaus Dubai']],['brand workshop',['Tarek Haddad','Kestrel Studio','Fold & Field','Mirage Brand House']],['rebranding services',['Kestrel Studio','Lumen & Line','Nadia Rahman','Mirage Brand House']],['naming agency',[]]];
 const byKw=P.section('By keyword','Who AI names for each search. Click a keyword to see the names.',K.table(['Keyword','Named instead of you','Status',''],kws.map(k=>[k[0],k[1].length?k[1].slice(0,3).join(', ')+(k[1].length>3?' +'+(k[1].length-3)+' more':''):'None',k[1].length?K.pill(k[1].length+' competing','warn'):K.pill('Clear','good'),'<span class="p-go">›</span>']))+
  '<details class="k-card p-fold" style="margin-top:14px"><summary><h2>brand workshop</h2></summary><p class="ra-meta" style="margin-bottom:10px">4 names AI recommended for this search instead of you.</p><p class="ra-caps">Professionals</p>'+rows([['Tarek Haddad',link('Monitor')]])+'<p class="ra-caps" style="margin-top:12px">Companies</p>'+rows([['Kestrel Studio',link('Monitor')],['Fold & Field',link('Monitor')],['Mirage Brand House',link('Monitor')]])+'</details>');
 return '<div class="ra-stack">'+watch+head+stats+threat+byKw+'</div>'};

/* ======================================================================================
   Visitors (tab "visitors"), VisitorAnalyticsSection profile-detail.tsx 764-1309,
   visitor-filter-bar.tsx, customer-results.tsx VisitorConversions, leads-panel.tsx
   ====================================================================================== */
P_NOTES.visitors='Private analytics on who\'s visiting your profile and from where. Not shown on your public profile.';
P_SCREENS.visitors=()=>{
 const selects='<div class="ra-inline" style="justify-content:space-between;align-items:center"><label class="ra-field" style="flex:0 1 240px;grid-template-columns:auto 1fr;align-items:center;gap:8px"><span>Source</span><select aria-label="Tracking source"><option>Website & profile</option><option>Website</option><option>Prezlo Profile</option></select></label><label class="ra-field" style="flex:0 1 150px"><span class="sr-only">Range</span><select><option>30 days</option><option>24 hours</option><option>7 days</option><option>90 days</option><option>All time</option><option>Custom range</option></select></label></div>';
 const chip=(label,count,on,cls)=>'<button type="button" class="ra-chip'+(on?' on':'')+(cls?' '+cls:'')+'" aria-pressed="'+!!on+'">'+label+(count!=null?' <small>'+count+'</small>':'')+'</button>';
 const types=['All visitors','Humans','Verified humans','AI bots','Search engines','Other bots','Suspected automation'];
 const comps=['ChatGPT','Claude','Perplexity','Gemini and Google','Meta AI','Bing and Copilot','Apple','DuckDuckGo'];
 const filters='<section class="k-card"><h2 style="font-size:13px;color:var(--muted);font-weight:500;letter-spacing:0;margin-bottom:8px">Visitor type</h2><div class="ra-chipset">'+types.map((t,i)=>chip(t,null,i===0)).join('')+'</div>'+
  '<h2 style="font-size:13px;color:var(--muted);font-weight:500;letter-spacing:0;margin:16px 0 8px;border-top:1px solid var(--line);padding-top:14px">AI & search companies</h2><div class="ra-chipset">'+comps.map(c=>chip(c,0,0,'zero')).join('')+'</div>'+
  '<div class="k-grid" style="--cols:repeat(3,minmax(0,1fr));margin-top:16px;border-top:1px solid var(--line);padding-top:14px">'+field('Channel',['All channels','Direct','Search engines','Social media','AI assistants','Crawlers','Other sites'],'select')+field('Location',['All locations'],'select')+field('Specific bot',['All bots'],'select')+'</div></section>';
 const tracking='<p class="ra-meta">Website tracking connected · <a class="k-link" href="#/app/p/trust">Manage tracking</a></p>';
 const explain='<p>'+link('Explain these results')+'</p>';
 // 30 days of sessions ending 26 Nov 2026
 const days=[];for(let i=29;i>=0;i--){const d=new Date(2026,10,26-i);days.push(d.toLocaleDateString('en-US',{month:'short',day:'numeric'}))}
 const sess=[12,15,14,18,11,9,16,19,21,17,15,13,10,18,22,20,17,16,12,11,19,23,25,18,16,14,13,21,24,22];
 const overview='<section class="k-card">'+K.stats([['Sessions','486'],['Unique visitors','402'],['Avg. time on site','1m 12s'],['Pages / session','2.3'],['Bounce rate','46%']])+'<div style="margin-top:16px">'+C.line({title:'Sessions per day',labels:days,series:[{name:'Sessions',values:sess}],max:30,height:200})+'</div></section>'+
  P.section('Visitor classification','Estimated from visit signals','<div class="k-grid" style="--cols:minmax(0,1.2fr) minmax(0,1fr)">'+C.donut([['Humans',371],['AI-referred humans',38],['Suspected automation',21],['Known crawlers',56]],'486','sessions')+'<div>'+C.rank([['AI crawler',31],['Search crawler',19],['SEO tool',6]],{max:40})+'<p class="ra-meta" style="margin-top:10px">AI crawler: 31 · Search crawler: 19 · SEO tool: 6</p></div></div>')+
  K.grid([
   P.section('Traffic sources','',C.rank([['Google Search',41],['Direct visit',22],['ChatGPT',9],['Social media',8],['Other sites',7],['AI and search crawlers',6],['Perplexity AI',4],['Bing',3]],{max:50,fmt:v=>v+'%'})),
   P.section('Devices','',C.rank([['desktop',58],['mobile',39],['tablet',3]],{max:100,fmt:v=>v+'%'})),
   P.section('Countries','',C.rank([['AE',52],['SA',11],['GB',9],['IN',7],['US',6],['Unknown',4]],{max:60,fmt:v=>v+'%'}))])+
  P.section('Top pages','',C.rank([['Homepage',212,'48s'],['Brand Strategy · Services',96,'1m 34s'],['Brand Workshops · Services',71,'1m 51s'],['Work',64,'1m 6s'],['Rebrands · Services',39,'1m 20s'],['Contact',33,'41s']],{max:220})+'<p class="ra-meta" style="margin-top:10px">Views per page. Hover a page for its average time.</p>');
 const ses=[['ChatGPT','Desktop · AE','Brand Strategy → Contact','203.0.113.24 · same person, 2 visits','12 minutes ago','4 pages · 3m 20s · 2 clicks',''],['Google Search','Mobile · AE','Homepage → Work','198.51.100.7 · first visit in this period','40 minutes ago','3 pages · 1m 48s',''],['Perplexity AI · Link tag','Desktop · SA','Brand Workshops','203.0.113.81 · first visit in this period','about 2 hours ago','1 page · 52s',''],['Direct visit','Desktop · AE','Homepage','198.51.100.66 · first visit in this period','about 3 hours ago','1 page · &lt;1s','Suspected automation'],['Social media','Mobile · GB','Work → Rebrands','203.0.113.142 · first visit in this period','about 5 hours ago','2 pages · 1m 2s · 1 click',''],['Google Search','Desktop · IN','Naming','198.51.100.19 · first visit in this period','about 8 hours ago','1 page · 37s',''],['Bing','Desktop · US','Homepage → Contact','203.0.113.9 · first visit in this period','1 day ago','2 pages · 1m 10s',''],['Direct visit','Mobile · AE','Homepage','198.51.100.120 · same person, 3 visits','1 day ago','1 page · 22s','']];
 const journey=flow([{k:'Source',t:'ChatGPT',end:1},{k:'01 · Page view',t:'Brand Strategy',d:'Services · 1m 5s'},{k:'02 · Page view',t:'Brand Workshops',d:'Services · 1m 31s'},{k:'03 · Click',t:'Book a workshop',d:'Contact page'},{k:'04 · Page view',t:'Contact',d:'44s'},{t:'Latest',end:1}],-1);
 const sesHead=s=>'<strong>'+s[0]+'</strong>'+(s[6]?' '+K.pill(s[6],'warn'):'')+'<p>'+s[1]+' · '+s[2]+'</p><p class="ra-meta ra-mono">'+s[3]+'</p>'+(s[6]?'<p class="ra-meta">Why: headless browser user-agent</p>':'');
 const sesRight=s=>s[4]+'<br><span style="font-size:12px">'+s[5]+'</span>';
 const sessions='<section class="k-card"><div class="p-sec-head"><div><h2>Visitor sessions</h2><p>Click a session to see its full journey</p></div>'+K.chips(['All','AI-referred'])+'</div><div class="ra-rows">'+
  ses.map((s,i)=>i===0?'<div class="ra-row" style="display:block"><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap"><div>'+sesHead(s)+'</div><div class="ra-right">'+sesRight(s)+'</div></div><p class="ra-meta ra-mono" style="margin-top:10px">AE · 203.0.113.24</p>'+journey+'<p>'+link('Review landing page opportunities')+'</p></div>':'<div class="ra-row"><div>'+sesHead(s)+'</div><div class="ra-right">'+sesRight(s)+'</div></div>').join('')+
  '</div><div class="p-sec-head" style="margin:12px 0 0;border-top:1px solid var(--line);padding-top:12px;align-items:center"><span class="ra-meta">1 to 8 of 46</span><span class="ra-chipset">'+P.btn('Previous')+P.btn('Next')+'</span></div></section>';
 const funnel=[['Sessions with an enquiry action',5,'11.6%'],['Confirmed',3,'7%'],['Qualified',2,'4.7%'],['Won',1,'2.3%']];
 const fmap={};funnel.forEach(f=>fmap[f[1]]=f[2]);
 const statusSel=first=>'<select aria-label="What happened to this enquiry" style="height:32px;border:1px solid var(--line);border-radius:8px;padding:0 8px;background:#fff">'+[first].concat(['Intent (not confirmed)','Confirmed enquiry','Qualified','Won','Lost'].filter(x=>x!==first)).map(o=>'<option>'+o+'</option>').join('')+'</select>';
 const conversions='<section class="k-card"><div class="p-sec-head"><h2>Conversions</h2>'+link('View AI sessions')+'</div>'+
  '<div style="padding-bottom:12px"><h3 class="ra-h">All enquiries, every source</h3><p style="color:var(--ink);font-size:16px;font-weight:600;margin-top:4px">14 <span class="ra-meta" style="font-weight:400">enquiry actions from 11 visitors</span></p><p class="ra-meta">6 whatsapp click · 4 form sent · 3 email click · 1 call click</p><p class="ra-meta">AI assistants 3 · Search engines 6 · Social media 2 · Direct or unknown 3</p>'+
  '<div style="margin-top:12px">'+C.donut([['AI assistants',3],['Search engines',6],['Social media',2],['Direct or unknown',3]],'14','actions')+'</div><p class="ra-meta" style="margin-top:8px">A click on WhatsApp, a call or an email, or a form sent, shows interest. It does not prove a message arrived or a sale was made.</p></div>'+
  '<div class="ra-sub-fold" style="padding-bottom:12px"><h3 class="ra-h" style="margin:8px 0 10px">From AI assistants only</h3>'+C.rank(funnel.map(f=>[f[0],f[1],f[2]+' of AI sessions']),{max:5,fmt:v=>v+' · '+fmap[v]})+'<p class="ra-meta" style="margin-top:10px">One count per tracked website session at each step. Rates are shares of AI sessions identified by a referrer or link tag.</p></div>'+
  '<div class="ra-sub-fold" style="padding-bottom:12px"><h3 class="ra-h" style="margin:8px 0 6px">Prezlo profile</h3><p class="ra-meta">Sessions with a contact click</p><p style="color:var(--ink);font-weight:600">6 <span class="ra-meta" style="font-weight:400">(12.5%)</span></p><p class="ra-meta" style="margin-top:4px">2 call · 3 email · 1 WhatsApp · 1 booking. A session can use more than one contact method.</p></div>'+
  '<details class="ra-sub-fold"><summary>Manage enquiries</summary>'+rows([
   ['<strong>WhatsApp click <span class="p-muted" style="font-weight:400">· 2 h ago</span></strong><p>ChatGPT · Observed · /services/brand-workshops</p>',statusSel('Intent (not confirmed)')],
   ['<strong>Form sent <span class="p-muted" style="font-weight:400">· 1 d ago</span></strong><p>Google · Observed · /contact</p>',statusSel('Confirmed enquiry')],
   ['<strong>Form sent <span class="p-muted" style="font-weight:400">· 6 d ago</span></strong><p>Perplexity · Observed (link tag) · /contact · Found you on Perplexity</p>','<input type="number" min="0" placeholder="Value" value="18000" aria-label="Value won" style="width:96px;height:32px;border:1px solid var(--line);border-radius:8px;padding:0 8px"> '+statusSel('Won')],
   ['<strong>Call click <span class="p-muted" style="font-weight:400">· 3 d ago</span></strong><p>Unknown or direct · Unknown · /contact</p>','<span class="ra-meta">Click recorded. Not tracked as an enquiry yet.</span>']])+'</details>'+
  '<details class="ra-sub-fold"><summary>All enquiry sources</summary>'+rows([['Google · Observed','6 actions · 2 confirmed · 0 won'],['ChatGPT · Observed','2 actions · 1 confirmed · 0 won'],['Perplexity · Observed (link tag)','1 actions · 1 confirmed · 1 won'],['Social media · Observed','2 actions · 0 confirmed · 0 won'],['Unknown or direct · Unknown','3 actions · 0 confirmed · 0 won']])+'</details>'+
  '<details class="ra-sub-fold"><summary>Enquiry report</summary><div style="padding-bottom:12px">'+K.chips(['Last week','Last 30 days'],-1)+'</div></details></section>';
 const stack=h=>'<div class="ra-stack">'+h+'</div>';
 const body=P.views('vis',[['Overview',stack(filters+tracking+explain+overview)],['Sessions',stack(filters+tracking+explain+sessions)],['Conversions',conversions]]);
 // Source and range sit under the view buttons in Prezlo, for every view.
 return '<div class="ra-stack">'+body.replace('</nav>','</nav>'+selects)+'</div>'};
})();
