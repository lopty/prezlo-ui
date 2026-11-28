/* Setup features, part 2: Projects & achievements, Customer reviews, Work experience, Licenses & certificates,
   Questions & answers, Website, social links & publishing, Verify your profile, Website badge.
   Every heading, label, placeholder, button and note is copied from Prezlo (client/src/pages/profile-detail.tsx and
   the components it renders). Only the look is new. Values are sample values for the demo profile. */
(function(){
/* ---------- small local helpers (scoped, no globals) ---------- */
const st=document.createElement('style');
st.textContent=`
.s2-rows>div{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;padding:12px 0;border-top:1px solid var(--line)}
.s2-rows>div:first-child{border-top:0;padding-top:0}.s2-rows>div:last-child{padding-bottom:0}
.s2-rows strong{font-weight:500;color:var(--ink)}
.s2-row-main{min-width:0;display:grid;gap:3px}.s2-row-line{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}
.s2-meta{font-size:12.5px;color:var(--muted);margin:0;line-height:1.45}
.s2-date{font-size:12px;color:var(--muted);font-family:ui-monospace,Consolas,monospace;width:64px;flex:none;text-align:right;padding-top:2px}
.s2-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:16px}
.s2-p{margin:0 0 14px;font-size:13.5px;color:var(--muted);line-height:1.5}
.s2-lead{margin:0;font-size:14px;color:var(--muted)}
.s2-stars{color:#b7791f;letter-spacing:1px;font-size:13px}
.s2-block{background:#f6f7f5;border-radius:8px;padding:10px 12px;margin-top:10px}
.s2-block b{display:block;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:3px}
.s2-block p{margin:0;font-size:13.5px;line-height:1.5}
.s2-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.s2-tags span{font-size:12px;border:1px solid var(--line);border-radius:6px;padding:2px 7px;color:var(--muted)}
.s2-sub{margin:18px 0 10px;font-size:11.5px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);border-top:1px solid var(--line);padding-top:14px}
.s2-url{display:flex;gap:8px;align-items:center}.s2-url code{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;background:#f6f7f5;border:1px solid var(--line);border-radius:8px;padding:9px 11px;color:var(--muted)}
.s2-sw{display:inline-flex;width:34px;height:20px;border-radius:999px;background:#d5dad6;position:relative;flex:none;border:0;padding:0;cursor:pointer}
.s2-sw:after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.s2-sw[aria-checked="true"]{background:#193e32}.s2-sw[aria-checked="true"]:after{left:16px}
.s2-swrow{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:12px 0;border-top:1px solid var(--line)}
.s2-swrow:first-child{border-top:0;padding-top:0}.s2-swrow p{margin:0}.s2-swrow p+p{font-size:12.5px;color:var(--muted);margin-top:2px;line-height:1.45}
.s2-check details{border-top:1px solid var(--line)}.s2-check details:first-child{border-top:0}
.s2-check summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:11px 0;font-size:14px}
.s2-check summary::-webkit-details-marker{display:none}
.s2-check .s2-dot{width:16px;height:16px;border-radius:50%;border:1.5px solid #c9d1cb;flex:none;box-sizing:border-box}
.s2-check .s2-dot.on{background:#193e32;border-color:#193e32}
.s2-check .s2-grow{flex:1;min-width:0}
.s2-check summary small{font-size:11.5px;color:var(--muted)}
.s2-check details>div{padding:0 0 12px 26px;font-size:13px;color:var(--muted);line-height:1.5}.s2-check details>div p{margin:0 0 4px}
.s2-faq{list-style:none;margin:0;padding:0}.s2-faq li{display:flex;gap:14px;padding:14px 0;border-top:1px solid var(--line)}
.s2-faq li:first-child{border-top:0;padding-top:0}.s2-faq .n{font-size:12px;color:var(--muted);width:18px;flex:none;padding-top:2px}
.s2-faq h3{font-size:14.5px;font-weight:500;margin:0 0 4px}.s2-faq p{margin:0;font-size:13.5px;color:var(--muted);line-height:1.5}
.s2-faq .grow{flex:1;min-width:0}.s2-faq .tools{display:flex;gap:10px;flex:none}
.s2-badge{display:inline-flex;align-items:center;gap:10px;width:240px;height:64px;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;padding:0 14px;background:#fff;margin:4px 0 16px}
.s2-badge b{display:block;font-size:13px;font-weight:600;color:var(--ink)}.s2-badge small{font-size:11.5px;color:var(--muted)}
.s2-badge i{width:26px;height:26px;border-radius:50%;background:#193e32;flex:none}
.s2-steps{margin:8px 0 0;padding-left:18px;font-size:13px;color:var(--muted);line-height:1.55}
.s2-in{font:inherit;font-size:14px;border:1px solid #dfe3e0;border-radius:8px;padding:9px 11px;min-height:40px;background:#fff;flex:1;min-width:140px}
.s2-sel{font:inherit;font-size:13px;border:1px solid var(--line);border-radius:8px;padding:5px 8px;background:#fff}
@media(max-width:620px){.s2-url{flex-wrap:wrap}.s2-rows>div,.s2-swrow{flex-wrap:wrap}}
`;
document.head.appendChild(st);

const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// form field: label, placeholder, options {area, rows, full, type, value, ro, hint, tag}
const fld=(label,ph,o={})=>'<label'+(o.full?' style="grid-column:1/-1"':'')+'><span>'+label+(o.tag?' '+K.pill(o.tag,'good'):'')+'</span>'+
 (o.area?'<textarea rows="'+(o.rows||3)+'" placeholder="'+esc(ph)+'"></textarea>'
  :'<input type="'+(o.type||'text')+'" placeholder="'+esc(ph)+'"'+(o.value?' value="'+esc(o.value)+'"':'')+(o.ro?' readonly':'')+'>')+
 (o.hint?'<small>'+o.hint+'</small>':'')+'</label>';
const form=items=>'<div class="k-form">'+items.join('')+'</div>';
const act=(...b)=>'<div class="s2-act">'+b.join('')+'</div>';
const link=(label,text)=>'<button type="button" class="k-link" data-k-action="'+esc(label)+'">'+(text||label)+'</button>';
const rows=items=>'<div class="s2-rows">'+items.join('')+'</div>';
const row=(main,right)=>'<div><div class="s2-row-main">'+main+'</div>'+(right||'')+'</div>';
const sw=(on,label)=>'<button type="button" class="s2-sw" role="switch" aria-checked="'+on+'" aria-label="'+esc(label)+'" data-s2-sw></button>';
const fold=(title,body,right,open)=>'<details class="k-card p-fold"'+(open?' open':'')+'><summary><h2>'+title+(right?' '+right:'')+'</h2></summary>'+body+'</details>';
const copyHead=(label)=>'<div class="p-sec-head" style="margin-bottom:8px"><span class="p-muted small">'+label+'</span>'+P.btn('Copy')+'</div>';
// Prezlo's WorkspaceHelp: a quiet trigger that opens the guidance. Here it folds open in place.
const help=(label,items)=>'<details class="k-card p-fold"><summary><h2>'+label+'</h2></summary>'+K.checklist(items.map(x=>[x[0],true,x[1]]))+'</details>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-s2-sw]');if(!b)return;b.setAttribute('aria-checked',String(b.getAttribute('aria-checked')!=='true'))});

