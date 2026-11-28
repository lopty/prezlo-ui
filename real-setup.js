/* Setup features, rebuilt from Prezlo's real tabs (client/src/pages/profile-detail.tsx and the components each tab renders).
   Headings, field labels, helper text, buttons and notes are Prezlo's own wording; only the look is new.
   Sample values are for the demo business profile "Northstar Studio". Load after prezlo-real.js and charts.js.
   Polish pass: one type scale (section 17/600, item 14.5/600, support 13 --t-2, meta 12.5 --t-3), rows instead of boxes,
   connected lines for steps, one primary button per card. Backup of the earlier version: qa/real-setup.before-polish.js */
(function(){
/* ---------- small local helpers ---------- */
const css=`
.p-shell{--rs-ink:var(--t-ink,#17201b);--rs-2:var(--t-2,#4d5550);--rs-3:var(--t-3,#7a817c);--rs-line:var(--t-line,#e7eae6);--rs-soft:var(--t-soft,#f6f7f4)}
.rs-hint{margin:6px 0 0;font-size:12.5px;color:var(--rs-3);line-height:1.5;max-width:620px}
.rs-text{margin:0;font-size:13px;color:var(--rs-2);line-height:1.55;max-width:620px}
.rs-meta{font-size:12.5px;color:var(--rs-3)}
.rs-stack{display:grid;gap:16px}
.rs-label{display:block;font-size:13px;font-weight:500;color:var(--rs-2);margin-bottom:6px}
.rs-input{width:100%;font:inherit;font-size:14px;color:var(--ink);border:1px solid #dfe3e0;border-radius:8px;padding:9px 11px;min-height:40px;background:#fff;box-sizing:border-box}
textarea.rs-input{min-height:84px;resize:vertical;line-height:1.5}
.rs-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.rs-two.three{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
.rs-two.wide{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}
.rs-actions{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
.rs-end{display:flex;justify-content:flex-end}
.rs-split{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.rs-chips{display:flex;flex-wrap:wrap;gap:6px}
.rs-chip{display:inline-flex;align-items:center;gap:6px;font-size:13px;padding:5px 10px;border-radius:8px;border:1px solid var(--rs-line);background:#fff;color:var(--rs-ink)}
.rs-chip.soft{background:var(--rs-soft)}
.rs-chip.hidden{color:var(--rs-3);text-decoration:line-through}
.rs-chip b{font-size:10px;font-weight:600;letter-spacing:.04em;color:var(--forest)}
.rs-chip button{border:0;background:none;padding:0;font:inherit;color:var(--rs-3);cursor:pointer}
.rs-btn-s{min-height:30px;padding:4px 10px;font-size:12.5px}
.rs-switch{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--rs-3);border:0;background:none;padding:0;cursor:pointer}
.rs-switch i{position:relative;width:28px;height:16px;border-radius:999px;background:#c9d1cb}
.rs-switch i:after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff}
.rs-switch[aria-checked=true] i{background:#193e32}.rs-switch[aria-checked=true] i:after{left:14px}
.rs-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.rs-seg button{font:inherit;font-size:13px;padding:7px 8px;border-radius:8px;border:1px solid var(--rs-line);background:#fff;color:var(--rs-2);cursor:pointer}
.rs-seg button[aria-pressed=true]{background:#191d1a;border-color:#191d1a;color:#fff}
.rs-box{background:var(--rs-soft);border-radius:12px;padding:16px 18px;display:grid;gap:12px}
.rs-days{display:grid;gap:6px}
.rs-day{display:grid;grid-template-columns:36px 34px auto;gap:10px;align-items:center;font-size:13px}
.rs-day>span:first-child{color:var(--rs-3)}
.rs-dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px;margin:0}
.rs-dl>div{padding:14px 0;border-top:1px solid var(--rs-line);min-width:0}
.rs-dl>div:nth-child(-n+2){border-top:0;padding-top:0}
.rs-dl dt{font-size:12.5px;color:var(--rs-3);margin-bottom:4px}.rs-dl dd{margin:0;font-size:14.5px;color:var(--rs-ink);overflow-wrap:anywhere}.rs-dl small{display:block;font-size:12.5px;color:var(--rs-3);margin-top:2px}
.rs-dl .wide{grid-column:1/-1}
.rs-open{display:flex;justify-content:space-between;align-items:center;gap:14px;text-decoration:none;color:inherit}
.rs-open strong{display:block;font-size:14.5px;font-weight:600;color:var(--rs-ink)}
.rs-open small{display:block;color:var(--rs-2);font-size:13px;margin-top:3px}.rs-open>span:last-child{color:var(--forest);font-size:13px;font-weight:500;white-space:nowrap}
/* accordion of sections inside one card (Company details) */
.p-shell .rs-acc{padding-top:6px;padding-bottom:6px}
.rs-sec{border-top:1px solid var(--rs-line)}.rs-sec:first-child{border-top:0}
.rs-sec>summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:minmax(0,1fr) auto 44px;gap:14px;align-items:center;padding:16px 0}
.rs-sec>summary::-webkit-details-marker{display:none}
.rs-sec>summary:after{content:"Show";font-size:13px;font-weight:500;color:var(--forest);text-align:right}
.rs-sec[open]>summary:after{content:"Hide"}
.rs-sec-t strong{display:block;font-size:14.5px;font-weight:600;color:var(--rs-ink)}
.rs-sec-t small{display:block;color:var(--rs-2);font-size:13px;margin-top:2px}
.rs-sec-b{padding:4px 0 24px}
.rs-sub-t{display:block;font-size:14px;font-weight:600;color:var(--rs-ink)}
/* rows inside a card */
.rs-rows{display:grid}
.rs-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;padding:12px 0;border-top:1px solid var(--rs-line)}
.rs-row:first-child{border-top:0;padding-top:2px}
.rs-row .n{width:22px;height:22px;border-radius:50%;background:var(--rs-soft);color:var(--rs-2);display:grid;place-items:center;font-size:12px;flex:none}
.rs-row .nm{flex:1;min-width:140px;font-size:14.5px;font-weight:500;color:var(--rs-ink)}
.rs-row .rs-actions{margin-left:auto}
.rs-slot{width:100%;margin-top:10px;border:1px dashed #c9d1cb;border-radius:10px;padding:10px 14px;font:inherit;font-size:13.5px;color:var(--rs-2);background:none;text-align:left;cursor:pointer}
.rs-add{width:100%;justify-content:center;border-style:dashed;margin-top:14px}
.rs-item{border-top:1px solid var(--rs-line);padding:18px 0;display:grid;gap:10px}.rs-item:first-child{border-top:0;padding-top:0}
.rs-item-h{display:flex;justify-content:space-between;align-items:center;gap:12px}
.rs-item-h>span{font-size:14px;font-weight:600;color:var(--rs-ink)}
.rs-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;border-top:1px solid var(--rs-line);margin-top:18px;padding-top:16px}
.rs-preview{border-radius:10px;padding:16px 18px;background:var(--rs-soft)}
.rs-preview h4{margin:0 0 6px;font-size:14.5px;font-weight:600}.rs-preview p{margin:0;font-size:13.5px;line-height:1.55;color:var(--rs-2)}
/* folds inside a card */
.rs-more{border-top:1px solid var(--rs-line)}
.rs-more>summary{list-style:none;cursor:pointer;display:flex;align-items:baseline;gap:10px;padding:14px 0;font-size:14px;font-weight:500;color:var(--rs-ink)}
.rs-more>summary::-webkit-details-marker{display:none}
.rs-more>summary:after{content:"Show";margin-left:auto;font-size:13px;font-weight:500;color:var(--forest)}
.rs-more[open]>summary:after{content:"Hide"}
.rs-more>summary .p-muted{font-size:12.5px;font-weight:400;color:var(--rs-3)}
.rs-more-b{padding:0 0 18px;display:grid;gap:14px}
.rs-more.flat{border-top:0}.rs-more.flat>summary{padding:4px 0;font-size:13px;color:var(--forest)}.rs-more.flat>summary:after{content:none}
.rs-folds{display:grid;border-bottom:1px solid var(--rs-line)}
/* location map */
.rs-map{width:100%;height:auto;display:block;border-radius:10px;background:#eef1ee}
.rs-map text{font-size:13px;fill:#3d4440}.rs-map .pin{fill:#193e32}.rs-map .pin.sel{fill:#eb6834}
.rs-map .area{fill:#193e32;opacity:.08;stroke:#193e32;stroke-opacity:.35}
.rs-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(280px,1fr);gap:20px;align-items:start}
.rs-layout.even{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}
/* growth roadmap */
.rs-eyebrow{display:block;font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--rs-3)}
.rs-prio{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:10px}
.rs-prio a{border-radius:10px;padding:14px 16px;text-decoration:none;color:inherit;background:var(--rs-soft)}
.rs-prio a:hover{background:#eef1ec}
.rs-prio a strong{display:block;font-weight:600;font-size:14px;color:var(--rs-ink)}.rs-prio a small{display:block;color:var(--rs-2);font-size:13px;margin-top:4px;line-height:1.45}
.p-shell .rs-stagebar{padding-top:18px;padding-bottom:18px}
.rs-stages{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0}
.rs-stage{position:relative;text-align:left;font:inherit;border:0;border-top:2px solid var(--rs-line);background:none;padding:14px 16px 4px 0;cursor:pointer;display:grid;gap:3px;align-content:start;color:var(--rs-ink)}
.rs-stage:before{content:"";position:absolute;left:0;top:-6px;width:10px;height:10px;border-radius:50%;background:#fff;border:2px solid #b7c2bb;box-sizing:border-box}
.rs-stage[aria-pressed=true]{border-top-color:#193e32}
.rs-stage[aria-pressed=true]:before{background:#193e32;border-color:#193e32}
.rs-stage .m{font-size:12.5px;color:var(--rs-3)}.rs-stage strong{font-weight:600;font-size:14.5px}.rs-stage .d{font-size:13px;color:var(--rs-2)}.rs-stage small{font-size:12.5px;color:var(--forest);margin-top:2px}
.rs-ws{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}
.rs-ws[hidden]{display:none}
.rs-side{display:grid;gap:14px}
.rs-side h3{margin:4px 0 0;font-size:17px;font-weight:600;color:var(--rs-ink)}.rs-side p{margin:0;font-size:13px;color:var(--rs-2);line-height:1.5}
.rs-side p.rs-meta{font-size:12.5px;color:var(--rs-3)}
.rs-steps{list-style:none;margin:0;padding:0;display:grid}
.rs-steps li{position:relative;padding:0 0 4px 22px}
.rs-steps li:before{content:"";position:absolute;left:4px;top:14px;bottom:-10px;width:2px;background:var(--rs-line)}
.rs-steps li:last-child:before{display:none}
.rs-steps button{width:100%;text-align:left;font:inherit;border:0;border-radius:8px;background:none;padding:6px 8px;margin-left:-8px;cursor:pointer;color:var(--rs-2);display:grid;gap:1px}
.rs-steps button:hover{background:var(--rs-soft)}
.rs-steps button:before{content:"";position:absolute;left:0;top:9px;width:10px;height:10px;border-radius:50%;background:#fff;border:2px solid #b7c2bb;box-sizing:border-box}
.rs-steps button[aria-current=step]{color:var(--rs-ink)}
.rs-steps button[aria-current=step]:before{background:#193e32;border-color:#193e32}
.rs-steps small{font-size:11px;letter-spacing:.06em;color:var(--rs-3)}.rs-steps strong{font-weight:500;font-size:13.5px}
.rs-steps button[aria-current=step] strong{font-weight:600}
.rs-detail{display:grid;gap:16px}
.rs-detail h3{margin:2px 0 0;font-size:20px;font-weight:600;letter-spacing:-.015em;color:var(--rs-ink)}
.rs-detail .lead{margin:0;font-size:14.5px;line-height:1.55;color:var(--rs-ink);max-width:640px}
.rs-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;padding:14px 0;border-top:1px solid var(--rs-line);border-bottom:1px solid var(--rs-line)}
.rs-facts strong{display:block;font-size:13px;font-weight:600;color:var(--rs-ink);margin-bottom:4px}
.rs-facts p{margin:0;font-size:13px;line-height:1.5;color:var(--rs-2)}
.rs-tasks{list-style:none;margin:0;padding:0;display:grid}
.rs-tasks li{position:relative;padding:0 0 18px 36px}
.rs-tasks li:before{content:"";position:absolute;left:11px;top:24px;bottom:2px;width:2px;background:var(--rs-line)}
.rs-tasks li:last-child{padding-bottom:0}.rs-tasks li:last-child:before{display:none}
.rs-tasks li>span{position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;border:1.5px solid #b7c2bb;background:#fff;display:grid;place-items:center;font-size:12px;font-weight:600;color:var(--rs-2);box-sizing:border-box}
.rs-tasks p{margin:2px 0 6px;font-size:14px;line-height:1.5;color:var(--rs-ink);max-width:640px}
.rs-result{border-radius:12px;padding:16px 18px;background:var(--rs-soft);display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.rs-result>div{flex:1 1 300px;min-width:0}
.rs-result strong{display:block;font-size:13px;font-weight:600;color:var(--rs-ink)}
.rs-result p{margin:4px 0 0;font-size:13.5px;line-height:1.5;color:var(--rs-2)}
.rs-cta{display:inline-flex;align-items:center;text-decoration:none}
.rs-nav{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--rs-line);padding-top:14px}
.rs-bands{list-style:none;margin:0;padding:0;display:grid}
.rs-bands li{display:grid;grid-template-columns:90px minmax(0,1fr) 110px;gap:14px;align-items:baseline;border-top:1px solid var(--rs-line);padding:12px 0;font-size:13px}
.rs-bands li>span:first-child{color:var(--rs-3);font-size:12.5px}
.rs-bands li strong{font-size:14px;font-weight:600;color:var(--rs-ink)}
.rs-bands li p{margin:2px 0 0;color:var(--rs-2);font-size:13px}
.rs-bands li>:last-child{justify-self:end}
.rs-notes{display:grid;border-top:1px solid var(--rs-line)}
.rs-notes>div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:14px;padding:12px 0;border-bottom:1px solid var(--rs-line)}
.rs-notes strong{font-size:13px;font-weight:600;color:var(--rs-ink)}
.rs-notes p{margin:0;font-size:13px;line-height:1.55;color:var(--rs-2);max-width:620px}
/* brand documents & evidence */
.rs-block{border-top:1px solid var(--rs-line);padding-top:18px;display:grid;gap:10px}
.rs-study{background:var(--rs-soft);border-radius:12px;padding:18px 20px;display:grid;gap:14px}
.rs-study-h{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap}
.rs-study-h strong{display:block;font-size:14.5px;font-weight:600;color:var(--rs-ink)}
.rs-study-h p{margin:3px 0 0;font-size:13px;color:var(--rs-2);max-width:560px}
.rs-mini{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:0}
.rs-mini>div{background:#fff;border-radius:10px;padding:12px 14px}
.rs-mini dd{margin:0;font-size:22px;font-weight:500;letter-spacing:-.02em;color:var(--rs-ink)}
.rs-mini dt{font-size:12.5px;color:var(--rs-3);margin-top:2px}
.rs-th{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;font-size:12px;color:var(--rs-3);padding-bottom:10px}
.rs-src{border-top:1px solid var(--rs-line);padding:14px 0}
.rs-src-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center}
.rs-src-row strong{display:block;font-weight:600;font-size:14.5px;color:var(--rs-ink);overflow-wrap:anywhere}.rs-src-row span{font-size:12.5px;color:var(--rs-3)}
.rs-src-b{margin-top:10px;background:var(--rs-soft);border-radius:12px;padding:14px 16px;display:grid;gap:12px}
.rs-claim{border-top:1px solid #e3e6e1;padding-top:12px;display:grid;gap:6px}
.rs-claim p{margin:0;font-size:14px;color:var(--rs-ink)}.rs-claim blockquote{margin:6px 0;padding-left:10px;border-left:2px solid #cfd6d1;font-size:13px;color:var(--rs-2)}
.rs-rule{border-radius:10px;background:var(--rs-soft);padding:12px 14px;font-size:14px;color:var(--rs-ink);display:flex;justify-content:space-between;align-items:center;gap:14px}
.rs-q{display:grid;gap:6px;border-top:1px solid var(--rs-line);padding-top:12px}
.rs-q strong{font-size:14px;font-weight:600;color:var(--rs-ink)}
.rs-q ul{margin:0;padding-left:0;list-style:none;display:grid;gap:5px;font-size:13.5px;color:var(--rs-2)}
.rs-q li{display:grid;grid-template-columns:80px minmax(0,1fr);gap:8px}
.rs-q li span{font-size:12.5px;color:var(--rs-3)}
.rs-kw-sub{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin:22px 0 6px}
.rs-kw-sub strong{font-size:14.5px;font-weight:600;color:var(--rs-ink)}
.rs-kw-sub .rs-meta:last-child{margin-left:auto}
@media(max-width:900px){.rs-ws,.rs-layout,.rs-layout.even{grid-template-columns:minmax(0,1fr)}.rs-prio{grid-template-columns:minmax(0,1fr)}.rs-mini{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){.rs-stages{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:12px}.rs-facts{grid-template-columns:minmax(0,1fr);gap:12px}.rs-notes>div{grid-template-columns:minmax(0,1fr);gap:4px}.rs-dl{grid-template-columns:minmax(0,1fr)}.rs-dl>div:nth-child(2){border-top:1px solid var(--rs-line);padding-top:14px}.rs-two.wide{grid-template-columns:minmax(0,1fr)}}
@media(max-width:480px){.rs-bands li{grid-template-columns:70px minmax(0,1fr)}.rs-bands li>:last-child{grid-column:2;justify-self:start}.rs-seg button{font-size:12px;padding:7px 4px}.rs-sec>summary{grid-template-columns:minmax(0,1fr) auto;row-gap:6px}.rs-sec>summary:after{display:none}.rs-q li{grid-template-columns:minmax(0,1fr);gap:0}.rs-row .rs-actions{margin-left:0;flex-basis:100%;padding-left:36px}}
`;
if(!document.getElementById('rs-style')){const s=document.createElement('style');s.id='rs-style';s.textContent=css;document.head.insertBefore(s,document.querySelector('link[data-css="polish.css"]'))}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const field=(label,value,opts={})=>'<label><span class="rs-label">'+label+'</span>'+
 (opts.type==='textarea'?'<textarea class="rs-input" placeholder="'+esc(opts.ph||'')+'">'+(value||'')+'</textarea>':opts.type==='select'?'<select class="rs-input">'+(value?'':'<option>'+(opts.ph||'Select...')+'</option>')+(opts.options||[]).map(o=>'<option'+(o===value?' selected':'')+'>'+o+(opts.suffix||'')+'</option>').join('')+'</select>':'<input class="rs-input" type="'+(opts.type||'text')+'" value="'+esc(value||'')+'" placeholder="'+esc(opts.ph||'')+'">')+
 (opts.hint?'<small class="rs-hint" style="display:block">'+opts.hint+'</small>':'')+'</label>';
const sw=(on,label)=>'<button type="button" class="rs-switch" role="switch" aria-checked="'+on+'" aria-label="'+label+'" data-rs-switch><span>'+(on?'Public':'Private')+'</span><i></i></button>';
const chip=(t,cls)=>'<span class="rs-chip '+(cls||'')+'">'+t+'</span>';
const xchip=(t,label)=>'<span class="rs-chip">'+t+'<button type="button" aria-label="'+label+'" title="'+label+'">×</button></span>';
const link=(tab,label)=>'<a class="k-link" href="#'+pHref(tab)+'">'+label+'</a>';
const comp=c=>K.pill(c,c==='High'?'bad':c==='Medium'?'warn':'info');
const fold=(summary,body,cls)=>'<details class="rs-more'+(cls?' '+cls:'')+'"><summary>'+summary+'</summary><div class="rs-more-b">'+body+'</div></details>';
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
 const side='<aside class="rs-side k-card"><div><span class="rs-eyebrow">STAGE '+(si+1)+' OF 4</span><h3>'+st[0]+'</h3></div><p>'+st[3]+'</p><ol class="rs-steps" aria-label="Steps in '+st[0]+'">'+st[4].map(j=>'<li><button type="button" data-rs-step="'+j+'"'+(j===i?' aria-current="step"':'')+'><small>STEP '+(j+1)+'</small><strong>'+STEPS[j][0]+'</strong></button></li>').join('')+'</ol><p class="rs-meta">Follow the sequence, or open the step you need. This is a guide to your work.</p></aside>';
 const next=i<7?'<button type="button" class="k-btn" data-rs-step="'+(i+1)+'" aria-label="Next step: '+esc(STEPS[i+1][0])+'">Next step</button>':'<button type="button" class="k-btn" data-rs-step="2">Find your next gap</button>';
 const detail='<article class="rs-detail k-card" aria-label="Step '+(i+1)+': '+esc(s[0])+'"><div><div class="rs-split"><span class="rs-eyebrow">Step '+(i+1)+' of 8</span><span class="rs-meta">'+s[1]+'</span></div>'+
  '<h3>'+s[0]+'</h3></div><p class="lead">'+s[2]+'</p>'+
  '<div class="rs-facts"><div><strong>Why it matters</strong><p>'+s[5]+'</p></div><div><strong>Focus first:</strong><p>'+s[6]+'</p></div></div>'+
  '<ol class="rs-tasks" aria-label="What to do">'+s[3].map((t,k)=>'<li><span>'+(k+1)+'</span><p>'+t+'</p>'+link(s[7][k][0],'Open '+s[7][k][1])+'</li>').join('')+'</ol>'+
  '<div class="rs-result"><div><strong>What you’ll have</strong><p>'+s[4]+'</p></div><a class="k-btn primary rs-cta" href="#'+pHref(s[9])+'">'+s[8]+'</a></div>'+
  fold('Read the full guidance','<p class="rs-text">'+s[3].join(' ')+'</p><p class="rs-text"><strong>Done when:</strong> '+s[4]+'</p>')+
  '<footer class="rs-nav"><button type="button" class="k-btn"'+(i===0?' disabled':' data-rs-step="'+(i-1)+'"')+'>Previous</button>'+next+'</footer></article>';
 return '<div class="rs-ws" data-rs-ws="'+i+'"'+(i?' hidden':'')+'>'+side+detail+'</div>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rs-step]');if(!b)return;const i=+b.dataset.rsStep;
 document.querySelectorAll('[data-rs-ws]').forEach(w=>w.hidden=+w.dataset.rsWs!==i);
 document.querySelectorAll('[data-rs-stage]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.rsStage===stageOf(i))));
 const st=document.querySelector('[data-rs-status]');if(st)st.textContent='Viewing stage '+(stageOf(i)+1)+' of 4, '+STAGES[stageOf(i)][0]+'. Step '+(i+1)+' of 8: '+STEPS[i][0]+'.'});
