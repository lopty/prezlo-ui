// Gives every marketing page the main landing's shell and look: the same nav and footer, Inter, the pale page, centred headings, framed white cards
// and the same buttons. Page content is unchanged; only the wrapper and the styling change.
const fs = require("fs"), path = require("path");
const dir = path.resolve(__dirname, "..");
const read = f => fs.readFileSync(path.join(dir, f), "utf8"), write = (f, t) => fs.writeFileSync(path.join(dir, f), t);

let js = read("landing.js");
if (!js.includes("function marketing(")) js += `
// Every marketing page uses the landing's navigation and footer.
function marketing(content){return vNav()+'<main id="main" tabindex="-1" class="v-site v-page">'+content+'</main>'+vFooter()}
`;
// The footer is built inline by the landing; expose it as a function the pages can share.
if (!js.includes("function vFooter(")) {
  const start = js.indexOf("<footer class=\"v-footer\"");
  const open = js.lastIndexOf("'", start);
  const close = js.indexOf("</footer>'", start);
  if (start < 0 || close < 0) throw new Error("landing footer not found");
  const footer = js.slice(open, close + "</footer>'".length);
  js = js.slice(0, open) + "vFooter()" + js.slice(close + "</footer>'".length);
  js += `function vFooter(){return ${footer}}\n`;
}
// The landing theme switches on for the landing and for every page built with marketing().
js = js.replace("document.body.classList.toggle('landing-verseo',route()==='/');", "document.body.classList.toggle('landing-verseo',route()==='/'||!!document.querySelector('.v-page'));");
// Section links in the nav work from any page: off the landing they go home first, then scroll.
js = js.replace("const scroll=e.target.closest('[data-v-scroll]');if(scroll){document.querySelector('#v-'+scroll.dataset.vScroll)?.scrollIntoView(",
  "const scroll=e.target.closest('[data-v-scroll]');if(scroll&&!document.querySelector('#v-'+scroll.dataset.vScroll)){const id=scroll.dataset.vScroll;location.hash='#/';setTimeout(()=>document.querySelector('#v-'+id)?.scrollIntoView(),120);return}if(scroll){document.querySelector('#v-'+scroll.dataset.vScroll)?.scrollIntoView(");
write("landing.js", js);

let css = read("landing.css");
const marker = "/* v4: marketing pages in the landing theme */";
if (!css.includes(marker)) css += `
${marker}
.landing-verseo .v-page{padding-bottom:40px}
.v-page .container{max-width:1120px;margin:0 auto;padding:0 30px}
.v-page .eyebrow{display:none}
.v-page .subhero,.v-page .hero{text-align:center;padding:110px 0 64px;max-width:900px;margin:0 auto}
.v-page .subhero h1,.v-page .hero h1{font-size:56px;line-height:1.06;font-weight:600;letter-spacing:-.035em;margin:0 0 20px}
.v-page .tagline,.v-page .lead{font-size:18px;line-height:1.5;color:#4d5450;max-width:720px;margin:0 auto}
.v-page .actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:28px}
.v-page .section{padding:90px 0;border-top:1px solid var(--v-line)}
.v-page .sectionhead{text-align:center;max-width:760px;margin:0 auto 44px}
.v-page .sectionhead h2,.v-page .section>h2{font-size:40px;line-height:1.1;font-weight:600;letter-spacing:-.035em}
.v-page .sectionhead p{font-size:17px;line-height:1.5;color:#737876;margin-top:14px}
.v-page h3{font-size:22px;font-weight:500;letter-spacing:-.03em;line-height:1.25;margin:0 0 10px}
.v-page p{font-size:15px;line-height:1.55;color:#3d4440}
.v-page p+p{margin-top:12px}
.v-page .grid3,.v-page .grid2{display:grid;gap:18px;padding:9px;border:1px solid var(--v-line)}
.v-page .grid3{grid-template-columns:repeat(3,1fr)}
.v-page .grid2{grid-template-columns:repeat(2,1fr)}
.v-page .grid3>*,.v-page .grid2>*,.v-page .story-tile,.v-page .industry-tile,.v-page .feature-detail,.v-page .surface,.v-page .panel,.v-page .quote-band{background:#fff;border:0;border-radius:12px;box-shadow:0 10px 20px #212c2210,0 0 0 1px #eeefec;padding:24px;color:inherit;text-decoration:none}
.v-page .story-tile,.v-page .industry-tile{display:flex;flex-direction:column;transition:translate .25s}
.v-page .story-tile:hover,.v-page .industry-tile:hover{translate:0 -5px}
.v-page .art,.v-page .feature-art,.v-page .hero-visual,.v-page .proof-canvas{background:#fafbfa!important;border:1px solid #eef0ee;border-radius:10px;margin-bottom:20px;overflow:hidden}
.v-page .feature-detail+.feature-detail,.v-page .split-feature+.split-feature{margin-top:18px}
.v-page .btn{min-height:48px;padding:14px 25px;border-radius:3px;font-size:14px;font-weight:400;border:1px solid #717675;background:#fff;color:#191d1a!important;box-shadow:none}
.v-page .btn.orange{background:#f15b35;border-color:#f15b35;color:#281b15!important}
.v-page .btn.orange:hover{background:#ff704b}
.v-page .textlink{color:#151716;text-decoration:underline;text-underline-offset:3px;font-size:14px;margin-top:auto;padding-top:14px}
.v-page .field input,.v-page .field select,.v-page .field textarea,.v-page input[type=text],.v-page input[type=email]{border:1px solid #dfe3e0;border-radius:6px;background:#fff;min-height:44px;padding:10px 12px}
.v-page .center{text-align:center}
@media(max-width:1000px){.v-page .subhero h1,.v-page .hero h1{font-size:44px}.v-page .grid3{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.v-page .container{padding:0 14px}.v-page .subhero,.v-page .hero{padding:64px 0 40px}.v-page .subhero h1,.v-page .hero h1{font-size:34px}.v-page .sectionhead h2{font-size:30px}.v-page .grid3,.v-page .grid2{grid-template-columns:1fr;padding:8px;gap:12px}.v-page .section{padding:60px 0}}
`;
write("landing.css", css);
console.log("pages themed");