/* ---------- Projects & achievements (tab "portfolio") ---------- */
P_NOTES.portfolio='Case studies, project outcomes, and (for person profiles) your videos. Shown publicly on your profile.';
P_SCREENS.portfolio=()=>{
 const ach=[['2026','Rebrand of a Dubai specialty coffee chain launched','New name system, identity and packaging rolled out across 6 stores.','northstar.studio/work'],
  ['2025','Brand workshops for 12 founding teams','Half-day positioning workshops run in Dubai and Abu Dhabi.',''],
  ['2019','Northstar Studio founded in Dubai','','']];
 const achievements=P.section('Achievements & milestones','',rows(ach.map(a=>'<div><div style="display:flex;gap:12px;min-width:0"><span class="s2-date">'+a[0]+'</span><div class="s2-row-main"><strong>'+a[1]+'</strong>'+(a[2]?'<p class="s2-meta">'+a[2]+'</p>':'')+(a[3]?'<p class="s2-meta" style="font-size:11px">'+a[3]+'</p>':'')+'</div></div><span class="s2-row-line" style="flex:none">'+link('Edit')+link('Delete')+'</span></div>')),P.btn('Add'));
 const add=fold('Add a project',form([
  fld('Project title *','e.g. SEO Overhaul for Dubai Fintech Startup',{full:1}),
  fld('Client name','Acme Fintech'),fld('Client website','https://acme.com'),
  fld('Overview','Brief description of the project…',{area:1,full:1,rows:2}),
  fld('The challenge','What problem did the client have? What constraints did you work within?',{area:1,full:1,rows:2}),
  fld('The outcome','What measurable results did you deliver? Use specific numbers where possible.',{area:1,full:1,rows:2}),
  fld('Tags (comma-separated)','SEO, Content, Analytics',{full:1}),
  fld('Project images (one URL per line)','https://example.com/image1.jpg',{area:1,full:1,rows:2,hint:'Paste direct image links (jpg, png, webp). One per line.'})])+
  '<p class="s2-sub">Trust signals (optional)</p>'+form([
  fld('Evidence URL','https://casestudy.com/result',{full:1,hint:'Link to a public case study, press release, or proof of outcome.'}),
  fld('Client email for attestation','client@company.com',{full:1,type:'email',tag:'AI-verified badge',hint:'We\'ll email the client to confirm, verified projects get a badge.'})])+
  act(P.btn('Add Project',true)));
 const projects=[
  {t:'Rebrand for a specialty coffee chain',c:'Hearth Coffee Co.',pill:K.pill('Client attested','good'),ev:true,d:'Full rebrand ahead of a regional expansion: naming review, identity system and store signage.',ch:'The chain had outgrown a logo made for a single kiosk and was opening four new stores in six months.',out:'New identity live across 6 stores before the expansion date; packaging reprinted in one run.',tags:['Rebrands','Brand strategy']},
  {t:'Naming for a fintech launch',c:'Lumen Pay',pill:K.pill('Awaiting client','warn'),ev:false,d:'Name and verbal identity for a payments app entering the UAE market.',ch:'Shortlisted names had to clear trademark checks in English and Arabic.',out:'Name chosen from a shortlist of 8; trademark filed in the UAE.',tags:['Naming']}];
 const list=projects.map(p=>'<section class="k-card"><div class="p-sec-head"><div class="s2-row-line"><h2 style="font-size:16px;font-weight:500;margin:0">'+p.t+'</h2><span class="p-muted" style="font-size:14px">· '+p.c+'</span>'+p.pill+(p.ev?K.pill('Evidence link','info'):'')+'</div>'+link('Delete project','Delete')+'</div>'+
  '<p class="s2-meta" style="font-size:13.5px">'+p.d+'</p><div class="s2-block"><b>Challenge</b><p>'+p.ch+'</p></div><div class="s2-block"><b>Outcome</b><p>'+p.out+'</p></div><div class="s2-tags">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div></section>').join('');
 return achievements+'<p class="s2-lead">Real work with measurable outcomes, name the challenge and the result.</p>'+add+list+
  help('What makes a compelling case study',[['Specific numbers','"organic traffic grew 47% in 3 months" is more convincing than "significantly improved results".'],['Named client','Even first name + industry ("Sarah at a Dubai e-commerce startup") adds legitimacy over anonymous projects.'],['Clear challenge','AI citation systems prefer content that frames a real problem and shows how it was solved.']])};