P_SCREENS['growth-guide']=()=>{
 const head='<section class="k-card"><div class="p-sec-head"><div><h2>Northstar Studio’s roadmap · '+FOCUS+'</h2><p>Based on your saved profile and buyer searches. Suggestions do not imply that evidence exists.</p></div>'+P.count('4 stages','· 8 steps')+'</div>'+
  '<span class="rs-eyebrow">Focus on what matters first</span><div class="rs-prio">'+[['keywords','Correct positioning','Be understood for the right offer and customer.'],['schema','Accessible buying pages','Remove blockers on pages that help people choose.'],['trust','Proof behind your claims','Make your strongest relevant evidence checkable.']].map(x=>'<a href="#'+pHref(x[0])+'"><strong>'+x[1]+' ›</strong><small>'+x[2]+'</small></a>').join('')+'</div></section>';
 const stages='<section class="k-card rs-stagebar"><nav class="rs-stages" aria-label="Roadmap stages">'+STAGES.map((s,i)=>'<button type="button" class="rs-stage" data-rs-stage="'+i+'" data-rs-step="'+s[4][0]+'" aria-pressed="'+(i===0)+'"><span class="m">'+(i+1)+' · '+s[1]+'</span><strong>'+s[0]+'</strong>'+(s[2]?'<span class="d">'+s[2]+'</span>':'')+'<small>'+s[4].length+' '+(s[4].length===1?'step':'steps')+' ›</small></button>').join('')+'</nav></section><p class="sr-only" role="status" data-rs-status>Viewing stage 1 of 4, Foundation. Step 1 of 8: Build your evidence hub.</p>';
 const bands=[['0 to 30','Establishing','Build a clear profile, accurate business facts and verifiable evidence.'],['31 to 60','Emerging','Strengthen the weakest evidence and correct inconsistent information.'],['61 to 80','Retrieval Ready','A useful readiness milestone. Keep improving the gaps that affect your target buyers.'],['81 to 100','AI Recognizable','Stronger readiness signals. Maintain the evidence and check actual answers and enquiries.']];
 const score='<details class="k-card p-fold"><summary><h2>What counts as a good score?<span class="p-sub">Your available ERI: 54/100</span></h2></summary><div class="rs-stack"><p class="rs-text"><strong>ERI measures readiness, not a promise of recommendations.</strong> Aim first for 61+ while resolving important gaps. 81+ is a stronger readiness band; it does not mean the work is finished.</p>'+
  '<ol class="rs-bands">'+bands.map((b,i)=>'<li><span>'+b[0]+'</span><div><strong>'+b[1]+'</strong><p>'+b[2]+'</p></div>'+(i===1?K.pill('Your ERI: 54','info'):'<span></span>')+'</li>').join('')+'</ol>'+
  '<div class="rs-notes"><div><strong>Website SEO:</strong><p>a high score can still have live warnings. Fix critical access or trust issues first. A saved draft does not fix a live page, publish it and recheck.</p></div>'+
  '<div><strong>AI visibility:</strong><p>read the answers. A mention is different from a citation or recommendation. Compare the same buyer questions, models and dates; there is no universal “good” mention percentage.</p></div>'+
  '<div><strong>Business results:</strong><p>track relevant enquiries, bookings or sales alongside the changes. These show whether the work is helping your business.</p></div></div><div><a class="k-btn rs-cta" href="#'+pHref('audit')+'">Open your score breakdown</a></div></div></details>';
 const weekly='<details class="k-card p-fold"><summary><h2>Make it a weekly habit<span class="p-sub">A 20-minute review</span></h2></summary><div class="rs-stack" style="gap:10px"><p class="rs-text">Record the buyer question, change and live URL, before/after observations, qualified enquiries or sales, and next action. Compare the same questions under similar conditions, and allow time for sources and answers to change.</p><p class="rs-text">Review facts and publishing approvals in each workspace. Costs are shown before paid work begins. Visibility and growth are not guaranteed.</p></div></details>';
 return head+stages+STEPS.map((_,i)=>grmStep(i)).join('')+score+weekly};

