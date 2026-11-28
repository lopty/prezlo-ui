// Devy leaves the sidebar items. A Dashboard / Devy switch sits at the bottom of the sidebar, as in Prezlo; in Devy mode the sidebar shows Devy's own rail.
const fs = require("fs"), path = require("path");
const f = path.resolve(__dirname, "..", "features.js");
let t = fs.readFileSync(f, "utf8");
t = t.replace("FEATURE_GROUPS.filter(g=>g.key!=='account').forEach(g=>destinations.push", "FEATURE_GROUPS.filter(g=>g.key!=='account'&&g.key!=='devy').forEach(g=>destinations.push");
if (!t.includes("icons.grid=")) t = t.replace("icons.devy=", "icons.grid='<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.5\"/>';\nicons.devy=");
if (!t.includes("mode-switch")) t = t.replace(" return html;\n", ` // Dashboard / Devy switch at the bottom of the sidebar, like Prezlo. In Devy mode the sidebar shows Devy's rail instead of the dashboard sections.
 const devyMode=r==='/app/agent'||(current&&current.group.key==='devy');
 if(devyMode){const dg=FEATURE_GROUPS.find(x=>x.key==='devy');
  const rail='<nav aria-label="Devy" class="devy-rail">'+a('/app/agent',icon('plus')+'<span>New conversation</span>','devy-new')+'<span class="side-sub-head">Recent</span>'+['Which buyer questions should we answer next?','Review the brand strategy page','Draft a guide for startup founders'].map(x=>a('/app/agent','<span>'+x+'</span>','devy-recent')).join('')+'<span class="side-sub-head">Devy</span>'+dg.items.filter(x=>x.k!=='devy').map(x=>a(featureHref(x),'<span>'+x.n+'</span>',featureHref(x)===r?'active devy-recent':'devy-recent')).join('')+'</nav>';
  html=html.replace(/<nav aria-label="Workspace">[\\s\\S]*?<\\/nav>/,rail)}
 const sw='<div class="sidebar-mode-switch"><div class="mode-switch" role="radiogroup" aria-label="Workspace mode" data-mode="'+(devyMode?'agent':'dashboard')+'"><span class="mode-glider" aria-hidden="true"></span><a href="#/app" role="radio" aria-checked="'+!devyMode+'">'+icon('grid')+'<span>Dashboard</span></a><a href="#/app/agent" role="radio" aria-checked="'+devyMode+'"><img src="assets/devy.svg" alt="" width="17" height="17"><span>Devy</span></a></div></div>';
 html=html.replace('</aside>',sw+'</aside>');
 return html;
`);
fs.writeFileSync(f, t);

const cf = path.resolve(__dirname, "..", "features.css");
let css = fs.readFileSync(cf, "utf8");
if (!css.includes("/* mode switch */")) css += `
/* mode switch */
.sidebar{display:flex;flex-direction:column}
.sidebar-mode-switch{margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
.mode-switch{position:relative;isolation:isolate;display:grid;grid-template-columns:1fr 1fr;padding:4px;height:44px;box-sizing:border-box;border:1px solid #deded8;border-radius:999px;background:linear-gradient(180deg,#eeeee9,#e7e7e1);box-shadow:inset 0 1px 2px #0000000d}
.mode-glider{position:absolute;z-index:-1;left:4px;top:4px;width:calc(50% - 4px);height:calc(100% - 8px);border-radius:999px;background:linear-gradient(145deg,#303b34,#19251e);box-shadow:0 2px 5px #16231b26,inset 0 1px 0 #ffffff20;transition:transform .3s cubic-bezier(.22,1,.36,1)}
.mode-switch[data-mode=agent] .mode-glider{transform:translateX(100%)}
.mode-switch a{display:flex;align-items:center;justify-content:center;gap:7px;min-width:0;border-radius:999px;color:#6b716c;font-size:13px;font-weight:500;text-decoration:none}
.mode-switch a[aria-checked=true]{color:#fff}
.mode-switch a:hover{color:#202c23}.mode-switch a[aria-checked=true]:hover{color:#fff}
.mode-switch .icon{width:15px;height:15px}
.mode-switch img{width:17px;height:17px;flex:none}
.devy-rail{display:grid;gap:2px}
.devy-rail a{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:7px;font-size:13.5px;color:var(--muted);min-height:0}
.devy-rail a span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.devy-rail a:hover{background:var(--cloud)}
.devy-rail a.active{background:#eaf0e9;color:var(--forest);font-weight:500}
.devy-rail .devy-new{border:1px solid var(--line);background:#fff;color:#232a27;font-weight:500;margin-bottom:6px}
.devy-rail .devy-new .icon{width:16px;height:16px}
@media(max-width:850px){.sidebar-mode-switch{display:none}}
`;
fs.writeFileSync(cf, css);
console.log("mode switch applied");