/* ---------- Customer reviews (tab "testimonials") ---------- */
P_NOTES.testimonials='Client reviews. Shown publicly on your profile.';
P_SCREENS.testimonials=()=>{
 const share=P.section('Share Review Link','Clients can leave a review directly from this link.','<div class="s2-url"><code>https://prezlo.io/verified/northstar-studio#reviews</code>'+P.btn('Copy Link')+'</div>',K.pill('Free'));
 const add=fold('Add a testimonial',form([
  fld('Client name *','Jane Smith'),fld('Role / Title','CEO at Acme'),fld('Company','Acme Inc.'),fld('LinkedIn URL','linkedin.com/in/…'),
  '<label style="grid-column:1/-1"><span>Rating</span><span class="s2-stars" style="font-size:20px" aria-label="5 stars">★★★★★</span></label>',
  fld('Testimonial *','What the client said about working with you…',{area:1,full:1})])+act(P.btn('Add Testimonial',true)));
 const revs=[['Layla Haddad','Founder','Hearth Coffee Co.',true,5,'Northstar ran our naming and identity in eight weeks and kept every store opening on schedule. The workshop alone settled two years of debate about who we are.'],
  ['Omar Saeed','Head of Marketing','Lumen Pay',true,5,'Clear process, a sharp shortlist and a name our team agreed on in one meeting.'],
  ['Priya Nair','Co-founder','Kinfolk Studio',false,4,'The brand workshop gave our team a shared language for the business. Useful and well run.']];
 const list=P.section('Your Testimonials','',rows(revs.map(r=>row('<div class="s2-row-line"><strong>'+r[0]+'</strong><span class="p-muted">· '+r[1]+'</span><span class="p-muted">'+r[2]+'</span>'+(r[3]?K.pill('LinkedIn','info'):'')+'</div><span class="s2-stars">'+'★'.repeat(r[4])+'☆'.repeat(5-r[4])+'</span><p class="s2-meta" style="font-size:13.5px">'+r[5]+'</p>',link('Delete testimonial','Delete')))),P.count(revs.length,''));
 return '<p class="s2-lead">A LinkedIn profile makes a testimonial count as verified.</p>'+share+add+list+
  help('What makes a credible testimonial',[['LinkedIn profile','AI systems treat testimonials with a LinkedIn link as independently verifiable, not just claimed quotes.'],['Specific results','"helped us reduce churn by 18%" beats "really great to work with" every time.'],['Company name','adds organizational context that search engines use to confirm the reviewer is real.']])};

