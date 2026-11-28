// v10 results: the right side becomes a header card, two counting stat cards (real product counts) and a sliding row of platform logos.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);
let js = read("landing.js");
if (!js.includes("vResultRight()")) {
  const start = js.indexOf('<div class="v-result-tiles">');
  const end = js.indexOf('</div></section><section class="v-section" id="v-examples">', start);
  if (start < 0 || end < 0) throw new Error("results markup not found");
  js = js.slice(0, start) + "'+vResultRight()+'" + js.slice(end);
}
if (!js.includes("function vResultRight")) js += `
/* v10 results */
function vLogoTile(p){return '<span class="v-logo-tile" title="'+p[0]+'"><svg viewBox="0 0 24 24" width="30" height="30" role="img" aria-label="'+p[0]+'"><path fill="'+p[1]+'" d="'+p[2]+'"/></svg></span>'}
function vResultRight(){const list=typeof V_PLATFORMS!=='undefined'?V_PLATFORMS:[];const row=list.map(vLogoTile).join('');
 return '<div class="v-result-right">'+
 '<article class="v-rr-head">'+vStamp('purple')+'<div><h3>Ready for your approval</h3><p>Review, edit and send approved work wherever your business lives.</p></div><div class="v-rr-tools" aria-hidden="true">'+icon('pen')+icon('check')+icon('link')+icon('eye')+'</div></article>'+
 '<article class="v-rr-stat"><small>AI assistants checked</small><b data-count="7">7</b><p>Your buyer questions asked across ChatGPT, Claude, Gemini, Perplexity, Grok, DeepSeek and Meta AI.</p></article>'+
 '<article class="v-rr-stat"><small>Places Prezlo can publish</small><b data-count="21">21</b><p>Seven website platforms and fourteen publishing channels, each connected once.</p></article>'+
 '<article class="v-rr-logos"><h3>Works where your business lives</h3><p>From your website to the platforms your buyers read.</p><div class="v-logo-track"><div class="v-logo-row">'+row+'</div><div class="v-logo-row" aria-hidden="true">'+row+'</div></div></article></div>'}
// Stat numbers count up the first time they come into view.
(function(){const seen=new WeakSet();function run(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('.v-rr-stat b[data-count]').forEach(b=>{if(seen.has(b))return;const r=b.getBoundingClientRect();if(r.top>innerHeight*.9||r.bottom<0)return;seen.add(b);const n=+b.dataset.count,t0=performance.now(),d=1400;b.textContent='0';const step=now=>{const p=Math.min(1,(now-t0)/d),e=1-Math.pow(1-p,3);b.textContent=String(Math.round(n*e));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
 addEventListener('scroll',run,{passive:true});addEventListener('hashchange',()=>setTimeout(run,80));setTimeout(run,300)})();
`;
write("landing.js", js);

let css = read("landing.css");
if (!css.includes("/* v10 results */")) css += `
/* v10 results */
.v-result-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.6fr);gap:10px;padding:10px;border:1px solid var(--v-line);align-items:stretch}
.v-result-story{background:#fff;border-radius:12px;box-shadow:0 12px 30px #202d2110,0 0 0 1px #efefee;padding:30px;display:flex;flex-direction:column;justify-content:flex-end;min-height:560px}
.v-result-right{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.v-result-right>article{background:#fbfbfb;border:1px solid #eceeec;border-radius:10px;padding:26px 28px}
.v-rr-head{grid-column:1/-1;display:flex;align-items:center;gap:18px}
.v-rr-head .v-stamp{width:34px;height:34px;flex:none}
.v-rr-head h3{font-size:24px;font-weight:500;letter-spacing:-.03em;margin:0 0 4px}
.v-rr-head p{font-size:14px;color:#5b625e;font-style:italic;margin:0}
.v-rr-tools{margin-left:auto;display:flex;gap:4px;padding:6px 8px;border:1px solid #e3e6e3;border-radius:6px;background:#fff}
.v-rr-tools .icon{width:17px;height:17px;padding:3px;box-sizing:content-box;color:#3d4440}
.v-rr-stat{display:flex;flex-direction:column;min-height:250px}
.v-rr-stat small{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#3d4440}
.v-rr-stat b{display:block;font-size:76px;line-height:1;font-weight:600;letter-spacing:-.05em;color:#151716;margin:18px 0 auto;font-variant-numeric:tabular-nums}
.v-rr-stat p{border-top:1px solid #e6e8e6;padding-top:16px;margin-top:24px;font-size:14.5px;line-height:1.5;color:#2b302d}
.v-rr-logos{grid-column:1/-1;overflow:hidden}
.v-rr-logos h3{font-size:24px;font-weight:500;letter-spacing:-.03em;margin:0 0 4px}
.v-rr-logos>p{font-size:14px;color:#5b625e;font-style:italic;margin:0 0 22px}
.v-logo-track{display:flex;width:max-content;animation:v-brand-scroll 55s linear infinite;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.v-rr-logos:hover .v-logo-track{animation-play-state:paused}
.v-logo-row{display:flex;gap:14px;padding-right:14px;flex:none}
.v-logo-tile{width:72px;height:72px;border-radius:10px;background:#fff;box-shadow:0 0 0 1px #eceeec,0 4px 10px #2a3a2c0a;display:grid;place-items:center;flex:none}
@media (prefers-reduced-motion:reduce){.v-logo-track{animation:none;flex-wrap:wrap;width:auto;-webkit-mask-image:none;mask-image:none}.v-logo-row[aria-hidden]{display:none}.v-logo-row{flex-wrap:wrap}}
@media(max-width:1000px){.v-result-grid{grid-template-columns:1fr}.v-result-story{min-height:360px}}
@media(max-width:640px){.v-result-right{grid-template-columns:1fr}.v-rr-head{flex-wrap:wrap}.v-rr-tools{margin-left:0}.v-rr-stat{min-height:200px}.v-rr-stat b{font-size:60px}.v-logo-tile{width:60px;height:60px}.v-logo-tile svg{width:26px;height:26px}.v-result-right>article{padding:22px 20px}}
`;
write("landing.css", css);

let html = read("index.html");
if (!html.includes("platforms.js")) html = html.replace('<script src="landing.js" defer></script>', '<script src="platforms.js" defer></script>\n<script src="landing.js" defer></script>');
write("index.html", html);
let pkg = read("package.json");
if (!pkg.includes("platforms.js")) pkg = pkg.replace("&& node --check landing.js", "&& node --check platforms.js && node --check landing.js");
write("package.json", pkg);
console.log("v10 applied");
