// One-off patch: bracket labels removed, engine strip replaced by a client brand-name marquee, example cards rebuilt to match the feature cards.
const fs = require("fs");
const path = require("path");
const dir = path.resolve(__dirname, "..");
const jsFile = path.join(dir, "landing.js"), cssFile = path.join(dir, "landing.css");
let js = fs.readFileSync(jsFile, "utf8");

// 1. The small "[ label ]" eyebrows go everywhere.
const label = "const vLabel=t=>'<span class=\"v-label\">[ '+t+' ]</span>';";
if (!js.includes(label)) throw new Error("vLabel not found");
js = js.replace(label, "const vLabel=t=>'';");

// 2. Engine names out, client brand names in (names only, no logos).
const engines = "<div class=\"v-engines\"><p>Build your presence across AI search</p><div><span>ChatGPT</span><span>Perplexity</span><span>Gemini</span><span>Google AI Search</span></div></div>";
if (!js.includes(engines)) throw new Error("engine strip not found");
js = js.replace(engines, "'+vBrands()+'");

// 3. Example cards: same white card, outline frame and stamp as the capability cards, with a flat product panel instead of tilted paper.
const start = js.indexOf("'<div class=\"v-example-grid\">'+[");
const endMarker = "+'</div></section><section class=\"v-section\" id=\"v-pricing\">'";
const end = js.indexOf(endMarker, start);
if (start < 0 || end < 0) throw new Error("example grid not found");
js = js.slice(0, start) + "'<div class=\"v-example-grid\">'+vExamples()" + js.slice(end);

js += `
const V_BRANDS=['Cence','Yalla Yum','Nxtstar','BNW Developments','CIGen','Linkit','ilogofy','Interlace','QualiDialog','Valeo Health','MedPray','SetIQ AI','Arthas Consulting','Astrah OS','Elephantclock','EVOLVRYX Digital','Fairaigle Legal','Feel Your Presence','Go Waka Travels','Lynqor','Motors Sooq','Najd Rent a Car','Slide','TechXoetic','Top Tech Solution','Wulfenite Creations','Yamitext'];
function vBrands(){const row=V_BRANDS.map(n=>'<span>'+n+'</span>').join('');return '<div class="v-brands"><p>Trusted by growing brands</p><div class="v-brand-track" aria-label="Brands using Prezlo: '+V_BRANDS.join(', ')+'"><div class="v-brand-row">'+row+'</div><div class="v-brand-row" aria-hidden="true">'+row+'</div></div></div>'}
function vExamples(){
 const rows=[
  {stamp:'blue',kind:'Buyer question',title:'Which studios help growing businesses with brand strategy?',status:'Saved answer',lines:[['ChatGPT','Named, cites your site','ok'],['Perplexity','Not named yet','wait'],['Gemini','A competitor named','warn']],foot:'Northstar Studio · sample answer',h:'Buyer questions',p:'See where AI names your brand, which competitors appear and which sources support the answer.',tags:'AI discovery · Research · Context',href:'/app/visibility/question'},
  {stamp:'green',kind:'Service claim',title:'Brand strategy for growing businesses',status:'Source attached',lines:[['Source','Service page','ok'],['Owner','Approved the scope','ok'],['Review','One detail to confirm','wait']],foot:'Service page · owner-reviewed scope',h:'Claims with evidence',p:'Inspect each business fact, the source behind it and what still needs review before it is used.',tags:'Identity · Evidence · Review',href:'/app/trust/source'},
  {stamp:'purple',kind:'Article draft',title:'When to invest in brand strategy',status:'Ready for review',lines:[['Question','Answered in the opening','ok'],['Sources','Three attached','ok'],['Approval','Waiting for you','wait']],foot:'Business context · supporting sources',h:'Useful buyer content',p:'Turn a relevant question into a focused draft built around your services and approved context.',tags:'Research · Draft · Approval',href:'/app/content/editor'}];
 return rows.map(r=>'<a class="v-example" href="#'+r.href+'"><div class="v-example-panel"><div class="v-example-panel-head">'+vStamp(r.stamp)+'<small>'+r.kind+'</small><span class="v-example-status">'+r.status+'</span></div><strong>'+r.title+'</strong><ul>'+r.lines.map(l=>'<li><span>'+l[0]+'</span><em class="'+l[2]+'">'+l[1]+'</em></li>').join('')+'</ul><span class="v-example-foot">'+r.foot+'</span></div><div class="v-example-copy"><h3>'+r.h+'</h3><p>'+r.p+'</p><small>'+r.tags+'</small></div></a>').join('');
}
`;
fs.writeFileSync(jsFile, js);

