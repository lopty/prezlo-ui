// v8 workflow: steps follow the scroll (sticky stage), a cloud background that moves with the scroll behind a light veil so text stays readable,
// more height and breathing room, and no orange accents (white cards, ink accents).
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);
let js = read("landing.js");
const open = "<div class=\"v-workflow-stage\">";
const close = "<div id=\"v-step-preview\">'+vStepVisual()+'</div></div></section>";
if (!js.includes("v-workflow-track")) {
  if (!js.includes(open) || !js.includes(close)) throw new Error("workflow markup not found");
  js = js.replace(open, "<div class=\"v-workflow-track\">" + open).replace(close, "<div id=\"v-step-preview\">'+vStepVisual()+'</div></div></div></section>");
}
// On wide screens the scroll chooses the step, so the timed auto-advance only runs on narrow screens.
js = js.replace("if(picked||hover||", "if(innerWidth>900||picked||hover||");
write("landing.js", js);

let mo = read("motion.js");
if (!mo.includes("v-workflow-track")) mo = mo.replace("  document.querySelectorAll('.v-example-panel')", `  // Workflow: on wide screens the stage stays in place while the page scrolls; the scroll position picks the step and moves the clouds.
  const track=document.querySelector('.v-workflow-track'),stage=document.querySelector('.v-workflow-stage');
  if(track&&stage){const r=track.getBoundingClientRect();const span=Math.max(1,r.height-innerHeight*.85);const p=Math.min(1,Math.max(0,(110-r.top)/span));
   stage.style.setProperty('--sky-y',(-140*p).toFixed(1)+'px');
   if(innerWidth>900&&typeof verseState!=='undefined'){const s=Math.min(2,Math.floor(p*3));if(s!==verseState.step){verseState.step=s;const pv=document.querySelector('#v-step-preview');if(pv)pv.innerHTML=vStepVisual();document.querySelectorAll('[data-v-step]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.vStep)===s)))}}}
  document.querySelectorAll('.v-example-panel')`);
write("motion.js", mo);

let css = read("landing.css");
if (!css.includes("/* v8 workflow */")) css += `
/* v8 workflow */
.v-workflow{padding-top:140px;padding-bottom:140px}
.v-workflow .v-heading{margin-bottom:72px}
.v-workflow-stage{min-height:720px;padding:14px;gap:22px;background:linear-gradient(90deg,rgba(255,255,255,.82) 0%,rgba(255,255,255,.62) 38%,rgba(255,255,255,.22) 70%,rgba(255,255,255,.12) 100%),url('assets/verseo-sky.webp') center calc(50% + var(--sky-y,0px))/cover no-repeat}
.v-steps{gap:12px}
.v-steps button{padding:34px 32px;background:rgba(255,255,255,.35);border:1px solid rgba(255,255,255,.85);transition:background .35s,box-shadow .35s}
.v-steps button[aria-pressed=true]{background:#fff;box-shadow:0 14px 30px #202b4114;border-color:#fff}
.v-steps button[aria-pressed=true]::after{display:none}
.v-steps h3{font-size:26px;margin:34px 0 12px;color:#151716}
.v-steps p{font-size:15px;line-height:1.55;color:#2b302d}
.v-steps button>span{background:#fff;color:#3d4440;box-shadow:0 0 0 1px #eceeec}
.v-step-visual.v-wf{min-height:690px;padding:70px 9% 40px}
.v-step-visual.v-wf>small{top:28px;font-size:13px;color:#3d4440}
.v-wf .v-step-request{background:#fff;box-shadow:0 8px 20px #41617b14;max-width:340px;font-size:15px;margin-bottom:44px}
.v-wf-card{box-shadow:0 0 0 8px rgba(255,255,255,.45),0 22px 40px #41617b1f}
.v-wf-body{padding:24px 26px 26px;gap:12px}
.v-wf-body>strong{font-size:20px}
.v-wf-progress i{background:#191d1a}
.v-wf-approve{background:#191d1a!important;color:#fff!important}
.v-positive li:before{color:#191d1a}
.v-positive .v-diff-tag{color:#3d4440}
.v-aud-art.bars i:last-child{background:#7ba8d3}
.v-aud-art.stack span:first-child{background:#f0ecf5;color:#4f4470}
@media(min-width:901px){
 .v-workflow-track{height:260vh;position:relative}
 .v-workflow-stage{position:sticky;top:90px;min-height:min(740px,calc(100vh - 120px))}
 .v-step-visual.v-wf{min-height:min(700px,calc(100vh - 150px))}
}
@media(max-width:900px){.v-workflow{padding-top:90px;padding-bottom:90px}.v-steps button{padding:26px 22px}.v-steps h3{font-size:22px;margin:24px 0 10px}.v-step-visual.v-wf{min-height:520px;padding:60px 20px 40px}.v-workflow-stage{min-height:0}}
@media (prefers-reduced-motion:reduce){.v-workflow-stage{background-position:center}}
`;
write("landing.css", css);
console.log("v8 workflow applied");