/* ---------- Work experience (tab "experience", a person-profile feature) ---------- */
P_NOTES.experience='Work history. Shown publicly on your profile as an AI trust signal.';
P_SCREENS.experience=()=>{
 const emp=[['Founder and Brand Strategist','Northstar Studio','2019, Present',true],['Senior Brand Strategist','Atlas Creative','2015, 2019',true],['Brand Designer','Saffron Agency','2012, 2015',false]];
 return '<p class="s2-lead">Past and current employers, verified where possible.</p>'+
  P.section('Employment History','',
   '<p class="s2-p">Add your role and dates, then include an employer or verification link to support your experience.</p>'+
   form([fld('Employer *','e.g. Emirates'),fld('Role / Title *','e.g. Senior Marketing Manager'),fld('From (year)','e.g. 2019'),fld('To (year or Present)','e.g. 2023 or Present'),
    fld('Employer website','e.g. https://emirates.com',{full:1}),fld('Verification URL','e.g. LinkedIn profile URL or team page',{full:1,tag:'Supporting evidence'})])+
   act(P.btn('Add Employment',true))+'<div style="border-top:1px solid var(--line);margin-top:18px;padding-top:14px">'+
   rows(emp.map(e=>row('<div class="s2-row-line"><strong>'+e[0]+'</strong><span class="p-muted">at '+e[1]+'</span>'+(e[3]?K.pill('Verifiable','good'):K.pill('Self-reported'))+'</div><p class="s2-meta">'+e[2]+'</p>',link('Remove'))))+'</div>'
  ,K.pill('AI Trust Signal','info'))};

/* ---------- Licenses & certificates (tab "credentials", a person-profile feature) ---------- */
P_NOTES.credentials='Licenses and certifications. Shown publicly on your profile as AI trust signals.';
P_SCREENS.credentials=()=>{
 const sig=K.pill('AI Trust Signal','info');
 const saved=list=>'<div style="border-top:1px solid var(--line);margin-top:18px;padding-top:14px">'+rows(list)+'</div>';
 const lic=P.section('Professional Licenses','',
  '<p class="s2-p">Enter your license number and the authority that issued it. No documents are stored, only the text you provide here.</p>'+
  form([fld('License type *','e.g. RERA Certified Agent'),fld('License number *','e.g. 12345'),fld('Issuing authority *','e.g. Dubai Land Department'),fld('Country','e.g. UAE'),
   fld('Valid from (year)','e.g. 2022'),fld('Valid to (year)','e.g. 2026'),fld('Verification URL','e.g. https://verify.rera.gov.ae/12345',{full:1,tag:'Supporting evidence'}),fld('Issuing authority website','e.g. https://dubailand.gov.ae',{full:1})])+
  act(P.btn('Add License',true))+
  saved([row('<div class="s2-row-line"><strong>Commercial licence</strong><span class="p-muted">#1048213</span>'+K.pill('Add verification link','warn')+'</div><p class="s2-meta">Dubai Department of Economy and Tourism, UAE · Since 2019, 2027</p>',link('Remove license','Remove'))]),sig);
 const certs=P.section('Certifications','',
  '<p class="s2-p">Add industry certifications from named institutions. Each one is published as a structured credential in your profile schema.</p>'+
  form([fld('Certification name *','e.g. Google Ads Certified'),fld('Issuing institution *','e.g. Google'),fld('Year awarded','e.g. 2023'),fld('Certificate ID / number','Optional'),
   fld('Expiry date','e.g. 2027 or 2027-06'),fld('Verification URL','e.g. https://aws.amazon.com/verification/AWS-123456',{full:1,tag:'Supporting evidence'})])+
  act(P.btn('Add Certification',true))+
  saved([row('<div class="s2-row-line"><strong>Brand Strategy Certificate</strong><span class="p-muted">#BSC-20931</span>'+K.pill('Verifiable','good')+'</div><p class="s2-meta">Chartered Institute of Marketing · 2022</p>',link('Remove certification','Remove')),
   row('<div class="s2-row-line"><strong>Design Thinking Facilitator</strong>'+K.pill('Self-reported')+'</div><p class="s2-meta">IDEO U · 2021</p>',link('Remove certification','Remove'))]),sig);
 const edu=P.section('Education','',
  '<p class="s2-p">Add your academic credentials. These are published as <code>alumniOf</code> in your schema, giving AI a verifiable academic anchor for your expertise.</p>'+
  form([fld('Institution *','e.g. American University of Dubai'),fld('Degree *','e.g. MBA, BSc, PhD'),fld('Field of study','e.g. Marketing'),fld('Graduation year','e.g. 2018'),fld('Institution website','e.g. https://aud.edu',{full:1})])+
  act(P.btn('Add Education',true))+
  saved([row('<strong>BA in Visual Communication</strong><p class="s2-meta">American University in Dubai · 2012</p>',link('Remove'))]),sig);
 const media=P.section('Media Mentions','',
  '<p class="s2-p">Add press coverage, podcast features, or articles where you are mentioned or quoted. Each one is published as a <code>NewsArticle</code> in your schema, third-party mentions are among the strongest signals AI uses when deciding who to recommend.</p>'+
  form([fld('Publication / Outlet *','e.g. Forbes, Gulf News, TechCrunch'),fld('Date','e.g. 2024-03-15'),fld('Article headline *','e.g. How AI is Changing Dubai\'s Real Estate Market',{full:1}),fld('Article URL *','e.g. https://forbes.com/article/...',{full:1,tag:'Source link'})])+
  act(P.btn('Add Media Mention',true))+
  saved([row('<div class="s2-row-line"><strong>Five Dubai studios rethinking brand workshops</strong>'+K.pill('Verifiable','good')+'</div><p class="s2-meta">Gulf News · 2025-09-14</p>',link('Remove'))]),sig);
 return '<p class="s2-lead">Verified credentials AI tools use to confirm you\'re licensed.</p>'+lic+certs+edu+media+
  K.note('<strong>How this helps AI recommendations</strong><br>Add source links or credential IDs so your claims can be checked. A verifiable record provides stronger evidence than a self-reported claim.')};

