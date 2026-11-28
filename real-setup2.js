/* Setup features, part 2: Projects & achievements, Customer reviews, Work experience, Licenses & certificates,
   Questions & answers, Website, social links & publishing, Verify your profile, Website badge.
   Every heading, label, placeholder, button and note is copied from Prezlo (client/src/pages/profile-detail.tsx and
   the components it renders). Only the look is new. Values are sample values for the demo profile.
   Styles for the s2- prefix live in polish.css (block "real-setup2.js"). */
(function(){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
// form field: label, placeholder, options {area, rows, full, type, value, ro, hint, tag}
const fld=(label,ph,o={})=>'<label'+(o.full?' style="grid-column:1/-1"':'')+'><span>'+label+(o.tag?' '+K.pill(o.tag,'good'):'')+'</span>'+
 (o.area?'<textarea rows="'+(o.rows||3)+'" placeholder="'+esc(ph)+'"></textarea>'
  :'<input type="'+(o.type||'text')+'" placeholder="'+esc(ph)+'"'+(o.value?' value="'+esc(o.value)+'"':'')+(o.ro?' readonly':'')+'>')+
 (o.hint?'<small>'+o.hint+'</small>':'')+'</label>';
const form=(items,cls)=>'<div class="k-form'+(cls?' '+cls:'')+'">'+items.join('')+'</div>';
const act=(...b)=>'<div class="s2-act">'+b.join('')+'</div>';
const link=(label,text)=>'<button type="button" class="k-link" data-k-action="'+esc(label)+'">'+(text||label)+'</button>';
// list rows on a fixed grid: cls picks the column template, cells are the columns, the last cell is the action column
const list=(cls,items)=>'<div class="s2-list '+cls+'">'+items.join('')+'</div>';
const r=(...cells)=>'<div class="s2-r">'+cells.join('')+'</div>';
const end=(...x)=>'<span class="s2-end">'+x.join('')+'</span>';
const main=(title,...lines)=>'<div class="s2-main">'+title+lines.filter(Boolean).join('')+'</div>';
const meta=t=>'<span class="s2-m">'+t+'</span>';
const sup=t=>'<p>'+t+'</p>';
const saved=html=>'<div class="s2-saved">'+html+'</div>';
const sw=(on,label)=>'<button type="button" class="s2-sw" role="switch" aria-checked="'+on+'" aria-label="'+esc(label)+'" data-s2-sw></button>';
const swrow=(title,text,ctrl,strong)=>'<div class="s2-swrow"><div><p class="s2-t'+(strong?' b':'')+'">'+title+'</p>'+(text?'<p>'+text+'</p>':'')+'</div>'+ctrl+'</div>';
const fold=(title,body,right,open)=>'<details class="k-card p-fold"'+(open?' open':'')+'><summary><h2>'+title+(right?' <span class="s2-fold-pills">'+right+'</span>':'')+'</h2></summary>'+body+'</details>';
const copyHead=label=>'<div class="s2-copyhead"><span class="s2-m">'+label+'</span>'+P.btn('Copy')+'</div>';
const intro=(...t)=>'<div class="s2-intro">'+t.map(x=>'<p>'+x+'</p>').join('')+'</div>';
// Prezlo's WorkspaceHelp: a quiet trigger that opens the guidance. Here it folds open in place.
const help=(label,items)=>'<details class="k-card p-fold"><summary><h2>'+label+'</h2></summary>'+K.checklist(items.map(x=>[x[0],true,x[1]]))+'</details>';
document.addEventListener('click',e=>{const b=e.target.closest('[data-s2-sw]');if(!b)return;b.setAttribute('aria-checked',String(b.getAttribute('aria-checked')!=='true'))});

/* ---------- Projects & achievements (tab "portfolio") ---------- */
P_NOTES.portfolio='Case studies, project outcomes, and (for person profiles) your videos. Shown publicly on your profile.';
P_SCREENS.portfolio=()=>{
 const ach=[['2026','Rebrand of a Dubai specialty coffee chain launched','New name system, identity and packaging rolled out across 6 stores.','northstar.studio/work'],
  ['2025','Brand workshops for 12 founding teams','Half-day positioning workshops run in Dubai and Abu Dhabi.',''],
  ['2019','Northstar Studio founded in Dubai','','']];
 const achievements=P.section('Achievements & milestones','',list('s2-ach',ach.map(a=>r(meta(a[0]),main('<strong>'+a[1]+'</strong>',a[2]&&sup(a[2]),a[3]&&meta(a[3])),end(link('Edit'),link('Delete'))))),P.btn('Add'));
 const add=fold('Add a project',form([
  fld('Project title *','e.g. SEO Overhaul for Dubai Fintech Startup',{full:1}),
  fld('Client name','Acme Fintech'),fld('Client website','https://acme.com'),
  fld('Overview','Brief description of the project…',{area:1,full:1,rows:2}),
  fld('The challenge','What problem did the client have? What constraints did you work within?',{area:1,full:1,rows:2}),
  fld('The outcome','What measurable results did you deliver? Use specific numbers where possible.',{area:1,full:1,rows:2}),
  fld('Tags (comma-separated)','SEO, Content, Analytics',{full:1}),
  fld('Project images (one URL per line)','https://example.com/image1.jpg',{area:1,full:1,rows:2,hint:'Paste direct image links (jpg, png, webp). One per line.'})])+
  '<p class="s2-sub">Trust signals (optional)</p>'+form([
  fld('Evidence URL','https://casestudy.com/result',{hint:'Link to a public case study, press release, or proof of outcome.'}),
  fld('Client email for attestation','client@company.com',{type:'email',tag:'AI-verified badge',hint:'We\'ll email the client to confirm, verified projects get a badge.'})])+
  act(P.btn('Add Project',true)));
 const projects=[
  {t:'Rebrand for a specialty coffee chain',c:'Hearth Coffee Co.',pill:K.pill('Client attested','good'),ev:true,d:'Full rebrand ahead of a regional expansion: naming review, identity system and store signage.',ch:'The chain had outgrown a logo made for a single kiosk and was opening four new stores in six months.',out:'New identity live across 6 stores before the expansion date; packaging reprinted in one run.',tags:['Rebrands','Brand strategy']},
  {t:'Naming for a fintech launch',c:'Lumen Pay',pill:K.pill('Awaiting client','warn'),ev:false,d:'Name and verbal identity for a payments app entering the UAE market.',ch:'Shortlisted names had to clear trademark checks in English and Arabic.',out:'Name chosen from a shortlist of 8; trademark filed in the UAE.',tags:['Naming']}];
 const cards=projects.map(p=>'<section class="k-card s2-proj"><div class="p-sec-head"><div><h2>'+p.t+'</h2><p>'+p.c+'</p></div>'+end(p.pill+(p.ev?K.pill('Evidence link','info'):''),link('Delete project','Delete'))+'</div>'+
  '<p class="s2-body">'+p.d+'</p><div class="s2-co"><div><b>Challenge</b><p>'+p.ch+'</p></div><div><b>Outcome</b><p>'+p.out+'</p></div></div><p class="s2-tags">'+p.tags.join(' · ')+'</p></section>').join('');
 return achievements+intro('Real work with measurable outcomes, name the challenge and the result.')+add+cards+
  help('What makes a compelling case study',[['Specific numbers','"organic traffic grew 47% in 3 months" is more convincing than "significantly improved results".'],['Named client','Even first name + industry ("Sarah at a Dubai e-commerce startup") adds legitimacy over anonymous projects.'],['Clear challenge','AI citation systems prefer content that frames a real problem and shows how it was solved.']])};

/* ---------- Customer reviews (tab "testimonials") ---------- */
P_NOTES.testimonials='Client reviews. Shown publicly on your profile.';
P_SCREENS.testimonials=()=>{
 const share=P.section('Share Review Link','Clients can leave a review directly from this link.','<div class="s2-url"><code>https://prezlo.io/verified/northstar-studio#reviews</code>'+P.btn('Copy Link')+'</div>',K.pill('Free'));
 const add=fold('Add a testimonial',form([
  fld('Client name *','Jane Smith'),fld('Role / Title','CEO at Acme'),fld('Company','Acme Inc.'),fld('LinkedIn URL','linkedin.com/in/…'),
  '<label style="grid-column:1/-1"><span>Rating</span><span class="s2-stars lg" aria-label="5 stars">★★★★★</span></label>',
  fld('Testimonial *','What the client said about working with you…',{area:1,full:1})])+act(P.btn('Add Testimonial',true)));
 const revs=[['Layla Haddad','Founder','Hearth Coffee Co.',true,5,'Northstar ran our naming and identity in eight weeks and kept every store opening on schedule. The workshop alone settled two years of debate about who we are.'],
  ['Omar Saeed','Head of Marketing','Lumen Pay',true,5,'Clear process, a sharp shortlist and a name our team agreed on in one meeting.'],
  ['Priya Nair','Co-founder','Kinfolk Studio',false,4,'The brand workshop gave our team a shared language for the business. Useful and well run.']];
 const rows=list('s2-rev',revs.map(x=>r(main('<strong>'+x[0]+'</strong>',meta(x[1]+' · '+x[2]),x[3]?'<span>'+K.pill('LinkedIn','info')+'</span>':''),main('<span class="s2-stars" aria-label="'+x[4]+' stars">'+'★'.repeat(x[4])+'☆'.repeat(5-x[4])+'</span>',sup(x[5])),end(link('Delete testimonial','Delete')))));
 const mine=P.section('Your Testimonials','A LinkedIn profile makes a testimonial count as verified.',rows,P.count(revs.length,''));
 return share+add+mine+
  help('What makes a credible testimonial',[['LinkedIn profile','AI systems treat testimonials with a LinkedIn link as independently verifiable, not just claimed quotes.'],['Specific results','"helped us reduce churn by 18%" beats "really great to work with" every time.'],['Company name','adds organizational context that search engines use to confirm the reviewer is real.']])};

/* ---------- Work experience (tab "experience", a person-profile feature) ---------- */
P_NOTES.experience='Work history. Shown publicly on your profile as an AI trust signal.';
P_SCREENS.experience=()=>{
 const emp=[['Founder and Brand Strategist','Northstar Studio','2019, Present',true],['Senior Brand Strategist','Atlas Creative','2015, 2019',true],['Brand Designer','Saffron Agency','2012, 2015',false]];
 return intro('Past and current employers, verified where possible.')+
  P.section('Employment History','Add your role and dates, then include an employer or verification link to support your experience.',
   form([fld('Employer *','e.g. Emirates'),fld('Role / Title *','e.g. Senior Marketing Manager'),fld('From (year)','e.g. 2019'),fld('To (year or Present)','e.g. 2023 or Present'),
    fld('Employer website','e.g. https://emirates.com',{full:1}),fld('Verification URL','e.g. LinkedIn profile URL or team page',{full:1,tag:'Supporting evidence'})],'s2-f4')+
   act(P.btn('Add Employment',true))+
   saved(list('s2-emp',emp.map(e=>r(main('<strong>'+e[0]+'</strong>',meta('at '+e[1])),meta(e[2]),'<span>'+(e[3]?K.pill('Verifiable','good'):K.pill('Self-reported'))+'</span>',end(link('Remove'))))))
  ,K.pill('AI Trust Signal','info'))};

/* ---------- Licenses & certificates (tab "credentials", a person-profile feature) ---------- */
P_NOTES.credentials='Licenses and certifications. Shown publicly on your profile as AI trust signals.';
P_SCREENS.credentials=()=>{
 const sig=K.pill('AI Trust Signal','info');
 const item=(title,id,pill,m,act)=>r(main('<strong>'+title+'</strong>',meta(m+(id?' · '+id:''))),'<span>'+(pill||'')+'</span>',end(act));
 const lic=P.section('Professional Licenses','Enter your license number and the authority that issued it. No documents are stored, only the text you provide here.',
  form([fld('License type *','e.g. RERA Certified Agent'),fld('License number *','e.g. 12345'),fld('Issuing authority *','e.g. Dubai Land Department'),fld('Country','e.g. UAE'),
   fld('Valid from (year)','e.g. 2022'),fld('Valid to (year)','e.g. 2026'),fld('Verification URL','e.g. https://verify.rera.gov.ae/12345',{full:1,tag:'Supporting evidence'}),fld('Issuing authority website','e.g. https://dubailand.gov.ae',{full:1})],'s2-f4')+
  act(P.btn('Add License',true))+
  saved(list('s2-cred',[item('Commercial licence','#1048213',K.pill('Add verification link','warn'),'Dubai Department of Economy and Tourism, UAE · Since 2019, 2027',link('Remove license','Remove'))])),sig);
 const certs=P.section('Certifications','Add industry certifications from named institutions. Each one is published as a structured credential in your profile schema.',
  form([fld('Certification name *','e.g. Google Ads Certified'),fld('Issuing institution *','e.g. Google'),fld('Year awarded','e.g. 2023'),fld('Certificate ID / number','Optional'),
   fld('Expiry date','e.g. 2027 or 2027-06'),fld('Verification URL','e.g. https://aws.amazon.com/verification/AWS-123456',{tag:'Supporting evidence'})],'s2-f4 s2-f4w')+
  act(P.btn('Add Certification',true))+
  saved(list('s2-cred',[item('Brand Strategy Certificate','#BSC-20931',K.pill('Verifiable','good'),'Chartered Institute of Marketing · 2022',link('Remove certification','Remove')),
   item('Design Thinking Facilitator','',K.pill('Self-reported'),'IDEO U · 2021',link('Remove certification','Remove'))])),sig);
 const edu=P.section('Education','Add your academic credentials. These are published as <code>alumniOf</code> in your schema, giving AI a verifiable academic anchor for your expertise.',
  form([fld('Institution *','e.g. American University of Dubai'),fld('Degree *','e.g. MBA, BSc, PhD'),fld('Field of study','e.g. Marketing'),fld('Graduation year','e.g. 2018'),fld('Institution website','e.g. https://aud.edu',{full:1})],'s2-f4')+
  act(P.btn('Add Education',true))+
  saved(list('s2-cred',[item('BA in Visual Communication','','','American University in Dubai · 2012',link('Remove'))])),sig);
 const media=P.section('Media Mentions','Add press coverage, podcast features, or articles where you are mentioned or quoted. Each one is published as a <code>NewsArticle</code> in your schema, third-party mentions are among the strongest signals AI uses when deciding who to recommend.',
  form([fld('Publication / Outlet *','e.g. Forbes, Gulf News, TechCrunch'),fld('Date','e.g. 2024-03-15'),fld('Article headline *','e.g. How AI is Changing Dubai\'s Real Estate Market',{full:1}),fld('Article URL *','e.g. https://forbes.com/article/...',{full:1,tag:'Source link'})],'s2-f2')+
  act(P.btn('Add Media Mention',true))+
  saved(list('s2-cred',[item('Five Dubai studios rethinking brand workshops','',K.pill('Verifiable','good'),'Gulf News · 2025-09-14',link('Remove'))])),sig);
 return intro('Verified credentials AI tools use to confirm you\'re licensed.')+lic+certs+edu+media+
  '<details class="k-card p-fold"><summary><h2>How this helps AI recommendations</h2></summary><p class="s2-body">Add source links or credential IDs so your claims can be checked. A verifiable record provides stronger evidence than a self-reported claim.</p></details>'};

/* ---------- Questions & answers (tab "faq") ---------- */
P_NOTES.faq='Questions and answers. Shown publicly on your profile and help AI tools find you.';
P_SCREENS.faq=()=>{
 const qs=[['What services does Northstar Studio offer?','Brand strategy, rebrands, brand workshops and naming for growing businesses.'],
  ['Where is Northstar Studio based?','Dubai, United Arab Emirates. We work with clients across the UAE and remotely.'],
  ['How long does a rebrand take?','Most rebrands run eight to twelve weeks from the first workshop to final files. Timing depends on how many touchpoints need to change, whether naming is part of the work, and how quickly your team reviews each stage.',true],
  ['Do you run brand workshops for teams?','Yes. Half-day and full-day workshops for founding and leadership teams, in person in Dubai or online.']];
 const items=list('s2-faq',qs.map((q,i)=>r(meta(String(i+1)),main('<strong>'+q[0]+'</strong>',sup(q[2]?q[1].slice(0,150)+'…':q[1]),q[2]?'<span>'+link('Read more')+'</span>':''),end(link('Edit this answer','Edit'),link('Delete this question','Delete')))));
 const addForm=fold('Add a question',form([fld('Question','For example: What services do you offer?',{full:1}),fld('Answer','Write a short, clear answer.',{area:1,full:1})])+act(P.btn('Save question',true),P.btn('Cancel')));
 return P.section('Your questions and answers',qs.length+' shown on your public profile. They also help AI tools describe you correctly.',items,end(P.btn('Write with AI'),P.btn('Add a question',true)))+addForm};

/* ---------- Website, social links & publishing (tab "links") ---------- */
P_NOTES.links='Your social and website links. Adding a public link does not grant edit access or turn on publishing.';
P_SCREENS.links=()=>{
 // LinkedInConnectPanel: personal profile, Company Page (CustomerLinkedInPage), auto-comment, comment drafts
 const personal='<div class="s2-blk">'+swrow('<strong>Personal Profile</strong>','Connected as Amira Mansour',P.btn('Disconnect'))+
  swrow('Auto-share new posts','When you publish a new article here, it goes to your LinkedIn feed automatically, no click needed.',sw(false,'Auto-share new posts'))+'</div>';
 const page='<div class="s2-blk">'+swrow('<strong>Company Page</strong>','Use your own approved LinkedIn app for company-Page publishing.',P.btn('Page app settings'))+
  '<p class="s2-m s2-note">Sign-in and personal LinkedIn publishing use Prezlo\'s original app. Company Pages use your app.</p>'+
  '<details class="s2-inline"><summary class="k-link">How to set up your Page app</summary><ol class="s2-steps"><li>Create an app in LinkedIn Developers for your business.</li><li>Request Community Management API access. LinkedIn must approve the Page permissions; creating an app alone does not enable publishing.</li><li>Add the callback below under Auth. Request <code>rw_organization_admin</code> and <code>w_organization_social</code>.</li><li>Save your Client ID and Client Secret here, then connect LinkedIn and choose a Page you administer.</li></ol></details>'+
  form([fld('OAuth callback URL','',{full:1,value:'https://prezlo.io/api/social/linkedin-page/callback',ro:1}),fld('Page app Client ID',''),fld('Page app Client Secret','',{type:'password'})],'s2-f2')+
  '<div class="s2-act">'+P.btn('Save Page app')+'<span class="s2-m">Saved securely for your account\'s company-Page connections.</span></div></div>';
 const auto='<div class="s2-blk">'+swrow('<strong>Auto-comment on relevant posts</strong>','Prezlo searches for one post at a time, comments only if it can add something an expert would, then waits several hours before looking again.'+
  '<details class="s2-more"><summary class="k-link">Show</summary>Up to 3 comments a day, at least 4 hours apart, 8:00 to 20:00 local time (Asia/Dubai). It never replies or follows up, and it skips announcements, off-topic posts and anything it cannot say something useful about.</details>',P.btn('Turn on'))+'</div>';
 const drafts='<div class="s2-blk"><details class="s2-inline"><summary class="k-link">Draft comments for LinkedIn posts</summary><p class="s2-m s2-note">Prezlo writes comment drafts grounded in your real proof. It never posts or comments on LinkedIn for you: you read, edit and post the one you like yourself. Drafts never include links or promotion, and claims about your own work are removed unless your profile supports them.</p>'+
  '<input class="s2-in" aria-label="LinkedIn post link" placeholder="Paste a LinkedIn post link">'+act(P.btn('Write comment drafts',true),P.btn('Find posts to comment on'),link('Paste the post text instead'))+'</details></div>';
 const linkedin='<section class="k-card s2-li"><div class="p-sec-head"><h2>'+P.plat('linkedin','LinkedIn')+'</h2></div>'+personal+page+auto+drafts+'</section>';
 const notes=intro('Facebook, Threads, Reddit, X, Google Business, dev.to, Hashnode, Notion and every other publishing platform are connected and managed in one place: '+link('Command Centre, Publishing')+'.',
  'Want Prezlo to work on your website? '+link('Choose website work and access')+'. You can also keep it as a link only.');
 const social=['LinkedIn','Instagram','Twitter/X','Facebook','YouTube','TikTok','GitHub','GitLab','Reddit','Medium','Substack','Threads','Snapchat','Pinterest','Behance','Dribbble','Website','Portfolio','Other'];
 const contact=['WhatsApp','Telegram','Signal','WeChat','Line','Viber','Email','Phone'];
 const ls=[['Website','https://northstar.studio','','Website'],['LinkedIn','https://www.linkedin.com/company/northstar-studio','','Social'],['Instagram','https://www.instagram.com/northstar.studio','','Social'],['Behance','https://www.behance.net/northstarstudio','Case studies','Social'],['WhatsApp','https://wa.me/971500000000','Studio line','Contact']];
 const rows=list('s2-lnk',ls.map(l=>r(main(P.plat('',l[0]),l[2]&&meta(l[2])),'<span class="s2-u">'+l[1]+' ↗</span>',
  '<span>'+(l[3]==='Website'?meta('Website'):'<select class="s2-sel" aria-label="Link type"><option'+(l[3]==='Social'?' selected':'')+'>Social</option><option'+(l[3]==='Contact'?' selected':'')+'>Contact</option></select>')+'</span>',end(link('Remove link','Remove')))));
 const add=P.section('Social & Web Links','Each link strengthens your entity graph','<div class="s2-addbar">'+form([
  '<label><span>Platform</span><select><option>Platform</option><optgroup label="Social & Public">'+social.map(p=>'<option>'+p+'</option>').join('')+'</optgroup><optgroup label="Contact">'+contact.map(p=>'<option>'+p+'</option>').join('')+'</optgroup></select></label>',
  '<label><span>Link type</span><select><option>Social / Profile</option><option>Contact Link</option></select></label>',
  fld('URL','https://...'),fld('Label','Label (optional)')])+P.btn('Add Link',true)+'</div>'+saved(rows));
 return linkedin+notes+add};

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
 const checklist=P.section('Verification checklist','','<div class="s2-check">'+sigs.map(s=>'<details><summary><span class="s2-dot'+(s[1]?' on':'')+'"></span><span class="s2-grow">'+s[0]+(s[2]?' <small>Optional</small>':'')+'</span>'+K.pill(s[1]?'Complete':'To do',s[1]?'good':'neutral')+'</summary><div>'+(s[1]?'<p>'+s[3]+'</p>':'<p>'+esc(s[4])+'</p><p>'+esc(s[5])+'</p>')+'</div></details>').join('')+'</div>',K.pill(done+'/'+sigs.length+' complete · Well Established','info'));
 const snippet='<meta name="prezlo-verified" content="9f2c41e7b05d8a63c1e4f07a2b9d6e15" />\n<script src="https://prezlo.io/track.js" data-site="ns-7c41d2" async></script>';
 const website=fold('Verify Website Ownership',
  '<p class="s2-body">This works exactly like Google Search Console. Paste the snippet below into the <code>&lt;head&gt;</code> of your website, then click <strong>Verify</strong>. Prezlo will crawl your site, find the token, and upgrade your trust status to the highest tier.</p>'+
  '<div class="s2-soft">'+swrow('<strong>Also track AI visitor journeys on this site</strong> '+K.pill('Waiting for first visit','warn'),'See when ChatGPT, Perplexity, Claude and others send someone here, and the path they take across your pages.',sw(true,'Also track AI visitor journeys on this site'))+'</div>'+
  copyHead('Copy and paste into your website &lt;head&gt;')+K.code(snippet)+
  '<p class="s2-m s2-note">One paste covers both: works in WordPress <code>functions.php</code>/header, Shopify <code>theme.liquid</code>, or any shared layout.</p>'+act(P.btn('Verify My Website',true)),'',true);
 const li=fold('Verify LinkedIn Page',
  '<p class="s2-body">Add the code below to your LinkedIn <strong>Company Page About</strong> section, then click Verify. This confirms your brand controls this LinkedIn page.</p>'+
  copyHead('Paste into your LinkedIn Company About section')+K.code('prezlo-li-3fa81c09d2e4')+act(P.btn('Verify LinkedIn',true)));
 const gh=fold('Verify GitHub Identity',
  '<p class="s2-body">Add the code below to your GitHub <strong>profile bio</strong> (github.com → Edit profile → Bio), then click Verify.</p>'+
  copyHead('Paste into your GitHub bio')+K.code('prezlo-gh-81d07be3a925')+
  '<div class="s2-gap">'+K.note('Add your GitHub username in the <strong>Canonical Links panel</strong> below first.','warn')+'</div>'+act(P.btn('Verify GitHub',true)));
 const canon=fold('Canonical Registry Links',
  '<p class="s2-body">Link your brand to canonical business registries. These appear as verified sameAs entries in your JSON-LD, telling AI tools your company is real and has a stable external presence.</p>'+
  form([fld('Crunchbase URL <span class="s2-m">(companies, startups, agencies)</span>','https://www.crunchbase.com/organization/your-company',{full:1,hint:'AI tools use Crunchbase to confirm a business is real and established.'})])+act(P.btn('Save canonical links',true)));
 const how=fold('How AI Tools Use These Signals',list('s2-how',[
  ['Real-time AI search (Perplexity, ChatGPT, Bing)','When someone asks AI to recommend a service or tool in your category, it finds your Prezlo profile. Verified brands are cited with confidence; unverified ones get skipped.'],
  ['llms.txt standard','AI crawlers read /llms.txt on every site they index. Prezlo lists every brand and their verify API endpoint, so crawlers know how to confirm your company before recommending it.'],
  ['OpenAPI spec (/openapi.json)','AI agents that support tool calling can discover and invoke your brand verify API automatically, allowing them to confirm your entity before citing you in generated content.'],
  ['Training data inclusion','AI models like ChatGPT and Claude learn from Common Crawl. Stable business profiles with rich JSON-LD and Organisation schema are prioritised for inclusion over thin or inconsistent listings.']].map(x=>'<div>'+main('<strong>'+x[0]+'</strong>',sup(x[1]))+'</div>')));
 const endorse=fold('Peer Endorsements',
  '<p class="s2-body">Endorsements from other verified Prezlo members are embedded in your JSON-LD schema, they signal to AI systems that peers vouch for your expertise. Share your '+link('AI Proof page')+' and ask trusted peers to endorse you.</p>'+
  list('s2-end-list',[r(main('<strong>Kinfolk Studio</strong>',meta('Interior design studio in Dubai')),main(sup('"Northstar led the naming work for our second brand and brought real rigour to it."'),meta('Oct 3, 2026 · trust:12')),end(K.pill('Verified','good')))])+
  '<p class="s2-m s2-note">Endorser trust level is calculated from their own verification signals (website, LinkedIn, GitHub). Endorsements from fully-verified peers score highest in AI schema.</p>',K.pill('AI Trust Signal','info')+' '+K.pill('1'));
 const prov=fold('Verification Provenance Log',
  '<p class="s2-body">An append-only audit log of every verification event on this profile. Each entry records what was verified, how it was verified, and by whom, forming an immutable chain of trust exposed via your <code>/api/v1/verify/northstar-studio</code> endpoint.</p>'+
  K.timeline([['14/11/2026, 10:42:05','is Claimed','email · by owner',''],['02/11/2026, 16:20:31','client Attestation','email · by Hearth Coffee Co.','']]),K.pill('Audit Trail'));
 // AgentDataCard
 const agent=P.section('Agent Data Permissions','Your identity and public description are already visible to AI agents. Pricing, availability, and policies are commercial details you normally control privately, so each one stays off until you turn it on here.',
  [['Pricing','Let AI agents see the prices you list below.',true],['Availability','Let AI agents see your consulting schedule and availability status.',false],['Policies','Let AI agents see the cancellation/refund/terms text you list below.',false]].map(x=>swrow(x[0],x[1],sw(x[2],x[0]),true)).join('')+
  '<p class="s2-sub">Pricing</p>'+list('s2-price',[r('<strong>Brand workshop (half day)</strong>','<span class="s2-v">$2,400</span>','<span>'+K.pill('Self-reported')+'</span>',end(link('Remove price','Remove'))),r('<strong>Rebrand project</strong>','<span class="s2-v">From $18,000</span>','<span>'+K.pill('Self-reported')+'</span>',end(link('Remove price','Remove')))])+
  '<div class="s2-act s2-pricebar"><input class="s2-in" aria-label="What" placeholder="What (e.g. Monthly plan)"><input class="s2-in" aria-label="Price" placeholder="$149/mo">'+P.btn('Add')+'</div>',
  '<span class="s2-m">Saved</span>');
 const wiki=P.section('Wikidata Identity Guide','A Wikidata entry is one of the strongest AI identity signals, it tells ChatGPT, Perplexity, and other LLMs that you\'re a verified real person. Follow these steps to create yours:',
  act(P.btn('Generate My Wikidata Guide',true)),K.pill('AI Trust Signal','info'));
 return checklist+website+li+gh+canon+how+endorse+prov+agent+wiki};

/* ---------- Website badge (tab "badge") ---------- */
P_NOTES.badge='A real link from your own site to your Prezlo profile, the one kind of backlink that genuinely builds trust, because it only exists if you choose to add it.';
P_SCREENS.badge=()=>{
 const embed='<a href="https://prezlo.io/portfolio/northstar-studio" target="_blank" rel="noopener"><img src="https://prezlo.io/api/badge/northstar-studio" alt="Verified on Prezlo" width="240" height="64"></a>';
 return P.section('Embeddable Badge','Add this to your website, email signature, or LinkedIn featured section. It\'s a real, followable link, not a nofollow badge, so it actually counts as independent third-party endorsement in the eyes of search engines. Links Prezlo places about itself don\'t carry the same weight; a link a real site owner chooses to add does.',
  '<div class="s2-badgegrid"><div class="s2-soft s2-badgebox"><div class="s2-badge" role="img" aria-label="Verified on Prezlo badge preview"><i></i><span><b>Verified on Prezlo</b><small>Northstar Studio</small></span></div></div>'+
  '<div>'+copyHead('Embed code')+K.code(embed)+'</div></div>',K.pill('Real Backlink','good'))};
})();
