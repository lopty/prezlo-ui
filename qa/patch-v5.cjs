// v5: website link check in the hero, the assistant is Devy with its own icon, a slimmer profile box, no em dashes, mobile hero without the mock workspace.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);
const mustReplace = (t, a, b, label) => { if (!t.includes(a)) throw new Error("not found: " + label); return t.split(a).join(b); };

// 1. Em dashes: each one becomes the punctuation the sentence needs.
const dashes = [
  ["A source supports a claim—not every claim", "A source supports a claim, not every claim"],
  ["content and external authority—all grounded", "content and external authority, all grounded"],
  ["a useful next step to review—not a promise", "a useful next step to review, not a promise"],
  ["Understand what is missing—and put", "Understand what is missing, and put"],
  ["Discover, strengthen and execute—with the evidence", "Discover, strengthen and execute, with the evidence"],
];
for (const f of ["experience.js", "landing.js"]) { let t = read(f); for (const [a, b] of dashes) if (t.includes(a)) t = t.split(a).join(b); write(f, t); }
let html = read("index.html"); html = html.replace(/\s*—\s*/g, ": "); write("index.html", html);
for (const f of ["README.md", "BRAND-GUIDE.md"]) { let t = read(f); t = t.replace(/\s*—\s*/g, ", "); write(f, t); }

// 2. The assistant is Devy, shown with Devy's own icon.
let exp = read("experience.js");
exp = exp.split("Prezlo Agent").join("Devy");
exp = exp.replace(/function agentMark\(\)\{return '[^']*'\}/, "function agentMark(){return '<img class=\"agent-mark\" src=\"assets/devy.svg\" alt=\"\" width=\"20\" height=\"20\">'}");
exp = exp.split("Ask Prezlo").join("Ask Devy");
write("experience.js", exp);
let app = read("app.js"); app = app.split("Ask Prezlo").join("Ask Devy"); write("app.js", app);
let feat = read("features.js"); feat = feat.split("Ask Prezlo").join("Ask Devy").replace("{k:'devy',n:'Prezlo assistant'", "{k:'devy',n:'Devy, your assistant'"); write("features.js", feat);

// 3. Hero: a website link check instead of a chat prompt.
let land = read("landing.js");
land = land.split("Prezlo Agent").join("Devy");
const oldComposer = land.slice(land.indexOf("function vComposer(){"), land.indexOf("\nfunction vPreviewContent"));
if (!oldComposer.startsWith("function vComposer")) throw new Error("composer not found");
land = land.replace(oldComposer, `function vComposer(){return '<form class="v-composer v-check" data-v-check novalidate><label class="sr-only" for="v-site">Your website link</label><div class="v-check-row"><span class="v-check-icon" aria-hidden="true">'+icon('link')+'</span><input id="v-site" name="site" type="url" inputmode="url" autocomplete="url" placeholder="Paste your website link" required><button class="v-btn primary v-check-btn" type="submit">Check visibility</button></div><p class="v-check-error" role="alert" hidden></p><div class="v-composer-tools">'+[['discover','AI discovery','blue'],['trust','Evidence','green'],['content','Content','yellow'],['agent','Devy','purple']].map(x=>'<button type="button" data-v-mode="'+x[0]+'" aria-label="'+x[1]+'" aria-pressed="'+(verseState.mode===x[0])+'">'+vStamp(x[2])+'<span>'+x[1]+'</span></button>').join('')+'</div></form>'}`);
land += `
// The hero check: a website address in, a staged explanation of what Prezlo checks out. Nothing is fetched or sent.
document.addEventListener('submit',e=>{const f=e.target.closest('[data-v-check]');if(!f)return;e.preventDefault();
 const input=f.querySelector('input'),err=f.querySelector('.v-check-error');let host='';
 try{host=new URL(/^https?:\\/\\//i.test(input.value.trim())?input.value.trim():'https://'+input.value.trim()).hostname}catch{}
 if(!host||!host.includes('.')){err.textContent='Enter your website address, for example yourbusiness.com';err.hidden=false;input.focus();return}
 err.hidden=true;
 modal('Checking '+host,'<p>Prezlo would read '+host+', ask AI assistants the questions your buyers ask, and show where you are named, who is named instead and which sources they cite.</p><ul class="feature-does"><li>'+icon('search')+'<span>Your buyer questions, asked across AI assistants</span></li><li>'+icon('eye')+'<span>Where you are named, and who appears instead</span></li><li>'+icon('shield')+'<span>The sources behind each answer, and what is missing from yours</span></li></ul>'+previewNotice,a('/signup','Start free trial','btn orange'));
});
`;
write("landing.js", land);

// 4. Styles: link check, mobile hero, slimmer profile box, Devy icon.
let css = read("landing.css");
if (!css.includes("/* v5 */")) css += `
/* v5 */
.v-check{padding:0}
.v-check-row{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 16px}
.v-check-icon{display:grid;place-items:center;color:#767c79;flex:none}
.v-check-icon .icon{width:18px;height:18px}
.v-check-row input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:15px;color:#151716;background:transparent;height:44px}
.v-check-row input::placeholder{color:#8b918d}
.v-check:focus-within{box-shadow:0 0 0 2px #f15b3555,0 10px 30px #1f2b2214}
.v-check-btn{min-height:44px;padding:10px 18px;flex:none}
.v-check-error{margin:0 16px 10px;font-size:13px;color:#b83d20}
@media(max-width:800px){
 .v-preview-wrap .v-workspace,.v-preview-note,.v-check .v-composer-tools{display:none!important}
 .v-preview-wrap{height:auto!important;min-height:0!important;padding:0!important;margin-top:28px!important;background:none!important;box-shadow:none!important;border:0!important}
 .v-composer.v-check{position:relative;top:auto;left:auto;transform:none;width:100%;max-width:560px;margin:0 auto}
}
@media(max-width:500px){.v-check-row{flex-wrap:wrap;padding:10px}.v-check-row input{flex-basis:calc(100% - 40px)}.v-check-btn{width:100%}}
`;
write("landing.css", css);
let st = read("features.css");
if (!st.includes("/* v5 */")) st += `
/* v5: a slimmer profile box */
.sidebar .workspace{margin:22px 0 18px;padding:7px 9px;gap:9px;font-size:13px;line-height:1.25;border-radius:8px}
.sidebar .workspace .avatar{width:26px;height:26px;border-radius:7px;font-size:12px}
.sidebar .workspace>span:last-child{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sidebar .workspace small{font-size:11px;margin-top:1px}
.agent-mark{object-fit:contain}
`;
write("features.css", st);
console.log("v5 applied");