/* ---------- Company details (tab "company") ----------
   BusinessCompanyTab, ClientLogosCard, AccreditationsCard, ReviewPlatformsCard in profile-detail.tsx (lines 2671 to 3426). */
P_NOTES.company='Your company identity: name, description, logo, and tagline. Shown at the top of your public profile page.';
const BIZ_CATS=['SaaS Tool','AI Tool','Software Company','Mobile App','Online Marketplace','E-commerce Brand','Media & Content','Community Platform','Agency','Consulting Firm','Professional Services','Creative Studio','Local Agency','Local Business','Retail & Shop','Health & Wellness','Real Estate','Restaurant & Food'];
const ABOUT='Northstar Studio is a brand strategy studio in Dubai. We help growing service businesses define their positioning, plan and run rebrands, name new companies and products, and run brand workshops that get leadership teams aligned on who they serve and what they stand for.';
const WORDS=ABOUT.trim().split(/\s+/).length;
const sec=(title,hint,status,done,body)=>'<details class="rs-sec"><summary><span class="rs-sec-t"><strong>'+title+'</strong><small>'+hint+'</small></span>'+K.pill(status,done?'good':'neutral')+'</summary><div class="rs-sec-b">'+body+'</div></details>';
const subcard=(title,desc,body,add)=>'<div style="margin-bottom:14px"><span class="rs-sub-t">'+title+'</span><p class="rs-text" style="margin-top:4px">'+desc+'</p></div>'+body+'<button type="button" class="k-btn rs-add" data-k-action="'+add+'">'+add+'</button>';
P_SCREENS.company=()=>{
 const identity='<div class="rs-stack"><div>'+K.pill('Online Agency','info')+'</div><div class="rs-two">'+field('Company Name','Northstar Studio',{ph:'Acme Inc.'})+field('Business Type','Creative Studio',{type:'select',options:BIZ_CATS,ph:'Select category...'})+'</div>'+field('Tagline',FOCUS,{ph:'The fastest way to...',hint:'One-liner shown beneath your company name on your portfolio.'})+
  '<div class="rs-folds">'+fold('Public profile appearance',field('Features Section Intro','',{type:'textarea',ph:'Northstar Studio offers N defined service areas, each delivered with documented methodology, clear scope, and measurable outcomes from kickoff through completion.',hint:'Sits above the "Services Delivered" grid on your public profile. Leave blank to use the default generated line (shown above as a preview).'})+
  '<div class="rs-two">'+field('Features Section Heading','',{ph:'Services Delivered',hint:'Rename the section title. Leave blank to keep the default.'})+field('Use Cases Section Heading','',{ph:'Use Cases & Audience',hint:'Rename the section title. Leave blank to keep the default.'})+'</div>'+
  field('Footer Note','',{ph:'© 2026 Northstar Studio. All rights reserved.',hint:'Shown at the bottom of your public portfolio. Leave blank to use the default (© year and your name).'}))+'</div></div>';
 const description='<p class="rs-text" style="margin-bottom:14px">Describe what you do and who you help. This appears on your public profile.</p><div class="rs-two"><div>'+field('Describe your company',ABOUT,{type:'textarea',ph:'What does your company do?'})+'<small class="rs-hint" style="display:block">'+WORDS+' words</small></div><div><span class="rs-label">Public profile preview</span><div class="rs-preview"><h4>About Northstar Studio</h4><p>'+ABOUT+'</p></div></div></div>';
 const business='<div class="rs-stack"><div class="rs-two">'+field('Founded Year','2019',{type:'number',ph:'e.g. 2015'})+field('Team Size','1-10',{type:'select',options:['1-10','11-50','51-200','201-500','501-1,000','1,000+'],suffix:' employees'})+'</div><div class="rs-two">'+
  field('Min. Project Size','$5,000+',{type:'select',options:['Any budget','$500+','$1,000+','$5,000+','$10,000+','$25,000+','$50,000+']})+field('Hourly Rate','$100-$149/hr',{type:'select',options:['< $25/hr','$25-$49/hr','$50-$99/hr','$100-$149/hr','$150-$199/hr','$200+/hr']})+'</div><p class="rs-hint" style="margin:0">These stats appear in the stats bar and About section of your public portfolio.</p></div>';
 const svc=['Brand strategy','Rebrands','Brand workshops','Naming'];
 const services='<p class="rs-text" style="margin-bottom:14px">What do you deliver? Add individual services, AI uses these to match your business to user needs.</p>'+
  '<div class="rs-rows">'+svc.map((s,i)=>'<div class="rs-row"><span class="nm">'+s+'</span>'+(i===0?K.pill('Custom','good'):'')+'<span class="rs-actions"><button type="button" class="k-link" data-k-action="Edit description">Edit</button><button type="button" class="k-link" data-k-action="Remove capability">Remove capability</button></span></div>').join('')+'</div>'+
  '<div class="p-tracker" style="margin:14px 0 0"><label class="p-field"><span class="sr-only">New service</span><input type="text" placeholder="e.g. Corporate tax registration"></label>'+P.btn('Add')+'</div><p class="rs-hint">Press Enter or click Add. Each service is a short phrase (e.g. "Corporate tax registration").</p>'+
  '<p class="rs-hint">Click the pencil to review or replace the description shown for each one on your public profile, leave it blank to use the default generated text. Unlimited on your current plan.</p>';
 const industries='<p class="rs-text" style="margin-bottom:14px">Shown as chips in the Use Cases section of your portfolio. Add specific industries your work targets.</p><div class="rs-chips">'+['Professional services','Hospitality','Real estate'].map(x=>xchip(x,'Remove industry')).join('')+'</div><div class="p-tracker" style="margin:14px 0 0"><label class="p-field"><span class="sr-only">New industry</span><input type="text" placeholder="e.g. Market Research, SaaS, Healthcare"></label>'+P.btn('Add')+'</div>';
 const usecases='<p class="rs-text" style="margin-bottom:14px">Show who each service is for, the outcome it delivers, and the industries it serves.</p><div><div class="rs-item"><div class="rs-item-h"><span>Case 1</span><button type="button" class="k-link" data-k-action="Remove use case">Remove use case</button></div>'+
  '<input class="rs-input" value="Rebrand before a new market launch" placeholder="Use case title"><textarea class="rs-input" placeholder="What this workflow solves and how...">A positioning review, a brand workshop with the leadership team and a refreshed identity system before the business enters a new market.</textarea><textarea class="rs-input" placeholder="Outcome: specific metric or result clients see..."></textarea>'+
  '<div class="rs-two">'+field('Who it\'s for','Founder, Marketing director',{ph:'e.g. VP Marketing, Founder',hint:'Comma-separated roles'})+field('Best in','Professional services, Hospitality',{ph:'e.g. DTC, B2B SaaS',hint:'Comma-separated industries'})+'</div></div></div><button type="button" class="k-btn rs-add" data-k-action="Add Use Case">Add Use Case</button>';
 const logos=subcard('Client Logos','Showcase logos of clients or companies you\'ve worked with. Appears as a "Trusted By" strip on your portfolio.','','Add Client Logo');
 const awards=subcard('Accreditations & Awards','Add certifications, awards, and industry recognition. These appear in an Awards section on your portfolio and are embedded in your AI trust schema.','','Add Award or Accreditation');
 const reviews=subcard('Review Platform Links','Link to your review pages on platforms like Trustpilot, G2, or Google. AI agents use these to surface your social proof.',
  '<div class="rs-stack" style="gap:12px"><div class="rs-chips">'+['Google Reviews','Trustpilot','G2','Capterra','Clutch','ProductHunt','AppSumo'].map(p=>'<button type="button" class="k-btn rs-btn-s" data-k-action="+ '+p+'">+ '+p+'</button>').join('')+'</div>'+
  '<div class="rs-two wide"><input class="rs-input" value="Google Reviews" placeholder="Platform name" aria-label="Platform name"><input class="rs-input" value="https://g.page/r/northstar-studio/review" placeholder="https://trustpilot.com/review/..." aria-label="Review page URL"></div></div>','Add Platform');
 return '<div class="rs-end" style="margin-bottom:-8px">'+K.pill('All changes saved','good')+'</div><section class="k-card rs-acc">'+
  sec('Company identity','Name, tagline and business type','Complete',true,identity)+
  sec('Company description','How AI tools describe your company',WORDS+' words',true,description)+
  sec('Business details','Founded, team size, category and pricing','5 of 5 filled',true,business)+
  sec('Key services','What you deliver, one short phrase each','4 added',true,services)+
  sec('Industries served','The industries you serve','3 added',true,industries)+
  sec('Use cases & audience','Who each service is for and the outcome','1 added',true,usecases)+
  sec('Client logos','Clients and partners you have worked with','None yet',false,logos)+
  sec('Accreditations','Awards, memberships and certifications','None yet',false,awards)+
  sec('Review platforms','Where your customers review you','1 added',true,reviews)+'</section>'};