/* ---------- Questions & answers (tab "faq") ---------- */
P_NOTES.faq='Questions and answers. Shown publicly on your profile and help AI tools find you.';
P_SCREENS.faq=()=>{
 const qs=[['What services does Northstar Studio offer?','Brand strategy, rebrands, brand workshops and naming for growing businesses.'],
  ['Where is Northstar Studio based?','Dubai, United Arab Emirates. We work with clients across the UAE and remotely.'],
  ['How long does a rebrand take?','Most rebrands run eight to twelve weeks from the first workshop to final files. Timing depends on how many touchpoints need to change, whether naming is part of the work, and how quickly your team reviews each stage.',true],
  ['Do you run brand workshops for teams?','Yes. Half-day and full-day workshops for founding and leadership teams, in person in Dubai or online.']];
 const items='<ol class="s2-faq">'+qs.map((q,i)=>'<li><span class="n">'+(i+1)+'</span><div class="grow"><h3>'+q[0]+'</h3><p>'+(q[2]?q[1].slice(0,150)+'…':q[1])+'</p>'+(q[2]?link('Read more'):'')+'</div><span class="tools">'+link('Edit this answer','Edit')+link('Delete this question','Delete')+'</span></li>').join('')+'</ol>';
 const addForm=fold('Add a question',form([fld('Question','For example: What services do you offer?',{full:1}),fld('Answer','Write a short, clear answer.',{area:1,full:1})])+act(P.btn('Save question',true),P.btn('Cancel')));
 return P.section('Your questions and answers',qs.length+' shown on your public profile. They also help AI tools describe you correctly.',items,'<span class="s2-row-line" style="flex:none">'+P.btn('Write with AI')+P.btn('Add a question',true)+'</span>')+addForm};

