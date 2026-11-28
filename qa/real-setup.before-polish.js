/* Setup features, rebuilt from Prezlo's real tabs (client/src/pages/profile-detail.tsx and the components each tab renders).
   Headings, field labels, helper text, buttons and notes are Prezlo's own wording; only the look is new.
   Sample values are for the demo business profile "Northstar Studio". Load after prezlo-real.js and charts.js. */
(function(){
/* ---------- small local helpers ---------- */
const css=`
.rs-hint{margin:6px 0 0;font-size:12.5px;color:var(--muted);line-height:1.45}
.rs-stack{display:grid;gap:14px}
.rs-label{display:block;font-size:12.5px;color:var(--muted);margin-bottom:6px}
.rs-input{width:100%;font:inherit;font-size:14px;color:var(--ink);border:1px solid #dfe3e0;border-radius:8px;padding:9px 11px;min-height:40px;background:#fff;box-sizing:border-box}
textarea.rs-input{min-height:84px;resize:vertical}
.rs-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.rs-actions{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.rs-end{display:flex;justify-content:flex-end}
.rs-split{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.rs-chips{display:flex;flex-wrap:wrap;gap:6px}
.rs-chip{display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--ink)}
.rs-chip.soft{background:var(--cloud)}
.rs-chip.hidden{color:var(--muted);text-decoration:line-through}
.rs-chip b{font-size:10px;font-weight:600;letter-spacing:.04em;color:var(--forest)}
.rs-chip button{border:0;background:none;padding:0;font:inherit;color:var(--muted);cursor:pointer}
.rs-switch{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);border:0;background:none;padding:0;cursor:pointer}
.rs-switch i{position:relative;width:28px;height:16px;border-radius:999px;background:#c9d1cb}
.rs-switch i:after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff}
.rs-switch[aria-checked=true] i{background:#193e32}.rs-switch[aria-checked=true] i:after{left:14px}
.rs-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.rs-seg button{font:inherit;font-size:13px;padding:7px 8px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--muted);cursor:pointer}
.rs-seg button[aria-pressed=true]{background:#191d1a;border-color:#191d1a;color:#fff}
.rs-box{border:1px solid var(--line);border-radius:10px;padding:14px;display:grid;gap:12px}
.rs-dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px 22px;margin:0}
.rs-dl dt{font-size:12px;color:var(--muted);margin-bottom:3px}.rs-dl dd{margin:0;font-size:14px;overflow-wrap:anywhere}.rs-dl small{font-size:12px;color:var(--muted)}
.rs-dl .wide{grid-column:1/-1}
.rs-open{display:flex;justify-content:space-between;align-items:center;gap:14px;text-decoration:none;color:inherit}
.rs-open small{display:block;color:var(--muted);font-size:13px;margin-top:2px}.rs-open>span:last-child{color:var(--forest);font-size:13px;white-space:nowrap}
.rs-sec summary{display:flex;align-items:center;gap:14px}
.rs-sec summary .rs-sec-t{flex:1;min-width:0}.rs-sec summary .rs-sec-t strong{display:block;font-weight:500;font-size:15px}
.rs-sec summary .rs-sec-t small{display:block;color:var(--muted);font-size:13px;margin-top:2px}
.rs-item{border-top:1px solid var(--line);padding:16px 0;display:grid;gap:10px}.rs-item:first-child{border-top:0;padding-top:4px}
.rs-item-h{display:flex;justify-content:space-between;align-items:center;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.rs-item-h .k-link{text-transform:none;letter-spacing:0}
.rs-add{width:100%;justify-content:center;border-style:dashed}
.rs-preview{border:1px solid var(--line);border-radius:10px;padding:16px;background:var(--cloud)}
.rs-preview h4{margin:0 0 6px;font-size:15px;font-weight:500}.rs-preview p{margin:0;font-size:13.5px;line-height:1.5}
.rs-loc{display:grid;gap:8px}
.rs-loc-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;border:1px solid var(--line);border-radius:10px;padding:10px 14px;background:#fff}
.rs-loc-row.on{border-color:#193e32}
.rs-loc-row .n{width:22px;height:22px;border-radius:50%;background:var(--cloud);display:grid;place-items:center;font-size:12px;flex:none}
.rs-loc-row .nm{flex:1;min-width:120px;font-size:14px}
.rs-slot{border:1px dashed #c9d1cb;border-radius:10px;padding:10px 14px;font:inherit;font-size:13.5px;color:var(--muted);background:none;text-align:left;cursor:pointer}
.rs-map{width:100%;height:auto;display:block;border-radius:10px;background:#eef1ee}
.rs-map text{font-size:13px;fill:#3d4440}.rs-map .pin{fill:#193e32}.rs-map .pin.sel{fill:#eb6834}
.rs-map .area{fill:#193e32;opacity:.08;stroke:#193e32;stroke-opacity:.35}
.rs-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.rs-grm-head{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-start}
.rs-grm-head p{margin:0;font-weight:500}.rs-grm-head small{display:block;font-weight:400;color:var(--muted);font-size:12.5px;margin-top:4px}
.rs-prio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.rs-prio a{border:1px solid var(--line);border-radius:10px;padding:12px 14px;text-decoration:none;color:inherit;background:#fff}
.rs-prio a strong{display:block;font-weight:500;font-size:14px}.rs-prio a small{display:block;color:var(--muted);font-size:12.5px;margin-top:3px}
.rs-stages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.rs-stage{text-align:left;font:inherit;border:1px solid var(--line);border-radius:12px;background:#fff;padding:14px;cursor:pointer;display:grid;gap:4px;align-content:start;color:var(--ink)}
.rs-stage[aria-pressed=true]{border-color:#193e32;box-shadow:inset 0 0 0 1px #193e32}
.rs-stage .m{font-size:12px;color:var(--muted)}.rs-stage strong{font-weight:500;font-size:15px}.rs-stage .d{font-size:13px;color:var(--muted)}.rs-stage small{font-size:12px;color:var(--forest);margin-top:4px}
.rs-ws{display:grid;grid-template-columns:260px minmax(0,1fr);gap:16px;align-items:start}
.rs-ws[hidden]{display:none}
.rs-side{display:grid;gap:12px}
.rs-eyebrow{font-size:11px;letter-spacing:.08em;color:var(--muted)}
.rs-side h3{margin:2px 0 0;font-size:17px;font-weight:500}.rs-side p{margin:0;font-size:13px;color:var(--muted);line-height:1.45}
.rs-steps{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.rs-steps button{width:100%;text-align:left;font:inherit;border:1px solid var(--line);border-radius:10px;background:#fff;padding:10px 12px;cursor:pointer;color:var(--ink);display:flex;gap:10px;align-items:flex-start}
.rs-steps button[aria-current=step]{border-color:#193e32}
.rs-steps .nd{width:22px;height:22px;border-radius:50%;background:var(--cloud);display:grid;place-items:center;font-size:12px;flex:none}
.rs-steps small{display:block;font-size:11px;letter-spacing:.06em;color:var(--muted)}.rs-steps strong{display:block;font-weight:500;font-size:13.5px}
.rs-detail{display:grid;gap:12px}
.rs-detail h3{margin:0;font-size:20px;font-weight:500;letter-spacing:-.01em}
.rs-detail p{margin:0;font-size:14px;line-height:1.55}
.rs-tasks{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.rs-tasks li{display:flex;gap:12px;border-top:1px solid var(--line);padding-top:10px}
.rs-tasks li>span{width:22px;height:22px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;font-size:12px;flex:none}
.rs-tasks p{margin:0 0 4px}
.rs-result{border:1px solid var(--line);border-radius:10px;padding:12px 14px;background:var(--cloud)}
.rs-nav{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding-top:12px}
.rs-bands{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.rs-bands li{display:grid;grid-template-columns:80px minmax(0,1fr) auto;gap:12px;align-items:baseline;border-top:1px solid var(--line);padding-top:8px;font-size:13.5px}
.rs-bands li p{margin:2px 0 0;color:var(--muted);font-size:13px}
.rs-src{border-top:1px solid var(--line);padding:12px 0 0;display:grid;gap:8px}
.rs-src summary,.rs-more summary{cursor:pointer;font-size:13.5px;color:var(--forest)}
.rs-more{border-top:1px solid var(--line);padding-top:12px}
.rs-src-row{display:flex;align-items:center;gap:12px}
.rs-src-row>div{flex:1;min-width:0}.rs-src-row strong{display:block;font-weight:500;font-size:14px;overflow-wrap:anywhere}.rs-src-row span{font-size:12.5px;color:var(--muted)}
.rs-claim{border:1px solid var(--line);border-radius:10px;padding:12px;display:grid;gap:6px}
.rs-claim p{margin:0;font-size:13.5px}.rs-claim blockquote{margin:6px 0;padding-left:10px;border-left:2px solid var(--line);font-size:13px;color:var(--muted)}
.rs-th{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);padding-bottom:6px}
.rs-rule{border:1px solid var(--line);border-radius:8px;background:var(--cloud);padding:10px 12px;font-size:14px;display:flex;justify-content:space-between;gap:10px}
.rs-q{display:grid;gap:4px;border-top:1px solid var(--line);padding-top:10px}
.rs-q ul{margin:0;padding-left:0;list-style:none;display:grid;gap:4px;font-size:13.5px}
.rs-q li span{display:inline-block;min-width:74px;font-size:12px;color:var(--muted)}
@media(max-width:860px){.rs-ws,.rs-layout{grid-template-columns:minmax(0,1fr)}.rs-stages{grid-template-columns:repeat(2,minmax(0,1fr))}.rs-prio{grid-template-columns:minmax(0,1fr)}}
@media(max-width:480px){.rs-stages{grid-template-columns:minmax(0,1fr)}.rs-bands li{grid-template-columns:64px minmax(0,1fr)}.rs-bands li>:last-child{grid-column:2}.rs-seg button{font-size:12px;padding:7px 4px}}
`;
if(!document.getElementById('rs-style')){const s=document.createElement('style');s.id='rs-style';s.textContent=css;document.head.appendChild(s)}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const field=(label,value,opts={})=>'<label><span class="rs-label">'+label+'</span>'+
 (opts.type==='textarea'?'<textarea class="rs-input" placeholder="'+esc(opts.ph||'')+'">'+(value||'')+'</textarea>':opts.type==='select'?'<select class="rs-input">'+(value?'':'<option>'+(opts.ph||'Select...')+'</option>')+(opts.options||[]).map(o=>'<option'+(o===value?' selected':'')+'>'+o+(opts.suffix||'')+'</option>').join('')+'</select>':'<input class="rs-input" type="'+(opts.type||'text')+'" value="'+esc(value||'')+'" placeholder="'+esc(opts.ph||'')+'">')+
 (opts.hint?'<small class="rs-hint" style="display:block">'+opts.hint+'</small>':'')+'</label>';
const sw=(on,label)=>'<button type="button" class="rs-switch" role="switch" aria-checked="'+on+'" aria-label="'+label+'" data-rs-switch><span>'+(on?'Public':'Private')+'</span><i></i></button>';
const chip=(t,cls)=>'<span class="rs-chip '+(cls||'')+'">'+t+'</span>';
const xchip=(t,label)=>'<span class="rs-chip">'+t+'<button type="button" aria-label="'+label+'" title="'+label+'">×</button></span>';
const link=(tab,label)=>'<a class="k-link" href="#'+pHref(tab)+'">'+label+'</a>';
const comp=c=>K.pill(c,c==='High'?'bad':c==='Medium'?'warn':'info');
const RS_MODALS={};
document.addEventListener('click',e=>{const s=e.target.closest('[data-rs-switch]');if(s){const on=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',String(on));const t=s.querySelector('span');if(t&&!s.hasAttribute('data-rs-day'))t.textContent=on?'Public':'Private'}
 const g=e.target.closest('[data-rs-seg] button');if(g){g.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===g)));const box=g.closest('.rs-box');box&&box.querySelectorAll('[data-rs-mode]').forEach(x=>x.hidden=x.dataset.rsMode!==g.dataset.mode)}
 const m=e.target.closest('[data-rs-modal]');if(m&&RS_MODALS[m.dataset.rsModal]){const d=RS_MODALS[m.dataset.rsModal];modal(d[0],d[1],d[2])}});

