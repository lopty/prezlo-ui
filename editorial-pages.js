/* Art direction pass: editorial layouts and product-specific concepts, no live data. */
const edEsc=cpText;
const edLabel=t=>'<span class="ed-label">'+edEsc(t)+'</span>';
const edNote=(a,b,cls='')=>'<div class="ed-note '+cls+'">'+edLabel(a)+'<strong>'+edEsc(b)+'</strong></div>';
const edPaper=(title,rows,cls='')=>'<div class="ed-paper '+cls+'">'+edLabel(title)+rows.map(x=>'<div class="ed-paper-row"><span>'+edEsc(x[0])+'</span><strong>'+edEsc(x[1])+'</strong></div>').join('')+'</div>';
const edSvg=(body,cls='')=>'<svg class="ed-drawing '+cls+'" viewBox="0 0 600 430" fill="none" aria-hidden="true">'+body+'</svg>';
const edLine=(d,c='#95afc3')=>'<path class="ed-draw-line" d="'+d+'" stroke="'+c+'" stroke-width="2"/>';
const edPoint=(x,y,label)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#f65b35"/><text x="'+(x+13)+'" y="'+(y+4)+'" fill="#486174" font-size="13">'+edEsc(label)+'</text>';
function edStage(key,body,caption){return '<figure class="ed-stage ed-'+key+'">'+body+'<figcaption>'+edEsc(caption)+' · illustrative concept</figcaption></figure>'}
cpIndustryVisual=function(s,context=''){
 const k=s.slug,d=CP_INDUSTRY[k];let b='';
 if(k==='local-businesses')b='<div class="ed-store"><div class="ed-awning">'+Array(6).fill('<i></i>').join('')+'</div><div class="ed-storefront"><span>YOUR LOCAL<br>FAVOURITE.</span><div></div></div><div class="ed-store-step"></div></div>'+edNote('NEARBY SEARCH','A branch. A service. A visit.','ed-float-low')+edLabel('LOCAL DISCOVERY');
 if(k==='service-businesses')b=edSvg('<circle cx="295" cy="205" r="150" fill="#dce8d2"/><circle cx="295" cy="205" r="106" stroke="#9cb788"/><circle cx="295" cy="205" r="62" stroke="#9cb788"/>'+edLine('M80 330 L295 205 L480 90','#fff')+edPoint(295,205,'Your team')+edPoint(190,145,'Service area')+edPoint(380,286,'Customer'))+edPaper('JOB / AC REPAIR',[['Area','Dubai Marina'],['Next step','Request an estimate']],'ed-float-low');
 if(k==='legal')b='<div class="ed-legal-rule"></div><div class="ed-dossier">'+edLabel('MATTER / JURISDICTION')+'<h3>Expertise,<br>with evidence.</h3><p>What you handle.<br>Where you practise.</p><div class="ed-signature">The source stays attached.</div></div>'+edNote('PUBLIC RECORD','Professional credentials','ed-float-low');
 if(k==='accounting')b='<div class="ed-ledger">'+edLabel('ENGAGEMENT / CLEAR SCOPE')+'<h3>Every detail.<br>Accounted for.</h3><div class="ed-ledger-bars">'+[42,68,51,86,72,100].map(h=>'<i style="--bar:'+h+'%"></i>').join('')+'</div><div class="ed-ledger-axis"><span>Business facts</span><span>Reviewed scope</span></div></div>'+edNote('CLIENT CONTEXT','The right support for your entity.','ed-float-low');
 if(k==='financial-services')b='<div class="ed-finance-disc"></div>'+edPaper('SERVICE / PERMISSIONS',[['Who it is for','Client fit explained'],['What it covers','Scope and limits'],['What supports it','Relevant public record']],'ed-finance-sheet')+edLabel('CLARITY BEFORE COMMITMENT');
 if(k==='real-estate')b=edSvg('<path d="M30 344 L570 344" stroke="#b19a80"/><path d="M92 344 V175 L159 138 L224 175 V344 M159 138 V344" fill="#efb285" stroke="#fff3e8" stroke-width="2"/><path d="M247 344 V111 L328 66 L411 111 V344 M328 66 V344" fill="#93b2b9" stroke="#f9fbf6" stroke-width="2"/><path d="M436 344 V224 L484 196 L533 224 V344 M484 196 V344" fill="#c4b8d5" stroke="#fff" stroke-width="2"/>'+edLine('M258 146 L398 146 M258 186 L398 186 M258 226 L398 226 M258 266 L398 266','#d8e8e7'))+edNote('AREA EXPERTISE','Know the neighbourhood. Explain the fit.','ed-float-low');
 if(k==='healthcare')b='<div class="ed-health-cross" aria-hidden="true"></div><div class="ed-health-profile">'+edLabel('PRACTITIONER CONTEXT')+'<h3>The person.<br>The practice.<br>The proof.</h3><div class="ed-health-line"><i></i><span>Specialty</span><i></i><span>Clinic</span><i></i><span>Record</span></div></div>'+edNote('BEFORE AN APPOINTMENT','Accurate information comes first.','ed-float-low');
 if(k==='education')b='<div class="ed-education-type" aria-hidden="true">Aa</div><div class="ed-timetable">'+edLabel('PROGRAMME / YOUR NEXT CHAPTER')+'<h3>Make room<br>for what’s next.</h3><div><span>Format</span><strong>Part-time</strong></div><div><span>Entry</span><strong>Requirements explained</strong></div><div><span>Next step</span><strong>Talk to admissions</strong></div></div>';
 if(k==='travel')b='<div class="ed-travel-globe"></div>'+edSvg(edLine('M65 300 Q290 -20 525 220','#fff')+edPoint(65,300,'DXB')+edPoint(525,220,'BAKU'))+'<div class="ed-travel-title">A better way<br>to get there.</div>'+edNote('THE TRIP, EXPLAINED','Itinerary · inclusions · confirmed quote','ed-float-low');
 if(k==='logistics')b='<div class="ed-cargo-grid">'+[0,1,2].map((x)=>'<div style="--i:'+x+'">'+Array(6).fill('<i></i>').join('')+'</div>').join('')+'</div><div class="ed-cargo-route"><span>Origin</span><i></i><span>Destination</span></div>'+edNote('THE RIGHT CONNECTION','Lane, cargo and hand-off.','ed-float-low');
 if(k==='marketing-agencies')b='<div class="ed-client-stack">'+[['A','Research','Buyer questions'],['B','Strengthen','Facts and evidence'],['C','Deliver','Reviewed work']].map((x,i)=>'<div class="ed-client ed-client-'+i+'"><span>'+x[0]+'</span>'+edLabel('CLIENT WORKSPACE')+'<h3>'+x[1]+'</h3><p>'+x[2]+'</p><div class="ed-client-lines"><i></i><i></i><i></i></div></div>').join('')+'</div>';
 return edStage(k,b,d.caption)
};
function edFeatureBody(k){
 if(k==='track-and-measure')return '<div class="ed-discovery-orbit">'+['ChatGPT','Perplexity','Gemini'].map((x,i)=>'<span class="ed-engine ed-engine-'+i+'">'+x+'</span>').join('')+'<div class="ed-orbit-center">Your next<br>customer.</div></div>'+edPaper('SAVED ANSWER',[['Question','Brand strategy for a growing business'],['Context','Answer and sources together']],'ed-float-low');
 if(k==='compare-and-benchmark')return '<div class="ed-compare-caption">Same question.<br>Different shortlists.</div><div class="ed-compare-columns">'+[['Studio A',75],['Northstar',50],['Studio B',35]].map((x,i)=>'<div><span>'+x[1]+'<small>%</small></span><i style="--bar:'+x[1]+'%;--color:'+['#b2c8dc','#f65b35','#c8bde1'][i]+'"></i><strong>'+x[0]+'</strong></div>').join('')+'</div>'+edLabel('ILLUSTRATIVE COMPLETED-CHECK SHARE');
 if(k==='get-found-and-verified')return '<div class="ed-evidence-core"><span>Business<br>context</span></div>'+edSvg(edLine('M300 205 L100 100 M300 205 L500 110 M300 205 L490 325 M300 205 L100 320','#a4bb99'))+['Identity','Service scope','Public references','Approved facts'].map((x,i)=>'<span class="ed-fact ed-fact-'+i+'">'+x+'</span>').join('');
 if(k==='diagnose-and-fix')return '<div class="ed-scan-page">'+edLabel('SERVICE PAGE')+'<div class="ed-text-lines"><i></i><i></i><i></i></div><div class="ed-missing">Pricing context missing</div><div class="ed-text-lines"><i></i><i></i></div><div class="ed-scan-beam"></div></div>'+edNote('NEXT USEFUL TASK','Explain scope before the enquiry.','ed-float-low');
 if(k==='connect-and-transact')return '<div class="ed-article-back"></div><div class="ed-article-front">'+edLabel('BUYER GUIDE / DRAFT')+'<h3>A question<br>worth answering.</h3><p>Business context.<br>Relevant evidence.<br>Something useful to say.</p><div class="ed-text-lines"><i></i><i></i><i></i></div></div>'+edNote('READY FOR REVIEW','The source travels with the story.','ed-float-low');
 if(k==='grow-and-automate')return '<div class="ed-agent-track"><div class="ed-agent-line"></div>'+[['01','Research'],['02','Prepare'],['03','Your review']].map((x,i)=>'<div style="--i:'+i+'"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>').join('')+'</div><div class="ed-agent-title">Good work.<br>In motion.</div>'+edNote('YOU STAY IN CONTROL','Context → task → approval','ed-float-low');
 if(k==='trust-api')return '<div class="ed-api-flow"><div class="ed-api-input">'+edLabel('CLAIM INPUT')+'<code>“We offer brand strategy.”</code></div><div class="ed-api-connector"><i></i><span>Check the context</span><i></i></div><div class="ed-api-output">'+edLabel('EVIDENCE RESPONSE')+'<pre>{\n  status: "context_match",\n  fact_id: "fact_014",\n  context_version: "v3"\n}</pre></div></div>'+edLabel('SAMPLE RESPONSE / PROFILE-SCOPED');
 return '<div class="ed-roadmap-path">'+[['01','Understand'],['02','Strengthen'],['03','Deliver'],['04','Measure']].map((x,i)=>'<div style="--i:'+i+'"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>').join('')+'</div>'+edNote('ONE CONNECTED ROUTINE','Know what comes next. And why.','ed-float-low');
}
cpFeatureVisual=function(k){return edStage(k,edFeatureBody(k),CP_FEATURE_LABELS[k]||'Growth Roadmap')};
const ED_MARKET_NODES={
 usa:[[70,90],[220,285],[60,240],[305,150],[465,300],[440,80]],
 uk:[[300,330],[225,205],[300,260],[190,320],[275,80],[135,260]],
 australia:[[475,300],[350,350],[505,205],[70,260],[240,330],[415,270]],
 singapore:[[300,210],[110,240],[470,240],[160,85],[400,150],[500,90]],
 canada:[[375,260],[70,290],[490,220],[200,210],[425,160],[525,115]],
 uae:[[360,190],[180,300],[410,145],[450,105],[500,65],[530,245]],
 india:[[135,290],[260,70],[240,350],[355,240],[380,350],[210,270]]
};
cpCountryVisual=function(k){const m=CP_MARKETS[k],city=cpState.city[k]||m.cities[0],nodes=ED_MARKET_NODES[k];let paths='';nodes.slice(1).forEach(n=>paths+=edLine('M'+nodes[0].join(' ')+' Q300 210 '+n.join(' '),'#ffffff'));const drawing=edSvg(paths+nodes.map((n,i)=>edPoint(n[0],n[1],m.cities[i])).join(''));
 return edStage('market-'+k,'<div class="ed-market-code" aria-hidden="true">'+({usa:'US',uk:'UK',australia:'AU',singapore:'SG',canada:'CA',uae:'AE',india:'IN'}[k])+'</div>'+drawing+'<div class="ed-market-question">'+edLabel('A BUYER IN '+city.toUpperCase())+'<p>'+edEsc(m.query.replace('{city}',city))+'</p></div>',m.short+' / illustrative city network')};