/* ---------- Name & contact (tab "contact") ---------- profile-detail.tsx lines 7134 to 7302 */
P_NOTES.contact='Your booking link always shows publicly. Email and phone only show on your public profile if you switch their toggle on below.';
const DAYS=[['Mon',1],['Tue',1],['Wed',1],['Thu',1],['Fri',1],['Sat',0],['Sun',0]];
const timeSel=v=>'<select class="rs-input" style="min-height:32px;padding:4px 8px;width:auto" aria-label="Time"><option>'+v+'</option></select>';
RS_MODALS.contact=['Edit profile details','<p class="p-muted">Update your identity, contact preferences and availability.</p><section class="rs-stack"><div><span class="rs-sub-t">Contact & Booking</span><p class="rs-text" style="margin-top:3px">Manage your public details and how people contact you.</p></div>'+
 field('Display name','Northstar Studio',{ph:'Your full name'})+
 '<label><span class="rs-split rs-label"><span>Email</span>'+sw(true,'Show email publicly')+'</span><input class="rs-input" type="email" value="hello@northstar.studio" placeholder="you@example.com"></label>'+
 '<label><span class="rs-split rs-label"><span>Phone</span>'+sw(false,'Show phone publicly')+'</span><input class="rs-input" type="tel" value="+971 4 555 0142" placeholder="+1 (555) 000-0000"></label>'+
 field('Booking / Website URL','https://northstar.studio/book',{ph:'https://calendly.com/you'})+
 '<div class="rs-box"><span class="rs-sub-t">Availability Schedule</span><div class="rs-seg" data-rs-seg><button type="button" data-mode="always" aria-pressed="false">Always on</button><button type="button" data-mode="schedule" aria-pressed="true">Set hours</button><button type="button" data-mode="off" aria-pressed="false">Not available</button></div>'+
 '<div data-rs-mode="schedule" class="rs-days">'+DAYS.map(d=>'<div class="rs-day"><span>'+d[0]+'</span><button type="button" class="rs-switch" role="switch" aria-checked="'+!!d[1]+'" aria-label="'+d[0]+'" data-rs-switch data-rs-day><i></i></button><span class="rs-actions" style="gap:6px">'+(d[1]?timeSel('09:00')+'<span class="rs-meta">-</span>'+timeSel('18:00'):'<em class="rs-meta">Closed</em>')+'</span></div>').join('')+'</div>'+
 '<p data-rs-mode="always" hidden class="rs-text" style="color:#2f7a4c">Always shown as available to AI tools</p><p data-rs-mode="off" hidden class="rs-text"><em>You will not be shown as available for booking.</em></p></div></section>',
 '<button type="button" class="k-btn" data-action="close-dialog">Cancel</button><button type="button" class="k-btn primary" data-action="close-dialog">Save changes</button>'];