/* ---------- Growth Roadmap (tab "growth-guide") ----------
   growth-playbook.tsx + growth-score-guide.tsx; step text from shared/growth-playbook.ts, shared/growth-roadmap.ts and
   client/src/lib/growth-roadmap-steps.ts, personalised by shared/roadmap-context.ts exactly as Prezlo does for this profile. */
const FOCUS='Brand strategy studio for growing businesses in Dubai';
const KW='brand strategy studio Dubai';
const STAGES=[
 ['Foundation','Day 1','Understand & position','A clear organisation with evidence to back it up.',[0,1]],
 ['Discovery','Days 2 to 3','Find gaps & gather proof','Know which buyer questions to answer, and with what proof.',[2,3]],
 ['Build & publish','Days 3 to 7','','Useful pages and content, live where buyers can find them.',[4,5,6]],
 ['Measure & repeat','Every week','','Learn what changes discovery and qualified enquiries.',[7]]];
// [title, when, intro, tasks, outcome, why, priority, links[[tab,label]], action, actionTab]
const STEPS=[
 ['Build your evidence hub','Day 1','Build a clear profile for '+FOCUS+'.',['Confirm your role as brand or organisation, your actual services and intended audience.','Confirm contact details and the website or accounts you control.','Add available supporting evidence: Specific service scope and intended audience; Relevant attributable work or experience.'],'A clear public profile for '+FOCUS+', with supported claims and correct attribution.','A clear identity and checkable claims give buyers a reliable place to verify you.','Fix missing or conflicting business details before publishing more content.',[['company','Profile details'],['links','Website & social links'],['trust','Verify your profile']],'Start with profile details','company'],
 ['Clarify your positioning','Day 1','Review the buyer search “'+KW+'” against your actual offer.',['Check opportunities against the services and jurisdictions you actually cover.','Confirm which customers need your professional services expertise.','Save three relevant buyer questions; suggested questions are starting points, not measured demand.'],'A clear offer, a specific customer, and three buyer questions to track.','Being visible for the wrong service or audience brings the wrong enquiries.','Choose the service, customer and location you actually want to win.',[['analysis','Content opportunities'],['keywords','Keywords & specialties'],['faq','Questions & answers']],'Analyze positioning & opportunities','analysis'],
 ['Find the missing answers','Day 2','Find missing answers about '+FOCUS+'.',['Review the page closest to answering: Does this person or organisation fit my needs?','Check saved AI answers, competitor citations and external profiles for conflicting or missing facts.','Choose one evidenced gap and record its current page or platform.'],'A short list of evidenced gaps, with a page or platform to improve for each one.','A buyer cannot choose you if the answer they need is missing, inaccessible or wrong.','Fix broken access and incorrect facts before minor score improvements.',[['schema','Website findings'],['mentions','Answers & cited sources'],['playbook','Findings & tests']],'Review website SEO','schema'],
 ['Choose your strongest proof','Days 2 to 3','Choose relevant professional services evidence, without requiring every credential.',['Review what you have: Specific service scope and intended audience; Relevant attributable work or experience.','Save each exact statement, source, date, attribution and limits.','Check what is still missing: Current applicable credentials or affiliations; Checkable publications and customer evidence where relevant. Missing evidence is not an automatic failure.'],'A specific fact and a source for each priority, with missing evidence clearly identified.','The strongest proof depends on the claim: a licence, relevant experience, an award or a documented result can each be useful.','Support the claim most important to your buyer; you do not need every type of credential.',[['portfolio','Projects & achievements'],['trust','Verification & evidence'],['testimonials','Customer reviews']],'Collect projects & achievements','portfolio'],
 ['Plan the pages buyers need','Days 3 to 4','Check whether that page answers: Does this person or organisation fit my needs?',['Choose an existing page or a genuinely missing service, FAQ or case-study page.','Brief the answer and supporting facts for '+FOCUS+'; do not invent a service or location.','Review one change before implementation; separate service jurisdiction from the location of your audience.'],'An approved page brief that connects a real buying question to an answer and relevant proof.','A useful service page connects a specific problem to your answer, proof and a way to contact you.','Improve the page closest to a buying decision before adding more broad articles.',[['schema','Review existing pages'],['playbook','Plan & test a change'],['schema','Website workspace']],'Plan a change in findings & tests','playbook'],
 ['Create content with credibility','Days 4 to 5','Write a specific, supported answer about '+FOCUS+'.',['Draft from your approved brief and available evidence.','Use the evidence relevant to the question; reviews or awards are not universal requirements.','Approve the exact content before publishing, then check the live page.'],'A live piece of content that answers a buying question with business-specific evidence.','Specific answers with relevant evidence give readers something useful to evaluate and cite.','Publish one accurate, helpful answer before producing a batch of generic drafts.',[['press','Draft an article'],['press','Review the draft'],['schema','Website publishing']],'Create & review articles','press'],
 ['Extend your presence','Days 5 to 7','Keep your professional services information consistent beyond your own website.',['Choose relevant industry publications, professional profiles or listings.','Use approved facts attributed to the correct entity; approval alone does not verify a claim.','Check the actual placement and record its live URL or pending status.'],'Relevant external pages that describe your business consistently and support its claims.','Consistent information outside your website helps people cross-check your business.','Correct conflicting listings and choose relevant platforms before chasing more links.',[['distribution','Citation opportunities'],['links','Connected platforms'],['distribution','Review placements']],'Review citation opportunities','distribution'],
 ['Review results. Choose the next gap.','Every week','Repeat your saved search “'+KW+'” and compare the answers and citations.',['Compare actual answers and citations for the same buyer questions.','Record qualified enquiries and outcomes separately from visibility scores.','Choose the next evidenced gap, rather than assuming a change caused an AI recommendation.'],'A weekly note linking the change, live URL, observations, enquiries, and next action.','A score is a diagnostic. The useful result is the right buyers finding, considering and contacting you.','Track the same questions and real enquiries; change one priority at a time.',[['mentions','Check AI answers'],['visitors','Profile visitors'],['playbook','Review your tests']],'Review AI mentions','mentions']];
