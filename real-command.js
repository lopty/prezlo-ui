/* Command Centre, Workspace and Community pages, rebuilt from Prezlo's real screens.
   Sources: client/src/pages/dashboard.tsx (+ trust-journey, growth-playbook, growth-roadmap-card, journey-guidance, weekly-workspace,
   weekly-content-workbench, RecommendationScoreCard, publishing-channels, ai-connections-card, product-video), pages/agent.tsx
   (+ autopilot-panel, linkedin-connect-panel, reddit-studio, activity-calendar-panel), pages/addons.tsx, pages/pricing.tsx,
   pages/forum.tsx, pages/partners.tsx (PartnerSpecs). Wording is Prezlo's; only the look is new. Sample values for Northstar Studio. */
(function(){
/* ---------- small local helpers (scoped so they cannot clash with other files) ---------- */
const st=document.createElement('style');
st.textContent=`
.rc-stack{display:grid;gap:14px}.rc-row{display:flex;gap:14px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}
.rc-eyebrow{display:block;font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.rc-h{font-size:16px;font-weight:500;margin:0;letter-spacing:-.01em}.rc-h3{font-size:14.5px;font-weight:500;margin:0 0 4px}
.rc-p{margin:4px 0 0;font-size:13.5px;line-height:1.5;color:var(--muted)}.rc-ink{color:var(--ink)}
.rc-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.rc-list>li{display:flex;gap:14px;justify-content:space-between;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line);font-size:13.5px}
.rc-list>li>div{min-width:0}.rc-list strong{font-weight:500;display:block}.rc-list small{display:block;color:var(--muted);font-size:12.5px;margin-top:2px;line-height:1.45}
.rc-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.rc-note{margin:0;padding:11px 14px;border-radius:10px;background:#f5f6f3;font-size:13px;line-height:1.5;color:#4d554f}
.rc-note strong{font-weight:500;color:var(--ink)}
.rc-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}
.rc-mini{border:1px solid var(--line);border-radius:10px;padding:14px 16px;min-width:0;background:#fff}
.rc-num{font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.rc-path{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.rc-path button{width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:10px;padding:10px 12px;font:inherit;cursor:pointer}
.rc-path button[aria-pressed=true]{border-color:#191d1a}.rc-path strong{display:block;font-size:14px;font-weight:500}.rc-path em{font-style:normal;font-size:12px;color:var(--muted)}
.rc-switch{position:relative;width:36px;height:20px;border-radius:999px;border:0;background:#cfd5d0;cursor:pointer;flex:none;padding:0}
.rc-switch i{position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;transition:left .15s}
.rc-switch[aria-checked=true]{background:#193e32}.rc-switch[aria-checked=true] i{left:19px}
.rc-input{font:inherit;font-size:14px;border:1px solid #dfe3e0;border-radius:8px;padding:8px 11px;min-height:38px;background:#fff;color:var(--ink);max-width:100%}
.rc-big{font-size:30px;font-weight:500;letter-spacing:-.03em;color:var(--ink);line-height:1}.rc-big small{font-size:13px;color:var(--muted);font-weight:400;letter-spacing:0;margin-left:4px}
.rc-kind{display:block;font-size:11.5px;color:var(--muted);margin-bottom:2px}
.rc-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:start}
.rc-side{display:grid;grid-template-columns:210px minmax(0,1fr);gap:18px;align-items:start}
.rc-topics{display:grid;gap:2px}.rc-topics button{border:0;background:none;text-align:left;font:inherit;font-size:13.5px;color:var(--muted);padding:6px 8px;border-radius:6px;cursor:pointer}
.rc-topics button.on{background:#f1f3ef;color:var(--ink);font-weight:500}
.rc-q{display:grid;grid-template-columns:86px minmax(0,1fr);gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}
.rc-q:first-of-type{border-top:1px solid var(--line)}.rc-votes{display:grid;gap:6px;text-align:center;font-size:12px;color:var(--muted)}
.rc-votes strong{display:block;font-size:16px;font-weight:500;color:var(--ink)}
.rc-q h3{font-size:15px;font-weight:500;margin:0 0 4px}.rc-q p{margin:0 0 8px;font-size:13px;color:var(--muted);line-height:1.5}
.rc-meta{display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:12px;color:var(--muted)}
.rc-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.rc-plan{border:1px solid var(--line);border-radius:12px;padding:20px;background:#fff;display:flex;flex-direction:column;gap:12px;min-width:0}
.rc-plan.on{border-color:#191d1a}.rc-plan.dark{background:#191d1a;color:#fff;border-color:#191d1a}.rc-plan.dark .rc-p,.rc-plan.dark .rc-feat li{color:#c9cfca}
.rc-plan .k-btn{width:100%}.rc-plan.dark .k-btn{background:#fff;color:#191d1a}
.rc-feat{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:13px;color:#4d554f;flex:1}
.rc-feat li{padding-left:16px;position:relative;line-height:1.45}.rc-feat li:before{content:"";position:absolute;left:2px;top:7px;width:6px;height:6px;border-radius:50%;background:currentColor;opacity:.45}
.rc-plats{display:flex;gap:10px;flex-wrap:wrap;font-size:12px}
@media(max-width:900px){.rc-path{grid-template-columns:repeat(5,minmax(140px,1fr));overflow-x:auto}.rc-split,.rc-side,.rc-plans{grid-template-columns:1fr}}
@media(max-width:600px){.rc-q{grid-template-columns:60px minmax(0,1fr);gap:10px}}
/* ---- polish pass: one type scale (polish.css tokens), soft panels for secondary content, tidy rows ---- */
.p-shell .rc-h{font-size:17px;font-weight:600;letter-spacing:-.015em;color:var(--t-ink);line-height:1.3}
.p-shell .rc-h3{font-size:14.5px;font-weight:600;color:var(--t-ink);letter-spacing:-.005em;line-height:1.35}
.p-shell .rc-p{font-size:13px;color:var(--t-2);max-width:620px}
.p-shell .rc-eyebrow{font-size:11px;font-weight:600;letter-spacing:.07em;color:var(--t-3);margin-bottom:6px}
.p-shell .rc-meta{font-size:12.5px;color:var(--t-3)}
.p-shell .rc-list>li{padding:14px 0;border-color:var(--t-line);align-items:center}
.p-shell .rc-list strong{font-size:14px;font-weight:600;color:var(--t-ink)}
.p-shell .rc-list small{font-size:13px;color:var(--t-2)}
.p-shell .rc-list.plain strong{font-weight:400;font-size:13.5px;color:var(--t-2)}
.p-shell .rc-note{background:var(--t-soft);color:var(--t-2);border-radius:12px;padding:14px 16px}
.p-shell .rc-mini{border-color:var(--t-line);border-radius:12px;padding:16px 18px}
.rc-soft{background:var(--t-soft);border-radius:12px;padding:16px 18px;display:grid;gap:6px;align-content:start;min-width:0}
.rc-soft .rc-p{margin:0}
.rc-lbl{display:block;font-size:12.5px;color:var(--t-3);margin:0}
.rc-head{display:flex;gap:16px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}
.rc-head>div:first-child{min-width:0;flex:1 1 320px}
.rc-head h2{margin:0}
.rc-head .rc-p{margin:4px 0 0}
.rc-foot{display:flex;gap:12px 20px;justify-content:space-between;align-items:center;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--t-line);font-size:12.5px;color:var(--t-3)}
.rc-foot p{margin:0;max-width:620px}
.rc-bar{display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap}
.rc-bar .p-views{flex:1 1 auto;min-width:0}
.rc-bar label{display:flex;gap:8px;align-items:center;font-size:12.5px;color:var(--t-3)}
.rc-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.rc-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.rc-stats>div{background:var(--t-soft);border-radius:12px;padding:14px 16px;display:grid;gap:4px;align-content:start}
.rc-stats strong{font-size:14.5px;font-weight:600;color:var(--t-ink)}
.rc-sig{display:grid;grid-template-columns:minmax(0,1fr) 130px;gap:18px;align-items:center;padding:14px 0;border-top:1px solid var(--t-line)}
.rc-sig:first-child{border-top:0;padding-top:0}.rc-sig>span:last-child{text-align:right}
.rc-step-head{display:flex;gap:10px 16px;justify-content:space-between;align-items:baseline;flex-wrap:wrap}
.rc-level{display:flex;gap:8px;align-items:baseline;font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--t-3);margin:6px 0 0}
.rc-plat-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto auto;gap:16px;align-items:center;padding:14px 0;border-top:1px solid var(--t-line)}
.rc-plat-row:first-child{border-top:0;padding-top:4px}
.rc-plat-row .p-sub{display:block;margin-top:2px}
.rc-plat-row>div:nth-child(3){display:flex;justify-content:flex-end}
.rc-dest{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,.9fr) auto;gap:18px;align-items:center;padding:16px 0;border-top:1px solid var(--t-line)}
.rc-dest:first-of-type{border-top:0}
.rc-dest .rc-p{margin:2px 0 0}
.rc-set{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:16px 0;border-top:1px solid var(--t-line)}
.rc-set .rc-p{margin:2px 0 0}
.rc-addon{display:flex;flex-direction:column;gap:10px}
.rc-addon .rc-p{flex:1;margin:0}
.rc-addon-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.rc-price{white-space:nowrap;text-align:right}.rc-price strong{font-size:17px;font-weight:600;color:var(--t-ink)}
.rc-addon-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding-top:12px;border-top:1px solid var(--t-line)}
.rc-steps3{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0}
.rc-steps3 li{position:relative;padding:20px 14px 0 0;display:grid;gap:2px}
.rc-steps3 li:before{content:"";position:absolute;left:0;right:0;top:4px;height:2px;background:#cfd6d1}
.rc-steps3 li:after{content:"";position:absolute;left:0;top:0;width:8px;height:8px;border-radius:50%;background:#fff;border:2px solid #8fa398}
.rc-steps3 li:last-child:before{right:auto;width:0}
.rc-steps3 small{font-size:11px;color:var(--t-3);text-transform:uppercase;letter-spacing:.05em}
.rc-steps3 strong{font-size:14px;font-weight:600;color:var(--t-ink)}
.p-shell .rc-q h3{font-size:14.5px;font-weight:600;color:var(--t-ink)}.p-shell .rc-q p{color:var(--t-2)}
.p-shell .rc-plan{border-color:var(--t-line);border-radius:14px;padding:22px}
.p-shell .rc-plan.on{border-color:#193e32;box-shadow:0 0 0 1px #193e32}
.rc-plan-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.rc-plan-head h3{font-size:20px;font-weight:600;margin:0;letter-spacing:-.02em}
.rc-plan .rc-plats{padding-top:12px;border-top:1px solid var(--t-line)}
.rc-plan.dark .rc-plats{border-color:#3a403c}
.rc-credit{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(240px,1fr);gap:22px;align-items:start}
.rc-credit-buy{background:var(--t-soft);border-radius:12px;padding:18px;display:grid;gap:10px}
.rc-cc-bar{display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap;margin-bottom:16px}
.rc-cc-bar .p-views{flex:1 1 auto;min-width:0}
.rc-perk{display:flex;flex-direction:column;gap:8px}.rc-perk .rc-p{flex:1;margin:0}
@media(max-width:900px){.rc-plat-row{grid-template-columns:minmax(0,1fr) auto;gap:8px 14px}.rc-plat-row>div:nth-child(2){grid-column:1/-1;grid-row:2}.rc-dest{grid-template-columns:minmax(0,1fr) auto}.rc-dest>div:nth-child(2){grid-column:1/-1;grid-row:2}.rc-credit{grid-template-columns:1fr}}
@media(max-width:700px){.rc-kv{grid-template-columns:1fr}.rc-sig{grid-template-columns:minmax(0,1fr) auto;gap:10px}.rc-steps3{grid-template-columns:1fr;gap:14px}.rc-steps3 li{padding:0 0 0 20px}.rc-steps3 li:before{left:3px;top:12px;bottom:-14px;right:auto;width:2px;height:auto}.rc-steps3 li:last-child:before{display:none}.rc-cc-bar .p-views{flex-basis:100%}.rc-bar .p-views{flex-basis:100%}}
`;
document.head.insertBefore(st,document.querySelector('link[data-css="polish.css"]'));

const btn=P.btn;
const link=t=>'<button type="button" class="k-link" data-k-action="'+t+'">'+t+'</button>';
const sw=(label,on)=>'<button type="button" class="rc-switch" role="switch" aria-checked="'+(!!on)+'" data-k-action="'+label+'"><span class="sr-only">'+label+'</span><i></i></button>';
const fold=(title,body)=>'<details class="k-card p-fold"><summary><h2>'+title+'</h2></summary>'+body+'</details>';
const sec=(title,desc,body,right)=>P.section(title,desc,body,right||'');
const note=t=>'<p class="rc-note">'+t+'</p>';
const list=items=>'<ul class="rc-list">'+items.map(x=>'<li><div><strong>'+x[0]+'</strong>'+(x[1]?'<small>'+x[1]+'</small>':'')+'</div>'+(x[2]?'<div class="rc-actions">'+x[2]+'</div>':'')+'</li>').join('')+'</ul>';
const plat=(logo,label)=>P.plat('',logo).replace('<span>'+logo+'</span>','<span>'+(label||logo)+'</span>');
const page=h=>'<div class="k-page">'+h+'</div>';
// Section head: optional single eyebrow, h2 (17/600), one grey description, actions on the right.
const head=(title,desc,right,eyebrow)=>'<div class="rc-head"><div>'+(eyebrow?'<span class="rc-eyebrow">'+eyebrow+'</span>':'')+'<h2 class="rc-h">'+title+'</h2>'+(desc?'<p class="rc-p">'+desc+'</p>':'')+'</div>'+(right?'<div class="rc-actions">'+right+'</div>':'')+'</div>';
const soft=(label,body)=>'<div class="rc-soft">'+(label?'<span class="rc-lbl">'+label+'</span>':'')+body+'</div>';
// Put an action next to a P.views tab row instead of on a line of its own.
const viewsBar=(id,items,right,cls)=>{const v=P.views(id,items);const i=v.indexOf('</nav>')+6;return '<div class="'+(cls||'rc-bar')+'">'+v.slice(0,i)+right+'</div>'+v.slice(i)};

/* ================= Command Centre (dashboard.tsx) ================= */
const NAME='Northstar Studio',FOCUS='Brand strategy studio in Dubai',KEYWORD='brand strategy studio';
// curateRoadmap() for a business profile in professional services (shared/roadmap-context.ts, industry-trust-playbooks.ts)
const BOOK={buyerQuestion:'Does this person or organisation fit my needs?',usefulEvidence:['Specific service scope and intended audience','Relevant attributable work or experience','Current applicable credentials or affiliations','Checkable publications and customer evidence where relevant'],limits:['Use the evidence relevant to the question; reviews or awards are not universal requirements.','Owner-approved statements are not independent verification. Do not invent experience for a new profile.']};
const ROLE='Brand or organisation',EV=BOOK.usefulEvidence;
const TAILORED={
 understand:{title:'Clarify your professional services positioning',task:'Review the buyer search “'+KEYWORD+'” against your actual offer.',output:'A confirmed offer and audience, with the actual service jurisdiction kept separate from audience location.'},
 prove:{title:'Choose evidence relevant to your work',task:'Start with what you can support: '+EV.slice(0,2).join('; ')+'.',output:'Approved statements with sources and limits. Suggested evidence is not assumed to exist.'},
 improve:{title:'Improve the page closest to an enquiry',task:'Check whether that page answers: '+BOOK.buyerQuestion,output:'A reviewable correction using your approved facts, with unsupported claims flagged.'},
 publish:{title:'Publish one supported answer for your audience',task:'Use the relevant facts about '+FOCUS+'. Attribute experience and credentials to the correct person or organisation.',output:'An approved draft or supported publication with evidence references.'},
 learn:{title:'Check whether AI understands your actual offer',task:'Repeat your saved search “'+KEYWORD+'” and compare the answers and citations.',output:'Observed changes and one next improvement. Missing checks remain unknown.'}
};

/* --- Your journey: TrustJourneyPanel (trust-journey.tsx + shared/trust-journey.ts) --- */
function journeyView(){
 const stages=[
  ['understand','Understand','ready','Your intended positioning is saved.','Review positioning','Be understood for the right thing.'],
  ['prove','Prove','ready','6 current statement(s) approved for public use. Ownership and claim verification remain separate.','Open evidence library','Give your claims something to stand on.'],
  ['improve','Improve','needs_action','Review one important buying page for unclear positioning and unsupported claims.','Review your website','Fix one page that matters to a buyer.'],
  ['publish','Publish','ready','4 recent tracked publication(s) recorded as published. This is not proof of indexing or AI discovery.','Open publishing workspace','Put one useful, supported answer into the world.'],
  ['learn','Learn','ready','12 completed AI check(s) in the last 30 days. Compare the same questions over time.','Review AI answers','See what changed. Choose what comes next.']];
 const NEXT='improve';
 // The stage list is Prezlo's step switcher; it opens on "Your next step", so it reuses P.views' click handling with its own markup.
 const path='<ol class="rc-path" aria-label="Your trust journey" data-p-views="tj">'+stages.map((s,i)=>'<li><button type="button" aria-pressed="'+(s[0]===NEXT)+'" data-p-view="'+i+'"><span class="rc-num">'+String(i+1).padStart(2,'0')+'</span><strong>'+s[1]+'</strong><em>'+(s[2]==='ready'?'Saved milestone':s[0]===NEXT?'Your next step':'To do')+'</em></button></li>').join('')+'</ol>';
 const bodies=stages.map((s,i)=>{const t=TAILORED[s[0]];
  const extra=s[0]==='publish'?' '+link('Review external opportunities →'):'';
  return '<div class="p-view" data-p-view-body="tj-'+i+'"'+(s[0]===NEXT?'':' hidden')+'><div class="rc-split"><div class="rc-stack" style="gap:10px"><span class="rc-lbl">'+(s[0]===NEXT?'Your next step':'Step '+(i+1))+'</span><h3 class="rc-h3" style="font-size:16px">'+s[5]+'</h3><p class="rc-p" style="margin:0">'+s[3]+'</p><div class="rc-actions" style="margin-top:4px">'+btn(s[4]+' →',true)+extra+'</div></div>'+
  soft('Your focus · Professional services','<strong class="rc-h3">'+t.title+'</strong><p class="rc-p">'+t.task+'</p><p class="rc-p">'+t.output+'</p>')+'</div></div>'});
 const panel='<section class="k-card rc-stack" style="gap:20px">'+head('Give AI reasons to recommend you.',NAME+' · '+FOCUS,btn('Show the flow'),'YOUR JOURNEY')+path+bodies.join('')+
  '<div class="rc-foot"><p>Saved progress · 26/11/2026 · Tasks completed do not prove AI endorsement.</p></div></section>';
 return panel+fold('Detailed growth guide',growthPlaybook());
}

/* --- GrowthPlaybook (growth-playbook.tsx, shared/growth-playbook.ts, growth-roadmap.ts, lib/growth-roadmap-steps.ts) --- */
function growthPlaybook(){
 const PLAY=[['profile','Start here · Day 1','Start with profile details'],['position','Day 1','Analyze positioning & opportunities'],['gaps','Day 2','Review website SEO'],['proof','Days 2 to 3','Collect projects & achievements'],['structure','Days 3 to 4','Plan a change in findings & tests'],['content','Days 4 to 5','Create & review articles'],['external','Days 5 to 7','Review citation opportunities'],['measure','Every week','Review AI mentions']];
 const D={
  profile:{title:'Build your evidence hub',intro:'Build a clear profile for '+FOCUS+'.',tasks:['Confirm your role as '+ROLE.toLowerCase()+', your actual services and intended audience.','Confirm contact details and the website or accounts you control.','Add available supporting evidence: '+EV.slice(0,2).join('; ')+'.'],outcome:'A clear public profile for '+FOCUS+', with supported claims and correct attribution.'},
  position:{title:'Clarify your positioning',intro:TAILORED.understand.task,tasks:['Check opportunities against the services and jurisdictions you actually cover.','Confirm which customers need your professional services expertise.','Save three relevant buyer questions; suggested questions are starting points, not measured demand.'],outcome:'A clear offer, a specific customer, and three buyer questions to track.'},
  gaps:{title:'Find the missing answers',intro:'Find missing answers about '+FOCUS+'.',tasks:['Review the page closest to answering: '+BOOK.buyerQuestion,'Check saved AI answers, competitor citations and external profiles for conflicting or missing facts.','Choose one evidenced gap and record its current page or platform.'],outcome:'A short list of evidenced gaps, with a page or platform to improve for each one.'},
  proof:{title:'Choose your strongest proof',intro:'Choose relevant professional services evidence, without requiring every credential.',tasks:['Review what you have: '+EV.slice(0,2).join('; ')+'.','Save each exact statement, source, date, attribution and limits.','Check what is still missing: '+EV.slice(2).join('; ')+'. Missing evidence is not an automatic failure.'],outcome:'A specific fact and a source for each priority, with missing evidence clearly identified.'},
  structure:{title:'Plan the pages buyers need',intro:TAILORED.improve.task,tasks:['Choose an existing page or a genuinely missing service, FAQ or case-study page.','Brief the answer and supporting facts for '+FOCUS+'; do not invent a service or location.','Review one change before implementation; separate service jurisdiction from the location of your audience.'],outcome:'An approved page brief that connects a real buying question to an answer and relevant proof.'},
  content:{title:'Create content with credibility',intro:'Write a specific, supported answer about '+FOCUS+'.',tasks:['Draft from your approved brief and available evidence.',BOOK.limits[0],'Approve the exact content before publishing, then check the live page.'],outcome:'A live piece of content that answers a buying question with business-specific evidence.'},
  external:{title:'Extend your presence',intro:'Keep your professional services information consistent beyond your own website.',tasks:['Choose relevant industry publications, professional profiles or listings.','Use approved facts attributed to the correct entity; approval alone does not verify a claim.','Check the actual placement and record its live URL or pending status.'],outcome:'Relevant external pages that describe your business consistently and support its claims.'},
  measure:{title:'Review results. Choose the next gap.',intro:TAILORED.learn.task,tasks:['Compare actual answers and citations for the same buyer questions.','Record qualified enquiries and outcomes separately from visibility scores.','Choose the next evidenced gap, rather than assuming a change caused an AI recommendation.'],outcome:'A weekly note linking the change, live URL, observations, enquiries, and next action.'}};
 const A={
  profile:{why:'A clear identity and checkable claims give buyers a reliable place to verify you.',priority:'Fix missing or conflicting business details before publishing more content.',links:['Profile details','Website & social links','Verify your profile']},
  position:{why:'Being visible for the wrong service or audience brings the wrong enquiries.',priority:'Choose the service, customer and location you actually want to win.',links:['Content opportunities','Keywords & specialties','Questions & answers']},
  gaps:{why:'A buyer cannot choose you if the answer they need is missing, inaccessible or wrong.',priority:'Fix broken access and incorrect facts before minor score improvements.',links:['Website findings','Answers & cited sources','Findings & tests']},
  proof:{why:'The strongest proof depends on the claim: a licence, relevant experience, an award or a documented result can each be useful.',priority:'Support the claim most important to your buyer; you do not need every type of credential.',links:['Projects & achievements','Verification & evidence','Customer reviews']},
  structure:{why:'A useful service page connects a specific problem to your answer, proof and a way to contact you.',priority:'Improve the page closest to a buying decision before adding more broad articles.',links:['Review existing pages','Plan & test a change','Website workspace']},
  content:{why:'Specific answers with relevant evidence give readers something useful to evaluate and cite.',priority:'Publish one accurate, helpful answer before producing a batch of generic drafts.',links:['Draft an article','Review the draft','Website publishing']},
  external:{why:'Consistent information outside your website helps people cross-check your business.',priority:'Correct conflicting listings and choose relevant platforms before chasing more links.',links:['Citation opportunities','Connected platforms','Review placements']},
  measure:{why:'A score is a diagnostic. The useful result is the right buyers finding, considering and contacting you.',priority:'Track the same questions and real enquiries; change one priority at a time.',links:['Check AI answers','Profile visitors','Review your tests']}};
 const STAGES=[['Foundation','Day 1','Understand & position','A clear business with evidence to back it up.',['profile','position']],['Discovery','Days 2 to 3','Find gaps & gather proof','Know which buyer questions to answer, and with what proof.',['gaps','proof']],['Build & publish','Days 3 to 7','Build & publish','Useful pages and content, live where buyers can find them.',['structure','content','external']],['Measure & repeat','Every week','Measure & repeat','Learn what changes discovery and qualified enquiries.',['measure']]];
 const head='<div class="rc-head"><div><strong class="rc-h3">'+NAME+'’s roadmap · '+FOCUS+'</strong><p class="rc-p">Based on your saved profile and buyer searches. Suggestions do not imply that evidence exists.</p></div><span class="p-count">4 stages · 8 steps</span></div>';
 const prio='<div class="rc-stack" style="gap:10px"><span class="rc-lbl">Focus on what matters first</span><div class="rc-stats">'+[['Correct positioning','Be understood for the right offer and customer.'],['Accessible buying pages','Remove blockers on pages that help people choose.'],['Proof behind your claims','Make your strongest relevant evidence checkable.']].map(x=>'<div><strong>'+x[0]+' →</strong><p class="rc-p" style="margin:0">'+x[1]+'</p></div>').join('')+'</div></div>';
 const stageViews=STAGES.map((sg,si)=>{const steps=sg[4].map(id=>{const i=PLAY.findIndex(p=>p[0]===id);const p=PLAY[i],d=D[id],g=A[id];
   const body='<div class="rc-stack" style="margin-top:14px;gap:16px"><div><div class="rc-step-head"><h3 class="rc-h3" style="font-size:16px">'+d.title+'</h3><span class="rc-meta">Step '+(i+1)+' of 8 · '+p[1].replace('Start here · ','')+'</span></div><p class="rc-p" style="margin:4px 0 0">'+d.intro+'</p></div>'+
    '<div class="rc-kv">'+soft('Why it matters','<p class="rc-p">'+g.why+'</p>')+soft('Focus first:','<p class="rc-p">'+g.priority+'</p>')+'</div>'+
    list(d.tasks.map((t,ti)=>[(ti+1)+'. '+t,'',link('Open '+g.links[ti]+' →')])).replace('<ul class="rc-list">','<ul class="rc-list plain">')+
    '<div class="rc-foot" style="border-top:0;padding-top:0;align-items:flex-start"><div style="flex:1 1 300px;min-width:0"><span class="rc-lbl">What you’ll have</span><p class="rc-p" style="margin:2px 0 0">'+d.outcome+'</p></div>'+btn(p[2]+' →',true)+'</div>'+
    '<details class="p-notes"><summary>Read the full guidance</summary><p>'+d.tasks.join(' ')+'</p><p><strong>Done when:</strong> '+d.outcome+'</p></details></div>';
   return ['Step '+(i+1)+': '+d.title,body]});
  return [String(si+1)+'. '+sg[0],'<div class="rc-stack" style="margin-top:14px"><div class="rc-soft"><span class="rc-eyebrow" style="margin:0">STAGE '+(si+1)+' OF 4 · '+sg[1]+'</span><strong class="rc-h3">'+sg[0]+'</strong>'+(sg[2]!==sg[0]?'<p class="rc-p">'+sg[2]+'</p>':'')+'<p class="rc-p">'+sg[3]+' '+sg[4].length+' '+(sg[4].length===1?'step':'steps')+'.</p></div>'+P.views('gpst'+si,steps)+'<p class="rc-meta" style="margin:0">Follow the sequence, or open the step you need. This is a guide to your work.</p></div>']});
 const bands=[['0 to 30','Establishing','Build a clear profile, accurate business facts and verifiable evidence.'],['31 to 60','Emerging','Strengthen the weakest evidence and correct inconsistent information.'],['61 to 80','Retrieval Ready','A useful readiness milestone. Keep improving the gaps that affect your target buyers.'],['81 to 100','AI Recognizable','Stronger readiness signals. Maintain the evidence and check actual answers and enquiries.']];
 const score='<details class="p-notes"><summary><span><strong>What counts as a good score?</strong> Your available ERI: 58/100</span></summary><div class="rc-stack"><p><strong>ERI measures readiness, not a promise of recommendations.</strong> Aim first for 61+ while resolving important gaps. 81+ is a stronger readiness band; it does not mean the work is finished.</p>'+
  K.table(['Score','Band','What to do'],bands.map(b=>[b[0],b[1]+(b[1]==='Emerging'?' '+K.pill('Current','info'):''),b[2]]))+
  '<p><strong>Website SEO:</strong> a high score can still have live warnings. Fix critical access or trust issues first. A saved draft does not fix a live page, publish it and recheck.</p><p><strong>AI visibility:</strong> read the answers. A mention is different from a citation or recommendation. Compare the same buyer questions, models and dates; there is no universal “good” mention percentage.</p><p><strong>Business results:</strong> track relevant enquiries, bookings or sales alongside the changes. These show whether the work is helping your business.</p><p>'+link('Open your score breakdown →')+'</p></div></details>';
 const habit='<details class="p-notes"><summary><span><strong>Make it a weekly habit</strong> A 20-minute review</span></summary><p>Record the buyer question, change and live URL, before/after observations, qualified enquiries or sales, and next action. Compare the same questions under similar conditions, and allow time for sources and answers to change.</p><p>Review facts and publishing approvals in each workspace. Costs are shown before paid work begins. Visibility and growth are not guaranteed.</p></details>';
 return '<div class="rc-stack">'+head+prio+P.views('gpstage',stageViews)+score+habit+'</div>';
}

/* --- GrowthRoadmapCard (every view except Your journey) and JourneyGuidance (Score breakdown) --- */
const roadmapCard='<section class="k-card" style="padding:20px 26px">'+head('Your journey','Understand → Prove → Improve → Publish → Learn. See your next step and open the right workspace.','<span class="rc-meta">One connected flow · Your saved progress</span>'+btn('Continue journey →',true))+'</section>';
const pref=text=>'<div class="rc-bar"><p class="rc-p" style="margin:0">'+text+'</p><label>Start me on <select class="rc-input" aria-label="Preferred Command Centre home"><option>Score breakdown</option><option>Weekly plan</option></select></label></div>';

/* --- Weekly plan: WeeklyWorkspace > WeeklyContentWorkbench (Growth delivery) + Discoveries --- */
function workView(){
 const S={live:['Live','good'],scheduled:['Scheduled','info'],preparing:['Preparing','neutral'],needs_approval:['Needs approval','warn'],blocked:['Needs setup','warn'],planned:['Planned','neutral']};
 const row=r=>['<span class="rc-kind">'+r[0]+'</span><strong>'+r[1]+'</strong>',r[2],r[3]?r[3]:'<span class="p-muted">Not scheduled yet</span>',K.pill(S[r[4]][0],S[r[4]][1]),'<span style="white-space:nowrap">'+link(r[5]+' →')+'</span>'];
 const week=[
  ['Article','How to brief a rebrand: what a brand strategy studio needs from you','Your Prezlo profile','Published','live','Open publication'],
  ['Website article','Brand workshop formats for growing teams in Dubai','Your website','Tue, Nov 24, 9:00 AM GST','live','Open publication'],
  ['Social post','Three questions to ask before you rename your company',plat('LinkedIn'),'Mon, Nov 23, 10:00 AM GST','live','Open publication'],
  ['Social post','What a brand audit covers, and what it does not',plat('LinkedIn'),'After you approve','needs_approval','Approve this post'],
  ['Article','Rebrand or refresh? How service businesses decide',plat('dev.to'),'Fri, Nov 27, 9:00 AM GST','scheduled','View details'],
  ['Website article','Naming a brand for the UAE and GCC markets','Your website','Sat, Nov 28, 9:00 AM GST','scheduled','View details'],
  ['Article','Brand strategy studio or design agency: what is the difference',plat('Medium'),'','preparing','View details'],
  ['Publication','Brand workshop checklist for leadership teams',plat('Hashnode'),'','blocked','Connect this destination']];
 const backlog=[
  ['Article','What a positioning statement should include','Choose a destination','','planned','Prepare draft'],
  ['Website article','How long does a rebrand take for a service business?','Your website','','planned','Prepare draft'],
  ['Social post','Signs your brand name no longer fits your offer',plat('LinkedIn'),'','planned','Prepare draft'],
  ['Article','Running a brand workshop with a remote team','Choose a destination','','planned','Prepare draft'],
  ['Website article','Naming checks before you register a trade name in Dubai','Your website','','planned','Prepare draft']];
 const cols=['Content','Where it goes','Publishing time','Status',''];
 const tools='<div class="rc-row" style="margin:12px 0">'+K.chips(['All content','Needs you','Scheduled','Live'])+'<input class="rc-input" aria-label="Find planned content" placeholder="Find content or a platform"></div>';
 const workbench='<section class="k-card rc-stack" style="gap:18px">'+head(NAME+'’s weekly plan','Follow what Prezlo is preparing and publishing. Review anything that needs you.',btn('Brand settings')+btn('Connections'),'GROWTH DELIVERY')+
  '<div class="rc-soft" style="gap:8px">'+C.meter('Items live this week',3,8,'2 scheduled · 1 preparing · 2 need you')+'<span class="rc-meta">Week of Nov 23. Undated ideas and older unfinished work stay in Backlog.</span></div>'+
  '<div>'+P.views('cwscope',[['This week (8)',tools+K.table(cols,week.map(row))],['Backlog (5)',tools+K.table(cols,backlog.map(row))]])+'</div>'+
  '<div class="rc-foot"><p>10 publishing placements across your connected publishing platforms · 2 posts per official profile each week. Availability and approvals apply.</p><div class="rc-actions" style="gap:16px">'+link('Issues to fix')+link('Content preferences')+link('Publishing controls')+'</div></div>'+
  '<details class="p-notes"><summary>What is affecting this week’s delivery</summary><p>Hashnode could not be loaded. Its work is not counted as complete.</p></details></section>';
 const issues=fold('Issues to fix','<div class="rc-stack">'+note('<strong>Since last week:</strong> 2 fixed, 1 new, 2 still open. No longer detected: Missing meta description on /services; Duplicate title on /about.')+
  '<p class="rc-meta" style="margin:0">These stay here until they are fixed. They are not part of this week\'s plan, but plan items point back to them.</p>'+
  '<h3 class="rc-level">High <span>2</span></h3>'+list([['Service page /rebrands is missing a meta description','Website · Search results show a generic snippet for the page closest to a rebrand enquiry.',btn('Review →')],['Hashnode connection needs attention','Connections · The saved token was rejected, so planned articles cannot publish there.<br>Fix: Reconnect Hashnode · You',btn('Fix →')]])+
  '<h3 class="rc-level">Medium <span>1</span></h3>'+list([['Another studio is cited for “brand workshop Dubai”','Competitors and AI answers · Two saved answers name a different studio for workshops.',btn('Review →')]])+'</div>');
 const disc=fold('Recent discoveries and supporting evidence','<div class="rc-stack"><div class="rc-head"><div><strong class="rc-h3">Discoveries <span class="p-count" style="margin-left:4px">2</span></strong><p class="rc-meta" style="margin:2px 0 0">1 new this week · 6 confirmed · last scan 1d ago</p></div>'+btn('Scan now')+'</div>'+
  K.table(['Discovery','Type','Review'],[['Northstar Studio listed in a Dubai branding agency roundup','Article','<span class="p-go">→</span>'],['Founder interview on naming for UAE startups','Podcast','<span class="p-go">→</span>']])+'</div>');
 const support='<div class="rc-bar">'+link('Review scan findings')+'<div class="rc-actions">'+btn('Ask Prezlo for planning help ↗')+btn('Growth Agent schedule')+'</div></div>';
 return roadmapCard+workbench+issues+disc+support;
}

/* --- Score breakdown: RecommendationScoreCard + Profile completeness (VisibilityScoreReport) --- */
function scoreView(){
 const L=[ // label, score, max, raw, rawMax, status, short, description, details, actions
  ['Identity Confidence',26,39,30,45,'Developing','A clear, verifiable identity','How clearly your profile establishes who you are.',['Website domain verified (DNS TXT record) (+5)','LinkedIn verified (+3)','Full name present (+3)','Headline present (+3)','Location present (+3)','Profile photo present (+3)','Headline is set and consistent','Name appears in 9/11 articles (good)'],['Verify a social account (LinkedIn, GitHub)','Add your Wikidata QID']],
  ['Authority Confidence',10,31,11,35,'Needs attention','Evidence of your expertise','The evidence supporting your expertise, including observed AI mentions.',['3/12 tracked queries surface you across AI platforms (25%)','2 unique independent platform(s): Clutch, LinkedIn'],['Publish a new expert article','Get cited on a high-DR site (Clutch, Wired, etc.)','Add a case study']],
  ['Cross-Source Agreement',6,9,7,10,'Developing','Consistency across sources','How consistently your identity is represented across connected sources.',['LinkedIn present (+1)','Google Business present (+1)','4 observed backlink(s) classified independent, avg authority proxy 38 (+5)'],['Add another social platform']],
  ['Citation Quality',2,4,3,5,'Developing','The strength of your citations','The quality of the sources referencing your profile.',['Content updated in the last 30 days (+3)'],['Get a new backlink to your profile']],
  ['Semantic Clarity',14,17,16,20,'Strong','A focused, understandable profile','How clearly your profile communicates your services and specialisation.',['Niches configured (+2)','Services with selections (+2)','Structured data deployed on your website'],['Update your professional keywords']]];
 const tone={Complete:'good',Strong:'good',Developing:'neutral','Needs attention':'warn'};
 const total=58;
 const hero='<section class="k-card rc-stack" style="gap:20px">'+head('Recommendation readiness','Five signals. One clear picture of where you stand.',btn('How it works'),'YOUR VISIBILITY FOUNDATION')+
  '<div class="rc-split" style="grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:28px"><div class="rc-stack">'+C.gauge(total,'out of 100')+'<div class="rc-actions">'+K.pill('Emerging','neutral')+link('Explore your score ↗')+'</div>'+
  '<div class="rc-stats" style="grid-template-columns:1fr 1fr"><div><span class="rc-lbl">Strongest foundation</span><strong>Semantic Clarity</strong><span class="rc-meta">14 of 17 points</span></div><div><span class="rc-lbl">Room to grow</span><strong>Authority Confidence</strong><span class="rc-meta">21 points remaining</span></div></div></div>'+
  '<div class="rc-stack" style="gap:10px"><h3 class="rc-h3">Understand your strongest signals.</h3><p class="rc-p" style="margin:0">A snapshot of the signals supporting your AI presence. Select a signal below to see its evidence and what you can improve.</p><p class="rc-p" style="margin:0">First milestone: 61 to 80 (Retrieval Ready). At 81 to 100, signals are stronger. Keep checking the actual answers, evidence and enquiries.</p>'+
  note('<strong>Building confidence</strong><br>2 verified signals · Some independent verification backs this score, adding more (website DNS, LinkedIn, GitHub, Wikidata) will strengthen it.')+'</div></div></section>';
 const signals=sec('What makes up your score','Select any signal to explore it.','<div>'+L.map((l,i)=>'<div class="rc-sig">'+C.meter(String(i+1).padStart(2,'0')+' '+l[0],l[1],l[2],l[6])+'<span>'+K.pill(l[5],tone[l[5]])+'</span></div>').join('')+'</div>'+
  '<div class="rc-foot" style="margin-top:6px"><p>Readiness is not a guarantee of an AI recommendation.</p>'+link('Turn insights into a plan →')+'</div>','<span class="p-count">Points earned / available</span>');
 const detail=fold('Signal details',P.views('eri',L.map(l=>[l[0],'<div class="rc-stack" style="margin-top:14px;gap:16px"><p class="rc-p" style="margin:0">'+l[7]+'</p><div class="rc-soft" style="grid-template-columns:auto minmax(0,1fr);gap:8px 24px;align-items:center"><span class="rc-big">'+l[1]+'<small>of '+l[2]+' points</small></span><div><strong class="rc-h3">'+(l[2]-l[1]?(l[2]-l[1])+' points of room to grow':'All available points earned')+'</strong><p class="rc-meta" style="margin:2px 0 0">This signal accounts for '+l[2]+' of the 100 available points.</p></div><div style="grid-column:1/-1">'+
  C.meter('Earned: '+l[1]+' · Remaining: '+(l[2]-l[1]),l[1],l[2])+'</div></div>'+
  '<div class="rc-kv" style="gap:24px"><div><h3 class="rc-h3">What supports this result</h3>'+list(l[8].map((d,i)=>[(i+1)+'. '+d])).replace('<ul class="rc-list">','<ul class="rc-list plain" style="margin-top:8px">')+'</div>'+
  '<div><h3 class="rc-h3">Ways to strengthen this signal</h3>'+list(l[9].map(a=>[a,'',link('Open →')])).replace('<ul class="rc-list">','<ul class="rc-list plain" style="margin-top:8px">')+'<p class="rc-meta" style="margin:8px 0 0">These are suggested improvements, not guaranteed point gains.</p></div></div>'+
  '<details class="p-notes"><summary>See the calculation</summary><p>'+l[3]+' raw points ÷ '+l[4]+' available × '+l[2]+' display weight = <strong>'+l[1]+' points</strong>, rounded.</p></details></div>'])));
 const explained=fold('Your score, explained','<div class="rc-stack" style="gap:16px"><p class="rc-p" style="margin:0">How the five signals contribute to your recommendation readiness.</p>'+
  '<div class="rc-split" style="gap:28px;align-items:center"><div class="rc-stack" style="gap:10px">'+C.donut(L.map(l=>[l[0],l[1]]).concat([['Not yet earned',100-total]]),String(total),'of 100')+'<p class="rc-meta" style="margin:0">'+L.map(l=>l[1]).join(' + ')+' = <strong class="rc-ink">'+total+'</strong></p></div>'+
  '<div class="rc-stack" style="gap:8px"><p class="rc-p" style="margin:0">Each signal is scaled to its share of 100 points and rounded. The five contributions add up to your displayed score.</p><p class="rc-meta" style="margin:0">The underlying engine stores 67/115 raw points. Rounding each signal can differ slightly from normalising the raw total.</p></div></div>'+
  '<h3 class="rc-h3" style="margin-top:4px">Understanding your numbers</h3><div class="rc-stats" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))"><div><strong>Recommendation score (ERI)</strong><p class="rc-p" style="margin:0">estimates how well your evidence supports AI recommendations. It is not a guarantee of ranking.</p></div><div><strong>Profile completeness</strong><p class="rc-p" style="margin:0">measures the information you have provided. A complete profile does not automatically mean AI tools recommend you.</p></div><div><strong>Mentions</strong><p class="rc-p" style="margin:0">are recorded appearances in AI answers. <strong class="rc-ink" style="font-size:13px">Citations</strong> are references to a source. Use the signal details to see the evidence and suggested actions.</p></div></div>'+
  '<div>'+btn('Turn findings into a weekly plan')+'</div>'+note('This measures readiness, not recommendation probability. Authority Confidence includes observed AI mentions; the other signals describe your profile’s foundations.')+'</div>');
 // computeProfileScores() worked out for the sample profile
 const dims=[['Identity',100,'Photo, bio, headline and location'],['Connected profiles',60,'Social and professional accounts'],['Contact & availability',65,'Email, phone, booking link and website'],['AI readability',100,'Keywords, services and profile detail'],['Positioning',84,'Industry, specialties and achievements']];
 const completeness=fold('Profile completeness','<div class="rc-stack" style="gap:16px"><p class="rc-p" style="margin:0">See which details are complete and where to improve.</p><div class="rc-soft" style="grid-template-columns:auto minmax(0,1fr);gap:4px 28px;align-items:end"><span class="rc-lbl">'+NAME+'</span><span></span><span class="rc-big">82<small>/ 100</small></span><div><strong class="rc-h3">2 of 5 areas complete</strong><p class="rc-meta" style="margin:2px 0 0">Based on your profile information</p></div></div>'+
  '<div><div class="rc-row rc-meta" style="padding-bottom:10px;border-bottom:1px solid var(--t-line)"><span>Profile area</span><span>Completeness</span></div>'+dims.map(d=>'<div style="padding:12px 0;border-bottom:1px solid var(--t-line)">'+C.meter(d[0],d[1],100,d[2])+'</div>').join('')+'</div>'+
  '<p class="rc-p" style="margin:0">Next to improve: <strong class="rc-ink">connected profiles</strong>. This measures profile detail, not AI recommendations.</p></div>');
 return roadmapCard+pref('Explore your score and the evidence behind it. Choose a signal to see what can improve.')+hero+signals+detail+explained+completeness;
}

/* --- Profile setup: GettingStartedGuide (essentialSetup is complete for the sample profile) --- */
function setupView(){
 const steps=[['Introduce yourself','Add your name and a short description of what you do.'],['Choose what you want to be found for','Select the services or topics that matter most to your customers.'],['Connect your website or public profile','Give Prezlo a public page to learn about your work.']];
 return roadmapCard+'<section class="k-card rc-stack" style="gap:18px">'+head('Your essentials are ready','3 of 3 essentials complete',btn('Choose my first actions →',true))+C.meter('Essential setup',3,3)+
  '<div class="rc-foot"><div><strong class="rc-h3">Then turn your findings into action</strong><p class="rc-p" style="margin:2px 0 0">Review your visibility, choose three priorities, and work through them with Prezlo.</p></div><div class="rc-actions" style="gap:16px">'+link('Review visibility →')+link('Open weekly plan →')+'</div></div></section>'+
  fold('Completed essentials (3)',K.checklist(steps.map(s=>[s[0],true,s[1]+' · Completed'])))+
  fold('More ways to strengthen your profile · optional','<div class="rc-actions">'+['Photo & contact','Locations','Projects','Testimonials'].map(x=>link(x+' →')).join('')+'</div>');
}

/* --- Publishing platforms: PublishingChannels (no group) --- */
function publishingView(){
 const official=[['Google','Google Business Profile','connected','Northstar Studio, Dubai','Last published · 21/11/2026'],['Facebook','Facebook Page','off','Short posts'],['Threads','Threads','off','Short posts'],['Reddit','Reddit','off','Short posts'],['X','X (Twitter)','connected','@northstarstudio','Last published · 24/11/2026']];
 const art=[['dev.to','dev.to','connected','northstar','Last published · 19/11/2026'],['Hashnode','Hashnode','attention','Northstar notes','Last attempt failed · 25/11/2026'],['Telegraph','Telegraph','off','Articles'],['Ghost','Ghost','off','Articles'],['HackMD','HackMD','off','Articles'],['GitHub','GitHub Gist','off','Articles'],['GitLab','GitLab Snippets','off','Articles'],['Medium','Medium','connected','@northstarstudio','Last published · 17/11/2026'],['Bluesky','Bluesky','off','Short posts'],['Mastodon','Mastodon','off','Short posts'],['WordPress','WordPress','off','Articles'],['Tumblr','Tumblr','off','Articles'],['Blogger','Blogger','off','Articles'],['Notion','Notion','off','Articles']];
 const state={connected:K.pill('Connected','good'),attention:K.pill('Needs attention','warn'),off:K.pill('Not connected','neutral')};
 const grid=rows=>'<div class="rc-cards">'+rows.map(r=>'<div class="rc-mini rc-stack"><div class="rc-row"><div>'+plat(r[0],r[1])+'<small class="p-sub">'+r[3]+'</small></div>'+(r[2]!=='off'?sw('Publishing to '+r[1],true):'')+'</div><div>'+state[r[2]]+'</div>'+(r[4]?'<p class="p-muted small" style="margin:0">'+r[4]+'</p>':'')+'<div>'+btn(r[2]==='off'?'Connect':'Manage')+'</div></div>').join('')+'</div>';
 return roadmapCard+sec('Publishing','Share adapted articles on your own publishing accounts, with a link back to the original.',
  '<div class="rc-stack"><p class="p-muted small" style="margin:0">Automatic publishing is on with Growth. Follow your weekly schedule, or choose Post it now.</p><h3 class="rc-h3">Your own accounts</h3>'+grid(official)+'<h3 class="rc-h3">Article and backlink platforms</h3>'+grid(art)+
  '<p class="p-muted small" style="margin:0">Saved connections stay in their tool cards when publishing is switched off. Each profile controls which accounts it uses.</p></div>','<span class="p-count">2 / 5 accounts · 3 / 10 platforms</span>')+
  fold('Manage dev.to','<div class="rc-stack"><p class="p-muted small" style="margin:0">Publishes to: <strong class="rc-ink">northstar</strong></p><div class="rc-actions">'+link('Change destination')+link('Edit details')+link('Reconnect')+link('Remove')+'</div><label class="p-muted small">Share an article <select class="rc-input"><option>Brand workshop formats for growing teams in Dubai</option></select></label><div>'+btn('Post it now')+'</div>'+
  '<details class="p-notes"><summary>Publishing activity · 3</summary>'+list([['How to brief a rebrand: what a brand strategy studio needs from you','19/11/2026, 09:02 · Published',link('View publication')],['Naming checklist for new service businesses','12/11/2026, 09:01 · Published',link('View publication')],['What a positioning statement should include','05/11/2026, 09:00 · Published',link('View publication')]])+'</details></div>');
}

/* --- AI connections: AiConnectionsCard --- */
function connectionsView(){
 const url='https://prezlo.io/mcp/account';
 const steps=a=>'<ol class="rc-list" style="padding-left:0">'+a.map((s,i)=>'<li><div><strong>'+(i+1)+'.</strong></div><div style="flex:1">'+s+'</div></li>').join('')+'</ol>';
 const guides=[['Claude','<div class="rc-stack" style="margin-top:12px"><p class="rc-eyebrow" style="margin:0">Server URL</p><p class="rc-note"><code>'+url+'</code> '+link('Copy')+'</p>'+steps(['In Claude, open Customize, then Connectors. Click +, then Add custom connector.','Name it Prezlo, paste the server URL above, and continue to step 2 of 2.','Under Authentication, choose Sign in now. For the OAuth client, keep Use Claude\'s published identity. If Claude reports it couldn\'t register, choose Register automatically instead.','Click Add. A Prezlo sign-in page opens. Sign in with your Prezlo account and click Allow.','In a chat, click + at the bottom left, choose Add connectors, and switch Prezlo on.'])+'<p class="p-muted small" style="margin:0">On Claude Team or Enterprise, an organization Owner adds the connector under Organization settings, then Connectors. Each member then clicks Connect and signs in with their own Prezlo account.</p></div>'],
  ['ChatGPT','<div class="rc-stack" style="margin-top:12px"><p class="rc-eyebrow" style="margin:0">Server URL</p><p class="rc-note"><code>'+url+'</code> '+link('Copy')+'</p>'+steps(['In ChatGPT on the web, open Plugins and choose Add custom MCP server. Some interfaces expose custom connections through Apps, Connectors or Developer mode.','Name it Prezlo, paste the server URL above, and set authentication to OAuth.','Click Create, then Connect. A Prezlo sign-in page opens. Sign in with your Prezlo account and click Allow.','Enable Prezlo in the conversation\'s tool or plugin menu, then ask it to list your profiles.'])+'<p class="p-muted small" style="margin:0">Availability and setup labels depend on the ChatGPT interface and workspace permissions. See the public documentation for the current connection guide.</p></div>'],
  ['Gemini','<div class="rc-stack" style="margin-top:12px">'+steps(['Open ~/.gemini/settings.json (or .gemini/settings.json inside a project).','Add the block below. If mcpServers already exists, add only the prezlo entry.','Restart Gemini CLI, then run /mcp auth prezlo. A Prezlo sign-in page opens in your browser. Sign in and click Allow.'])+K.code('{\n  "mcpServers": {\n    "prezlo": { "httpUrl": "'+url+'" }\n  }\n}')+'<p class="p-muted small" style="margin:0">This works in Gemini CLI. As far as we can tell, the Gemini web app does not let you add a custom MCP server yet.</p></div>']];
 const tryIt='<div class="rc-mini"><strong class="rc-h3">Try it once connected</strong>'+['List my Prezlo profiles and tell me what is weakest on each one.','Look at my profile, my competitors and my AI mention history, then tell me the three edits that would help AI assistants recommend me most.','Add these projects to my profile, and save any article you write as a draft first.'].map(p=>'<p class="rc-p">“'+p+'”</p>').join('')+'</div>';
 return roadmapCard+sec('Connect your AI assistant','Connect your assistant to analyze profiles, prepare website changes, review diffs and publish approved work through your saved connections.',
  '<div class="rc-stack"><div class="rc-cards">'+[['Claude','Add Prezlo as a custom connector.'],['ChatGPT','Add Prezlo as a custom MCP connection.'],['Gemini','Add Prezlo to Gemini CLI.']].map(a=>'<div class="rc-mini rc-row"><div>'+plat(a[0])+'<small class="p-sub">'+a[1]+'</small></div>'+btn('Connect')+'</div>').join('')+'</div>'+
  '<h3 class="rc-h3">Connected now</h3>'+list([['Claude','Connected 12 days ago, last used 2 h ago',btn('Disconnect')]])+
  '<p class="rc-eyebrow" style="margin:0">Recent activity</p>'+list([['Claude','Listed your profiles (2 h ago)'],['Claude','Read the AI mention history for Northstar Studio (2 h ago)'],['Claude','Saved an article as a draft (3 days ago)']])+
  '<p class="p-muted small" style="margin:0">You choose permissions when connecting. Actions may use your credits at the quoted price. Publishing requires your approval of the content and destination; repository changes open a pull request. Your assistant cannot change billing or access other accounts. Older connections need updated consent for actions and publishing.</p></div>',link('Read the full guide'))+
  fold('Connect your assistant to your Prezlo account','<p class="rc-p" style="margin:0 0 10px">Takes about two minutes. You sign in with your Prezlo login.</p>'+P.views('mcpguide',guides)+'<div style="margin-top:14px">'+tryIt+'</div><p style="margin:12px 0 0">'+link('Full step-by-step guide')+'</p>');
}

/* --- Resources: ResourcesVideos + HowItWorksTimeline + referral card --- */
function resourcesView(){
 const V=[['Prezlo from setup to results','The whole product in one pass: set up your profile, see what AI says about you, fix what holds you back and watch your visibility grow.',1803],['Set up your profile','Paste your website and Prezlo builds your profile, shows your starting score and picks the searches to win.',125],['Your Command Centre','One clear next step every week, your score breakdown and the resources to learn more.',142],['Build your public profile','The facts AI reads about you: details, keywords, writing rules, links and verification.',124],['See what AI says about you','Track how often AI assistants name you, which questions bring you up and how that changes over time.',82],['Understand your ERI score','Read your readiness score, what each of the five signals means, and how to strengthen them.',146],['Run a visibility audit','Five checks show how AI engines and readers see you, with the exact fix for each finding.',67],['AI playbook: findings and actions','Turn what Prezlo finds into one clear action at a time, and see the sources shaping what AI says.',92],['Compare competitors','See who AI recommends instead of you, and how you compare on the same questions.',60],['Find content ideas','Topics and keywords your buyers already ask about, taken from your own data.',68],['AI SEO: fix your website','The whole flow step by step: connect, scan, choose what to fix, review each change and approve it. Nothing changes without you.',220],['Questions buyers ask AI','Choose the requests buyers make of AI and turn them into FAQ answers and recommendation lines.',58],['Write and publish','Articles drafted from your verified facts and your rules, published only when you approve.',58],['Build citations and your publishing plan','Your weekly publishing plan, entity nodes and the signal pages AI can cite as proof.',78],['Find backlink opportunities','See who links to your competitors, log links you earn and use 98 free backlink sites.',115],['Outreach and social','Backlink outreach drafts, LinkedIn auto-share and careful auto-comments, and Reddit.',96],['Link exchanges','Find businesses to swap mentions with, send requests and track pending and active exchanges.',71],['Automations and Autopilot','Choose what runs on its own: autopilot publishing, outreach, LinkedIn, SEO fixes and the weekly calendar.',114],['Work with Devy','Ask in plain words, watch each step as it happens and add to the request while it works.',41],['Resources and help','Guides and short videos for every feature, and how AI visibility works over time.',28]];
 const len=s=>{const m=Math.floor(s/60),r=Math.round(s%60);return m+':'+String(r).padStart(2,'0')};
 const videos=sec('Watch Prezlo in action','Recorded from the real product with sample data. Start with the full walkthrough, or pick one feature.',
  '<div class="rc-stack"><div class="rc-mini rc-row"><div><strong class="rc-h3">'+V[0][0]+'</strong><p class="rc-p">'+V[0][1]+'</p></div><div class="rc-actions"><span class="p-muted small">'+len(V[0][2])+'</span>'+btn('Play',true)+'</div></div>'+
  '<p class="rc-eyebrow" style="margin:6px 0 0">One feature at a time</p>'+K.table(['Video','What it shows','Length',''],V.slice(1).map(v=>[v[0],'<span class="p-muted">'+v[1]+'</span>',len(v[2]),btn('Play')]))+'</div>');
 const phases=[['Days 1-7','Schema injection live','Structured JSON-LD deployed. Entity anchors planted across authority domains. Your professional identity is now machine-readable and crawlable.'],['Weeks 2-4','Citation velocity builds','Cross-domain backlinks accumulate. Search crawlers index co-citations and your entity begins disambiguating inside AI knowledge graphs.'],['Week 6+','AI association forms','LLMs training on indexed web data begin recognising your name as the authoritative entity for your niche. Responses start surfacing you.']];
 const how=sec('How AI Visibility Actually Works','Why results take time, and what\'s happening in the background',
  '<div class="rc-stack"><div class="rc-cards">'+phases.map((p,i)=>'<div class="rc-mini"><span class="rc-num">0'+(i+1)+' · '+p[0]+'</span><strong class="rc-h3" style="display:block;margin-top:6px">'+p[1]+'</strong><p class="rc-p">'+p[2]+'</p></div>').join('')+'</div>'+
  note('<strong>Your edge starts now, not later</strong><br>Even before AI mentions you directly, Prezlo lifts the rank of your existing LinkedIn, press articles, and social profiles, so people finding you today already see a stronger presence.')+'</div>',btn('Dismiss'));
 const ref=sec('Refer a friend, earn 50 credits','Share your link. When a friend signs up and creates their first profile, you both get 50 credits.',
  '<div class="rc-stack"><p class="p-muted small" style="margin:0"><strong class="rc-ink">2</strong> signed up · <strong class="rc-ink">+100</strong> credits earned</p><div class="rc-row"><input class="rc-input" style="flex:1;min-width:0" readonly aria-label="Referral link" value="https://prezlo.io/auth?mode=register&amp;ref=NSTAR8K2">'+btn('Copy link')+'</div></div>');
 return roadmapCard+videos+how+ref;
}

P_PAGES['/app']={group:'Workspace',title:'Command Centre',html:()=>
 '<div class="rc-row"><span></span>'+btn('Explain my next steps')+'</div>'+
 P.views('cc',[['Your journey',page(journeyView())],['Weekly plan',page(workView())],['Score breakdown',page(scoreView())],['Profile setup',page(setupView())],['Publishing platforms',page(publishingView())],['AI connections',page(connectionsView())],['Resources',page(resourcesView())]])
};

/* ================= Automations (pages/agent.tsx, Prezlo's /agent page in dashboard mode) ================= */
P_PAGES['/app/automations']={group:'Workspace',title:'Automations',html:()=>{
 const ok=P.result('Found').replace('>Found<','>OK<');
 const head='<div class="rc-row"><p class="rc-p" style="margin:0">Choose what runs automatically. Review planned work and follow its progress.</p><label class="p-muted small">Profile <select class="rc-input" aria-label="Profile"><option>'+NAME+'</option></select></label></div>';
 const health=sec('Agent Health','',K.table(['Check','Status','Detail'],[
  ['Website connected',ok,'https://northstar.studio'],
  ['LinkedIn connected',ok,'Connected'],
  ['Weekly plan',ok,'Plan is scheduled; execution follows each task\'s due day.'],
  ['Plan progress',ok,'5 produced, 1 drafts, 0 running, 4 queued, 0 overdue, 0 need attention.'],
  ['Plan approval',ok,'Automatic approval is on. New plans do not wait for an approval prompt.'],
  ['Agent check-in',ok,'Last check: 2026-11-26T07:45:12.000Z.']]));
 const dest=[['Your website','Connected','Publishing on','Once daily around 09:00 · Asia/Dubai · from 2026-11-03',[2,2,'1 scheduled · 0 awaiting confirmation · 0 failed · 0 blocked · 0 cancelled']],['LinkedIn profile','Connected','Publishing on','Once daily around 10:00 · Asia/Dubai · from 2026-11-03',[1,2,'1 scheduled · 0 awaiting confirmation · 0 failed · 0 blocked · 0 cancelled']],['LinkedIn company page','Not connected','Publishing off'],['Your Prezlo profile','Connected','Publishing on','Once daily around 09:00 · Asia/Dubai · from 2026-11-03',[1,1,'0 scheduled · 0 awaiting confirmation · 0 failed · 0 blocked · 0 cancelled']]];
 const autopilot=sec('Autopilot is on','Prezlo plans each week and publishes to the destinations below. Pause it any time.',
  '<div class="rc-stack"><p class="small" style="margin:0;color:#2f7a4c">Ready for articles: 6 approved business facts. Website and profile articles use only these.</p>'+
  dest.map(d=>'<div class="rc-mini rc-stack"><div class="rc-row"><div><strong class="rc-h3">'+d[0]+'</strong><p class="p-muted small" style="margin:0">'+d[1]+' · '+d[2]+'</p>'+(d[3]?'<p class="p-muted small" style="margin:0">'+d[3]+'</p>':'')+'</div>'+sw(d[0],d[2]==='Publishing on')+'</div>'+(d[4]?C.meter('Published this week',d[4][0],d[4][1],'week of 2026-11-23, Asia/Dubai · '+d[4][2]):'')+'</div>').join('')+
  '<div class="rc-row"><div style="flex:1;min-width:0"><strong class="rc-h3">Link to related businesses in the Prezlo network</strong><p class="rc-p">When Prezlo writes for you, one natural term can link to a relevant page from another member, never a competitor. Most links still go to your own site and sources. Your pages can be linked the same way.</p><p class="p-muted small" style="margin:4px 0 0">3 given · 2 received</p></div>'+sw('Link to related businesses in the Prezlo network',true)+'</div></div>',btn('Pause'));
 const master='<section class="k-card rc-row"><div><strong class="rc-h3">Autonomous mode for '+NAME+'</strong><p class="rc-p">Manage all jobs below together. Each job keeps its connection and approval requirements.</p></div>'+btn('Turn off all')+'</section>';
 const approve='<section class="k-card rc-stack"><div class="rc-row"><div style="flex:1;min-width:0"><strong class="rc-h3">Auto-approve weekly plans</strong><p class="rc-p">On: weekly plans draft automatically, with no plan review step first.</p></div>'+sw('Auto-approve weekly plans',true)+'</div><details class="p-notes"><summary>How this works</summary><p>On: each week\'s content and topic plan drafts automatically, no plan review step first. Whether anything publishes is decided by Autopilot above. Outreach has its own separate on/off switch below. LinkedIn posts come to you for approval by email unless Autopilot is switched on above.</p></details></section>';
 const linkedin='<section class="k-card rc-stack"><h2 class="rc-h">'+plat('LinkedIn')+'</h2>'+
  '<div class="rc-row"><div><strong class="rc-h3">Personal Profile</strong><p class="rc-p">Connected as Amira M.</p></div>'+btn('Disconnect')+'</div>'+
  '<div class="rc-row"><div style="flex:1;min-width:0"><strong class="rc-h3">Auto-share new posts</strong><p class="rc-p">When you publish a new article here, it goes to your LinkedIn feed automatically, no click needed.</p></div>'+sw('Auto-share new posts',true)+'</div>'+
  '<div class="rc-row"><div style="flex:1;min-width:0"><strong class="rc-h3">Company Page</strong><p class="rc-p">Use your own approved LinkedIn app for company-Page publishing.</p><p class="p-muted small" style="margin:4px 0 0">Sign-in and personal LinkedIn publishing use Prezlo\'s original app. Company Pages use your app.</p></div><div class="rc-actions">'+btn('Page app settings')+btn('Connect company Page')+'</div></div>'+
  '<details class="p-notes"><summary>How to set up your Page app</summary><p>Create an app in LinkedIn Developers for your business.</p><p>Request Community Management API access. LinkedIn must approve the Page permissions; creating an app alone does not enable publishing.</p><p>Add the callback below under Auth. Request rw_organization_admin and w_organization_social.</p><p>Save your Client ID and Client Secret here, then connect LinkedIn and choose a Page you administer.</p></details>'+
  '<div class="rc-row"><div><strong class="rc-h3">Auto-comment on relevant posts</strong><p class="rc-p">Auto-comment is off. Limits apply.</p></div>'+btn('Turn on')+'</div>'+
  '<div class="rc-stack"><strong class="rc-h3">Draft comments for LinkedIn posts</strong><div class="rc-row"><input class="rc-input" style="flex:1;min-width:0" placeholder="Paste a LinkedIn post link" aria-label="Paste a LinkedIn post link">'+btn('Draft a comment')+'</div></div></section>';
 const reddit=sec('Reddit','Write helpful posts and replies, find where AI cites Reddit',P.views('reddit',[
  ['Post on my profile','<div class="rc-stack" style="margin-top:12px">'+K.table(['Format',''],[['Practical checklist','Helps a reader decide something today'],['Troubleshooting note','Symptom, causes, how to tell them apart'],['Small case study','Needs one of your client-confirmed projects'],['Comparison with trade-offs','Fair, including when an alternative is better'],['Answer to a real customer question','Paste the question and the real answer facts below'],['Product or support update','Paste the real change and its limits below']].map(f=>[f[0],'<span class="p-muted">'+f[1]+'</span>']))+K.form([['What is it about?','','text'],['Facts, steps or results you can stand behind. Prezlo will not add any it cannot find in your profile or here.','','textarea']])+'<div>'+btn('Write a draft')+'</div></div>'],
  ['Ask a community for feedback','<div class="rc-stack" style="margin-top:12px">'+K.form([['Community','r/branding','text'],['What is it about?','','text']])+'<div>'+btn('Write a draft')+'</div></div>'],
  ['Reply to a post or comment','<div class="rc-stack" style="margin-top:12px">'+K.form([['The post or comment you are replying to (paste its text)','','textarea'],['What should the reply help with?','','text']])+'<div>'+btn('Write a draft')+'</div></div>'],
  ['Where AI cites Reddit for me','<div class="rc-stack" style="margin-top:12px"><strong class="rc-h3">Communities AI engines cite for your queries</strong>'+K.table(['Community','Threads cited',''],[['r/branding','3',link('Open')],['r/dubai','2',link('Open')],['r/startups','1',link('Open')]])+'</div>']]));
 const website=sec('SEO-fix autopilot','Pushes safe title/meta fixes to your site the moment Prezlo finds them.','<div class="rc-row"><div>'+K.pill('Running','good')+'</div>'+sw('SEO-fix autopilot',true)+'</div>');
 const automations='<div class="k-page" style="margin-top:12px">'+health+autopilot+master+approve+'<h2 class="rc-h">Content & Publishing</h2>'+linkedin+reddit+'<h2 class="rc-h">Website</h2>'+website+'</div>';
 const cal=C.calendar('November 2026',6,30,{3:[['Website article','done']],5:[['LinkedIn','done']],10:[['Profile post','done']],12:[['LinkedIn','done']],17:[['Website article','done']],19:[['LinkedIn','done']],23:[['LinkedIn','done']],24:[['Website article','done']],25:[['Profile post','done']],26:[['LinkedIn','review']],27:[['Profile post','planned']],28:[['Website article','planned']],30:[['LinkedIn','planned']]},26)
  .replace('<i class="done"></i>Published','<i class="done"></i>Done').replace('<i class="review"></i>Needs review','<i class="review"></i>Needs your approval');
 const calendar='<div class="k-page" style="margin-top:12px"><section class="k-card rc-stack"><div class="rc-row"><span></span><div class="rc-actions">'+btn('Previous month')+btn('Today')+btn('Next month')+'</div></div>'+cal+'</section>'+
  sec('Thursday 26 November','',list([['LinkedIn · Needs your approval','What a brand audit covers, and what it does not<br>Answers a saved buyer question about brand audits, using two approved facts about the audit scope.',btn('Approve')]]))+'</div>';
 return head+P.views('auto',[['Automations',automations],['Calendar',calendar]]);
}};

/* ================= Add-ons (pages/addons.tsx, shared/service-addons.ts) ================= */
P_PAGES['/app/addons']={group:'Workspace',title:'Add-ons',html:()=>{
 const A=[['Backlink publishing','We do the submissions and follow-up for you, using relevant free directories and citation sources.','10 submissions','One-time pack','$49','one time','Delivery target','10 days'],
  ['Customer reviews','One complete campaign to help real customers leave honest feedback, with replies handled too.','100 customer requests','One-time pack','$129','one time','Delivery target','14 days'],
  ['Content, handled','Four useful, evidence-backed pieces, researched, reviewed and prepared for your website.','4 articles','One-time pack','$299','one time','Delivery target','14 days'],
  ['Your growth manager','One person to turn your reports into priorities and keep your profile moving each month.','Your monthly support','Ongoing help','$250','/ month','Starts within','7 days'],
  ['Brand setup','Hand over your business information. We organize it into a clear, evidence-backed Prezlo profile.','One complete setup','One-time pack','$349','one time','Delivery target','7 days'],
  ['Website implementation','Have a developer put your agreed trust and technical SEO changes into your website.','One complete setup','One-time pack','$249','one time','Delivery target','10 days'],
  ['Brand credibility','Organize your public proof and prepare consistent profiles on relevant industry platforms.','One complete setup','One-time pack','$649','one time','Delivery target','21 days'],
  ['Media outreach','A focused outreach campaign to put your story in front of relevant editors and podcast hosts.','10 media pitches','One-time pack','$749','one time','Delivery target','21 days'],
  ['Wavelink review stand','Give customers a simple way to open your review page with an NFC tap at your counter.','One complete setup','One-time pack','On request','Delivery not included','Price & availability','Confirmed after request']];
 const card=a=>'<article class="rc-mini rc-stack"><div class="rc-row p-muted small"><span>'+a[2]+'</span><span>'+a[3]+'</span></div><div class="rc-row"><h2 class="rc-h">'+a[0]+'</h2><span><strong class="rc-ink">'+a[4]+'</strong> <span class="p-muted small">'+a[5]+'</span></span></div><p class="rc-p" style="margin:0">'+a[1]+'</p><div class="rc-row"><span class="p-muted small">'+a[6]+' <strong class="rc-ink">'+a[7]+'</strong></span>'+btn('See what’s included →')+'</div></article>';
 const intro='<section class="k-card rc-row"><div><span class="rc-eyebrow">THE PREZLO SERVICE SHOP</span><h2 class="rc-h">Let our team handle it.</h2><p class="rc-p">You have the tools. Pick a pack when you want a person to do the work.</p></div><div><span class="p-muted small">Made for your brand</span><p class="rc-ink" style="margin:2px 0 0">Real people.<br>Clear deliverables.</p></div></section>';
 const shop='<div class="rc-stack" style="margin-top:12px">'+K.chips(['All add-ons','Visibility & reputation','Content & website','Setup & ongoing help'])+
  '<p class="p-muted small" style="margin:0">Your included tools stay included · Clear scope for your profile · No plan credits used</p>'+
  '<div class="rc-cards">'+A.slice(0,4).map(card).join('')+'</div>'+
  '<details class="k-card p-fold"><summary><h2>Explore all 9 add-ons</h2></summary><p class="rc-p" style="margin:0 0 12px">Website implementation, setup, credibility and media outreach.</p><div class="rc-cards">'+A.slice(4).map(card).join('')+'</div></details>'+
  sec('One pack. One clear handover.','',K.table(['Step','What happens'],[['1','Choose & pay'],['2','Send your brief'],['3','Review our work']]))+'</div>';
 const mine='<div class="rc-stack" style="margin-top:12px"><section class="k-card rc-stack"><h2 class="rc-h">Your services will appear here.</h2><p class="rc-p" style="margin:0">Choose a service to get hands-on help from our team.</p><div>'+btn('Explore services')+'</div></section></div>';
 return intro+'<div class="rc-row"><span></span><label class="p-muted small">For profile <select class="rc-input" aria-label="Service profile"><option>'+NAME+'</option></select></label></div>'+P.views('addons',[['Explore add-ons',shop],['My services',mine]]);
}};

/* ================= Plans & billing (pages/pricing.tsx as seen signed in, shared/plan-cards.ts, TIERS) ================= */
P_PAGES['/app/billing']={group:'Workspace',title:'Plans & billing',html:()=>{
 const FEAT={1:['Audit your website and social profiles, with a step-by-step fix list (AI Playbook)','Fix your website: SEO audits and ready-to-apply fixes','Generate high quality authority articles, drafted for you to approve and publish','Build quality trust signals with a verified public profile AI can read','Monitor your competitors and see who AI recommends instead','Create backlink plans: find where to be listed and what to send','Ask any AI engine your own questions; pay only for answers that complete','1 profile (+$20/mo per extra), 1,000 monthly credits (300 in the trial)'],
  2:['Everything in Pro, plus Prezlo does the work for you, automatically','Always-on agent: diagnoses issues and works through the fixes for you every week','SEO fix autopilot: website issues diagnosed and fixed for you (WordPress, Shopify, Wix)','Up to 4 articles a week, written and published to every platform you connect','Up to 3 LinkedIn posts a week, drafted and posted from your account','Twice-weekly keyword scans: 12 keywords, 3 locations, run automatically','Competitor movement alerts and a weekly "what Prezlo did for you" report','2,000 monthly credits (500 in the trial), priority support, +$60/mo per extra profile']};
 const DESC={1:'Everything you need to find what is holding you back and fix it yourself. Prezlo audits and drafts; you approve and publish.',2:'Everything in Pro, done for you. Prezlo works on its own: it finds the issues, fixes them, publishes and tells you what it did.'};
 const cyc={monthly:['Monthly',1,0],quarterly:['Quarterly',3,.05],yearly:['Yearly',12,.10]};
 const money=v=>{const r=Math.round(v*100)/100;return Number.isInteger(r)?String(r):r.toFixed(2)};
 const integ='<div class="rc-stack"><div class="rc-plats" aria-label="Included AI and search integrations">'+['ChatGPT','Google','Perplexity','Microsoft Copilot','Bing','Gemini','Claude'].map(n=>plat(n)).join('')+'</div><p class="p-muted small" style="margin:0;text-align:center">No extra add-ons</p></div>';
 const cards=c=>{const lab=cyc[c][0],m=cyc[c][1],d=cyc[c][2];return '<div class="rc-plans" style="margin-top:14px">'+[[1,'Pro',89,'Pro'],[2,'Growth',149,'Most popular']].map(x=>{const t=x[0],price=x[2];const mo=price*(1-d),tot=mo*m,sav=price*m-tot;const cur=t===2;
  return '<article class="rc-plan'+(cur?' on':'')+'"><div class="rc-row"><h3 class="rc-h" style="font-size:22px">'+x[1]+'</h3><span class="rc-actions">'+(cur?K.pill('Active plan','good'):'')+'<span class="p-muted small">'+x[3]+'</span></span></div><div class="rc-big">$'+money(mo)+'<small>/mo</small></div><p class="rc-p" style="margin:0">'+(c!=='monthly'?'Billed $'+money(tot)+' '+lab.toLowerCase()+(sav>0?', save $'+money(sav):''):DESC[t])+'</p><ul class="rc-feat">'+FEAT[t].map(f=>'<li>'+f+'</li>').join('')+'</ul>'+integ+(cur?'<button type="button" class="k-btn" disabled>Active Plan</button>':btn('Downgrade →'))+'</article>'}).join('')+
  '<article class="rc-plan dark"><div class="rc-row"><h3 class="rc-h" style="font-size:22px">Enterprise</h3><span class="small" style="color:#c9cfca">Service</span></div><p class="rc-p" style="margin:0">Not software you use, our team does your GEO for you. Hire us like an agency, get the result, not a login.</p><div class="rc-big" style="color:#fff">Custom</div><p class="rc-p" style="margin:0">Human-delivered, not self-serve</p><ul class="rc-feat">'+['Full AI Visibility Audit','Entity & Identity Optimization','Website & Schema Implementation','Citation & Source Strategy','Implementation by our team, not you','30 Days Post-Implementation Support'].map(f=>'<li>'+f+'</li>').join('')+'</ul>'+btn('Contact sales →')+'</article></div>'};
 const credits='<details class="k-card p-fold"><summary><h2>AI Run Credits</h2></summary><div class="rc-stack">'+C.meter('Balance',1640,2000,'Buy more credits')+
  '<p class="rc-eyebrow" style="margin:0">1. Choose Credits Preset</p>'+K.chips(['200','500','1000','Custom'])+
  '<p class="rc-eyebrow" style="margin:0">2. Apply Coupon (optional)</p><div class="rc-actions"><input class="rc-input" placeholder="Coupon code" aria-label="Coupon code"><span class="p-muted small">Codes are case-insensitive.</span></div>'+
  '<div class="rc-row"><p class="rc-eyebrow" style="margin:0">2. Fine-Tune Volume</p><strong class="rc-ink">200 cr.</strong></div><input type="range" min="5" max="1000" step="5" value="200" aria-label="Credits" style="width:100%"><div class="rc-row p-muted small"><span>5</span><span>1,000</span></div>'+
  '<div class="rc-mini rc-row"><div style="flex:1;min-width:0"><p class="rc-eyebrow" style="margin:0">Price</p><span class="rc-big">$10<small>once</small></span><p class="p-muted small" style="margin:6px 0 0">$0.05 per credit · min 5 cr. Credits pay for API prompt runs (1 to 4 credits per completed answer on each selected engine) and analyzing one competitor (5). Everything else is free.</p></div>'+btn('Add Credits →',true)+'</div></div></details>';
 const sub='<section class="k-card rc-row"><div><strong class="rc-h3">Your subscription</strong><p class="rc-p">Renews on December 26, 2026.</p></div><div class="rc-actions">'+btn('Payment method & invoices')+btn('Cancel subscription')+'</div></section>';
 return '<p class="rc-p" style="margin:0">Manage your plan, credits, and billing details.</p>'+credits+sub+
  '<div class="rc-row"><span></span>'+link('Have a discount code?')+'</div>'+
  P.views('cycle',[['Monthly',cards('monthly')],['Quarterly · 5% off',cards('quarterly')],['Yearly · 10% off',cards('yearly')]]);
}};

/* ================= Forum (pages/forum.tsx) ================= */
P_PAGES['/app/forum']={group:'Community',title:'Forum',html:()=>{
 const IND=['Digital Marketing','HR & Talent','PR & Communications','UX & Product Design','Finance','Law','Technology','Healthcare','Real Estate','Education','Consulting','Engineering','Sales','Accounting','Architecture','Media','Logistics','Hospitality','Other'];
 const Q=[['How do service businesses in Dubai usually price a rebrand?','We are a 12-person consultancy planning a rebrand next quarter. Is it more common to pay a fixed project fee or to split strategy and design into separate phases?','Consulting','Dubai, UAE','Northstar Studio',7,3,'2 days ago'],
  ['What should a founder prepare before a naming workshop?','We have a shortlist of directions but no criteria yet. What inputs make a naming session productive?','PR & Communications','Abu Dhabi, UAE','Layla H.',4,2,'4 days ago'],
  ['Do trade name rules in the UAE affect which English names we can register?','Our preferred name includes a word that might be restricted. How early should we check this?','Law','Dubai, UAE','Omar K.',5,1,'6 days ago'],
  ['How do you measure whether a brand refresh worked?','Beyond survey scores, which signals do teams track in the first six months after a refresh?','Digital Marketing','','Priya S.',3,0,'7 days ago'],
  ['When should a startup hire a brand strategist instead of a designer?','We have a logo but our message changes every time someone pitches. Who should we bring in first?','Consulting','Riyadh, KSA','Faisal A.',9,4,'14 days ago'],
  ['What makes a case study credible to procurement teams?','Our B2B buyers ask for proof. Which details do procurement reviewers actually look for?','Sales','','Northstar Studio',2,1,'21 days ago']];
 const side='<aside class="k-card rc-stack" style="padding:14px"><input class="rc-input" placeholder="Search questions…" aria-label="Search questions"><p class="rc-eyebrow" style="margin:0">Topics</p><div class="rc-topics"><button type="button" class="on" data-k-chip>All topics</button>'+IND.map(i=>'<button type="button" data-k-chip>'+i+'</button>').join('')+'</div></aside>';
 const items='<section class="k-card"><div class="rc-row" style="margin-bottom:10px"><span></span><span class="p-muted small">6 questions</span></div>'+Q.map(q=>'<article class="rc-q"><div class="rc-votes"><div><strong>'+q[5]+'</strong>votes</div><div><strong>'+q[6]+'</strong>'+(q[6]===1?'answer':'answers')+'</div></div><div><h3>'+q[0]+'</h3><p>'+q[1]+'</p><div class="rc-meta">'+K.pill(q[2],'neutral')+(q[3]?'<span>'+q[3]+'</span>':'')+'<span style="margin-left:auto">'+q[4]+'</span><span>'+q[7]+'</span></div></div></article>').join('')+'</section>';
 const ask=fold('Ask a question','<div class="rc-stack"><p class="rc-p" style="margin:0">Share what you need help with. No links, just plain expertise. Your question will be publicly indexed.</p>'+
  K.form([['Post as',NAME+', '+FOCUS,'select'],['Question title *','','text'],['Details *','','textarea'],['Industry','Select industry','select'],['Location','','text']])+
  '<p class="p-muted small" style="margin:0">Posting as your profile creates an indexed citation linked to your expert page. Minimum 10 characters.</p><div class="rc-actions">'+btn('Cancel')+btn('Post question',true)+'</div></div>');
 return '<div class="rc-row"><div><h2 class="rc-h">Expert Forum</h2><p class="rc-p">Questions answered by verified professionals, cited by AI</p></div>'+btn('Ask a question',true)+'</div>'+
  '<div class="rc-side">'+side+'<div class="rc-stack">'+items+ask+'</div></div>';
}};

/* ================= Partner Specs (pages/partners.tsx PartnerSpecs, shared/partners.ts) ================= */
P_PAGES['/app/partner-specs']={group:'Community',title:'Partner Specs',html:()=>{
 const T=[['Slide','Messaging automation','Automate Instagram and WhatsApp conversations and follow-ups.','messaging'],['PRNEWS.IO','Media placement','Find and book sponsored articles in online publications.','press'],['Prsoname','PR & media outreach','Get PR advisory and media outreach support for your next story.','press'],['Vyzr.ai','Voice & customer support','Handle customer calls, WhatsApp, and chat with AI.','voice']];
 const grid=rows=>'<div class="rc-stack" style="margin-top:12px"><p class="p-muted small" style="margin:0">'+rows.length+' '+(rows.length===1?'tool':'tools')+'</p><div class="rc-cards">'+rows.map(t=>'<article class="rc-mini rc-stack"><span class="rc-eyebrow">'+t[1]+'</span><h2 class="rc-h">'+t[0]+'</h2><p class="rc-p" style="margin:0">'+t[2]+'</p><div class="rc-row"><span class="p-muted small">Partner benefit to be announced</span>'+link('View details →')+'</div></article>').join('')+'</div></div>';
 const banner='<section class="k-card rc-row"><div><strong class="rc-h3">A little more, through Prezlo.</strong><p class="rc-p">Tool benefits are on their way. Explore the tools while offers are being finalized.</p></div>'+K.pill('Coming soon','neutral')+'</section>';
 const detail=fold('Partner benefit','<div class="rc-stack"><h3 class="rc-h3">Explore this partner benefit.</h3><p class="rc-p" style="margin:0">We’re working with this partner on benefits for Prezlo members. You’ll be able to review the offer and request access here once the details are confirmed.</p>'+K.kv([['Availability','Coming soon'],['Eligibility','To be announced']])+'<div>'+btn('Back to partners')+'</div></div>');
 return '<div class="rc-row"><div><span class="rc-eyebrow">Your partner network</span><p class="rc-p" style="margin:0">Add PR, messaging, and customer support tools to your Prezlo workflow.</p></div>'+link('Meet our partners ↗')+'</div>'+banner+
  '<div class="rc-row"><span></span><input class="rc-input" placeholder="Search tools" aria-label="Search tools"></div>'+
  P.views('perks',[['All perks',grid(T)],['PR & media',grid(T.filter(t=>t[3]==='press'))],['Messaging',grid(T.filter(t=>t[3]==='messaging'))],['Voice & support',grid(T.filter(t=>t[3]==='voice'))]])+detail;
}};

pRegisterPages();
})();