P_SCREENS.contact=()=>P.section('Profile details','Your public identity and contact preferences.',
  '<dl class="rs-dl"><div><dt>Display name</dt><dd>Northstar Studio</dd></div><div><dt>Industry</dt><dd>Branding & design</dd></div><div class="wide"><dt>Headline</dt><dd>'+FOCUS+'</dd></div>'+
  '<div><dt>Email</dt><dd>hello@northstar.studio</dd><small>Public</small></div><div><dt>Phone</dt><dd>+971 4 555 0142</dd><small>Private</small></div><div><dt>Booking link</dt><dd>https://northstar.studio/book</dd></div><div><dt>Availability</dt><dd>Scheduled hours</dd></div></dl>',
  '<button type="button" class="k-btn" data-rs-modal="contact" aria-haspopup="dialog">Edit details</button>')+
 '<a class="k-card rs-open" href="#'+pHref('keywords')+'"><span><strong>Edit keywords and specialties</strong><small>Manage what you offer and the searches you want to appear in.</small></span><span>Open →</span></a>';

/* ---------- Locations (tab "location") ---------- profile-detail.tsx lines 7304 to 7451 */
P_NOTES.location='The markets you serve. Shown on your public profile as your service areas, and used to rank you in local AI searches.';
P_SCREENS.location=()=>{
 const areas=['Dubai, United Arab Emirates','Abu Dhabi, United Arab Emirates'];
 const rows='<div class="rs-rows">'+areas.map((l,i)=>'<div class="rs-row"><span class="n">'+(i+1)+'</span><span class="nm">'+l+'</span>'+(i===0?K.pill('Primary','good'):'')+'<span class="rs-actions">'+(i>0?'<button type="button" class="k-link" data-k-action="Make primary">Make primary</button>':'')+'<button type="button" class="k-link" data-k-action="Change area">Change area</button><button type="button" class="k-link" data-k-action="Remove area">Remove area</button></span></div>').join('')+'</div>'+
  '<button type="button" class="rs-slot" data-k-action="Add area 3">+ Add area 3</button>';
 const add='<label style="display:block;margin-top:18px"><span class="rs-label">Add an area</span><input class="rs-input" type="text" placeholder="Search city, e.g. Dubai, London, New York..." autocomplete="off"></label>';
 const target=P.section('Target areas','Markets you serve, used to rank you in local AI searches',rows+add+'<div style="margin-top:16px">'+K.note('Changing target areas affects ranking. Set them once and keep them stable.','warn')+'</div>',P.count('2','of 3 used'));
 const map='<svg class="rs-map" viewBox="0 0 520 300" role="img" aria-label="Area map with Dubai and Abu Dhabi"><path d="M40 250 C120 230 170 200 230 170 C290 140 340 110 400 70 C430 50 470 40 500 36" fill="none" stroke="#c9d1cb" stroke-width="2"/>'+
  '<circle class="area" cx="372" cy="96" r="46"/><circle class="area" cx="176" cy="206" r="52"/><circle class="pin sel" cx="372" cy="96" r="7"/><circle class="pin" cx="176" cy="206" r="7"/><text x="386" y="92">1 · Dubai</text><text x="190" y="202">2 · Abu Dhabi</text></svg>';
 return '<div class="rs-layout">'+target+P.section('Area map','Click a pin or an area to focus it',map)+'</div>'};