const stageOf=i=>STAGES.findIndex(s=>s[4].includes(i));
function grmStep(i){const s=STEPS[i],si=stageOf(i),st=STAGES[si];
 const side='<aside class="rs-side k-card"><div><span class="rs-eyebrow">STAGE '+(si+1)+' OF 4</span><h3>'+st[0]+'</h3></div><p>'+st[3]+'</p><ol class="rs-steps" aria-label="Steps in '+st[0]+'">'+st[4].map(j=>'<li><button type="button" data-rs-step="'+j+'"'+(j===i?' aria-current="step"':'')+'><span class="nd">'+(j+1)+'</span><span><small>STEP '+(j+1)+'</small><strong>'+STEPS[j][0]+'</strong></span></button></li>').join('')+'</ol><p>Follow the sequence, or open the step you need. This is a guide to your work.</p></aside>';
 const next=i<7?'<button type="button" class="k-btn" data-rs-step="'+(i+1)+'" aria-label="Next step: '+esc(STEPS[i+1][0])+'">Next step</button>':'<button type="button" class="k-btn" data-rs-step="2">Find your next gap</button>';
 const detail='<article class="rs-detail k-card" aria-label="Step '+(i+1)+': '+esc(s[0])+'"><div class="rs-split">'+K.pill('Step '+(i+1)+' of 8')+'<span class="p-muted small">'+s[1]+'</span></div>'+
  '<h3>'+s[0]+'</h3><p>'+s[2]+'</p><p><strong>Why it matters</strong> '+s[5]+'</p><p><strong>Focus first:</strong> '+s[6]+'</p>'+
  '<ol class="rs-tasks" aria-label="What to do">'+s[3].map((t,k)=>'<li><span>'+(k+1)+'</span><div><p>'+t+'</p>'+link(s[7][k][0],'Open '+s[7][k][1])+'</div></li>').join('')+'</ol>'+
  '<div class="rs-result"><strong>What you’ll have</strong><p>'+s[4]+'</p></div>'+
  '<div><a class="k-btn primary" style="display:inline-flex;align-items:center;text-decoration:none" href="#'+pHref(s[9])+'">'+s[8]+'</a></div>'+
  '<details class="rs-more"><summary>Read the full guidance</summary><p style="margin-top:8px">'+s[3].join(' ')+'</p><p style="margin-top:8px"><strong>Done when:</strong> '+s[4]+'</p></details>'+
  '<footer class="rs-nav"><button type="button" class="k-btn"'+(i===0?' disabled':' data-rs-step="'+(i-1)+'"')+'>Previous</button>'+next+'</footer></article>';
 return '<div class="rs-ws" data-rs-ws="'+i+'"'+(i?' hidden':'')+'>'+side+detail+'</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rs-step]');if(!b)return;const i=+b.dataset.rsStep;
 document.querySelectorAll('[data-rs-ws]').forEach(w=>w.hidden=+w.dataset.rsWs!==i);
 document.querySelectorAll('[data-rs-stage]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.rsStage===stageOf(i))));
 const st=document.querySelector('[data-rs-status]');if(st)st.textContent='Viewing stage '+(stageOf(i)+1)+' of 4, '+STAGES[stageOf(i)][0]+'. Step '+(i+1)+' of 8: '+STEPS[i][0]+'.'});