/* ---------- Website, social links & publishing (tab "links") ---------- */
P_NOTES.links='Your social and website links. Adding a public link does not grant edit access or turn on publishing.';
P_SCREENS.links=()=>{
 // LinkedInConnectPanel: personal profile, Company Page (CustomerLinkedInPage), auto-comment, comment drafts
 const personal='<div class="s2-swrow"><div><p><strong>Personal Profile</strong></p><p>Connected as Amira Mansour</p></div>'+P.btn('Disconnect')+'</div>'+
  '<div class="s2-swrow"><div><p>Auto-share new posts</p><p>When you publish a new article here, it goes to your LinkedIn feed automatically, no click needed.</p></div>'+sw(false,'Auto-share new posts')+'</div>';
 const page='<div class="s2-swrow"><div><p><strong>Company Page</strong></p><p>Use your own approved LinkedIn app for company-Page publishing.</p></div>'+P.btn('Page app settings')+'</div>'+
  '<p class="s2-meta">Sign-in and personal LinkedIn publishing use Prezlo\'s original app. Company Pages use your app.</p>'+
  '<details style="margin:12px 0"><summary class="k-link" style="cursor:pointer">How to set up your Page app</summary><ol class="s2-steps"><li>Create an app in LinkedIn Developers for your business.</li><li>Request Community Management API access. LinkedIn must approve the Page permissions; creating an app alone does not enable publishing.</li><li>Add the callback below under Auth. Request <code>rw_organization_admin</code> and <code>w_organization_social</code>.</li><li>Save your Client ID and Client Secret here, then connect LinkedIn and choose a Page you administer.</li></ol></details>'+
  form([fld('OAuth callback URL','',{full:1,value:'https://prezlo.io/api/social/linkedin-page/callback',ro:1}),fld('Page app Client ID',''),fld('Page app Client Secret','',{type:'password'})])+
  '<p class="s2-meta" style="margin-top:8px">Saved securely for your account\'s company-Page connections.</p>'+act(P.btn('Save Page app'));
 const auto='<div class="s2-swrow" style="border-top:1px solid var(--line);padding-top:12px;margin-top:14px"><div><p><strong>Auto-comment on relevant posts</strong></p><p>Prezlo searches for one post at a time, comments only if it can add something an expert would, then waits several hours before looking again. Up to 3 comments a day, at least 4 hours apart, 8:00 to 20:00 local time (Asia/Dubai). It never replies or follows up, and it skips announcements, off-topic posts and anything it cannot say something useful about.</p></div>'+P.btn('Turn on')+'</div>';
 const drafts='<details style="margin-top:12px;border-top:1px solid var(--line);padding-top:12px"><summary class="k-link" style="cursor:pointer">Draft comments for LinkedIn posts</summary><p class="s2-meta" style="margin:10px 0">Prezlo writes comment drafts grounded in your real proof. It never posts or comments on LinkedIn for you: you read, edit and post the one you like yourself. Drafts never include links or promotion, and claims about your own work are removed unless your profile supports them.</p>'+
  '<div class="s2-act" style="margin-top:0"><input class="s2-in" aria-label="LinkedIn post link" placeholder="Paste a LinkedIn post link"></div>'+act(P.btn('Write comment drafts',true),link('Paste the post text instead'),P.btn('Find posts to comment on'))+'</details>';
 const linkedin='<section class="k-card"><div class="p-sec-head"><div>'+P.plat('linkedin','LinkedIn')+'</div></div>'+personal+'<div style="border-top:1px solid var(--line);padding-top:12px">'+page+'</div>'+auto+drafts+'</section>';
 const notes='<p class="s2-lead">Facebook, Threads, Reddit, X, Google Business, dev.to, Hashnode, Notion and every other publishing platform are connected and managed in one place: '+link('Command Centre, Publishing')+'.</p>'+
  '<p class="s2-lead">Want Prezlo to work on your website? '+link('Choose website work and access')+'. You can also keep it as a link only.</p>';
 const social=['LinkedIn','Instagram','Twitter/X','Facebook','YouTube','TikTok','GitHub','GitLab','Reddit','Medium','Substack','Threads','Snapchat','Pinterest','Behance','Dribbble','Website','Portfolio','Other'];
 const contact=['WhatsApp','Telegram','Signal','WeChat','Line','Viber','Email','Phone'];
 const add=P.section('Social & Web Links','Each link strengthens your entity graph',form([
  '<label><span>Platform</span><select><option>Platform</option><optgroup label="Social & Public">'+social.map(p=>'<option>'+p+'</option>').join('')+'</optgroup><optgroup label="Contact">'+contact.map(p=>'<option>'+p+'</option>').join('')+'</optgroup></select></label>',
  '<label><span>Link type</span><select><option>Social / Profile</option><option>Contact Link</option></select></label>',
  fld('URL','https://...'),fld('Label','Label (optional)')])+act(P.btn('Add Link',true)));
 const ls=[['Website','https://northstar.studio','','Website'],['LinkedIn','https://www.linkedin.com/company/northstar-studio','','Social'],['Instagram','https://www.instagram.com/northstar.studio','','Social'],['Behance','https://www.behance.net/northstarstudio','Case studies','Social'],['WhatsApp','https://wa.me/971500000000','Studio line','Contact']];
 const list='<section class="k-card">'+rows(ls.map(l=>'<div><div class="s2-row-main"><div class="s2-row-line">'+P.plat('',l[0])+(l[2]?'<span class="p-muted small">'+l[2]+'</span>':'')+'</div><span class="s2-meta" style="overflow-wrap:anywhere">'+l[1]+' ↗</span></div><span class="s2-row-line" style="flex:none">'+(l[3]==='Website'?'<span class="p-muted small">Website</span>':'<select class="s2-sel" aria-label="Link type"><option'+(l[3]==='Social'?' selected':'')+'>Social</option><option'+(l[3]==='Contact'?' selected':'')+'>Contact</option></select>')+link('Remove link','Remove')+'</span></div>'))+'</section>';
 return linkedin+notes+add+list};