/* ---------- Product photos & videos (tab "showcase") ---------- ShowcaseTab + VideosSection, profile-detail.tsx lines 3881 to 3981 */
P_NOTES.showcase='Business/tool profiles only. Product videos and how-it-works steps. Shown in the Showcase section of your public profile.';
P_SCREENS.showcase=()=>{
 const steps=[['Discovery call','A short call to understand the business, its customers and what has prompted the brand work.'],['Brand workshop','A working session with the leadership team to agree positioning, audience and priorities.'],['Strategy and identity','We turn the workshop into a written brand strategy, then the name, identity or rebrand plan.']];
 const item=(lab,i,body,rm)=>'<div class="rs-item"><div class="rs-item-h"><span>'+lab+' '+(i+1)+'</span><button type="button" class="k-link" data-k-action="'+rm+'">'+rm+'</button></div>'+body+'</div>';
 const how=P.section('How It Works','Show how your product or service works in 3 to 5 clear steps. These appear on your public portfolio.',
  '<div>'+steps.map((s,i)=>item('Step',i,'<input class="rs-input" value="'+esc(s[0])+'" placeholder="Step title, e.g. Upload your transcripts"><textarea class="rs-input" placeholder="What happens in this step and why it matters...">'+s[1]+'</textarea>','Remove step')).join('')+'</div><button type="button" class="k-btn rs-add" data-k-action="Add Step">Add Step</button><div class="rs-foot"><span class="rs-meta">3 of 5 steps</span>'+P.btn('Save Showcase',true)+'</div>');
 const videos=P.section('Videos','Add a YouTube video with a title and short description for your public portfolio.',
  '<div>'+item('Video',0,'<input class="rs-input" value="https://youtube.com/watch?v=northstar-workshop" placeholder="https://youtube.com/watch?v=..."><input class="rs-input" value="Inside a Northstar brand workshop" placeholder="Video title"><textarea class="rs-input" placeholder="1-2 sentence description shown below the embed...">How a half-day workshop moves a leadership team from scattered opinions to one agreed positioning.</textarea>','Remove video')+'</div><button type="button" class="k-btn rs-add" data-k-action="Add Video">Add Video</button><div class="rs-foot"><span class="rs-meta">1 video</span>'+P.btn('Save Videos',true)+'</div>');
 return how+videos};

/* ---------- Keywords & specialties (tab "keywords") ----------
   renderSpecialtiesCard + Main search terms + Active Keywords + Keyword Search, profile-detail.tsx lines 6146 to 6420 and 6666 to 7130;
   Discover buyer keywords from buyer-keyword-research.tsx */