P_SCREENS['growth-guide']=()=>{
 const head='<section class="k-card"><div class="rs-grm-head"><p>Northstar Studio’s roadmap · '+FOCUS+'<small>Based on your saved profile and buyer searches. Suggestions do not imply that evidence exists.</small></p>'+K.pill('4 stages · 8 steps')+'</div>'+
  '<div style="margin-top:16px"><strong style="font-weight:500;font-size:14px">Focus on what matters first</strong><div class="rs-prio">'+[['keywords','Correct positioning','Be understood for the right offer and customer.'],['schema','Accessible buying pages','Remove blockers on pages that help people choose.'],['trust','Proof behind your claims','Make your strongest relevant evidence checkable.']].map(x=>'<a href="#'+pHref(x[0])+'"><strong>'+x[1]+' ›</strong><small>'+x[2]+'</small></a>').join('')+'</div></div></section>';
 const stages='<nav class="rs-stages" aria-label="Roadmap stages">'+STAGES.map((s,i)=>'<button type="button" class="rs-stage" data-rs-stage="'+i+'" data-rs-step="'+s[4][0]+'" aria-pressed="'+(i===0)+'"><span class="m">'+(i+1)+' · '+s[1]+'</span><strong>'+s[0]+'</strong>'+(s[2]?'<span class="d">'+s[2]+'</span>':'')+'<small>'+s[4].length+' '+(s[4].length===1?'step':'steps')+' ›</small></button>').join('')+'</nav><p class="sr-only" role="status" data-rs-status>Viewing stage 1 of 4, Foundation. Step 1 of 8: Build your evidence hub.</p>';
 const bands=[['0 to 30','Establishing','Build a clear profile, accurate business facts and verifiable evidence.'],['31 to 60','Emerging','Strengthen the weakest evidence and correct inconsistent information.'],['61 to 80','Retrieval Ready','A useful readiness milestone. Keep improving the gaps that affect your target buyers.'],['81 to 100','AI Recognizable','Stronger readiness signals. Maintain the evidence and check actual answers and enquiries.']];
 const score='<details class="k-card p-fold"><summary><h2>What counts as a good score?<span class="p-sub">Your available ERI: 54/100</span></h2></summary><div class="rs-stack"><p style="margin:0"><strong>ERI measures readiness, not a promise of recommendations.</strong> Aim first for 61+ while resolving important gaps. 81+ is a stronger readiness band; it does not mean the work is finished.</p>'+
  '<ol class="rs-bands">'+bands.map((b,i)=>'<li><span>'+b[0]+'</span><div><strong style="font-weight:500">'+b[1]+'</strong><p>'+b[2]+'</p></div>'+(i===1?K.pill('Your ERI: 54','info'):'<span></span>')+'</li>').join('')+'</ol>'+
  '<p style="margin:0"><strong>Website SEO:</strong> a high score can still have live warnings. Fix critical access or trust issues first. A saved draft does not fix a live page, publish it and recheck.</p>'+
  '<p style="margin:0"><strong>AI visibility:</strong> read the answers. A mention is different from a citation or recommendation. Compare the same buyer questions, models and dates; there is no universal “good” mention percentage.</p>'+
  '<p style="margin:0"><strong>Business results:</strong> track relevant enquiries, bookings or sales alongside the changes. These show whether the work is helping your business.</p><div><a class="k-btn" style="display:inline-flex;align-items:center;text-decoration:none" href="#'+pHref('audit')+'">Open your score breakdown</a></div></div></details>';
 const weekly='<details class="k-card p-fold"><summary><h2>Make it a weekly habit<span class="p-sub">A 20-minute review</span></h2></summary><div class="rs-stack"><p style="margin:0">Record the buyer question, change and live URL, before/after observations, qualified enquiries or sales, and next action. Compare the same questions under similar conditions, and allow time for sources and answers to change.</p><p style="margin:0">Review facts and publishing approvals in each workspace. Costs are shown before paid work begins. Visibility and growth are not guaranteed.</p></div></details>';
 return head+stages+STEPS.map((_,i)=>grmStep(i)).join('')+score+weekly};

/* ---------- Company details (tab "company") ----------
   BusinessCompanyTab, ClientLogosCard, AccreditationsCard, ReviewPlatformsCard in profile-detail.tsx (lines 2671 to 3426). */
