// v6: richer workflow visuals (one per step, auto-advancing), clearer difference cards, and use-case rows with a window bar, connector and mini illustrations.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);
let js = read("landing.js");

// Difference cards: an icon tile and a short label instead of the bare × and ✓.
const no = '<span class="v-cross">×</span><div>';
const yes = '<span class="v-check">✓</span><div>';
if (js.includes(no)) {
  js = js.split(no).join("<div class=\"v-diff-head\"><span class=\"v-diff-icon no\">'+icon('close')+'</span><span class=\"v-diff-tag\">Without a system</span></div><div>");
  js = js.split(yes).join("<div class=\"v-diff-head\"><span class=\"v-diff-icon yes\">'+icon('check')+'</span><span class=\"v-diff-tag\">With Prezlo</span></div><div>");
}

if (!js.includes("/* v6 sections */")) js += `
/* v6 sections */
// Later declarations replace the earlier ones of the same name.
function vStepVisual(){const s=verseState.step;
 const head=['From your website to a clear picture','From claims to evidence you can show','From a draft to a decision you make'][s];
 const ask=['Help us turn AI discovery into quality leads.','Which sources support this service claim?','Show me the work ready for review.'][s];
 const row=(k,v,c)=>'<li><span>'+k+'</span><em class="'+c+'">'+v+'</em></li>';
 const card=[
  '<div class="v-wf-card"><div class="v-wf-bar"><i></i><i></i><i></i><span>northstar.example</span></div><div class="v-wf-body">'+vStamp('blue')+'<strong>Reading your business</strong><ul class="v-wf-list">'+row('Services','4 found','ok')+row('Locations','Dubai, Abu Dhabi','ok')+row('Buyer questions','12 so far','run')+'</ul><div class="v-wf-progress"><i style="--w:64%"></i></div><small>Business context 64%</small></div></div>',
  '<div class="v-wf-card"><div class="v-wf-bar"><i></i><i></i><i></i><span>Evidence library</span></div><div class="v-wf-body">'+vStamp('green')+'<strong>Brand strategy for growing businesses</strong><ul class="v-wf-list">'+row('Service page','Matches the claim','ok')+row('Clutch profile','Matches the claim','ok')+row('Case study','Needs your review','wait')+'</ul><div class="v-wf-progress"><i style="--w:72%"></i></div><small>Evidence 72%</small></div></div>',
  '<div class="v-wf-card"><div class="v-wf-bar"><i></i><i></i><i></i><span>Brand strategy page</span></div><div class="v-wf-body">'+vStamp('purple')+'<strong>Search description update</strong><p class="v-wf-old">Northstar Studio brand strategy services. Contact our team.</p><p class="v-wf-new">Clarify your positioning with a brand strategy built around the buyers you want.</p><div class="v-wf-actions"><span class="v-wf-approve">Approve</span><span class="v-wf-edit">Edit</span></div><small>Nothing goes live until you approve it</small></div></div>'][s];
 const chips=[['Reading 41 pages','Finding buyer questions'],['Matching claims','Checking sources'],['Ready for review','Live check after publishing']][s];
 return '<div class="v-step-visual v-wf" data-step="'+s+'"><small>'+head+'</small><div class="v-step-request">'+ask+'</div><div class="v-wf-stage">'+card+'<span class="v-wf-chip a">'+vStamp(['blue','green','purple'][s])+chips[0]+'</span><span class="v-wf-chip b">'+vStamp('yellow')+chips[1]+'</span></div></div>'}
function vAudienceArt(i){
 if(i===0)return '<div class="v-aud-art profile"><span class="av">N</span><i></i><i class="short"></i><b>Verified</b></div>';
 if(i===1)return '<div class="v-aud-art bars"><i style="--h:35%"></i><i style="--h:55%"></i><i style="--h:48%"></i><i style="--h:78%"></i></div>';
 return '<div class="v-aud-art stack"><span>Client A</span><span>Client B</span><span>Client C</span></div>'}
function vAudience(){const cur=vAudiences[verseState.audience]||vAudiences[0];
 return '<div class="v-aud-bar"><i></i><i></i><i></i><span>'+cur[0]+'</span></div>'+vAudiences.map((x,i)=>'<article class="v-audience '+(verseState.audience===i?'active':'')+'"><button class="v-audience-toggle" data-v-audience="'+i+'" aria-expanded="'+(verseState.audience===i)+'"><span class="v-index">00'+(i+1)+'</span><span>'+x[0]+'</span><b>'+(verseState.audience===i?'−':'+')+'</b></button><div class="v-audience-body" '+(verseState.audience===i?'':'hidden')+'><div class="v-chip-object">'+vAudienceArt(i)+'</div><div><p>'+x[1]+'</p>'+a(x[2],x[3]+' ↗')+'</div></div></article>').join('')}
// The workflow moves on by itself while it is on screen, like a short demo. It stops for reduced motion, while the pointer is over it, and once someone picks a step.
(function(){let picked=false,hover=false;
 document.addEventListener('click',e=>{if(e.target.closest('[data-v-step]'))picked=true});
 document.addEventListener('mouseover',e=>{hover=!!e.target.closest('.v-workflow-stage')});
 setInterval(()=>{if(picked||hover||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const stage=document.querySelector('.v-workflow-stage');if(!stage)return;const r=stage.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  verseState.step=(verseState.step+1)%3;const p=document.querySelector('#v-step-preview');if(p)p.innerHTML=vStepVisual();
  document.querySelectorAll('[data-v-step]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.vStep)===verseState.step)))},6000)})();
`;
write("landing.js", js);

