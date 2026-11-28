// Visitor sessions: one clear row grid (who / path / when), and the opened session's journey in its own panel.
const fs=require('fs'),path=require('path');const f=path.resolve(__dirname,'..','real-analyze.js');let t=fs.readFileSync(f,'utf8');
const start=t.indexOf(" const sesHead=");const end=t.indexOf(" const funnel=");
if(start<0||end<0)throw new Error('markers not found');
const block=` const sesRow=(s,open)=>'<div class="vs-row'+(open?' open':'')+'"><div class="vs-who"><strong>'+s[0]+'</strong>'+(s[6]?K.pill(s[6],'warn'):'')+'<span>'+s[1]+'</span></div><div class="vs-path">'+s[2]+'<span>'+s[3]+'</span></div><div class="vs-when"><strong>'+s[4]+'</strong><span>'+s[5]+'</span></div></div>';
 const steps=[['Page view','Brand Strategy','Services · 1m 5s'],['Page view','Brand Workshops','Services · 1m 31s'],['Click','Book a workshop','Contact page'],['Page view','Contact','44s']];
 const journeyPanel='<div class="vs-journey"><div class="vs-journey-head"><span>Journey</span><span>AE · 203.0.113.24</span></div><ol class="vs-steps"><li class="src"><small>Source</small><strong>ChatGPT</strong></li>'+steps.map((x,i)=>'<li><small>0'+(i+1)+' · '+x[0]+'</small><strong>'+x[1]+'</strong><span>'+x[2]+'</span></li>').join('')+'</ol>'+link('Review landing page opportunities')+'</div>';
 const sessions='<section class="k-card"><div class="p-sec-head"><div><h2>Visitor sessions</h2><p>Click a session to see its full journey</p></div>'+K.chips(['All','AI-referred'])+'</div><div class="vs-list"><div class="vs-row vs-headrow"><span>Source</span><span>Pages visited</span><span>When</span></div>'+
  ses.map((s,i)=>sesRow(s,i===0)+(i===0?journeyPanel:'')+(s[6]?'<p class="vs-why">Why flagged: headless browser user-agent</p>':'')).join('')+
  '</div><div class="vs-foot"><span>1 to 8 of 46</span><span class="ra-chipset">'+P.btn('Previous')+P.btn('Next')+'</span></div></section>';
`;
t=t.slice(0,start)+block+t.slice(end);fs.writeFileSync(f,t);console.log('sessions patched');
const cf=path.resolve(__dirname,'..','polish.css');let css=fs.readFileSync(cf,'utf8');
if(!css.includes('/* visitor sessions */'))css+=`
/* visitor sessions */
.vs-list{display:grid}
.vs-row{display:grid;grid-template-columns:minmax(160px,1.1fr) minmax(0,1.6fr) minmax(130px,.8fr);gap:20px;padding:16px 0;border-top:1px solid var(--t-line);align-items:start}
.vs-headrow{padding:0 0 10px;border-top:0;font-size:12px;color:var(--t-3)}
.vs-headrow span:last-child{text-align:right}
.vs-who{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}
.vs-who strong{font-size:14.5px;font-weight:600;color:var(--t-ink)}
.vs-who>span{flex-basis:100%;font-size:12.5px;color:var(--t-3)}
.vs-path{font-size:14px;color:var(--t-ink);display:grid;gap:3px}
.vs-path span{font-size:12.5px;color:var(--t-3)}
.vs-when{text-align:right;display:grid;gap:3px}
.vs-when strong{font-size:13px;font-weight:500;color:var(--t-2)}
.vs-when span{font-size:12.5px;color:var(--t-3)}
.vs-row.open{background:linear-gradient(var(--t-soft),var(--t-soft)) padding-box;margin:0 -14px;padding:16px 14px 12px;border-radius:12px 12px 0 0;border-top-color:transparent}
.vs-journey{margin:0 -14px 8px;padding:4px 14px 18px;background:var(--t-soft);border-radius:0 0 12px 12px;display:grid;gap:14px}
.vs-journey-head{display:flex;justify-content:space-between;font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--t-3);padding-top:12px;border-top:1px solid #e3e6e1}
.vs-journey-head span:last-child{letter-spacing:0;text-transform:none;font-weight:400;font-size:12.5px}
.vs-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;counter-reset:s}
.vs-steps li{position:relative;padding:0 14px 0 0;display:grid;gap:3px;align-content:start}
.vs-steps li:before{content:"";display:block;height:2px;background:#cfd6d1;margin:0 0 12px;border-radius:2px}
.vs-steps li:after{content:"";position:absolute;left:0;top:-3px;width:8px;height:8px;border-radius:50%;background:#fff;border:2px solid #8fa398}
.vs-steps li.src:after{background:#193e32;border-color:#193e32}
.vs-steps small{font-size:11px;color:var(--t-3);text-transform:uppercase;letter-spacing:.05em}
.vs-steps strong{font-size:13.5px;font-weight:600;color:var(--t-ink)}
.vs-steps span{font-size:12.5px;color:var(--t-3)}
.vs-why{margin:-8px 0 0;padding:0 0 14px;font-size:12.5px;color:#8a6216}
.vs-foot{display:flex;justify-content:space-between;align-items:center;margin-top:6px;padding-top:14px;border-top:1px solid var(--t-line);font-size:12.5px;color:var(--t-3)}
@media(max-width:760px){.vs-row{grid-template-columns:1fr auto;gap:6px 14px}.vs-path{grid-column:1/-1;grid-row:2}.vs-headrow{display:none}.vs-steps{grid-template-columns:1fr;gap:14px}.vs-steps li{padding:0 0 0 18px}.vs-steps li:before{position:absolute;left:3px;top:10px;bottom:-14px;width:2px;height:auto;margin:0}.vs-steps li:last-child:before{display:none}.vs-steps li:after{top:3px}}
`;
fs.writeFileSync(cf,css);console.log('css added');