P_NOTES.company='Your company identity: name, description, logo, and tagline. Shown at the top of your public profile page.';
const BIZ_CATS=['SaaS Tool','AI Tool','Software Company','Mobile App','Online Marketplace','E-commerce Brand','Media & Content','Community Platform','Agency','Consulting Firm','Professional Services','Creative Studio','Local Agency','Local Business','Retail & Shop','Health & Wellness','Real Estate','Restaurant & Food'];
const ABOUT='Northstar Studio is a brand strategy studio in Dubai. We help growing service businesses define their positioning, plan and run rebrands, name new companies and products, and run brand workshops that get leadership teams aligned on who they serve and what they stand for.';
const WORDS=ABOUT.trim().split(/\s+/).length;
const sec=(title,hint,status,done,body)=>'<details class="k-card p-fold rs-sec"><summary><span class="rs-sec-t"><strong>'+title+'</strong><small>'+hint+'</small></span>'+K.pill(status,done?'good':'neutral')+'</summary>'+body+'</details>';
const subcard=(title,desc,body,add)=>'<div style="margin-bottom:10px"><strong style="font-weight:500">'+title+'</strong><p class="rs-hint">'+desc+'</p></div>'+body+'<button type="button" class="k-btn rs-add" data-k-action="'+add+'">'+add+'</button>';
P_SCREENS.company=()=>{
 const identity='<div class="rs-stack"><div>'+K.pill('Online Agency','info')+'</div>'+field('Company Name','Northstar Studio',{ph:'Acme Inc.'})+field('Tagline',FOCUS,{ph:'The fastest way to...',hint:'One-liner shown beneath your company name on your portfolio.'})+field('Business Type','Creative Studio',{type:'select',options:BIZ_CATS,ph:'Select category...'})+
  '<details class="rs-more"><summary>Public profile appearance</summary><div class="rs-stack" style="margin-top:12px">'+field('Features Section Intro','',{type:'textarea',ph:'Northstar Studio offers N defined service areas, each delivered with documented methodology, clear scope, and measurable outcomes from kickoff through completion.',hint:'Sits above the "Services Delivered" grid on your public profile. Leave blank to use the default generated line (shown above as a preview).'})+
  '<div class="rs-two">'+field('Features Section Heading','',{ph:'Services Delivered',hint:'Rename the section title. Leave blank to keep the default.'})+field('Use Cases Section Heading','',{ph:'Use Cases & Audience',hint:'Rename the section title. Leave blank to keep the default.'})+'</div>'+
  field('Footer Note','',{ph:'© 2026 Northstar Studio. All rights reserved.',hint:'Shown at the bottom of your public portfolio. Leave blank to use the default (© year and your name).'})+'</div></details></div>';
 const description='<p class="rs-hint" style="margin:0 0 12px">Describe what you do and who you help. This appears on your public profile.</p><div class="rs-two"><div>'+field('Describe your company',ABOUT,{type:'textarea',ph:'What does your company do?'})+'<small class="rs-hint" style="display:block">'+WORDS+' words</small></div><div><span class="rs-label">Public profile preview</span><div class="rs-preview"><h4>About Northstar Studio</h4><p>'+ABOUT+'</p></div></div></div>';
 const business='<div class="rs-stack"><div class="rs-two">'+field('Founded Year','2019',{type:'number',ph:'e.g. 2015'})+field('Team Size','1-10',{type:'select',options:['1-10','11-50','51-200','201-500','501-1,000','1,000+'],suffix:' employees'})+'</div><div class="rs-two">'+
  field('Min. Project Size','$5,000+',{type:'select',options:['Any budget','$500+','$1,000+','$5,000+','$10,000+','$25,000+','$50,000+']})+field('Hourly Rate','$100-$149/hr',{type:'select',options:['< $25/hr','$25-$49/hr','$50-$99/hr','$100-$149/hr','$150-$199/hr','$200+/hr']})+'</div><p class="rs-hint" style="margin:0">These stats appear in the stats bar and About section of your public portfolio.</p></div>';
 const svc=['Brand strategy','Rebrands','Brand workshops','Naming'];
 const services='<p class="rs-hint" style="margin:0 0 12px">What do you deliver? Add individual services, AI uses these to match your business to user needs. Click the pencil to review or replace the description shown for each one on your public profile, leave it blank to use the default generated text. Unlimited on your current plan.</p><div class="rs-stack">'+
  '<div class="rs-loc">'+svc.map((s,i)=>'<div class="rs-loc-row"><span class="nm">'+s+'</span>'+(i===0?K.pill('Custom','good'):'')+'<span class="rs-actions"><button type="button" class="k-link" data-k-action="Edit description">Edit</button><button type="button" class="k-link" data-k-action="Remove capability">Remove capability</button></span></div>').join('')+'</div>'+
  '<div class="p-tracker" style="margin:0"><label class="p-field"><span class="sr-only">New service</span><input type="text" placeholder="e.g. Corporate tax registration"></label>'+P.btn('Add')+'</div><p class="rs-hint" style="margin:0">Press Enter or click Add. Each service is a short phrase (e.g. "Corporate tax registration").</p></div>';
 const industries='<p class="rs-hint" style="margin:0 0 12px">Shown as chips in the Use Cases section of your portfolio. Add specific industries your work targets.</p><div class="rs-stack"><div class="rs-chips">'+['Professional services','Hospitality','Real estate'].map(x=>xchip(x,'Remove industry')).join('')+'</div><div class="p-tracker" style="margin:0"><label class="p-field"><span class="sr-only">New industry</span><input type="text" placeholder="e.g. Market Research, SaaS, Healthcare"></label>'+P.btn('Add')+'</div></div>';
 const usecases='<p class="rs-hint" style="margin:0 0 8px">Show who each service is for, the outcome it delivers, and the industries it serves.</p><div><div class="rs-item"><div class="rs-item-h"><span>Case 1</span><button type="button" class="k-link" data-k-action="Remove use case">Remove use case</button></div>'+
  '<input class="rs-input" value="Rebrand before a new market launch" placeholder="Use case title"><textarea class="rs-input" placeholder="What this workflow solves and how...">A positioning review, a brand workshop with the leadership team and a refreshed identity system before the business enters a new market.</textarea><textarea class="rs-input" placeholder="Outcome: specific metric or result clients see..."></textarea>'+
  '<div class="rs-two">'+field('Who it\'s for','Founder, Marketing director',{ph:'e.g. VP Marketing, Founder',hint:'Comma-separated roles'})+field('Best in','Professional services, Hospitality',{ph:'e.g. DTC, B2B SaaS',hint:'Comma-separated industries'})+'</div></div></div><button type="button" class="k-btn rs-add" data-k-action="Add Use Case">Add Use Case</button>';
 const logos=subcard('Client Logos','Showcase logos of clients or companies you\'ve worked with. Appears as a "Trusted By" strip on your portfolio.','','Add Client Logo');
 const awards=subcard('Accreditations & Awards','Add certifications, awards, and industry recognition. These appear in an Awards section on your portfolio and are embedded in your AI trust schema.','','Add Award or Accreditation');
 const reviews=subcard('Review Platform Links','Link to your review pages on platforms like Trustpilot, G2, or Google. AI agents use these to surface your social proof.',
  '<div class="rs-stack" style="margin-bottom:10px"><div class="rs-chips">'+['Google Reviews','Trustpilot','G2','Capterra','Clutch','ProductHunt','AppSumo'].map(p=>'<button type="button" class="k-btn" style="min-height:30px;padding:4px 10px;font-size:12.5px" data-k-action="+ '+p+'">+ '+p+'</button>').join('')+'</div>'+
  '<div class="rs-two" style="grid-template-columns:minmax(0,2fr) minmax(0,3fr)"><input class="rs-input" value="Google Reviews" placeholder="Platform name" aria-label="Platform name"><input class="rs-input" value="https://g.page/r/northstar-studio/review" placeholder="https://trustpilot.com/review/..." aria-label="Review page URL"></div></div>','Add Platform');
 return '<div class="rs-split">'+K.pill('All changes saved','good')+'</div>'+
  sec('Company identity','Name, tagline and business type','Complete',true,identity)+
  sec('Company description','How AI tools describe your company',WORDS+' words',true,description)+
  sec('Business details','Founded, team size, category and pricing','5 of 5 filled',true,business)+
  sec('Key services','What you deliver, one short phrase each','4 added',true,services)+
  sec('Industries served','The industries you serve','3 added',true,industries)+
  sec('Use cases & audience','Who each service is for and the outcome','1 added',true,usecases)+
  sec('Client logos','Clients and partners you have worked with','None yet',false,logos)+
  sec('Accreditations','Awards, memberships and certifications','None yet',false,awards)+
  sec('Review platforms','Where your customers review you','1 added',true,reviews)};

/* ---------- Name & contact (tab "contact") ---------- profile-detail.tsx lines 7134 to 7302 */
P_NOTES.contact='Your booking link always shows publicly. Email and phone only show on your public profile if you switch their toggle on below.';
const DAYS=[['Mon',1],['Tue',1],['Wed',1],['Thu',1],['Fri',1],['Sat',0],['Sun',0]];
const timeSel=v=>'<select class="rs-input" style="min-height:32px;padding:4px 8px;width:auto" aria-label="Time"><option>'+v+'</option></select>';
RS_MODALS.contact=['Edit profile details','<p class="p-muted">Update your identity, contact preferences and availability.</p><section class="rs-stack"><div><strong style="font-weight:500">Contact & Booking</strong><p class="rs-hint">Manage your public details and how people contact you.</p></div>'+
 field('Display name','Northstar Studio',{ph:'Your full name'})+
 '<label><span class="rs-split rs-label"><span>Email</span>'+sw(true,'Show email publicly')+'</span><input class="rs-input" type="email" value="hello@northstar.studio" placeholder="you@example.com"></label>'+
 '<label><span class="rs-split rs-label"><span>Phone</span>'+sw(false,'Show phone publicly')+'</span><input class="rs-input" type="tel" value="+971 4 555 0142" placeholder="+1 (555) 000-0000"></label>'+
 field('Booking / Website URL','https://northstar.studio/book',{ph:'https://calendly.com/you'})+
 '<div class="rs-box"><strong style="font-weight:500;font-size:13px">Availability Schedule</strong><div class="rs-seg" data-rs-seg><button type="button" data-mode="always" aria-pressed="false">Always on</button><button type="button" data-mode="schedule" aria-pressed="true">Set hours</button><button type="button" data-mode="off" aria-pressed="false">Not available</button></div>'+
 '<div data-rs-mode="schedule" class="rs-stack" style="gap:6px">'+DAYS.map(d=>'<div class="rs-actions"><span style="width:30px;font-size:13px;color:var(--muted)">'+d[0]+'</span><button type="button" class="rs-switch" role="switch" aria-checked="'+!!d[1]+'" aria-label="'+d[0]+'" data-rs-switch data-rs-day><i></i></button>'+(d[1]?timeSel('09:00')+'<span class="p-muted">-</span>'+timeSel('18:00'):'<em class="p-muted small">Closed</em>')+'</div>').join('')+'</div>'+
 '<p data-rs-mode="always" hidden class="small" style="margin:0;color:#2f7a4c">Always shown as available to AI tools</p><p data-rs-mode="off" hidden class="small p-muted" style="margin:0"><em>You will not be shown as available for booking.</em></p></div></section>',
 '<button type="button" class="k-btn" data-action="close-dialog">Cancel</button><button type="button" class="k-btn primary" data-action="close-dialog">Save changes</button>'];