let css = read("landing.css");
if (!css.includes("/* v6 sections */")) css += `
/* v6 sections */
.v-diff-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.v-diff-icon{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;flex:none}
.v-diff-icon .icon{width:17px;height:17px}
.v-diff-icon.no{background:#f1f2f1;color:#8b918d;box-shadow:inset 0 0 0 1px #e8eae8}
.v-diff-icon.yes{background:#191d1a;color:#fff}
.v-diff-tag{font-size:12px;color:#8b918d;letter-spacing:.01em}
.v-positive .v-diff-tag{color:#f15b35;font-weight:500}
.v-compare-grid h3{margin:40px 0 16px}
.v-compare-grid>article{background:#fbfbfb}
.v-compare-grid .v-positive{background:#fff}
.v-positive li:before{content:'✓';color:#f15b35;font-weight:600}
.v-aud-bar{display:flex;align-items:center;gap:6px;padding:12px 18px;border-bottom:1px solid var(--v-line);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#8b918d}
.v-aud-bar i{width:8px;height:8px;border-radius:50%;background:#e6e8e6}
.v-aud-bar i:nth-child(1){background:#f1a184}.v-aud-bar i:nth-child(2){background:#e8ca6a}.v-aud-bar i:nth-child(3){background:#add69c}
.v-aud-bar span{margin-left:10px}
.v-audience.active .v-audience-toggle>span:nth-child(2){font-size:30px;font-weight:500}
.v-audience.active .v-audience-body{position:relative}
.v-audience.active .v-audience-body:before{content:"";position:absolute;left:52px;right:calc(75% + 0px);top:-50px;height:1px;background:#e6e8e6}
.v-aud-art{width:64px;height:64px;border-radius:13px;background:#fff;box-shadow:0 0 0 1px #f0f1f0,0 6px 14px #2a3a2c0d;display:grid;place-items:center;position:relative;overflow:hidden}
.v-aud-art.profile{grid-template-columns:auto;align-content:center;justify-items:start;padding:9px;gap:4px}
.v-aud-art.profile .av{width:18px;height:18px;border-radius:5px;background:#193e32;color:#fff;font-size:10px;display:grid;place-items:center}
.v-aud-art.profile i{display:block;width:42px;height:4px;border-radius:2px;background:#e9ece9}
.v-aud-art.profile i.short{width:28px}
.v-aud-art.profile b{font-size:8px;font-weight:500;color:#3e7a55;background:#e8f3ea;border-radius:3px;padding:1px 4px}
.v-aud-art.bars{display:flex;align-items:flex-end;justify-content:center;gap:5px;padding:12px}
.v-aud-art.bars i{width:7px;height:var(--h);background:#afa1e1;border-radius:2px}
.v-aud-art.bars i:last-child{background:#f15b35}
.v-aud-art.stack{display:grid;gap:4px;padding:8px;align-content:center}
.v-aud-art.stack span{font-size:8px;padding:3px 5px;border-radius:4px;background:#f4f5f4;color:#5b625e;box-shadow:inset 0 0 0 1px #eceeec;white-space:nowrap}
.v-aud-art.stack span:first-child{background:#fff0e7;color:#b83d20}
.v-wf .v-step-request{align-self:flex-end}
.v-wf-stage{position:relative}
.v-wf-card{background:#fff;border-radius:12px;box-shadow:0 0 0 7px #ffffff40,0 18px 30px #41617b18;overflow:hidden;animation:v-wf-in .45s ease both}
.v-wf-bar{display:flex;align-items:center;gap:6px;padding:10px 14px;border-bottom:1px solid #f0f1f0;font-size:11px;color:#8b918d}
.v-wf-bar i{width:7px;height:7px;border-radius:50%;background:#e6e8e6}
.v-wf-bar span{margin-left:8px}
.v-wf-body{padding:18px 20px 20px;display:grid;gap:10px}
.v-wf-body>.v-stamp{width:20px;height:20px}
.v-wf-body>strong{font-size:18px;font-weight:500;letter-spacing:-.03em}
.v-wf-list{list-style:none;margin:0;padding:0}
.v-wf-list li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid #f1f2f1;font-size:12.5px}
.v-wf-list li span{color:#737876}
.v-wf-list em{font-style:normal;display:inline-flex;align-items:center;gap:6px;color:#232a27}
.v-wf-list em:before{content:"";width:7px;height:7px;border-radius:50%;background:#add69c}
.v-wf-list em.run:before{background:#7ba8d3;animation:v-wf-pulse 1.2s ease-in-out infinite}
.v-wf-list em.wait:before{background:#e8ca6a}
.v-wf-progress{height:5px;border-radius:3px;background:#f0f1f0;overflow:hidden}
.v-wf-progress i{display:block;height:100%;width:var(--w);background:#f15b35;border-radius:3px;animation:v-wf-grow 1.2s ease both}
.v-wf-body small{font-size:11px;color:#8c9790}
.v-wf-old{font-size:12.5px;color:#9aa19c;text-decoration:line-through;margin:0}
.v-wf-new{font-size:13.5px;color:#232a27;background:#f3f8f3;border-left:3px solid #add69c;padding:8px 10px;margin:0;border-radius:4px}
.v-wf-actions{display:flex;gap:8px}
.v-wf-actions span{font-size:12px;padding:7px 12px;border-radius:4px}
.v-wf-approve{background:#f15b35;color:#fff}
.v-wf-edit{background:#fff;color:#191d1a;box-shadow:inset 0 0 0 1px #d9dcda}
.v-wf-chip{position:absolute;display:inline-flex;align-items:center;gap:7px;background:#fff;border:1px solid #f0f0f0;box-shadow:0 6px 14px #405e781f;border-radius:6px;padding:8px 12px;font-size:12px;white-space:nowrap;animation:v-wf-float 4s ease-in-out infinite alternate}
.v-wf-chip .v-stamp{width:13px;height:13px}
.v-wf-chip.a{top:-18px;right:-14px}
.v-wf-chip.b{bottom:-16px;left:-16px;animation-delay:-2s}
@keyframes v-wf-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes v-wf-grow{from{width:0}}
@keyframes v-wf-float{to{transform:translateY(-6px)}}
@keyframes v-wf-pulse{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.v-wf-card,.v-wf-chip,.v-wf-progress i,.v-wf-list em.run:before{animation:none}}
@media(max-width:800px){.v-wf-chip.a{right:0}.v-wf-chip.b{left:0}.v-audience.active .v-audience-body:before{display:none}.v-audience.active .v-audience-toggle>span:nth-child(2){font-size:22px}}
@media(max-width:500px){.v-wf-chip{font-size:11px;padding:6px 9px}.v-wf-body>strong{font-size:16px}.v-aud-bar{padding:10px 12px}}
`;
write("landing.css", css);
console.log("v6 sections applied");