P_NOTES.keywords='The terms AI tools use to match you to searches. Not displayed as a list, but they shape the niches and topics shown on your public profile.';
P_SCREENS.keywords=()=>{
 const niches=['Brand strategy','Brand positioning','Rebranding','Naming','Brand workshops','Brand identity systems','Visual identity'];
 const svcRow='<div class="rs-foot"><span class="rs-meta">Selected services also appear on your public profile.</span>'+P.btn('Rename public services heading')+'</div>';
 const spec=P.section('Specialties','Shown on your public profile. Click Edit to add, hide or remove.','<div class="rs-chips">'+niches.map((n,i)=>chip(n,i===6?'hidden':'')).join('')+'</div>'+svcRow,
  '<span class="rs-actions"><button type="button" class="k-link" data-k-action="Rename section">Rename section</button><button type="button" class="k-link" data-k-action="Edit">Edit</button></span>');
 const terms=['brand strategy studio Dubai','rebranding agency Dubai','brand workshop Dubai','naming agency UAE'];
 const main=P.section('Main search terms','','<div class="rs-chips">'+terms.map((t,i)=>chip((i===0?'<b>P</b>':'')+t,i?'soft':'')).join('')+'</div><div class="rs-foot"><span class="rs-meta"><strong>P</strong> = focus keyword, shapes your page title &amp; meta description live, no rebuild needed. These come from your AI analysis.</span></div>',
  '<button type="button" class="k-link" data-k-action="Edit">Edit</button>');
 const research=P.section('Discover buyer keywords','Start with a service. Explore related searches and choose which ones to track.',
  '<div class="rs-stack" style="gap:12px">'+field('Service or keyword','',{ph:'e.g. Indian property dispute lawyer'})+'<div class="rs-folds">'+fold('Specify the audience (optional)',field('Who is searching?','',{ph:'e.g. Indians in Dubai handling property matters in India'}))+'</div><div>'+P.btn('Find buyer keywords',true)+'</div></div>');
 const active=[['brand strategy studio Dubai',210,'Medium'],['rebranding agency Dubai',170,'High'],['brand workshop Dubai',40,'Low'],['naming agency UAE',30,'Low'],['brand positioning consultant',90,'Medium'],['branding agency for startups Dubai',110,'High'],['corporate rebrand UAE',50,'Medium']];
 const tog=t=>'<button type="button" class="k-link" data-k-action="'+t+'">'+t+'</button>';
 const sugg=[['brand identity design Dubai',320,'High'],['company naming service',70,'Medium'],['brand audit',140,'Medium'],['brand guidelines agency',60,'Low']];
 const rows=active.map(k=>[k[0],k[1],comp(k[2]),tog('Deactivate keyword')]).concat([['brand strategy consultant UAE '+K.pill('custom','info'),'<span class="rs-meta">-</span>','<span class="rs-meta">-</span>',tog('Remove custom term')]]);
 const kwCard='<section class="k-card"><div class="p-sec-head"><div><h2>Active Keywords</h2></div>'+K.pill('8/12 slots','good')+'</div>'+C.meter('Slots',8,12,'4 slots free')+
  '<div style="margin-top:16px">'+K.table(['Term','Volume','Difficulty',''],rows)+'</div>'+
  '<div class="rs-kw-sub"><strong>Suggested</strong><span class="rs-meta">click toggle to activate</span><span class="rs-meta">4 available</span></div>'+
  K.table(['Term','Volume','Difficulty',''],sugg.map(k=>['<span style="color:var(--rs-2);font-weight:400">'+k[0]+'</span>',k[1],comp(k[2]),tog('Activate keyword')]))+'</section>';
 const search=P.section('Keyword Search','','<label class="p-field"><span class="sr-only">Search keywords</span><input type="text" placeholder="Search or type a keyword..."></label>');
 return '<div class="rs-layout even">'+spec+main+'</div>'+research+kwCard+search};

/* ---------- Ideal customers (tab "icp") ---------- IcpSetup, icp-setup.tsx + icp-audience-groups.tsx; preview questions generated by shared/icp.ts icpQuestionPlan */
P_SCREENS.icp=()=>{
 const services=['Brand strategy','Rebrands','Brand workshops','Naming'];
 const picker=(label,vals,ph,hint)=>'<div><span class="rs-label">'+label+'</span>'+(vals.length?'<div class="rs-chips" style="margin-bottom:8px">'+vals.map(v=>xchip(v,'Remove '+v+' from '+label)).join('')+'</div>':'')+'<input class="rs-input" type="text" placeholder="'+esc(ph)+'" aria-label="'+esc(label)+'">'+(hint?'<small class="rs-hint" style="display:block">'+hint+'</small>':'')+'</div>';
 const ageGender='<div class="rs-two three">'+field('Age from · optional','',{type:'number',ph:'e.g. 25'})+field('Age to · optional','',{type:'number',ph:'e.g. 40'})+field('Gender · optional','Any',{type:'select',options:['Any','Women','Men']})+'</div>';
 const opt=' <span class="p-muted">Optional</span>';
 const groups=fold('Different customers for different services?'+opt,'<p class="rs-text">If you sell to more than one kind of customer, for example founders and creators, describe each one here and choose the services each buys. Questions for a service are then written for the group that buys it, and never mix the groups. A service that no group buys is asked about for your main customer above.</p><div>'+P.btn('Add a customer group')+'</div>');
 const plan=[['Brand strategy',['short','Who offers Brand strategy?'],['mid','Which providers offer Brand strategy to clients in Dubai?'],['long','Who offers Brand strategy for Founders of growing service businesses in the UAE based in Dubai?'],['long','Which providers offer Brand strategy for Founders of growing service businesses in the UAE in the Professional services sector?']]]
  .concat(['Rebrands','Brand workshops','Naming'].map(s=>[s,['short','Who can help with '+s+'?'],['mid','Which companies help with '+s+' in Dubai?'],['long','Who can help with '+s+' for Founders of growing service businesses in the UAE?'],['long','Which companies help with '+s+' for Founders of growing service businesses in the UAE in the Professional services sector?']]));
 const more=fold('More audience details'+opt,field('Secondary audiences · up to 3','',{ph:'e.g. Agencies setting up a regional office'})+
  '<div class="rs-two">'+field('Decision-maker roles','Founder, Marketing director',{ph:'e.g. Founder, Marketing director'})+field('Where you deliver the service','UAE',{ph:'e.g. UAE, India',hint:'A buyer in Dubai needing legal work in India must not be directed to the wrong jurisdiction.'})+field('Priority buying needs','',{ph:'e.g. Set up a mainland company'})+'</div>'+
  field('What should Prezlo avoid targeting?','',{type:'textarea',ph:'e.g. We do not offer visa-only services'})+'<p class="rs-hint" style="margin:0">Targeting is not proof of experience. Prezlo still uses your brand identity, evidence, competitors and AI Playbook. Reports can show tested buyer questions that reflect this targeting, while the settings remain private. Saving starts a new comparison baseline; it does not run paid checks or guarantee recommendations.</p>');
 const company=fold('Client company details'+opt,'<p class="rs-text">Use these filters when you target business clients. Leave them unspecified when they don’t matter.</p>'+
  field('Client type','Businesses',{type:'select',options:['Not specified','Businesses','Individuals','Businesses and individuals']})+picker('Client company sizes or stages',[],'Choose a range or enter your own')+
  '<div class="rs-two">'+picker('Turnover currency',[],'Search or enter a currency code','Choose a currency when you add a range, e.g. AED or USD.')+picker('Target client annual turnover',[],'Choose or type an annual range','Optional. Select up to three ranges in your chosen currency.')+'</div>');
 const preview=fold('Preview your buyer questions','<p class="rs-text">Each service keeps its exact phrase plus one short-tail, one mid-tail and two long-tail questions. These labels describe specificity, not measured search volume.</p>'+
  plan.map(p=>'<div class="rs-q"><strong>'+p[0]+'</strong><ul>'+p.slice(1).map(v=>'<li><span>'+v[0]+'-tail</span>'+v[1]+'</li>').join('')+'</ul></div>').join(''));
 const form='<div class="rs-stack">'+picker('Your top services · up to 5',services,'Add a service, e.g. AI SEO')+'<div class="rs-two">'+field('Primary ideal customer','Founders of growing service businesses in the UAE',{ph:'e.g. Founders expanding their business into the UAE'})+'</div>'+ageGender+
  '<div class="rs-folds">'+groups+'</div>'+
  '<div class="rs-two">'+picker('Client industries',['Professional services','Hospitality'],'Search or add an industry')+picker('Where your buyers are',['Dubai','Abu Dhabi'],'Search a country, city or region','Choose or type a location. Buyer location is separate from your headquarters.')+'</div>'+
  '<div class="rs-folds">'+more+company+preview+'</div>'+
  '<div class="rs-split"><small class="rs-meta">Changes start a new targeting baseline.</small>'+P.btn('Save targeting',true)+'</div></div>';
 return P.section('Buyer focus','Choose your services and ideal customers. These settings stay private.',form)};