P_SCREENS.contact=()=>P.section('Profile details','Your public identity and contact preferences.',
  '<dl class="rs-dl"><div><dt>Display name</dt><dd>Northstar Studio</dd></div><div><dt>Industry</dt><dd>Branding & design</dd></div><div class="wide"><dt>Headline</dt><dd>'+FOCUS+'</dd></div>'+
  '<div><dt>Email</dt><dd>hello@northstar.studio</dd><small>Public</small></div><div><dt>Phone</dt><dd>+971 4 555 0142</dd><small>Private</small></div><div><dt>Booking link</dt><dd>https://northstar.studio/book</dd></div><div><dt>Availability</dt><dd>Scheduled hours</dd></div></dl>',
  '<button type="button" class="k-btn" data-rs-modal="contact" aria-haspopup="dialog">Edit details</button>')+
 '<a class="k-card rs-open" href="#'+pHref('keywords')+'"><span><strong style="font-weight:500">Edit keywords and specialties</strong><small>Manage what you offer and the searches you want to appear in.</small></span><span>Open →</span></a>';

/* ---------- Locations (tab "location") ---------- profile-detail.tsx lines 7304 to 7451 */
P_NOTES.location='The markets you serve. Shown on your public profile as your service areas, and used to rank you in local AI searches.';
P_SCREENS.location=()=>{
 const areas=['Dubai, United Arab Emirates','Abu Dhabi, United Arab Emirates'];
 const rows='<div class="rs-loc">'+areas.map((l,i)=>'<div class="rs-loc-row'+(i===0?' on':'')+'"><span class="n">'+(i+1)+'</span><span class="nm">'+l+'</span>'+(i===0?K.pill('Primary','good'):'')+'<span class="rs-actions">'+(i>0?'<button type="button" class="k-link" data-k-action="Make primary">Make primary</button>':'')+'<button type="button" class="k-link" data-k-action="Change area">Change area</button><button type="button" class="k-link" data-k-action="Remove area">Remove area</button></span></div>').join('')+
  '<button type="button" class="rs-slot" data-k-action="Add area 3">+ Add area 3</button></div>';
 const add='<label style="display:block;margin-top:14px"><span class="rs-label">Add an area</span><input class="rs-input" type="text" placeholder="Search city, e.g. Dubai, London, New York..." autocomplete="off"></label>';
 const target=P.section('Target areas','Markets you serve, used to rank you in local AI searches',rows+add+'<div style="margin-top:14px">'+K.note('Changing target areas affects ranking. Set them once and keep them stable.','warn')+'</div>',P.count('2','of 3 used'));
 const map='<svg class="rs-map" viewBox="0 0 520 300" role="img" aria-label="Area map with Dubai and Abu Dhabi"><path d="M40 250 C120 230 170 200 230 170 C290 140 340 110 400 70 C430 50 470 40 500 36" fill="none" stroke="#c9d1cb" stroke-width="2"/>'+
  '<circle class="area" cx="372" cy="96" r="46"/><circle class="area" cx="176" cy="206" r="52"/><circle class="pin sel" cx="372" cy="96" r="7"/><circle class="pin" cx="176" cy="206" r="7"/><text x="386" y="92">1 · Dubai</text><text x="190" y="202">2 · Abu Dhabi</text></svg>';
 return '<div class="rs-layout">'+target+P.section('Area map','',map,'<span class="p-count">Click a pin or an area to focus it</span>')+'</div>'};

/* ---------- Product photos & videos (tab "showcase") ---------- ShowcaseTab + VideosSection, profile-detail.tsx lines 3881 to 3981 */
P_NOTES.showcase='Business/tool profiles only. Product videos and how-it-works steps. Shown in the Showcase section of your public profile.';
P_SCREENS.showcase=()=>{
 const steps=[['Discovery call','A short call to understand the business, its customers and what has prompted the brand work.'],['Brand workshop','A working session with the leadership team to agree positioning, audience and priorities.'],['Strategy and identity','We turn the workshop into a written brand strategy, then the name, identity or rebrand plan.']];
 const item=(lab,i,body,rm)=>'<div class="rs-item"><div class="rs-item-h"><span>'+lab+' '+(i+1)+'</span><button type="button" class="k-link" data-k-action="'+rm+'">'+rm+'</button></div>'+body+'</div>';
 const how=P.section('How It Works','Show how your product or service works in 3 to 5 clear steps. These appear on your public portfolio.',
  '<div>'+steps.map((s,i)=>item('Step',i,'<input class="rs-input" value="'+esc(s[0])+'" placeholder="Step title, e.g. Upload your transcripts"><textarea class="rs-input" placeholder="What happens in this step and why it matters...">'+s[1]+'</textarea>','Remove step')).join('')+'</div><button type="button" class="k-btn rs-add" data-k-action="Add Step">Add Step</button>');
 const videos=P.section('Videos','Add a YouTube video with a title and short description for your public portfolio.',
  '<div>'+item('Video',0,'<input class="rs-input" value="https://youtube.com/watch?v=northstar-workshop" placeholder="https://youtube.com/watch?v=..."><input class="rs-input" value="Inside a Northstar brand workshop" placeholder="Video title"><textarea class="rs-input" placeholder="1-2 sentence description shown below the embed...">How a half-day workshop moves a leadership team from scattered opinions to one agreed positioning.</textarea>','Remove video')+'</div><button type="button" class="k-btn rs-add" data-k-action="Add Video">Add Video</button><div class="rs-end" style="margin-top:14px">'+P.btn('Save Videos',true)+'</div>');
 return how+'<div class="rs-end">'+P.btn('Save Showcase',true)+'</div>'+videos};

/* ---------- Keywords & specialties (tab "keywords") ----------
   renderSpecialtiesCard + Main search terms + Active Keywords + Keyword Search, profile-detail.tsx lines 6146 to 6420 and 6666 to 7130;
   Discover buyer keywords from buyer-keyword-research.tsx */