const ED_DECISION_COPY={
'local-businesses':['Show what this location offers and when it is open.','Explain the available services before someone visits.','Keep booking, directions and contact routes together.'],
'service-businesses':['Separate repairs, installation and ongoing maintenance.','Explain the areas you actually cover and any limits.','Tell the customer what to send for a useful estimate.'],
legal:['Describe practice areas and advisory services precisely.','Connect the matter to the places you are qualified to serve.','Attach relevant public records and professional references.'],
accounting:['Describe the entities, business stages and needs you support.','Keep bookkeeping, reporting, audit and tax scope distinct.','Make qualifications and the review process easy to understand.'],
'financial-services':['Explain the intended client and the limits of the service.','Keep permissions and public references within their actual scope.','Attach evidence to factual claims and retain qualified review.'],
'real-estate':['Explain area focus, property types and local experience.','Distinguish buying, selling, leasing and advisory services.','Provide a direct path to a viewing or consultation.'],
healthcare:['Keep practitioner specialty and clinical scope accurate.','Connect clinic location, availability and booking information.','Attach professional records and require clinical review.'],
education:['Show delivery format and the expected time commitment.','Bring entry requirements and supporting documents together.','Keep intake dates and the admissions route easy to find.'],
travel:['Explain accommodation, transport, activities and exclusions.','Separate an example itinerary from confirmed availability.','Make the quotation and confirmation process explicit.'],
logistics:['Describe the lane, cargo type and handling capabilities.','List the shipment details needed for an accurate quote.','Explain the hand-off, documents and confirmation process.'],
'marketing-agencies':['Keep each client’s scope, goals and business facts together.','Connect the recommendation with its evidence and next task.','Show reviewed work and comparable checks in the same context.']};
const edBaseIndustry=cpIndustryPage;
cpIndustryPage=function(slug){let i=0;return edBaseIndustry(slug).replace(/(<article class="cp-decision[^>]*>[\s\S]*?<p>)[\s\S]*?(<\/p>)/g,(m,a,b)=>a+cpText(ED_DECISION_COPY[slug]?.[i++]||'Connect the scope, evidence and next step.')+b)};

// Route-scoped identity lets typography, composition and supporting sections follow the subject.
const edBaseWrap=cpWrap;
cpWrap=function(content){let p=route();let cls=p.startsWith('/solutions/')?'ed-industry ed-page-'+p.split('/')[2]:p.includes('ai-visibility-tool-')?'ed-market ed-page-'+p.split('tool-')[1]:p.startsWith('/markets/')?'ed-market ed-page-'+p.split('/')[2]:p.startsWith('/features/')?'ed-feature ed-page-'+p.split('/')[2]:'ed-index';return edBaseWrap(content).replace('cp-page"','cp-page ed-page '+cls+'"')};
// Light product preview: one business name, one clear answer, no repeated mark or tag row.
const edBasePreview=vPreviewContent;
vPreviewContent=function(){return edBasePreview().replace(/<div class="v-workspace-brand">[\s\S]*?<\/div>/,'').replace(/<img src="assets\/mark.svg" alt="">/,'').replace(/<div class="v-answer-tags">[\s\S]*?<\/div>/,'').replace('Saved context · sample data','Sample workspace')};
// Product concepts reveal once; motion never carries essential information.
(function(){let observer;const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function setup(){if(observer)observer.disconnect();if(reduce())return;observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ed-visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.ed-page .cp-section-head,.ed-page .cp-deep>div,.ed-page .cp-detail-row>div,.ed-page .cp-work-list>article,.ed-page .cp-link-grid>a').forEach((el,i)=>{el.style.setProperty('--ed-delay',(i%3)*55+'ms');if(el.getBoundingClientRect().top>innerHeight){el.classList.add('ed-reveal');observer.observe(el)}})}
 addEventListener('hashchange',()=>requestAnimationFrame(setup));requestAnimationFrame(setup);
})();
render();
