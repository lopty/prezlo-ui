// The dashboard follows Prezlo's own structure: Command Centre, Devy, Setup, Analyze, Optimize (and Account), with compact sidebar items.
const fs = require("fs"), path = require("path");
const file = path.resolve(__dirname, "..", "features.js");
let t = fs.readFileSync(file, "utf8");
const regroup = `
// Prezlo's own structure. A key starting with # is a small heading inside the sidebar list.
{const all=Object.fromEntries(FEATURE_GROUPS.flatMap(g=>g.items).map(f=>[f.k,f]));
 const S=[
 {key:'command',dest:'/app',name:'Command Centre',ic:'home',intro:'Your journey, this week’s plan and how close you are to being recommended.',layout:['journey','weekly-plan','score','setup','publishing','ai-connections','resources']},
 {key:'devy',dest:'/app/agent',name:'Devy',ic:'devy',intro:'Ask Devy in your own words, and choose what runs on its own.',layout:['devy','diagnose','#Automations','automation','autopilot']},
 {key:'setup',dest:'/app/trust',name:'Setup',ic:'shield',intro:'The facts, proof and identity AI assistants and buyers can check.',layout:['#Profile','business-details','keywords','icp','brand-rules','#Proof','evidence-library','evidence','claim-review','portfolio','reviews','credentials','faq','#Presence','links','verification','trust-seal','profile','trust-api','releases']},
 {key:'analyze',dest:'/app/visibility',name:'Analyze',ic:'search',intro:'What AI assistants say about you, who they name instead, and who arrives.',layout:['audit','#AI answers','answers','buyer-questions','keyword-tracker','history','playbook','citations-map','buyer-opps','#Market','competitors','market-scan','benchmark','opportunities','#Visitors','reports','sessions','ai-bots','enquiries','roi','chatgpt-hub']},
 {key:'optimize',dest:'/app/content',name:'Optimize',ic:'pen',intro:'Website SEO, articles and citations, prepared for your review.',layout:['#Website SEO','website-connect','site-scan','positioning','structural-guide','buyer-needs','page-work','website-fixes','metadata','deploy-package','trust-audit','coding','search-console','#Articles','content','editor','calendar','blog-autopilot','social','#Citations','citations','link-exchange','authority','work-history']},
 {key:'account',dest:'/app/settings',name:'Account',ic:'settings',intro:'Plans, credits, people and where your profile appears.',layout:['connections','billing','credits','addons','profiles','team','settings','directories','community']}];
 const used=S.flatMap(s=>s.layout.filter(k=>!k.startsWith('#')));
 const missing=Object.keys(all).filter(k=>!used.includes(k));if(missing.length)console.warn('Features not placed:',missing);
 FEATURE_GROUPS.length=0;S.forEach(s=>FEATURE_GROUPS.push({...s,items:s.layout.filter(k=>!k.startsWith('#')).map(k=>all[k]).filter(Boolean)}));}
// Devy's own icon, drawn inside the same 24 px icon box.
icons.devy='<image href="assets/devy.svg" x="0" y="0" width="24" height="24"/>';
destinations.length=0;FEATURE_GROUPS.filter(g=>g.key!=='account').forEach(g=>destinations.push([g.dest,g.ic,g.name]));
`;
if (!t.includes("Prezlo's own structure")) t = t.replace("const FEATURES=FEATURE_GROUPS.flatMap", regroup + "const FEATURES=FEATURE_GROUPS.flatMap");
// The open destination is the group the current screen belongs to.
if (!t.includes("activeDest=function")) t = t.replace("const _baseAppShell=appShell;", "activeDest=function(url){const r=route();const f=FEATURES.find(x=>featureHref(x)===r);if(f)return f.group.dest===url;if(url==='/app')return r==='/app';return r.startsWith(url)};\nconst _baseAppShell=appShell;");
// The sidebar list keeps the small headings.
t = t.replace("const sub='<div class=\"side-sub\">'+g.items.map(f=>a(featureHref(f),f.n,featureHref(f)===r?'active':'')).join('')+'</div>';",
  "const byKey=Object.fromEntries(g.items.map(f=>[f.k,f]));const sub='<div class=\"side-sub\">'+(g.layout||g.items.map(f=>f.k)).map(k=>k.startsWith('#')?'<span class=\"side-sub-head\">'+k.slice(1)+'</span>':byKey[k]?'<a href=\"#'+featureHref(byKey[k])+'\" class=\"'+(featureHref(byKey[k])===r?'active':'')+'\" title=\"'+byKey[k].n+'\">'+byKey[k].n+'</a>':'').join('')+'</div>';");
fs.writeFileSync(file, t);

const cssFile = path.resolve(__dirname, "..", "features.css");
let css = fs.readFileSync(cssFile, "utf8");
if (!css.includes("/* compact sidebar */")) css += `
/* compact sidebar */
.sidebar nav{gap:2px}
.sidebar nav>a{min-height:38px;padding:8px 10px;font-size:14px;gap:10px}
.sidebar nav>a .icon{width:18px;height:18px}
.side-sub{gap:0;margin:2px 0 6px 19px;padding-left:10px}
.side-sub a{padding:5px 8px;font-size:13px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-radius:5px}
.side-sub-head{display:block;font-size:11px;font-weight:500;letter-spacing:.03em;text-transform:uppercase;color:#98a19b;padding:10px 8px 3px}
.side-sub-head:first-child{padding-top:4px}
.side-bottom a{min-height:36px;padding:7px 10px;font-size:13.5px}
`;
fs.writeFileSync(cssFile, css);
console.log("structure applied");