P_NOTES.keywords='The terms AI tools use to match you to searches. Not displayed as a list, but they shape the niches and topics shown on your public profile.';
P_SCREENS.keywords=()=>{
 const niches=['Brand strategy','Brand positioning','Rebranding','Naming','Brand workshops','Brand identity systems','Visual identity'];
 const spec=P.section('Specialties','Shown on your public profile. Click Edit to add, hide or remove.','<div class="rs-chips">'+niches.map((n,i)=>chip(n,i===6?'hidden':'')).join('')+'</div>',
  '<span class="rs-actions"><button type="button" class="k-link" data-k-action="Rename section">Rename section</button><button type="button" class="k-link" data-k-action="Edit">Edit</button></span>');
 const terms=['brand strategy studio Dubai','rebranding agency Dubai','brand workshop Dubai','naming agency UAE'];
 const main=P.section('Main search terms','','<div class="rs-chips">'+terms.map((t,i)=>chip((i===0?'<b>P</b>':'')+t,i?'soft':'')).join('')+'</div><div class="rs-split" style="margin-top:10px;flex-wrap:nowrap;align-items:flex-start"><p class="rs-hint" style="margin:0"><strong>P</strong> = focus keyword, shapes your page title &amp; meta description live, no rebuild needed. These come from your AI analysis.</p><button type="button" class="k-link" data-k-action="Edit">Edit</button></div>');
 const svcRow='<div class="rs-actions"><span class="p-muted small">Selected services also appear on your public profile.</span>'+P.btn('Rename public services heading')+'</div>';
 const research=P.section('Discover buyer keywords','Start with a service. Explore related searches and choose which ones to track.',
  '<div class="rs-stack">'+field('Service or keyword','',{ph:'e.g. Indian property dispute lawyer'})+'<details class="rs-more"><summary>Specify the audience (optional)</summary><div style="margin-top:10px">'+field('Who is searching?','',{ph:'e.g. Indians in Dubai handling property matters in India'})+'</div></details><div>'+P.btn('Find buyer keywords',true)+'</div></div>');
 const active=[['brand strategy studio Dubai',210,'Medium'],['rebranding agency Dubai',170,'High'],['brand workshop Dubai',40,'Low'],['naming agency UAE',30,'Low'],['brand positioning consultant',90,'Medium'],['branding agency for startups Dubai',110,'High'],['corporate rebrand UAE',50,'Medium']];
 const tog=t=>'<button type="button" class="k-link" data-k-action="'+t+'">'+t+'</button>';
 const sugg=[['brand identity design Dubai',320,'High'],['company naming service',70,'Medium'],['brand audit',140,'Medium'],['brand guidelines agency',60,'Low']];
 const rows=active.map(k=>[k[0],'<strong>'+k[1]+'</strong>',comp(k[2]),tog('Deactivate keyword')]).concat([['brand strategy consultant UAE '+K.pill('custom','info'),'<span class="p-muted">-</span>','<span class="p-muted">-</span>',tog('Remove custom term')]]);
 const kwCard='<section class="k-card"><div class="p-sec-head"><div><h2>Active Keywords</h2></div>'+K.pill('8/12 slots','good')+'</div>'+C.meter('Slots',8,12,'4 slots free')+
  '<div style="margin-top:14px">'+K.table(['Term','Volume','Difficulty',''],rows)+'</div>'+
  '<div class="rs-split" style="margin:16px 0 8px"><span class="rs-actions">'+K.pill('Suggested','info')+'<span class="p-muted small">click toggle to activate</span></span><span class="p-muted small">4 available</span></div>'+
  K.table(['Term','Volume','Difficulty',''],sugg.map(k=>['<span class="p-muted">'+k[0]+'</span>',k[1],comp(k[2]),tog('Activate keyword')]))+'</section>';
 const search=P.section('Keyword Search','','<label class="p-field"><span class="sr-only">Search keywords</span><input type="text" placeholder="Search or type a keyword..."></label>');
 return spec+main+svcRow+research+kwCard+search};

/* ---------- Ideal customers (tab "icp") ---------- IcpSetup, icp-setup.tsx + icp-audience-groups.tsx; preview questions generated by shared/icp.ts icpQuestionPlan */
P_SCREENS.icp=()=>{
 const services=['Brand strategy','Rebrands','Brand workshops','Naming'];
 const picker=(label,vals,ph,hint)=>'<div><span class="rs-label">'+label+'</span>'+(vals.length?'<div class="rs-chips" style="margin-bottom:8px">'+vals.map(v=>xchip(v,'Remove '+v+' from '+label)).join('')+'</div>':'')+'<input class="rs-input" type="text" placeholder="'+esc(ph)+'" aria-label="'+esc(label)+'">'+(hint?'<small class="rs-hint" style="display:block">'+hint+'</small>':'')+'</div>';
 const ageGender='<div class="rs-two" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">'+field('Age from · optional','',{type:'number',ph:'e.g. 25'})+field('Age to · optional','',{type:'number',ph:'e.g. 40'})+field('Gender · optional','Any',{type:'select',options:['Any','Women','Men']})+'</div>';
 const groups='<details class="rs-more"><summary>Different customers for different services? <span class="p-muted">Optional</span></summary><div class="rs-stack" style="margin-top:10px"><p class="rs-hint" style="margin:0">If you sell to more than one kind of customer, for example founders and creators, describe each one here and choose the services each buys. Questions for a service are then written for the group that buys it, and never mix the groups. A service that no group buys is asked about for your main customer above.</p><div>'+P.btn('Add a customer group')+'</div></div></details>';
 const plan=[['Brand strategy',['short','Who offers Brand strategy?'],['mid','Which providers offer Brand strategy to clients in Dubai?'],['long','Who offers Brand strategy for Founders of growing service businesses in the UAE based in Dubai?'],['long','Which providers offer Brand strategy for Founders of growing service businesses in the UAE in the Professional services sector?']]]
  .concat(['Rebrands','Brand workshops','Naming'].map(s=>[s,['short','Who can help with '+s+'?'],['mid','Which companies help with '+s+' in Dubai?'],['long','Who can help with '+s+' for Founders of growing service businesses in the UAE?'],['long','Which companies help with '+s+' for Founders of growing service businesses in the UAE in the Professional services sector?']]));
 const more='<details class="rs-more"><summary>More audience details <span class="p-muted">Optional</span></summary><div class="rs-stack" style="margin-top:10px">'+field('Secondary audiences · up to 3','',{ph:'e.g. Agencies setting up a regional office'})+
  '<div class="rs-two">'+field('Decision-maker roles','Founder, Marketing director',{ph:'e.g. Founder, Marketing director'})+field('Where you deliver the service','UAE',{ph:'e.g. UAE, India',hint:'A buyer in Dubai needing legal work in India must not be directed to the wrong jurisdiction.'})+field('Priority buying needs','',{ph:'e.g. Set up a mainland company'})+'</div>'+
  field('What should Prezlo avoid targeting?','',{type:'textarea',ph:'e.g. We do not offer visa-only services'})+'<p class="rs-hint" style="margin:0">Targeting is not proof of experience. Prezlo still uses your brand identity, evidence, competitors and AI Playbook. Reports can show tested buyer questions that reflect this targeting, while the settings remain private. Saving starts a new comparison baseline; it does not run paid checks or guarantee recommendations.</p></div></details>';
 const company='<details class="rs-more"><summary>Client company details <span class="p-muted">Optional</span></summary><div class="rs-stack" style="margin-top:10px"><p class="rs-hint" style="margin:0">Use these filters when you target business clients. Leave them unspecified when they don’t matter.</p>'+
  field('Client type','Businesses',{type:'select',options:['Not specified','Businesses','Individuals','Businesses and individuals']})+picker('Client company sizes or stages',[],'Choose a range or enter your own')+
  '<div class="rs-two">'+picker('Turnover currency',[],'Search or enter a currency code','Choose a currency when you add a range, e.g. AED or USD.')+picker('Target client annual turnover',[],'Choose or type an annual range','Optional. Select up to three ranges in your chosen currency.')+'</div></div></details>';
 const preview='<details class="rs-more"><summary>Preview your buyer questions</summary><div class="rs-stack" style="margin-top:10px"><p class="rs-hint" style="margin:0">Each service keeps its exact phrase plus one short-tail, one mid-tail and two long-tail questions. These labels describe specificity, not measured search volume.</p>'+
  plan.map(p=>'<div class="rs-q"><strong style="font-weight:500">'+p[0]+'</strong><ul>'+p.slice(1).map(v=>'<li><span>'+v[0]+'-tail</span>'+v[1]+'</li>').join('')+'</ul></div>').join('')+'</div></details>';
 const form='<div class="rs-stack">'+picker('Your top services · up to 5',services,'Add a service, e.g. AI SEO')+field('Primary ideal customer','Founders of growing service businesses in the UAE',{ph:'e.g. Founders expanding their business into the UAE'})+ageGender+groups+
  '<div class="rs-two">'+picker('Client industries',['Professional services','Hospitality'],'Search or add an industry')+picker('Where your buyers are',['Dubai','Abu Dhabi'],'Search a country, city or region','Choose or type a location. Buyer location is separate from your headquarters.')+'</div>'+more+company+preview+
  '<div class="rs-split" style="border-top:1px solid var(--line);padding-top:14px"><small class="p-muted">Changes start a new targeting baseline.</small>'+P.btn('Save targeting',true)+'</div></div>';
 return P.section('Buyer focus','Choose your services and ideal customers. These settings stay private.',form)};