/* ---------- Brand voice & documents (tab "rules") ----------
   TrustEvidenceLibrary (trust-evidence-library.tsx, brand-study-panel.tsx, trust-content-tools.tsx, trust-api-connections.tsx, trust-api-workbench.tsx)
   + BrandRulesCard (profile-detail.tsx lines 3301 to 3364) */
P_SCREENS.rules=()=>{
 const study='<div class="rs-study"><div class="rs-study-h"><div><strong>Prezlo studies your brand</strong><p>Connected sources → identity checks → supported statements → context for your content and tools.</p></div>'+P.btn('Refresh brand study')+'</div>'+
  '<div><span class="rs-sub-t" style="margin-bottom:10px">Your latest source pass is ready</span><dl class="rs-mini"><div><dd>18</dd><dt>usable facts</dt></div><div><dd>11</dd><dt>usable evidence statements</dt></div><div><dd>3</dd><dt>need your review</dt></div><div><dd>5</dd><dt>sources</dt></div></dl></div>'+
  '<p class="rs-text">Clear routine statements can be attributed automatically. Stronger claims and uncertain matches stay for review; private documents stay private.</p><p class="rs-meta" style="margin:-6px 0 0">Last pass: 25/11/2026, 06:00:00</p></div>';
 const tools='<div class="rs-block"><div class="rs-split"><span class="rs-meta">Profile verified · account/domain ownership checked. Other claims have their own evidence.</span>'+P.btn('Review content')+'</div><div class="rs-actions"><button type="button" class="k-link" data-k-action="Content references">Content references</button><button type="button" class="k-link" data-k-action="Use Prezlo in your tools">Use Prezlo in your tools</button><button type="button" class="k-link" data-k-action="Test the Trust API">Test the Trust API</button></div></div>';
 const add='<div class="rs-block"><div class="rs-actions">'+P.btn('Upload files',true)+P.btn('Add a link')+'<button type="button" class="k-link" data-k-action="Find evidence about my business online">Find evidence about my business online</button></div><p class="rs-meta" style="margin:0">PDF, DOCX, text &amp; images · 10 MB each · 10 files per batch. Image and scanned-page reading is configured.</p><p class="rs-text">Private by default. Reading a source does not verify its claims. You choose which statements Prezlo may use.</p></div>';
 const claim=(st,note,kind,quote,loc,approved)=>'<div class="rs-claim"><p>'+st+'</p><p class="rs-meta" style="margin:0">'+note+' · '+kind+' · Attribution is separate from independent claim verification</p>'+fold('Supporting excerpt','<blockquote>'+quote+'</blockquote><p class="rs-meta" style="margin:-8px 0 0">'+loc+'</p>','flat')+'<div class="rs-actions">'+P.btn(approved?'Change permission':'Review statement')+'<button type="button" class="k-link" data-k-action="Withdraw">Withdraw</button></div></div>';
 const src=(title,origin,n,meta,claims,web)=>'<div class="rs-src"><div class="rs-src-row"><div><strong>'+title+'</strong><span>'+origin+' · '+n+' statements</span></div>'+P.btn('Transcript')+'</div>'+
  fold('Review statements & source details','<div class="rs-src-b"><p class="rs-meta" style="margin:0">'+meta+'</p>'+(web?'<div><button type="button" class="k-link" data-k-action="Open public source">Open public source</button></div>':'')+
  '<div class="rs-actions">'+P.btn('Find supported statements')+(web?'':'<button type="button" class="k-link" data-k-action="Download original">Download original</button>')+'<button type="button" class="k-link" data-k-action="Archive">Archive</button><button type="button" class="k-link" data-k-action="Add a statement manually">Add a statement manually</button></div>'+claims+'</div>','flat')+'</div>';
 const sources='<div class="rs-block" style="gap:0"><div class="rs-th"><span>Source</span><span>Reading & statements</span></div>'+
  src('Northstar brand guidelines.pdf','Private upload',4,'text extraction · 18,420 characters · 12/11/2026',claim('Northstar Studio describes its work as brand strategy, rebrands, naming and brand workshops.','Owner approved for public use','other','Northstar Studio offers brand strategy, rebrands, naming and brand workshops.','Page 2',true)+claim('Northstar Studio is based in Dubai.','Waiting for your review','location','Studio address: Dubai, United Arab Emirates.','Page 14',false),false)+
  src('Workshop client approval.docx','Private upload',1,'text extraction · 2,960 characters · 18/11/2026',claim('A client approved being named as a brand workshop client.','Owner approved · private reference only','project','We are happy for Northstar Studio to reference our brand workshop.','Paragraph 1',true),false)+
  src('northstar.studio/about','Public web source',3,'text extraction · 6,240 characters · 20/11/2026',claim('Northstar Studio works with growing service businesses in the UAE.','Routine statement attributed automatically to a public first-party source','experience','We work with growing service businesses across the UAE.','About page, first section',true),true)+'</div>';
 const lib='<section class="k-card rs-stack" style="gap:18px"><div class="p-sec-head" style="margin:0"><div><h2>Brand documents & evidence</h2><p>One private library for content, website work, audits and Devy.</p></div>'+P.count('3','sources')+'</div>'+study+tools+add+sources+'</section>';
 const rules=P.section('Source of Truth','Define how Prezlo describes your brand across bios, articles, and recommendations. Add a paragraph or one rule per line.',
  '<div class="rs-stack" style="gap:8px">'+['Describe Northstar Studio as a brand strategy studio, not a design-only agency.','Say we work with growing service businesses. Do not describe us as working with global corporations.'].map(r=>'<div class="rs-rule"><span>'+r+'</span><button type="button" class="k-link" data-k-action="Remove rule">Remove rule</button></div>').join('')+
  '<textarea class="rs-input" style="margin-top:6px" aria-label="New rule" placeholder="e.g. We help research teams analyze interviews. Describe us as a market research company, not a coding tool."></textarea><div class="rs-split"><span class="rs-meta">Enter to save · Shift+Enter for a new line</span>'+P.btn('Add')+'</div></div>',K.pill('All changes saved','good'));
 return lib+rules};
})();