let css = fs.readFileSync(cssFile, "utf8");
const marker = "/* v4: examples and brands */";
if (!css.includes(marker)) css += `
${marker}
.v-label{display:none}
.v-example-grid{grid-template-columns:repeat(3,1fr);gap:18px;padding:9px;border:1px solid var(--v-line)}
.v-example{display:flex;flex-direction:column;background:#fff;border:0;border-radius:12px;box-shadow:0 10px 20px #212c2210,0 0 0 1px #eeefec;overflow:hidden;transition:translate .25s;text-decoration:none;color:inherit}
.v-example:hover{transform:none;translate:0 -5px}
.v-example-panel{margin:18px 18px 0;padding:18px;border:1px solid #eef0ee;border-radius:10px;background:#fafbfa;display:flex;flex-direction:column;gap:12px;min-height:236px}
.v-example-panel-head{display:flex;align-items:center;gap:8px}
.v-example-panel-head .v-stamp{width:18px;height:18px}
.v-example-panel-head small{font-size:11px;color:#737876;letter-spacing:.02em}
.v-example-panel .v-example-status{position:static;margin-left:auto;box-shadow:none;border:1px solid #e7eae8;border-radius:999px;background:#fff;padding:4px 9px;font-size:11px;color:#3d4440}
.v-example-panel>strong{font-size:17px;line-height:1.3;font-weight:500;letter-spacing:-.02em;color:#151716}
.v-example-panel ul{list-style:none;margin:0;padding:0;border-top:1px solid #eef0ee}
.v-example-panel li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #eef0ee;font-size:12.5px}
.v-example-panel li span{color:#737876}
.v-example-panel li em{font-style:normal;color:#232a27;display:inline-flex;align-items:center;gap:6px;text-align:right}
.v-example-panel li em::before{content:"";width:7px;height:7px;border-radius:50%;background:#add69c;flex:none}
.v-example-panel li em.wait::before{background:#e8ca6a}
.v-example-panel li em.warn::before{background:#f1a184}
.v-example-foot{font-size:11px;color:#94a096;margin-top:auto}
.v-example-copy{padding:22px 23px 25px}
.v-example-copy h3{font-size:22px;margin:0 0 10px;font-weight:500;letter-spacing:-.03em}
.v-example-copy p{font-size:14px;line-height:1.45;margin:0;color:#3d4440}
.v-example-copy small{display:block;margin-top:14px;font-size:12px;color:#878e87}
.v-brands{padding:55px 0 30px;text-align:center;overflow:hidden}
.v-brands>p{font-size:14px;color:#747e83;margin:0 0 22px}
.v-brand-track{display:flex;width:max-content;animation:v-brand-scroll 60s linear infinite;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.v-brands:hover .v-brand-track{animation-play-state:paused}
.v-brand-row{display:flex;gap:56px;padding-right:56px;flex:none}
.v-brand-row span{font-size:22px;font-weight:600;letter-spacing:-.04em;color:#555f62;white-space:nowrap}
@keyframes v-brand-scroll{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.v-brand-track{animation:none;flex-wrap:wrap;width:auto;justify-content:center;-webkit-mask-image:none;mask-image:none}.v-brand-row[aria-hidden]{display:none}.v-brand-row{flex-wrap:wrap;justify-content:center;gap:14px 28px;padding:0}}
@media(max-width:1000px){.v-example-grid{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.v-example-grid{grid-template-columns:1fr;padding:8px;gap:12px}.v-brand-row span{font-size:18px}.v-brand-row{gap:34px;padding-right:34px}}
`;
fs.writeFileSync(cssFile, css);
console.log("landing patched");