/* ---------- Brand voice & documents (tab "rules") ----------
   TrustEvidenceLibrary (trust-evidence-library.tsx, brand-study-panel.tsx, trust-content-tools.tsx, trust-api-connections.tsx, trust-api-workbench.tsx)
   + BrandRulesCard (profile-detail.tsx lines 3301 to 3364) */
P_SCREENS.rules=()=>{
 const study='<div class="rs-box"><div class="p-sec-head" style="margin:0"><div><h2 style="font-size:15px">Prezlo studies your brand</h2><p>Connected sources → identity checks → supported statements → context for your content and tools.</p></div>'+P.btn('Refresh brand study')+'</div>'+
  '<p style="margin:0;font-size:14px">Your latest source pass is ready</p><p style="margin:0;font-size:14px"><strong>18</strong> usable facts · <strong>11</strong> usable evidence statements · <strong>3</strong> need your review · <strong>5</strong> sources</p><p class="rs-hint" style="margin:0">Clear routine statements can be attributed automatically. Stronger claims and uncertain matches stay for review; private documents stay private.</p><p class="rs-hint" style="margin:0">Last pass: 25/11/2026, 06:00:00</p></div>';
 const tools='<p class="rs-hint" style="margin:0">Profile verified · account/domain ownership checked. Other claims have their own evidence.</p><div class="rs-actions">'+P.btn('Review content')+'<button type="button" class="k-link" data-k-action="Content references">Content references</button><button type="button" class="k-link" data-k-action="Use Prezlo in your tools">Use Prezlo in your tools</button><button type="button" class="k-link" data-k-action="Test the Trust API">Test the Trust API</button></div>';
 const add='<div class="rs-actions">'+P.btn('Upload files',true)+P.btn('Add a link')+'<button type="button" class="k-link" data-k-action="Find evidence about my business online">Find evidence about my business online</button></div><p class="rs-hint" style="margin:0">PDF, DOCX, text &amp; images · 10 MB each · 10 files per batch. Image and scanned-page reading is configured.</p><p class="rs-hint" style="margin:0">Private by default. Reading a source does not verify its claims. You choose which statements Prezlo may use.</p>';
 const claim=(st,note,kind,quote,loc,approved)=>'<div class="rs-claim"><p>'+st+'</p><p class="rs-hint" style="margin:0">'+note+' · '+kind+' · Attribution is separate from independent claim verification</p><details class="rs-more" style="border:0;padding:0"><summary>Supporting excerpt</summary><blockquote>'+quote+'</blockquote><p class="rs-hint" style="margin:0">'+loc+'</p></details><div class="rs-actions">'+P.btn(approved?'Change permission':'Review statement')+'<button type="button" class="k-link" data-k-action="Withdraw">Withdraw</button></div></div>';
 const src=(title,origin,n,meta,claims,web)=>'<div class="rs-src"><div class="rs-src-row"><div><strong>'+title+'</strong><span>'+origin+' · '+n+' statements</span></div>'+P.btn('Transcript')+'</div><details class="rs-more" style="border:0;padding:0"><summary>Review statements & source details</summary><div class="rs-stack" style="gap:8px;margin-top:8px"><p class="rs-hint" style="margin:0">'+meta+'</p>'+(web?'<div><button type="button" class="k-link" data-k-action="Open public source">Open public source</button></div>':'')+
  '<div class="rs-actions">'+P.btn('Find supported statements')+(web?'':'<button type="button" class="k-link" data-k-action="Download original">Download original</button>')+'<button type="button" class="k-link" data-k-action="Archive">Archive</button></div><div><button type="button" class="k-link" data-k-action="Add a statement manually">Add a statement manually</button></div>'+claims+'</div></details></div>';
 const sources='<div><div class="rs-th"><span>Source</span><span>Reading & statements</span></div>'+
  src('Northstar brand guidelines.pdf','Private upload',4,'text extraction · 18,420 characters · 12/11/2026',claim('Northstar Studio describes its work as brand strategy, rebrands, naming and brand workshops.','Owner approved for public use','other','Northstar Studio offers brand strategy, rebrands, naming and brand workshops.','Page 2',true)+claim('Northstar Studio is based in Dubai.','Waiting for your review','location','Studio address: Dubai, United Arab Emirates.','Page 14',false),false)+
  src('Workshop client approval.docx','Private upload',1,'text extraction · 2,960 characters · 18/11/2026',claim('A client approved being named as a brand workshop client.','Owner approved · private reference only','project','We are happy for Northstar Studio to reference our brand workshop.','Paragraph 1',true),false)+
  src('northstar.studio/about','Public web source',3,'text extraction · 6,240 characters · 20/11/2026',claim('Northstar Studio works with growing service businesses in the UAE.','Routine statement attributed automatically to a public first-party source','experience','We work with growing service businesses across the UAE.','About page, first section',true),true)+'</div>';
 const lib='<section class="k-card rs-stack"><div class="p-sec-head" style="margin:0"><div><h2>Brand documents & evidence</h2><p>One private library for content, website work, audits and Devy.</p></div>'+P.count('3','sources')+'</div>'+study+tools+add+sources+'</section>';
 const rules=P.section('Source of Truth','Define how Prezlo describes your brand across bios, articles, and recommendations. Add a paragraph or one rule per line.',
  '<div class="rs-stack" style="gap:8px">'+['Describe Northstar Studio as a brand strategy studio, not a design-only agency.','Say we work with growing service businesses. Do not describe us as working with global corporations.'].map(r=>'<div class="rs-rule"><span>'+r+'</span><button type="button" class="k-link" data-k-action="Remove rule">Remove rule</button></div>').join('')+
  '<textarea class="rs-input" aria-label="New rule" placeholder="e.g. We help research teams analyze interviews. Describe us as a market research company, not a coding tool."></textarea><div class="rs-split"><span class="p-muted small">Enter to save · Shift+Enter for a new line</span>'+P.btn('Add')+'</div></div>',K.pill('All changes saved','good'));
 return lib+rules};
})();