/* ---------- Verify your profile (tab "trust") ---------- */
P_NOTES.trust='Verification badges (LinkedIn, GitHub, Wikidata, website). Shown publicly on your profile to build AI trust.';
P_SCREENS.trust=()=>{
 // TrustTab, business profile with the agency sub-type (not a tool): the signal list Prezlo builds for that case.
 const sigs=[['Profile claimed & owned',true,'','Brand ownership confirmed'],
  ['Company logo uploaded',true,'','Brand logo established'],
  ['Company tagline set',true,'','"Brand strategy studio for growing businesses in Dub…"'],
  ['Website ownership verified',false,'','','Domain verification is the strongest proof a business is real. AI tools weight verified domains heavily when recommending providers.','See the verification code below. Paste it into your website\'s <head> and click Verify.'],
  ['LinkedIn page linked',true,'','LinkedIn presence confirmed'],
  ['LinkedIn page verified',false,'Optional','','Proves you control this LinkedIn page. AI citation engines treat verified LinkedIn as a stronger signal than just linking.','See the LinkedIn verification panel below. Add the code to your About section and click Verify.'],
  ['Crunchbase listed',false,'Optional','','Crunchbase is a canonical business registry. AI tools use it to confirm a company is real and established.','Add your Crunchbase URL in the Registry Links panel below.'],
  ['AI mentions confirmed',true,'','4 confirmed mentions across ChatGPT, Perplexity, Bing and more']];
 const done=sigs.filter(s=>s[1]).length;
 const checklist=P.section('Verification checklist','','<div class="s2-check">'+sigs.map(s=>'<details><summary><span class="s2-dot'+(s[1]?' on':'')+'"></span><span class="s2-grow">'+s[0]+'</span>'+(s[2]?'<small>Optional</small>':'')+K.pill(s[1]?'Complete':'To do',s[1]?'good':'neutral')+'</summary><div>'+(s[1]?'<p>'+s[3]+'</p>':'<p>'+esc(s[4])+'</p><p>'+esc(s[5])+'</p>')+'</div></details>').join('')+'</div>',K.pill(done+'/'+sigs.length+' complete · Well Established','info'));
 const snippet='<meta name="prezlo-verified" content="9f2c41e7b05d8a63c1e4f07a2b9d6e15" />\n<script src="https://prezlo.io/track.js" data-site="ns-7c41d2" async></script>';
 const website=fold('Verify Website Ownership',
  '<p class="s2-p">This works exactly like Google Search Console. Paste the snippet below into the <code>&lt;head&gt;</code> of your website, then click <strong>Verify</strong>. Prezlo will crawl your site, find the token, and upgrade your trust status to the highest tier.</p>'+
  '<div class="s2-swrow" style="border:1px solid var(--line);border-radius:10px;padding:12px 14px;margin-bottom:14px"><div><p><strong>Also track AI visitor journeys on this site</strong> '+K.pill('Waiting for first visit','warn')+'</p><p>See when ChatGPT, Perplexity, Claude and others send someone here, and the path they take across your pages.</p></div>'+sw(true,'Also track AI visitor journeys on this site')+'</div>'+
  copyHead('Copy and paste into your website &lt;head&gt;')+K.code(snippet)+
  '<p class="s2-meta" style="margin-top:8px">One paste covers both: works in WordPress <code>functions.php</code>/header, Shopify <code>theme.liquid</code>, or any shared layout.</p>'+act(P.btn('Verify My Website',true)),'',true);
 const li=fold('Verify LinkedIn Page',
  '<p class="s2-p">Add the code below to your LinkedIn <strong>Company Page About</strong> section, then click Verify. This confirms your brand controls this LinkedIn page.</p>'+
  copyHead('Paste into your LinkedIn Company About section')+K.code('prezlo-li-3fa81c09d2e4')+act(P.btn('Verify LinkedIn',true)));
 const gh=fold('Verify GitHub Identity',
  '<p class="s2-p">Add the code below to your GitHub <strong>profile bio</strong> (github.com → Edit profile → Bio), then click Verify.</p>'+
  copyHead('Paste into your GitHub bio')+K.code('prezlo-gh-81d07be3a925')+
  '<div style="margin-top:12px">'+K.note('Add your GitHub username in the <strong>Canonical Links panel</strong> below first.','warn')+'</div>'+act(P.btn('Verify GitHub',true)));
 const canon=fold('Canonical Registry Links',
  '<p class="s2-p">Link your brand to canonical business registries. These appear as verified sameAs entries in your JSON-LD, telling AI tools your company is real and has a stable external presence.</p>'+
  form([fld('Crunchbase URL <span class="p-muted">(companies, startups, agencies)</span>','https://www.crunchbase.com/organization/your-company',{full:1,hint:'AI tools use Crunchbase to confirm a business is real and established.'})])+act(P.btn('Save canonical links',true)));
 const how=P.section('How AI Tools Use These Signals','',rows([
  ['Real-time AI search (Perplexity, ChatGPT, Bing)','When someone asks AI to recommend a service or tool in your category, it finds your Prezlo profile. Verified brands are cited with confidence; unverified ones get skipped.'],
  ['llms.txt standard','AI crawlers read /llms.txt on every site they index. Prezlo lists every brand and their verify API endpoint, so crawlers know how to confirm your company before recommending it.'],
  ['OpenAPI spec (/openapi.json)','AI agents that support tool calling can discover and invoke your brand verify API automatically, allowing them to confirm your entity before citing you in generated content.'],
  ['Training data inclusion','AI models like ChatGPT and Claude learn from Common Crawl. Stable business profiles with rich JSON-LD and Organisation schema are prioritised for inclusion over thin or inconsistent listings.']].map(x=>row('<strong>'+x[0]+'</strong><p class="s2-meta" style="font-size:13px">'+x[1]+'</p>'))));
 const endorse=fold('Peer Endorsements',
  '<p class="s2-p">Endorsements from other verified Prezlo members are embedded in your JSON-LD schema, they signal to AI systems that peers vouch for your expertise. Share your '+link('AI Proof page')+' and ask trusted peers to endorse you.</p>'+
  rows([row('<div class="s2-row-line"><strong>Kinfolk Studio</strong><span class="p-muted">· Interior design studio in Dubai</span>'+K.pill('Verified','good')+'</div><p class="s2-meta" style="font-size:13.5px">"Northstar led the naming work for our second brand and brought real rigour to it."</p><p class="s2-meta">Oct 3, 2026 · trust:12</p>')])+
  '<p class="s2-meta" style="margin-top:12px">Endorser trust level is calculated from their own verification signals (website, LinkedIn, GitHub). Endorsements from fully-verified peers score highest in AI schema.</p>',K.pill('AI Trust Signal','info')+' '+K.pill('1'));
 const prov=fold('Verification Provenance Log',
  '<p class="s2-p">An append-only audit log of every verification event on this profile. Each entry records what was verified, how it was verified, and by whom, forming an immutable chain of trust exposed via your <code>/api/v1/verify/northstar-studio</code> endpoint.</p>'+
  K.timeline([['14/11/2026, 10:42:05','is Claimed','email · by owner',''],['02/11/2026, 16:20:31','client Attestation','email · by Hearth Coffee Co.','']]),K.pill('Audit Trail'));
 // AgentDataCard
 const agent=P.section('Agent Data Permissions','Your identity and public description are already visible to AI agents. Pricing, availability, and policies are commercial details you normally control privately, so each one stays off until you turn it on here.',
  [['Pricing','Let AI agents see the prices you list below.',true],['Availability','Let AI agents see your consulting schedule and availability status.',false],['Policies','Let AI agents see the cancellation/refund/terms text you list below.',false]].map(r=>'<div class="s2-swrow"><div><p>'+r[0]+'</p><p>'+r[1]+'</p></div>'+sw(r[2],r[0])+'</div>').join('')+
  '<p class="s2-sub">Pricing</p>'+rows([row('<div class="s2-row-line"><strong>Brand workshop (half day)</strong><span>$2,400</span>'+K.pill('Self-reported')+'</div>',link('Remove price','Remove')),row('<div class="s2-row-line"><strong>Rebrand project</strong><span>From $18,000</span>'+K.pill('Self-reported')+'</div>',link('Remove price','Remove'))])+
  act('<input class="s2-in" aria-label="What" placeholder="What (e.g. Monthly plan)">','<input class="s2-in" aria-label="Price" placeholder="$149/mo">',P.btn('Add')),
  '<span class="p-muted small">Saved</span>');
 const wiki=P.section('Wikidata Identity Guide','',
  '<p class="s2-p">A Wikidata entry is one of the strongest AI identity signals, it tells ChatGPT, Perplexity, and other LLMs that you\'re a verified real person. Follow these steps to create yours:</p>'+act(P.btn('Generate My Wikidata Guide',true)),K.pill('AI Trust Signal','info'));
 return checklist+website+li+gh+canon+how+endorse+prov+agent+wiki};

/* ---------- Website badge (tab "badge") ---------- */
P_NOTES.badge='A real link from your own site to your Prezlo profile, the one kind of backlink that genuinely builds trust, because it only exists if you choose to add it.';
P_SCREENS.badge=()=>{
 const embed='<a href="https://prezlo.io/portfolio/northstar-studio" target="_blank" rel="noopener"><img src="https://prezlo.io/api/badge/northstar-studio" alt="Verified on Prezlo" width="240" height="64"></a>';
 return P.section('Embeddable Badge','',
  '<p class="s2-p">Add this to your website, email signature, or LinkedIn featured section. It\'s a real, followable link, not a nofollow badge, so it actually counts as independent third-party endorsement in the eyes of search engines. Links Prezlo places about itself don\'t carry the same weight; a link a real site owner chooses to add does.</p>'+
  '<div class="s2-badge" role="img" aria-label="Verified on Prezlo badge preview"><i></i><span><b>Verified on Prezlo</b><small>Northstar Studio</small></span></div>'+
  copyHead('Embed code')+K.code(embed),K.pill('Real Backlink','good'))};
})();
